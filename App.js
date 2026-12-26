import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Onboarding from './screens/Onboarding';

export default function App() {
  return (
    <SafeAreaProvider>
      <Onboarding />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
