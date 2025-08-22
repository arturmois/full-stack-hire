import React, { createContext, useCallback, useContext, useState } from 'react';
import { API_URL } from '../envs/env';

const DataContext = createContext();


export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchItems = useCallback(async (signal, options = {}) => {
    const { page = 1, limit = 20, search = '' } = options;

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      if (search) params.append('q', search);
      if (page > 1) params.append('page', page.toString());

      const res = await fetch(`${API_URL}/items?${params}`, { signal });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const json = await res.json();

      // For now, we'll simulate pagination on frontend since backend doesn't support it yet
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedItems = json.slice(startIndex, endIndex);

      setItems(paginatedItems);
      setTotalItems(json.length);
      setCurrentPage(page);
      setSearchQuery(search);

    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
        console.error('Failed to fetch items:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    items,
    loading,
    error,
    totalItems,
    currentPage,
    searchQuery,
    fetchItems,
    setSearchQuery,
    setCurrentPage
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);