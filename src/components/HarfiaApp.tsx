import Harfia, { type View } from '../../app/harfia';
import HarfiaAudioProvider from '../../app/harfia-audio';

// Keep the original React tree together to share cart, dialogs, video and audio state.
export default function HarfiaApp({ view }: { view: View }) {
  return <HarfiaAudioProvider isHome={view === 'home'}><Harfia view={view} /></HarfiaAudioProvider>;
}
