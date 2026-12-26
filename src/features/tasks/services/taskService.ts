import { initDB } from '../../../database/db';

export const createTask = async (task: any) => {
    const db = await initDB();
    return db.executeSql('INSERT INTO tasks (title, description, due_date, is_completed) VALUES (?, ?, ?, ?)',
        [task.title, task.description, task.due_date, task.is_completed]);
}

export const getTasks = async () => {
  const db = await initDB();

  const [results] = await db.executeSql('SELECT * FROM tasks');

  const tasks = [];

  for (let i = 0; i < results.rows.length; i++) {
    tasks.push(results.rows.item(i));
  }

  return tasks;
};