import { BriefcaseBusiness, GitBranch, Mail } from "lucide-react";
import { NavLink } from "react-router";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

const Footer = () => {
  return (
    <footer
      className="border-t border-[#e1e7f0] bg-[#f4f7fb]"
      role="contentinfo"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 py-8 md:flex-row md:items-start md:px-6">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <a
            href="/"
            className="text-[1.9rem] font-extrabold tracking-[-0.06em] text-[#1f6feb]"
            aria-label="DevPortfolio Home"
          >
            DevPortfolio
          </a>
          <p className="max-w-sm text-center text-sm text-[#5d6d7d] md:text-left">
            Crafting robust, scalable web applications with clean code and
            exceptional user experiences.
          </p>
        </div>

        <nav
          className="flex flex-col items-center gap-3 md:items-start"
          aria-label="Footer navigation"
        >
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1f6feb]">
            Quick Links
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navItems.map((label) => {
              const to =
                label === "Home"
                  ? "/"
                  : `/${label.toLowerCase().replace(/\s+/g, "")}`;

              return (
                <li key={label}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `text-sm transition-colors ${
                        isActive ? "text-[#1f6feb]" : "text-[#2d3748]"
                      } hover:text-[#1f6feb]`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col items-center gap-4 md:items-start">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1f6feb]">
            Connect
          </h2>
          <ul className="flex items-center gap-3" aria-label="Social links">
            <li>
              <a
                href="https://github.com/Prat-Ek"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center rounded-full border border-[#dfe5ee] bg-white p-2 text-[#475569] transition-colors hover:text-[#1f6feb] hover:border-[#1f6feb]"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/prat-ek"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center rounded-full border border-[#dfe5ee] bg-white p-2 text-[#475569] transition-colors hover:text-[#1f6feb] hover:border-[#1f6feb]"
              >
                <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="mailto:parash12.pa@gmail.com"
                aria-label="Email"
                className="flex items-center justify-center rounded-full border border-[#dfe5ee] bg-white p-2 text-[#475569] transition-colors hover:text-[#1f6feb] hover:border-[#1f6feb]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl border-t border-[#e1e7f0] px-4 py-5 text-center md:px-6">
        <p className="text-sm text-[#64748b]">
          © {new Date().getFullYear()} DevPortfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
