import { useRef, useState } from 'react';

const ContentCard = ({ item }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: 200,
        borderRadius: 12,
        overflow: 'hidden',
        background: '#1e293b',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'scale(1.03)' : 'scale(1)',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
        position: 'relative',
      }}
    >
      {/* Thumbnail */}
      <div style={{
        width: '100%',
        height: 112,
        background: item.thumbnail
          ? `url(${item.thumbnail}) center/cover no-repeat`
          : `linear-gradient(135deg, ${item.color || '#6366f1'}, ${item.color2 || '#8b5cf6'})`,
        position: 'relative',
      }}>
        {/* Progress bar */}
        {item.progress !== undefined && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: 3, background: 'rgba(255,255,255,0.2)',
          }}>
            <div style={{
              height: '100%', background: '#ef4444',
              width: `${item.progress}%`,
              transition: 'width 0.3s',
            }} />
          </div>
        )}

        {/* Duration badge */}
        {item.duration && (
          <span style={{
            position: 'absolute', bottom: 8, right: 8,
            background: 'rgba(0,0,0,0.75)', color: 'white',
            fontSize: 11, fontWeight: 600, padding: '2px 6px', borderRadius: 4,
          }}>
            {item.duration}
          </span>
        )}

        {/* Play button on hover */}
        {hovered && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(255,255,255,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#111827">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <p style={{
          margin: 0, fontSize: 13, fontWeight: 600, color: '#f1f5f9',
          lineHeight: 1.4, overflow: 'hidden',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>
          {item.title}
        </p>
        {item.channel && (
          <p style={{ margin: '4px 0 0', fontSize: 11, color: '#64748b' }}>
            {item.channel}
          </p>
        )}
        {item.watchedAt && (
          <p style={{ margin: '2px 0 0', fontSize: 11, color: '#475569' }}>
            {item.watchedAt}
          </p>
        )}
      </div>
    </div>
  );
};

const WatchHistoryRow = ({ title = 'Watch History', items = [] }) => {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 0);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -440 : 440, behavior: 'smooth' });
  };

  const defaultItems = [
    { id: 1, title: 'Building REST APIs with FastAPI', channel: 'Tech Channel', duration: '24:15', progress: 65, watchedAt: '2 hours ago', color: '#6366f1', color2: '#8b5cf6' },
    { id: 2, title: 'PostgreSQL for Beginners', channel: 'DB Masters', duration: '18:42', progress: 100, watchedAt: 'Yesterday', color: '#0ea5e9', color2: '#6366f1' },
    { id: 3, title: 'SQLAlchemy ORM Deep Dive', channel: 'Python Pro', duration: '31:08', progress: 30, watchedAt: '2 days ago', color: '#10b981', color2: '#0ea5e9' },
    { id: 4, title: 'JWT Authentication in Python', channel: 'Security First', duration: '22:55', progress: 0, watchedAt: '3 days ago', color: '#f59e0b', color2: '#ef4444' },
    { id: 5, title: 'Docker for Python Developers', channel: 'DevOps World', duration: '45:20', progress: 80, watchedAt: '4 days ago', color: '#ec4899', color2: '#8b5cf6' },
    { id: 6, title: 'Redis Caching Strategies', channel: 'Backend Guru', duration: '19:33', progress: 50, watchedAt: '5 days ago', color: '#ef4444', color2: '#f59e0b' },
    { id: 7, title: 'Testing APIs with pytest', channel: 'QA Masters', duration: '28:17', progress: 15, watchedAt: '1 week ago', color: '#14b8a6', color2: '#6366f1' },
    { id: 8, title: 'Alembic Database Migrations', channel: 'Python Pro', duration: '16:44', progress: 0, watchedAt: '1 week ago', color: '#8b5cf6', color2: '#ec4899' },
  ];

  const displayItems = items.length > 0 ? items : defaultItems;

  return (
    <div style={{ padding: '24px 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px', marginBottom: 16,
      }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>
          {title}
        </h2>
        <a href="/history" style={{
          fontSize: 13, color: '#6366f1', textDecoration: 'none', fontWeight: 500,
        }}>
          View all →
        </a>
      </div>

      {/* Scrollable container with nav buttons */}
      <div style={{ position: 'relative' }}>

        {/* Left arrow */}
        {showLeft && (
          <button onClick={() => scroll('left')} style={{
            position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(15,23,42,0.9)', border: '1px solid #334155',
            color: 'white', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Right arrow */}
        {showRight && (
          <button onClick={() => scroll('right')} style={{
            position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(15,23,42,0.9)', border: '1px solid #334155',
            color: 'white', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Scrollable row */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex', gap: 16,
            overflowX: 'auto', padding: '4px 24px 16px',
            scrollbarWidth: 'none', msOverflowStyle: 'none',
          }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {displayItems.map(item => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WatchHistoryRow;