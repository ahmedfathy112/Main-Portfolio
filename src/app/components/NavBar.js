import Link from "next/link";
import { Briefcase, Contact, FileText, Home, User } from "lucide-react";

function NavBar() {
  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/pages/aboutPage", label: "About", icon: User },
    { href: "/pages/Resume", label: "Resume", icon: FileText },
    { href: "/pages/Projects", label: "Projects", icon: Briefcase },
    { href: "/pages/contactMe", label: "Contact", icon: Contact },
  ];

  return (
    <header className="fixed bottom-4 left-1/2 z-[1000] w-[calc(100%-1.5rem)] max-w-[640px] -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-slate-950/75 px-2 py-2 shadow-[0_0_60px_rgba(34,211,238,0.14)] backdrop-blur-2xl">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group flex flex-1 flex-col items-center justify-center rounded-full px-3 py-2 text-slate-300 transition duration-300 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            <Icon className="h-4 w-4 transition duration-300 group-hover:scale-110" />
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] sm:text-xs">
              {label}
            </span>
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default NavBar;
