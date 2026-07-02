import './PageHeader.css';

/**
 * Standard header used at the top of every module page:
 * title, optional description, and a right-aligned actions slot.
 */
export default function PageHeader({ title, description, actions, breadcrumb }) {
  return (
    <div className="page-header">
      <div className="page-header__text">
        {breadcrumb && <div className="page-header__breadcrumb">{breadcrumb}</div>}
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__description">{description}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </div>
  );
}
