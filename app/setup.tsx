import { router } from 'expo-router';
import { GamePlaceholderScreen } from '../src/screens/GamePlaceholderScreen';

export default function SetupRoute() {
  return <GamePlaceholderScreen onBack={() => router.replace('/(tabs)')} />;
}
