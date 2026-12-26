import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';

const ONBOARDING_KEY = 'isOnboardingCompleted';
const PROFILE_KEY = 'userProfile';

export const EMPTY_PROFILE = {
  avatar: null,
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notifications: {
    orderStatuses: true,
    passwordChanges: true,
    specialOffers: true,
    newsletter: true,
  },
};

const deleteAvatar = (uri) => {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch (error) {
    console.warn('Could not delete the avatar', error);
  }
};

const keepAvatar = async (uri) => {
  const source = new File(uri);
  const copy = new File(Paths.document, `avatar-${Date.now()}${source.extension}`);
  await source.copy(copy);
  return copy.uri;
};

export const loadSession = async () => {
  const isOnboardingCompleted =
    (await AsyncStorage.getItem(ONBOARDING_KEY)) === 'true';
  const saved = JSON.parse(await AsyncStorage.getItem(PROFILE_KEY)) ?? {};

  return {
    isOnboardingCompleted,
    profile: {
      ...EMPTY_PROFILE,
      ...saved,
      avatar: saved.avatar ? new File(Paths.document, saved.avatar).uri : null,
    },
  };
};

export const saveProfile = async (profile, previousAvatar = null) => {
  const avatarChanged = profile.avatar !== previousAvatar;
  const avatar =
    avatarChanged && profile.avatar
      ? await keepAvatar(profile.avatar)
      : profile.avatar;

  await AsyncStorage.setItem(
    PROFILE_KEY,
    JSON.stringify({ ...profile, avatar: avatar && new File(avatar).name })
  );

  if (avatarChanged && previousAvatar) deleteAvatar(previousAvatar);
  return { ...profile, avatar };
};

export const saveOnboardingCompleted = () =>
  AsyncStorage.setItem(ONBOARDING_KEY, 'true');

export const clearSession = async (avatar) => {
  await AsyncStorage.multiRemove([ONBOARDING_KEY, PROFILE_KEY]);
  if (avatar) deleteAvatar(avatar);
};
