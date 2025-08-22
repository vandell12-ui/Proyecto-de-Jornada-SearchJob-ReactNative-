
import { openDatabaseAsync } from 'expo-sqlite';

let db = null;

export const initDB = async () => {

  if (db) return db;

  db = await openDatabaseAsync('jobs.db');
  
  // Crear tabla si no existe
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      empresa TEXT NOT NULL,
      ubicacion TEXT NOT NULL,
      descripcion TEXT,
      salario TEXT NOT NULL,
      fecha DATE
    );`
  );

  // Verificar si ya hay datos
  const result = await db.getFirstAsync('SELECT COUNT(*) as count FROM jobs;');
  if (result.count === 0) {
    await insertDummyData(db);
  }
};

const insertDummyData = async () => {
  const jobs = [
    {
      titulo: 'Esta es de prueba',
      empresa: 'Universidad',
      ubicacion: 'Barrio Fatima',
      descripcion: 'Ejemplo de como se miraran los trabajos en la Aplicacion movil',
      salario: '2500',
      fecha: '2025-08-08',
    }
  ];

  for (let job of jobs) {
    await db.runAsync(
      `INSERT INTO jobs (titulo, empresa, ubicacion, descripcion, salario, fecha)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [job.titulo, job.empresa, job.ubicacion, job.descripcion, job.salario, job.fecha]
    );
  }

  return db;
};

export const insertJob = async (title, company, location, descripcion, salary, date) => {
  try {
    if (!db) await initDatabase();

    await db.runAsync(
      `INSERT INTO jobs (titulo, empresa, ubicacion, descripcion, salario, fecha) VALUES (?, ?, ?, ?, ?, ?)`,
      [title, company, location, descripcion, salary, date]
    );

    return true;
  } catch (error) {
    console.error("Error insertando trabajo:", error);
    return false;
  }
};


export const getDatabase = () => {
  return db;
};
