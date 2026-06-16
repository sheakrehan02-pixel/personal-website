'use client';

interface SectionPortalProps {
  children: React.ReactNode;
  sectionId: string;
}

export default function SectionPortal({ children, sectionId }: SectionPortalProps) {
  // Simplified - no portal animations to prevent lag and flashing
  return (
    <div className="relative w-full">
      {children}
    </div>
  );
}
