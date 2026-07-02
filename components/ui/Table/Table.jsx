'use client';

import { useState } from 'react';
import { useGsap } from '@/hooks/useGsap';
import Icon from '../Icon/Icon';
import { SkeletonTableRows } from '../Skeleton/Skeleton';
import EmptyState from '../EmptyState/EmptyState';
import './Table.css';

/**
 * Generic, reusable data table.
 * columns: [{ key, header, render?(row), sortable?, width?, align? }]
 */
export default function Table({
  columns = [],
  data = [],
  loading = false,
  selectable = false,
  selected = [],
  onSelectChange,
  onRowClick,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your filters or search terms.',
  sortKey,
  sortDir = 'asc',
  onSort,
  rowKey = 'id',
}) {
  const [hoveredRow, setHoveredRow] = useState(null);

  const bodyRef = useGsap(({ gsap, el }) => {
    if (loading || data.length === 0) return;
    const rows = el.querySelectorAll('.table__row');
    gsap.fromTo(
      rows,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.03 }
    );
  }, [loading, data]);

  const allSelected = selectable && data.length > 0 && selected.length === data.length;

  const toggleAll = () => {
    if (!onSelectChange) return;
    onSelectChange(allSelected ? [] : data.map((r) => r[rowKey]));
  };

  const toggleOne = (id) => {
    if (!onSelectChange) return;
    onSelectChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  };

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {selectable && (
              <th className="table__th table__th--checkbox">
                <input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label="Select all rows" />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`table__th ${col.align ? `table__th--${col.align}` : ''} ${col.sortable ? 'table__th--sortable' : ''}`}
                style={{ width: col.width }}
                onClick={() => col.sortable && onSort && onSort(col.key)}
              >
                <span className="table__th-inner">
                  {col.header}
                  {col.sortable && (
                    <Icon
                      name={sortKey === col.key && sortDir === 'desc' ? 'arrowDown' : 'arrowUp'}
                      size={12}
                      className={`table__sort-icon ${sortKey === col.key ? 'table__sort-icon--active' : ''}`}
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={bodyRef}>
          {loading ? (
            <SkeletonTableRows rows={6} cols={columns.length + (selectable ? 1 : 0)} />
          ) : (
            data.map((row) => (
              <tr
                key={row[rowKey]}
                className={`table__row ${onRowClick ? 'table__row--clickable' : ''}`}
                onClick={() => onRowClick && onRowClick(row)}
                onMouseEnter={() => setHoveredRow(row[rowKey])}
                onMouseLeave={() => setHoveredRow(null)}
              >
                {selectable && (
                  <td className="table__td table__td--checkbox" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.includes(row[rowKey])}
                      onChange={() => toggleOne(row[rowKey])}
                      aria-label={`Select row ${row[rowKey]}`}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className={`table__td ${col.align ? `table__td--${col.align}` : ''}`}>
                    {col.render ? col.render(row, hoveredRow === row[rowKey]) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {!loading && data.length === 0 && (
        <EmptyState icon="search" title={emptyTitle} description={emptyDescription} />
      )}
    </div>
  );
}
