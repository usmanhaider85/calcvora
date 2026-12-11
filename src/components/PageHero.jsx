import Topic3DIllustration from './Illustrations/Topic3DIllustration';

export default function PageHero({ badge, title, subtitle, illustrationType = 'default', children }) {
  return (
    <div className="topic-hero">
      <div className="topic-hero-grid">
        <div>
          {badge && (
            <span className="badge badge-accent" style={{ marginBottom: '0.65rem' }}>
              {badge}
            </span>
          )}
          <h1 style={{ marginBottom: '0.65rem' }}>{title}</h1>
          {subtitle && (
            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--color-text-secondary)',
                marginBottom: children ? '1.25rem' : 0,
                maxWidth: '660px'
              }}
            >
              {subtitle}
            </p>
          )}
          {children}
        </div>
        <div className="topic-hero-visual">
          <Topic3DIllustration type={illustrationType} size={132} />
        </div>
      </div>
    </div>
  );
}
