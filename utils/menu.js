import { getMenuItems, saveMenuItems } from './database';

const MENU_URL =
  'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json';
const IMAGES_URL =
  'https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API/blob/main/images';

const LOCAL_IMAGES = {
  'grilledFish.jpg': require('../assets/grilledFish.png'),
  'lemonDessert.jpg': require('../assets/lemonDessert.png'),
};

export const getImageSource = (fileName) =>
  LOCAL_IMAGES[fileName] ?? { uri: `${IMAGES_URL}/${fileName}?raw=true` };

const fetchMenu = async () => {
  const response = await fetch(MENU_URL);
  if (!response.ok) {
    throw new Error(`Menu request failed with status ${response.status}`);
  }
  const { menu } = await response.json();
  return menu;
};

export const loadMenu = async () => {
  const storedItems = await getMenuItems();
  if (storedItems.length > 0) {
    return storedItems;
  }

  await saveMenuItems(await fetchMenu());
  return getMenuItems();
};
