import SQLite from 'react-native-sqlite-storage';
import { CREATE_TASKS_TABLE } from './schema/tasks';
import { CREATE_HABITS_TABLE } from './schema/habits';
import { CREATE_HABITS_LOGS_TABLE } from './schema/habitLogs';

SQLite.enablePromise(true);
let dbInstance: any = null;

export const initDB = async () => {
    if (dbInstance) return dbInstance;

    const db = await SQLite.openDatabase({
        name: 'smart_planner.db',
        location: 'default',
    });

    await db.transaction(async (tx) => {
        //Enable foreign keys
        await tx.executeSql('PRAGMA foreign_keys = ON;');

        //Create tables
        await tx.executeSql(CREATE_TASKS_TABLE);
        await tx.executeSql(CREATE_HABITS_TABLE);
        await tx.executeSql(CREATE_HABITS_LOGS_TABLE);
    })

    dbInstance = db;
    return db;
}