import * as SQLite from 'expo-sqlite';

let databasePromise = null;

const openDatabase = async () => {
  const database = await SQLite.openDatabaseAsync('little_lemon');
  await database.execAsync(
    `CREATE TABLE IF NOT EXISTS menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT NOT NULL,
      image TEXT NOT NULL,
      category TEXT NOT NULL
    );`
  );
  return database;
};

const getDatabase = () => {
  if (!databasePromise) {
    databasePromise = openDatabase().catch((error) => {
      databasePromise = null;
      throw error;
    });
  }
  return databasePromise;
};

export const getMenuItems = async () => {
  const database = await getDatabase();
  return database.getAllAsync('SELECT * FROM menu ORDER BY id');
};

export const saveMenuItems = async (items) => {
  const database = await getDatabase();
  await database.withTransactionAsync(async () => {
    await database.runAsync('DELETE FROM menu');
    for (const { name, price, description, image, category } of items) {
      await database.runAsync(
        'INSERT INTO menu (name, price, description, image, category) VALUES (?, ?, ?, ?, ?)',
        [name, price, description, image, category]
      );
    }
  });
};

export const filterMenuItems = async ({ query, categories }) => {
  const database = await getDatabase();
  const escapedQuery = query.trim().replace(/[\\%_]/g, '\\$&');
  const conditions = ["name LIKE ? ESCAPE '\\'"];
  const params = [`%${escapedQuery}%`];

  if (categories.length > 0) {
    const placeholders = categories.map(() => '?').join(', ');
    conditions.push(`category IN (${placeholders})`);
    params.push(...categories);
  }

  return database.getAllAsync(
    `SELECT * FROM menu WHERE ${conditions.join(' AND ')} ORDER BY id`,
    params
  );
};
