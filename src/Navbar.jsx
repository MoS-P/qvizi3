import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { logoutSuccess } from './authSlice';

export function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();


  const linkStyle = { color: 'white', textDecoration: 'none', fontWeight: '500' };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', background: '#0056b3', color: 'white', borderRadius: '8px' }}>
      <h2 style={{ margin: 0, fontSize: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>⚡ TechStore</Link>
      </h2>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={linkStyle}>მთავარი</Link>
        <Link to="/cart" style={linkStyle}>კალათა ({totalQuantity})</Link>
        {!isAuthenticated && <Link to="/login" style={linkStyle}>შესვლა</Link>}
      </div>

      <div>
        {isAuthenticated ? (
          <>
            <span>მოგესალმები, <strong>{user.name}</strong>! </span>
            <button 
              onClick={() => dispatch(logoutSuccess())} 
              style={{ marginLeft: '15px', padding: '5px 10px', background: '#fff', color: '#0056b3', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              გამოსვლა
            </button>
          </>
        ) : (
          <span style={{ fontSize: '14px' }}>გთხოვთ გაიაროთ ავტორიზაცია</span>
        )}
      </div>
    </nav>
  );
}