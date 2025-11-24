import { cn } from "@/lib/utils";
import Link from "next/link";

type Props = {
  icon: React.ReactNode;
  title: string;
  href: string;
  selected: boolean;
  notifications?: number;
};

export default function SidebarItem({ href, icon, selected, title, notifications }: Props) {
  return (
    <li className="cursor-pointer my-[5px]">
      <Link
        href={href}
        className={cn(
          "flex items-center justify-between group rounded-lg transition-all duration-200",
          selected
            ? "bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 border border-[#7320DD]/30"
            : "hover:bg-card/50 border border-transparent"
        )}
      >
        <div className="flex items-center gap-2 transition-all p-[5px] cursor-pointer">
          <div className={cn(
            "transition-all duration-200",
            selected ? "text-[#7320DD] scale-110" : "opacity-60 group-hover:opacity-100 group-hover:scale-105"
          )}>
            {icon}
          </div>
          <span className={cn(
            "font-medium transition-all truncate w-32",
            selected
              ? "text-[#7320DD]"
              : "text-muted-foreground group-hover:text-foreground"
          )}>
            {title}
          </span>
        </div>
        {notifications ? (
          <span className="mr-2 px-2 py-0.5 text-xs font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] text-white rounded-full">
            {notifications}
          </span>
        ) : null}
      </Link>
    </li>
  );
}
