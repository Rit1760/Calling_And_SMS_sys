import './AuthLayout.css';

export const metadata = {
  title: 'Sign in',
};

export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__brand">
        <div className="auth-layout__brand-content">
          <div className="auth-layout__logo">
            <span className="auth-layout__logo-mark">SD</span>
            <span className="auth-layout__logo-name">ServiceDesk Pro</span>
          </div>
          <h2 className="auth-layout__headline">
            One platform for every service call, engineer and machine you manage.
          </h2>
          <ul className="auth-layout__points">
            <li>Real-time ticket tracking across every plant &amp; location</li>
            <li>Engineer dispatch, SLA timers and AMC/warranty visibility</li>
            <li>SMS &amp; email automation for every stage of a service call</li>
          </ul>
          <div className="auth-layout__quote">
            <p>“Cut our average resolution time by 38% within the first quarter.”</p>
            <span>— Operations Head, Manufacturing Client</span>
          </div>
        </div>
        <div className="auth-layout__glow auth-layout__glow--1" />
        <div className="auth-layout__glow auth-layout__glow--2" />
      </div>
      <div className="auth-layout__panel">{children}</div>
    </div>
  );
}
