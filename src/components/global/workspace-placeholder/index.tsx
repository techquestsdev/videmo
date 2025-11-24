type Props = {
  children: React.ReactNode;
};

export default function WorkspacePlaceholder({ children }: Props) {
  return (
    <span className="bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center font-bold justify-center w-8 px-2 h-7 rounded-lg text-[#7320DD] border border-[#7320DD]/30 shadow-sm">
      {children}
    </span>
  );
}