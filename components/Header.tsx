const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Roadmap", href: "#roadmap" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#ebebeb] bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="text-sm font-semibold tracking-[-0.2px]">
          Iho Portfolio
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-[#4d4d4d] transition hover:bg-[#f5f5f5] hover:text-[#171717]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#projects" className="pill-button primary-button min-h-8 px-3 text-sm">
          Projects
        </a>
      </div>
    </header>
  );
}
