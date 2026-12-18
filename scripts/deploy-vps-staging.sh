#!/usr/bin/env bash
set -euo pipefail

# Staging only. No sudo, package installs, DNS changes, or nginx edits here.
host=18.143.103.21
root=/var/www/harfia-staging
sha=${GITHUB_SHA:?Missing commit SHA}
[[ "$sha" =~ ^[a-f0-9]{40}$ ]] || { echo 'Invalid release SHA' >&2; exit 1; }
[[ "${VPS_USER:-}" =~ ^[a-z_][a-z0-9_-]*$ ]] && [[ "$VPS_USER" != root ]] || { echo 'Set a dedicated non-root HARFIA_VPS_USER' >&2; exit 1; }
: "${VPS_KEY:?Missing HARFIA_VPS_SSH_KEY}"
: "${VPS_KNOWN_HOSTS:?Missing verified HARFIA_VPS_KNOWN_HOSTS}"
sha256sum -c harfia-dist.tar.gz.sha256

ssh_dir=$(mktemp -d)
trap 'rm -f -- "$ssh_dir/key" "$ssh_dir/known_hosts"; rmdir -- "$ssh_dir"' EXIT
umask 077
printf '%s\n' "$VPS_KEY" > "$ssh_dir/key"
printf '%s\n' "$VPS_KNOWN_HOSTS" > "$ssh_dir/known_hosts"
unset VPS_KEY VPS_KNOWN_HOSTS
opts=(-i "$ssh_dir/key" -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$ssh_dir/known_hosts" -o ConnectTimeout=15)
destination="$VPS_USER@$host"

# Verify the exact dedicated directory before uploading anything.
ssh "${opts[@]}" "$destination" "test -d '$root/releases' && test -d '$root/incoming' && test -w '$root/releases' && test -w '$root/incoming' && test -w '$root' && test ! -L '$root'"
scp "${opts[@]}" harfia-dist.tar.gz "$destination:$root/incoming/$sha.tar.gz"
checksum=$(sha256sum harfia-dist.tar.gz | cut -d' ' -f1)

ssh "${opts[@]}" "$destination" bash -s -- "$sha" "$checksum" <<'REMOTE'
set -euo pipefail
root=/var/www/harfia-staging
sha=$1
checksum=$2
archive="$root/incoming/$sha.tar.gz"
release="$root/releases/$sha"
test ! -L "$root"
printf '%s  %s\n' "$checksum" "$archive" | sha256sum -c -
if [[ ! -e "$release" ]]; then
  temp=$(mktemp -d "$root/releases/.incoming-$sha.XXXXXX")
  tar -xzf "$archive" -C "$temp" --no-same-owner --no-same-permissions
  chmod 755 "$temp"
  test "$(cat "$temp/__harfia-release.txt")" = "$sha"
  test -s "$temp/index.html"
  test -s "$temp/produk/index.html"
  mv -T "$temp" "$release"
fi
test ! -L "$release"
test "$(cat "$release/__harfia-release.txt")" = "$sha"

previous=''
if [[ -L "$root/current" ]]; then
  previous=$(readlink "$root/current")
  [[ "$previous" =~ ^releases/[a-f0-9]{40}$ ]] || { echo 'Unexpected existing current symlink' >&2; exit 1; }
elif [[ -e "$root/current" ]]; then
  echo 'Refusing to replace non-symlink current' >&2; exit 1
fi
next="$root/.next-$sha-$$"
ln -s "releases/$sha" "$next"
mv -Tf "$next" "$root/current"

# Nginx staging must be configured beforehand, isolated on loopback port 8080.
health='http://127.0.0.1:8080'
if ! test "$(curl --noproxy '*' --fail --silent --show-error --max-time 10 "$health/__harfia-release.txt")" = "$sha" || \
   ! curl --noproxy '*' --fail --silent --show-error --max-time 10 "$health/produk/" >/dev/null; then
  if [[ -n "$previous" ]]; then
    ln -s "$previous" "$next"
    mv -Tf "$next" "$root/current"
  else
    # Only remove the symlink created by this deployment, not the release.
    [[ "$(readlink "$root/current")" == "releases/$sha" ]] && unlink "$root/current"
  fi
  echo 'Staging health check failed; previous state restored' >&2
  exit 1
fi
echo "Staging verified: $sha"
REMOTE
