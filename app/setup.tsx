import { router } from 'expo-router';
import { GameSetupScreen } from '../src/screens/GameSetupScreen';

export default function SetupRoute() {
  return <GameSetupScreen onBack={() => router.back()} onStart={() => router.push('/game')} onBrowseMusic={() => router.push('/music')} />;
}
