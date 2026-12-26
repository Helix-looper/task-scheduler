export const CREATE_TASKS_TABLE = `
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    due_date INTEGER,
    original_due_date INTEGER,
    completed INTEGER DEFAULT 0,
    priority TEXT CHECK(priority IN ('low','medium','high')),
    repeat_type TEXT CHECK(repeat_type IN ('none','daily','weekly','monthly')),
    notification_id TEXT,
    is_user_modified INTEGER DEFAULT 0,
    created_at INTEGER DEFAULT (strftime('%s','now')),
    updated_at INTEGER DEFAULT (strftime('%s','now'))
);
`;