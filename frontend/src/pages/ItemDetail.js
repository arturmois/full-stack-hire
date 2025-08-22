import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_URL } from '../envs/env';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/items/${id}`)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(setItem)
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!item) return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Loading...</p>
    </div>
  );

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <button
        onClick={() => navigate('/')}
        style={{
          marginBottom: '20px',
          padding: '8px 16px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ← Back to Items
      </button>

      <div style={{
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: '#f9f9f9'
      }}>
        <h2 style={{ margin: '0 0 15px 0', color: '#007bff' }}>{item.name}</h2>
        <p style={{ margin: '10px 0' }}><strong>Category:</strong> {item.category}</p>
        <p style={{ margin: '10px 0' }}><strong>Price:</strong> ${item.price}</p>
        {item.description && (
          <div style={{ marginTop: '15px' }}>
            <strong>Description:</strong>
            <p style={{ margin: '5px 0', lineHeight: '1.5' }}>{item.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ItemDetail;