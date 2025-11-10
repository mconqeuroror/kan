"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand/90 text-white backdrop-blur-md">
      <div 
        className="absolute bottom-0 left-0 z-0 h-0.5 bg-white transition-all duration-150 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />
      <nav className="container relative z-10 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center hover:opacity-90">
          <Image 
            src="/logo.svg" 
            alt="ECKER-KÁN & PARTNERS" 
            width={69} 
            height={69}
            className="h-16 w-auto"
          />
        </Link>
        <div className="hidden gap-6 text-sm md:flex">
          <Link href="#o-nas" className="relative transition-opacity hover:opacity-90 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            O nás
          </Link>
          <Link href="#sluzby" className="relative transition-opacity hover:opacity-90 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Služby
          </Link>
          <Link href="#klienti" className="relative transition-opacity hover:opacity-90 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Klienti
          </Link>
          <Link href="#kontakt" className="relative transition-opacity hover:opacity-90 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Kontakt
          </Link>
        </div>
        <div className="hidden md:block">
          <a
            href="#kontakt"
            className="rounded-full px-4 py-2 text-sm font-medium transition hover:bg-zinc-100"
            style={{ backgroundColor: '#ffffff', color: '#580c25' }}
          >
            Kontaktujte nás
          </a>
        </div>
        <button
          aria-label="Otvoriť menu"
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center rounded-md p-2 hover:opacity-90 md:hidden"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col items-center justify-center gap-1.5">
            <span className="block h-[2px] w-6 rounded bg-white" />
            <span className="block h-[2px] w-6 rounded bg-white" />
            <span className="block h-[2px] w-6 rounded bg-white" />
          </span>
        </button>
      </nav>
      {isOpen && (
        <div className="md:hidden">
          <div className="container pb-4">
            <div className="mt-2 grid gap-2 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
              <Link href="#o-nas" onClick={() => setIsOpen(false)} className="rounded-md px-3 py-2 hover:bg-white/10">O nás</Link>
              <Link href="#sluzby" onClick={() => setIsOpen(false)} className="rounded-md px-3 py-2 hover:bg-white/10">Služby</Link>
              <Link href="#klienti" onClick={() => setIsOpen(false)} className="rounded-md px-3 py-2 hover:bg-white/10">Klienti</Link>
              <Link href="#kontakt" onClick={() => setIsOpen(false)} className="rounded-md px-3 py-2 hover:bg-white/10">Kontakt</Link>
              <a
                href="#kontakt"
                onClick={() => setIsOpen(false)}
                className="mt-1 rounded-full bg-white px-4 py-2 text-center text-sm font-medium"
                style={{ color: '#580c25' }}
              >
                Kontaktujte nás
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


