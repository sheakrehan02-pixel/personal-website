'use client';

import { ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  soundType?: string;
}

export default function MagneticButton({ 
  children, 
  href,
  soundType 
}: MagneticButtonProps) {
  if (href) {
    return <a href={href}>{children}</a>;
  }
  return <>{children}</>;
}
