import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Globe2 } from "lucide-react";

import { navItems } from "./navData";
import Button from "../../ui/Button/Button";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const handleMenuToggle = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0b0b0b]">
      <div className="flex h-20.5 w-full items-center justify-between px-8">

        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center">
            <span className="text-3xl">☁️</span>
          </div>

          <span className="text-xl font-bold text-white">
            Vibe
          </span>
        </Link>

        <nav className="hidden items-center gap-12 lg:flex">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
            >
              {item.dropdown ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleMenuToggle(item.label)}
                    className="flex items-center gap-2 text-[17px] font-semibold text-white transition hover:text-gray-300"
                  >
                    {item.label}

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        openMenu === item.label
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  {openMenu === item.label && (
                    <div className="absolute left-1/2 top-full mt-6 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#1d1d1d]/95 p-2 shadow-2xl backdrop-blur-xl">

                      {item.items.map((subItem) => (
                        <NavLink
                          key={subItem.path}
                          to={subItem.path}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
                        >
                          {subItem.label}
                        </NavLink>
                      ))}

                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.path}
                  className="text-[17px] font-semibold text-white transition hover:text-gray-300"
                >
                  {item.label}
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-6">

          <button className="flex items-center gap-2 text-white">
            <Globe2 size={19} />
            <span className="text-[16px] font-medium">
              EN
            </span>
          </button>

          <Link to="/signup">
            <Button className="rounded-xl bg-[#ffd08f] px-7 py-3 text-black hover:bg-[#ffc477]">
              Get Started
            </Button>
          </Link>

        </div>

      </div>
    </header>
  );
};

export default Navbar;