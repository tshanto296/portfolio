"use client";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "contact"];
      sections.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top >= 0 && top < window.innerHeight / 2) {
            setActive(sec);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { id: "home", name: "Home" },
    { id: "about", name: "About" },
    { id: "projects", name: "Projects" },
    { id: "contact", name: "Contact" },
  ];

  return (
    <div className="fixed top-0 left-0 h-full w-56 bg-[#f3cbd6] border-r border-gray-300 p-8 flex flex-col justify-between">
      <h1 className="text-2xl font-serif font-bold tracking-wide text-black">
        Tanya Shanto
      </h1>
      <nav className="mt-12 flex flex-col space-y-6 text-lg font-serif">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`transition-colors duration-300 ${
              active === link.id
                ? "text-black font-bold"
                : "text-gray-700 hover:text-black"
            }`}
          >
            {link.name}
          </a>
        ))}
      </nav>
      <p className="text-sm text-gray-600 font-sans mt-auto">© 2025</p>
    </div>
  );
}
