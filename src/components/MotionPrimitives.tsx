import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const FRAMER_EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: FRAMER_EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function SplitText({
  text,
  className = '',
  style,
  delay = 0,
  as = 'h1',
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag className={className} style={style} aria-label={text}>
      {words.map((word, wi) => (
        <span
          key={wi}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'top',
            marginRight: wi < words.length - 1 ? '0.26em' : 0,
          }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: delay + wi * 0.055,
              ease: FRAMER_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function RolloverButton({
  label,
  to,
  href,
  variant = 'light',
  onClick,
  type = 'button',
  showDot = true,
  className = '',
}: {
  label: string;
  to?: string;
  href?: string;
  variant?: 'light' | 'dark';
  onClick?: () => void;
  type?: 'button' | 'submit';
  showDot?: boolean;
  className?: string;
}) {
  const classes = `btn-pill ${variant === 'light' ? 'btn-pill-light' : 'btn-pill-dark'} ${className}`;
  const content = (
    <>
      {showDot && <span className="btn-pill-dot" />}
      <span className="btn-roll-wrap">
        <span className="btn-roll-inner">
          <span>{label}</span>
          <span>{label}</span>
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
