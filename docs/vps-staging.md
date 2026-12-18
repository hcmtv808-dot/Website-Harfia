# VPS staging Harfia

Target: `18.143.103.21`. Branch: `astro-migration`. This pipeline does not touch `main`, production virtual hosts, DNS, or SSL. It stages the build on the VPS and health-checks it on loopback port 8080. It is not a public launch.

## Before enabling deployment

A server administrator must first confirm the VPS operating system, existing web server, free port 8080 and the correct SSH host key from the trusted VPS console. Do not reuse the Lightsail administrator key for CI. Create a dedicated unprivileged deployment account/key, restricted to this site's staging directory; add only the public key to its `authorized_keys`. The private key belongs in the GitHub Actions secret store (not a file in the repository or a chat). No sudo access is required for CI.

Prepare `/var/www/harfia-staging` with `releases/` and `incoming/`, writable by that dedicated account and readable/traversable by the web server. The `current` symlink is managed by the deploy script. Example separate Nginx virtual host (administrator must check that the port is free first):

```nginx
server {
    listen 127.0.0.1:8080;
    server_name localhost;
    root /var/www/harfia-staging/current;
    index index.html;
    location = /pengadaan { return 302 /produk; }
    location = /pengadaan/ { return 302 /produk; }
    location / { try_files $uri $uri/ =404; }
}
```

Check `nginx -t` before a reload; do not overwrite existing site configurations or open port 8080 to the Internet. Confirm Nginx responds on the loopback address. Review SSH access policy for GitHub-hosted runners; do not broaden the firewall to make a failed deployment pass. If direct runner access cannot be permitted, use a trusted administrator's deployment from the verified build artifact instead.

## GitHub repository configuration

Under Settings → Secrets and variables → Actions:

| Type | Name | Value |
| --- | --- | --- |
| Variable | `HARFIA_VPS_USER` | Dedicated Linux deployment account, not `root` |
| Secret | `HARFIA_VPS_SSH_KEY` | Dedicated deployment private key |
| Secret | `HARFIA_VPS_KNOWN_HOSTS` | Exact trusted OpenSSH known_hosts entry for `18.143.103.21`, independently verified in VPS console |
| Variable | `HARFIA_STAGING_READY` | `1` only after staging prerequisites are verified |

The workflow `.github/workflows/astro-staging.yml` builds and checks every push to `astro-migration`. Until `HARFIA_STAGING_READY` is set, the staging job is skipped. After setup, push a reviewed change to that branch or rerun the pipeline with the new settings. Once the workflow is present on the default branch, manual dispatch is also possible; the staging job still restricts deployment to `astro-migration`.

## Release and verification

The build archive is packaged from `dist/`, checksummed, and retained in Actions artifacts for seven days. The script uploads the archive and verifies its checksum, extracts it to an immutable-per-commit directory, then atomically switches `current`. It checks the exact release marker and the products page through Nginx. If health checks fail it restores the prior symlink or removes only the new symlink if there was none. Release files are retained for manual rollback. No production traffic is switched.

After the first successful deployment, review staging using a trusted tunnel or existing authorized proxy. Test on desktop and mobile, then explicitly plan the production Nginx host, HTTPS, DNS and rollback. External commerce and CRM functionality must be validated separately.
