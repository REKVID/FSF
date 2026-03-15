import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'site.db');
const db = new Database(dbPath);

// Create tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    text TEXT,
    rating INTEGER,
    avatar TEXT,
    photo_url TEXT
  );

  CREATE TABLE IF NOT EXISTS stats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL,
    type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS user_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    photo_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed data if empty
const count = db.prepare('SELECT count(*) as count FROM testimonials').get() as any;
if (count.count === 0) {
  const insertTestimonial = db.prepare('INSERT INTO testimonials (name, text, rating, avatar) VALUES (?, ?, ?, ?)');
  insertTestimonial.run('Анна', '"Йога стала частью моей ежедневной рутины за считанные дни. AI подбирает то, что нужно моей спине после работы."', 5, 'A');
  insertTestimonial.run('Игорь', '"Очень удобные персональные программы. Не нужно тратить время на поиск видео на YouTube."', 5, 'I');
  insertTestimonial.run('Мария', '"Помогло избавиться от боли в спине и шее. Программа реально адаптируется под мое состояние."', 5, 'M');

  const insertStat = db.prepare('INSERT INTO stats (label, value) VALUES (?, ?)');
  insertStat.run('Пользователей', '100+');
  insertStat.run('Практик создано', '500+');
  insertStat.run('Средний рейтинг', '4.9');
}

export default db;
