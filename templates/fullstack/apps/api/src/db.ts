import Database from "better-sqlite3";

export function openDb(
  databaseUrl = process.env.DATABASE_URL ?? "file:./dev.db",
) {
  const file = databaseUrl.replace(/^file:/, "");
  const db = new Database(file);
  db.exec(
    "CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT NOT NULL)",
  );
  return db;
}
