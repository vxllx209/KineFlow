import Link from "next/link";
import { Activity, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border border-border bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 text-petroleo">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-azul text-white"><Activity size={20} /></span>
            <span className="text-xl font-extrabold">{brand.name}</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted max-w-xs">{brand.tagline} Gestión clínica, agenda y pacientes en un solo lugar.</p>
          <div className="mt-5 flex gap-3 text-muted">
            <a className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:text-azul hover:border-azul/30" href="#" aria-label="Instagram"><span className="text-xs font-bold">IG</span></a>
            <a className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:text-azul hover:border-azul/30" href="#" aria-label="Facebook"><span className="text-xs font-bold">Fb</span></a>
            <a className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:text-azul hover:border-azul/30" href="#" aria-label="LinkedIn"><span className="text-xs font-bold">In</span></a>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-petroleo">Plataforma</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><a href="/#servicios" className="hover:text-azul">Servicios</a></li>
            <li><a href="/#profesionales" className="hover:text-azul">Profesionales</a></li>
            <li><a href="/reservar" className="hover:text-azul">Reservar hora</a></li>
            <li><Link href="/login" className="hover:text-azul">Acceso profesionales</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-petroleo">Institucional</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><a href="/#nosotros" className="hover:text-azul">Sobre nosotros</a></li>
            <li><a href="/#contacto" className="hover:text-azul">Contacto</a></li>
            <li><span className="text-muted/80">Política de privacidad</span></li>
            <li><span className="text-muted/80">Términos de uso</span></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-petroleo">Contacto</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-azul" /><span>{brand.address}</span></li>
            <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-azul" /><span>{brand.phone}</span></li>
            <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-azul" /><span>{brand.email}</span></li>
          </ul>
        </div>
      </div>
      <div className="pt-2">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</p>
          <p>Hecho con foco en la atención y el bienestar.</p>
        </div>
      </div>
    </footer>
  );
}
