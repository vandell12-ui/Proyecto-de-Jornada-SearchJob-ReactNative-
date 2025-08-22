import { useEffect, useState } from 'react';
import { initDB, getDatabase } from '../Database/database';

const useJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      await initDB(); // Asegura que la DB esté lista
      const db = getDatabase();
      if (!db) throw new Error("Base de datos no inicializada");

      const result = await db.getAllAsync(
        'SELECT * FROM jobs ORDER BY fecha DESC;'
      );
      setJobs(result);
    } catch (error) {
      console.error('Error cargando trabajos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return { jobs, loading, reload: fetchJobs };
};

export default useJobs;
