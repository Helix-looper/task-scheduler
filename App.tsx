import React, { useEffect } from 'react';
import RootNavigator from './src/app/navigation/RootNavigator';
import { initDB } from './src/database/db';

export default function App() {
  useEffect(() => {
    const setupDB = async () => {
      try {
        await initDB();
        console.log('Database initialized successfully');
      } catch (error) {
        console.error('Failed to initialize database', error);
      }
    }
    setupDB();
  }, []);

  return <RootNavigator />;
}