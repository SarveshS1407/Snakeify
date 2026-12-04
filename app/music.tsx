import { router } from 'expo-router';
import { MusicCatalogueScreen } from '../src/screens/MusicCatalogueScreen';

export default function MusicRoute() {
  return <MusicCatalogueScreen onBack={() => router.back()} />;
}
