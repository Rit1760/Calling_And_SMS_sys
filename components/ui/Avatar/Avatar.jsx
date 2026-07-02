import './Avatar.css';

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

const PALETTE = ['#2563eb', '#0891b2', '#7c3aed', '#d97706', '#16a34a', '#dc2626', '#be123c', '#0f766e'];

function colorFor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export default function Avatar({ name = '', src = null, size = 36, status = null, className = '' }) {
  return (
    <span className={`avatar ${className}`} style={{ width: size, height: size }}>
      {src ? (
        <img src={src} alt={name} className="avatar__img" />
      ) : (
        <span className="avatar__initials" style={{ background: colorFor(name), fontSize: size * 0.38 }}>
          {initials(name) || '?'}
        </span>
      )}
      {status && <span className={`avatar__status avatar__status--${status}`} />}
    </span>
  );
}
