"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Activity } from "lucide-react";
import { brand } from "@/lib/utils";

const links = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#profesionales", label: "Profesionales" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-petroleo">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-azul text-white">
            <Activity size={20} />
          </span>
          <span className="text-xl font-extrabold tracking-tight">{brand.name}</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted transition hover:text-petroleo">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-semibold text-petroleo hover:text-azul">Ingresar</Link>
          <Link href="/reservar" className="btn-primary">Reservar hora</Link>
        </div>
        <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-petroleo md:hidden" aria-label="Abrir menú" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="bg-white md:hidden shadow-soft">
          <nav className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-bg hover:text-petroleo">
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 pt-4">
              <Link href="/login" className="btn-secondary w-full" onClick={() => setOpen(false)}>Ingresar</Link>
              <Link href="/reservar" className="btn-primary w-full" onClick={() => setOpen(false)}>Reservar hora</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
