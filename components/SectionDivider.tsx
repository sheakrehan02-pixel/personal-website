'use client';

interface SectionDividerProps {
  variant?: 'wave' | 'portal' | 'geometric' | 'gradient';
  direction?: 'up' | 'down';
}

export default function SectionDivider({ variant = 'wave', direction = 'down' }: SectionDividerProps) {
  // Simplified - minimal static divider to prevent lag
  return (
    <div className="relative w-full h-2 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-dusty-rose/30 to-transparent" />
    </div>
  );
}
