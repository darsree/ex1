import { useState, useRef, useEffect } from 'react';

const Navbar = ({ user }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', height: '64px', background: '#ffffff',
      borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50,
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 700, fontSize: 16
        }}>T</div>
        <span style={{ fontWeight: 700, fontSize: 18, color: '#111827' }}>Trakr</span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {['Dashboard', 'Workspaces', 'Issues', 'Settings'].map(link => (
          <a key={link} href={`/${link.toLowerCase()}`} style={{
            padding: '6px 14px', borderRadius: 8, fontSize: 14,
            fontWeight: 500, color: '#6b7280', textDecoration: 'none',
            transition: 'all 0.15s',
          }}
            onMouseEnter={e => { e.target.style.background = '#f3f4f6'; e.target.style.color = '#111827'; }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#6b7280'; }}
          >
            {link}
          </a>
        ))}
      </div>

      {/* User Avatar Dropdown */}
      <div style={{ position: 'relative' }} ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'none', border: '1px solid #e5e7eb',
            borderRadius: 8, padding: '6px 10px', cursor: 'pointer',
          }}
        >
          <img
            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=6366f1&color=fff`}
            alt="avatar"
            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
          />
          <span style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>
            {user?.name || 'User'}
          </span>
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div style={{
            position: 'absolute', right: 0, top: '110%',
            background: '#ffffff', border: '1px solid #e5e7eb',
            borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            minWidth: 180, overflow: 'hidden', zIndex: 100,
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #f3f4f6' }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#111827' }}>
                {user?.name || 'User'}
              </p>
              <p style={{ margin: 0, fontSize: 12, color: '#9ca3af' }}>
                {user?.email || ''}
              </p>
            </div>
            {['Profile', 'Settings', 'Help'].map(item => (
              <a key={item} href={`/${item.toLowerCase()}`} style={{
                display: 'block', padding: '10px 16px', fontSize: 14,
                color: '#374151', textDecoration: 'none',
                transition: 'background 0.15s',
              }}
                onMouseEnter={e => e.target.style.background = '#f9fafb'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                {item}
              </a>
            ))}
            <div style={{ borderTop: '1px solid #f3f4f6' }}>
              <button onClick={() => alert('Logged out')} style={{
                width: '100%', padding: '10px 16px', fontSize: 14,
                color: '#ef4444', background: 'none', border: 'none',
                textAlign: 'left', cursor: 'pointer',
              }}
                onMouseEnter={e => e.target.style.background = '#fef2f2'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;