import { PropsWithChildren } from 'react';

export function FadeIn({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`opacity-0 animate-[fadeIn_0.6s_ease-out_forwards] ${className}`}>{children}</div>
  );
}

export function SlideUp({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`opacity-0 translate-y-4 animate-[slideUp_0.5s_ease-out_forwards] ${className}`}>{children}</div>
  );
}
