import React, { createContext, useContext, useState, useMemo } from 'react';
import useJobs from '../hooks/useJobs';

const JobsContext = createContext();

export const JobsProvider = ({ children }) => {
  const { jobs, reload } = useJobs();

  
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    minSalary: ''
  });

  
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch =
        job.titulo.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.empresa.toLowerCase().includes(filters.search.toLowerCase());

      const matchesLocation = filters.location
        ? job.ubicacion.toLowerCase().includes(filters.location.toLowerCase())
        : true;

      const matchesSalary = filters.minSalary
        ? parseFloat(job.salario) >= parseFloat(filters.minSalary)
        : true;

      return matchesSearch && matchesLocation && matchesSalary;
    });
  }, [jobs, filters]);

  return (
    <JobsContext.Provider value={{ jobs, filteredJobs, reload, filters, setFilters }}>
      {children}
    </JobsContext.Provider>
  );
};

export const useJobsContext = () => useContext(JobsContext);
