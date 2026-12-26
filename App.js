import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './screens/Home';
import OnboardingScreen from './screens/Onboarding';
import ProfileScreen from './screens/Profile';
import SplashScreen from './screens/SplashScreen';
import {
  EMPTY_PROFILE,
  clearSession,
  loadSession,
  saveOnboardingCompleted,
  saveProfile,
} from './utils/storage';
import { fonts } from './utils/typography';

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded, fontsError] = useFonts(fonts);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
  const [profile, setProfile] = useState(EMPTY_PROFILE);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const session = await loadSession();
        setProfile(session.profile);
        setIsOnboardingCompleted(session.isOnboardingCompleted);
      } catch (error) {
        console.warn('Could not read the saved data', error);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const completeOnboarding = async ({ firstName, email }) => {
    const newProfile = { ...EMPTY_PROFILE, firstName, email };
    try {
      await saveProfile(newProfile);
      await saveOnboardingCompleted();
    } catch (error) {
      console.warn('Could not save the onboarding data', error);
    }
    setProfile(newProfile);
    setIsOnboardingCompleted(true);
  };

  const updateProfile = async (changes) => {
    try {
      setProfile(await saveProfile(changes, profile.avatar));
      Alert.alert('Changes saved', 'Your profile has been updated.');
    } catch (error) {
      console.warn('Could not save the profile', error);
      Alert.alert('Error', 'Your changes could not be saved.');
    }
  };

  const logOut = async () => {
    try {
      await clearSession(profile.avatar);
      setProfile(EMPTY_PROFILE);
      setIsOnboardingCompleted(false);
    } catch (error) {
      console.warn('Could not clear the saved data', error);
      Alert.alert('Error', 'Could not log out. Please try again.');
    }
  };

  if (isLoading || (!fontsLoaded && !fontsError)) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isOnboardingCompleted ? (
            <>
              <Stack.Screen name="Home">
                {({ navigation }) => (
                  <HomeScreen
                    profile={profile}
                    onAvatarPress={() => navigation.navigate('Profile')}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="Profile">
                {({ navigation }) => (
                  <ProfileScreen
                    profile={profile}
                    onBack={() => navigation.goBack()}
                    onSave={updateProfile}
                    onLogOut={logOut}
                  />
                )}
              </Stack.Screen>
            </>
          ) : (
            <Stack.Screen name="Onboarding">
              {() => <OnboardingScreen onComplete={completeOnboarding} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
