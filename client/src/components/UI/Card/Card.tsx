import type { HTMLAttributes } from 'react';
import styles from './Card.module.scss';

export default function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`${styles.card} ${className}`} {...props} />;
}
