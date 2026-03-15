import { useState, useRef, useEffect } from 'react';

// NavLink component
const NavLink = ({ href, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    
      href={href}
      style={{
        padding: '6px 14px', borderRadius: 8, fontSize: 14,
        fontWeight: 500, textDecoration: 'none', transition: 'all 0.15s',
        color: hovered ? '#111827' : '#6b7280',
        background: hovered ? '#f3f4f6' : 'transparent',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  );
};

// UserAvatar dropdown component
const UserAvatarDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const menuItems = [
    { label: 'Profile', href: '/profile' },
    { label: 'Settings', href: '/settings' },
    { label: 'Help', href: '/help' },
  ];

  const avatarUrl = user?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=6366f1&color=fff`;

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="User menu"
        style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: 'none', border: '1px solid #e5e7eb',
          borderRadius: 8, padding: '6px 10px', cursor: 'pointer',
          transition: 'background 0.15s',
        }}
      >
        <img
          src={avatarUrl}
          alt={`${user?.name || 'User'} avatar`}
          style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
        />
        <span style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>
          {user?.name || 'User'}
        </span>
        <svg
          width="14" height="14" fill="none" viewBox="0 0 24 24"
          stroke="#9ca3af" strokeWidth={2}
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="User menu"
          style={{
            position: 'absolute', right: 0, top: '110%',
            background: '#ffffff', border: '1px solid #e5e7eb',
            borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            minWidth: 200, overflow: 'hidden', zIndex: 100,
            animation: 'fadeIn 0.15s ease',
          }}
        >
          {/* User info header */}
          <div style={{ padding: '12px 16px', borderBottom: '1px solid #f3f4f6' }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#111827' }}>
              {user?.name || 'User'}
            </p>
            <p style={{ margin: '2px 0 0', fontSize: 12, color: '#9ca3af' }}>
              {user?.email || ''}
            </p>
          </div>

          {/* Menu items */}
          {menuItems.map(({ label, href }) => (
            
              key={label}
              href={href}
              role="menuitem"
              style={{
                display: 'block', padding: '10px 16px', fontSize: 14,
                color: '#374151', textDecoration: 'none', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          ))}

          {/* Logout */}
          <div style={{ borderTop: '1px solid #f3f4f6' }}>
            <button
              role="menuitem"
              onClick={() => { setIsOpen(false); onLogout?.(); }}
              style={{
                width: '100%', padding: '10px 16px', fontSize: 14,
                color: '#ef4444', background: 'none', border: 'none',
                textAlign: 'left', cursor: 'pointer', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// MobileMenu component
const MobileMenu = ({ links, isOpen }) => {
  if (!isOpen) return null;
  return (
    <div style={{
      position: 'absolute', top: '64px', left: 0, right: 0,
      background: '#ffffff', borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)', zIndex: 40, padding: '8px 0',
    }}>
      {links.map(({ label, href }) => (
        <a key={label} href={href} style={{
          display: 'block', padding: '12px 24px', fontSize: 14,
          fontWeight: 500, color: '#374151', textDecoration: 'none',
          transition: 'background 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          {label}
        </a>
      ))}
    </div>
  );
};

// Main Navbar component
const Navbar = ({ user, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navLinks = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Workspaces', href: '/workspaces' },
    { label: 'Issues', href: '/issues' },
    { label: 'Settings', href: '/settings' },
  ];

  // Detect screen size for responsive behavior
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', height: '64px', background: '#ffffff',
          borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50,
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        }}
      >
        {/* Logo */}
        <a href="/" aria-label="Trakr home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 700, fontSize: 16,
          }}>T</div>
          <span style={{ fontWeight: 700, fontSize: 18, color: '#111827' }}>Trakr</span>
        </a>

        {/* Desktop Nav Links */}
        {!isMobile && (
          <div role="menubar" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map(({ label, href }) => (
              <NavLink key={label} href={href}>{label}</NavLink>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <UserAvatarDropdown user={user} onLogout={onLogout} />

          {/* Mobile hamburger */}
          {isMobile && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '4px', display: 'flex', alignItems: 'center',
              }}
            >
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#374151" strokeWidth={2}>
                {mobileMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && <MobileMenu links={navLinks} isOpen={mobileMenuOpen} />}
    </>
  );
};

export default Navbar;