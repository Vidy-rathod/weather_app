import { useState, useEffect, useCallback, useRef } from 'react';
import { searchLocations } from '../services/weatherApi';

export const useLocationSearch = (debounceMs = 300) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const debounceTimer = useRef(null);

  const fetchSuggestions = useCallback(async (searchQuery) => {
    if (!searchQuery || searchQuery.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await searchLocations(searchQuery);
      if (result && Array.isArray(result)) {
        setSuggestions(result);
        setIsOpen(result.length > 0);
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    } catch (err) {
      setError(err.message);
      setSuggestions([]);
      setIsOpen(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      fetchSuggestions(query);
    }, debounceMs);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [query, debounceMs, fetchSuggestions]);

  const handleInputChange = useCallback((value) => {
    setQuery(value);
  }, []);

  const handleSelect = useCallback((location) => {
    setQuery(location.name || location);
    setSuggestions([]);
    setIsOpen(false);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  }, []);

  return {
    query,
    suggestions,
    loading,
    error,
    isOpen,
    handleInputChange,
    handleSelect,
    handleClose,
    clearSearch,
  };
};

export default useLocationSearch;
