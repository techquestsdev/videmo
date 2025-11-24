"use client";

interface FooterNavProps {
  targetId: string;
  children: React.ReactNode;
}

export function FooterNav({ targetId, children }: FooterNavProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      className="hover:text-[#7320DD] transition-colors"
    >
      {children}
    </button>
  );
}
