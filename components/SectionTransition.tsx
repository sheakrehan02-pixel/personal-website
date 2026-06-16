'use client';

interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionTransition({ children, className = '' }: SectionTransitionProps) {
  // Simplified - no animations to prevent lag
  return (
    <section className={`relative ${className}`}>
      {children}
    </section>
  );
}
