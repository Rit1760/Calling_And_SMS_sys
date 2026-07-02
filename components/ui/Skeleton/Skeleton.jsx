import './Skeleton.css';

/**
 * Skeleton loader building blocks. shape: text | circle | rect
 */
export function Skeleton({ shape = 'text', width, height, className = '', style = {} }) {
  return (
    <span
      className={`skeleton skel-shape--${shape} ${className}`}
      style={{ width, height, ...style }}
    />
  );
}

export function SkeletonTableRows({ rows = 5, cols = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="skeleton-row">
          {Array.from({ length: cols }).map((__, c) => (
            <td key={c}>
              <Skeleton shape="text" height={14} width={c === 0 ? '70%' : '85%'} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <Skeleton shape="circle" width={40} height={40} />
      <Skeleton shape="text" height={12} width="60%" style={{ marginTop: 16 }} />
      <Skeleton shape="text" height={20} width="40%" style={{ marginTop: 10 }} />
    </div>
  );
}

export default Skeleton;
