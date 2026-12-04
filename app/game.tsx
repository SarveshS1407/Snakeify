import { router } from 'expo-router';
import { GameScreen } from '../src/screens/GameScreen';

export default function GameRoute() {
  return <GameScreen onBack={() => router.back()} onFinish={() => router.replace('/(tabs)')} />;
}
