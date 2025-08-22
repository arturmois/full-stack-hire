import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const {
    items,
    loading,
    error,
    totalItems,
    currentPage,
    searchQuery,
    fetchItems,
    setSearchQuery,
    setCurrentPage
  } = useData();

  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Sync local search query with global search query
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const abortController = new AbortController();

    // Fetch items with current page and search
    fetchItems(abortController.signal, {
      page: currentPage,
      limit: itemsPerPage,
      search: searchQuery
    });

    return () => {
      abortController.abort();
    };
  }, [fetchItems, currentPage, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localSearchQuery);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Error</h2>
        <p style={{ color: 'red' }}>Failed to load items: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Items</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search items..."
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              flex: 1
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setLocalSearchQuery('');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {/* Results Info */}
      <div style={{ marginBottom: '20px', color: '#666' }}>
        {searchQuery && (
          <p>Search results for "{searchQuery}" - {totalItems} items found</p>
        )}
        {!searchQuery && <p>Total items: {totalItems}</p>}
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading items...</p>
        </div>
      )}

      {/* Items List */}
      {!loading && items.length > 0 && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gap: '10px'
        }}>
          {items.map(item => (
            <li key={item.id} style={{
              padding: '15px',
              border: '1px solid #eee',
              borderRadius: '8px',
              backgroundColor: '#f9f9f9',
              transition: 'background-color 0.2s'
            }}>
              <Link
                to={'/items/' + item.id}
                style={{
                  textDecoration: 'none',
                  color: '#333',
                  display: 'block'
                }}
              >
                <h3 style={{ margin: '0 0 5px 0', color: '#007bff' }}>
                  {item.name}
                </h3>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>
                  {item.category} - ${item.price}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* No Results */}
      {!loading && items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>No items found.</p>
          {searchQuery && (
            <button
              onClick={() => {
                setLocalSearchQuery('');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Show all items
            </button>
          )}
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div style={{
          marginTop: '30px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px'
        }}>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1 || loading}
            style={{
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              backgroundColor: currentPage === 1 ? '#f5f5f5' : 'white',
              cursor: currentPage === 1 || loading ? 'not-allowed' : 'pointer'
            }}
          >
            Previous
          </button>

          <span style={{ margin: '0 15px' }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
            style={{
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              backgroundColor: currentPage === totalPages ? '#f5f5f5' : 'white',
              cursor: currentPage === totalPages || loading ? 'not-allowed' : 'pointer'
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Items;