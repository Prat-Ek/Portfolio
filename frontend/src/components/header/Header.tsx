import { NavLink } from "react-router";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
      isActive ? "text-[#1f6feb]" : "text-[#445166]"
    } hover:text-[#1f6feb]`;

  return (
    <header className="border-b border-[#e4e8ef] bg-white/95 backdrop-blur-sm" role="banner">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <a href="/" className="text-[1.7rem] font-extrabold tracking-tighter text-[#1f6feb]" aria-label="DevPortfolio Home">
            DevPortfolio
          </a>
        </div>

        <nav className="hidden flex-1 items-center justify-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map(({ label, to }) => (
            <NavLink key={label} to={to} className={navLinkClass} aria-current={({ isActive }) => isActive ? "page" : undefined}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/contact"
            className="hidden items-center rounded-xl bg-[#1f6feb] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(31,111,235,0.2)] transition-all duration-200 hover:bg-[#175fd2] md:inline-flex"
          >
            Hire Me
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
