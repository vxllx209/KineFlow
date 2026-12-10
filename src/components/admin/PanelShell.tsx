"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Activity, LayoutDashboard, CalendarDays, Users, FileHeart, CreditCard, Package, Stethoscope, BriefcaseMedical, BarChart3, Shield, Settings, LogOut, Menu, X, Bell, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/panel", label: "Dashboard", icon: LayoutDashboard },
  { href: "/panel/calendario", label: "Calendario", icon: CalendarDays },
  { href: "/panel/pacientes", label: "Pacientes", icon: Users },
  { href: "/panel/fichas", label: "Fichas clínicas", icon: FileHeart },
  { href: "/panel/pagos", label: "Pagos y boletas", icon: CreditCard },
  { href: "/panel/inventario", label: "Inventario", icon: Package },
  { href: "/panel/profesionales", label: "Profesionales", icon: Stethoscope },
  { href: "/panel/servicios", label: "Servicios", icon: BriefcaseMedical },
  { href: "/panel/reportes", label: "Reportes", icon: BarChart3 },
  { href: "/panel/usuarios", label: "Usuarios y permisos", icon: Shield },
  { href: "/panel/configuracion", label: "Configuración", icon: Settings },
];

type User = { name:string; role:string; email:string };
export function PanelShell({ children, title, subtitle, actions }: { children: React.ReactNode; title: string; subtitle?: string; actions?: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const raw = localStorage.getItem("kf_user");
    if (!raw) { router.push("/login"); return; }
    try { setUser(JSON.parse(raw)); } catch { router.push("/login"); }
  }, [router]);

  function logout(){ localStorage.removeItem("kf_user"); router.push("/login"); }

  const initials = user?.name ? user.name.split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("") : "KF";

  return (
    <div className="min-h-screen bg-bg text-text flex">
      {/* Sidebar */}
      <aside className={cn("fixed inset-y-0 left-0 z-40 w-72 bg-petroleo text-white flex flex-col border-r border-white/10 transition-transform lg:translate-x-0 lg:static", open?"translate-x-0":"-translate-x-full")}>
        <div className="flex h-16 items-center justify-between px-5 border-b border-white/10">
          <Link href="/panel" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15"><Activity size={20} /></span>
            <span className="text-lg font-extrabold tracking-tight">KineFlow</span>
          </Link>
          <button className="lg:hidden text-white/70 hover:text-white" onClick={()=>setOpen(false)} aria-label="Cerrar menú"><X size={20}/></button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {nav.map((item) => {
            const active = item.href === "/panel" ? path === "/panel" : path.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={()=>setOpen(false)}
                className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", active?"bg-white/15 text-white":"text-white/70 hover:bg-white/5 hover:text-white")}>
                <Icon size={18} className={cn(active?"text-turquesa":"text-white/60")} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-turquesa/30 text-sm font-bold text-white">{initials}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user?.name || "Usuario"}</p>
              <p className="text-xs text-white/60 truncate">{user?.role || "?"}</p>
            </div>
            <button onClick={logout} className="text-white/60 hover:text-white" title="Cerrar sesión"><LogOut size={17}/></button>
          </div>
        </div>
      </aside>
      {open && <button className="fixed inset-0 z-30 bg-black/30 lg:hidden" aria-label="Cerrar" onClick={()=>setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-border flex items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-petroleo" onClick={()=>setOpen(true)} aria-label="Abrir menú"><Menu size={20}/></button>
            <div className="hidden md:flex items-center gap-2 rounded-xl border border-border bg-bg px-3 py-2 text-sm text-muted w-72">
              <Search size={16} /><span>Buscar paciente, cita...</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>America/Santiago</span>
            <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted hover:text-petroleo" aria-label="Notificaciones">
              <Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-azul/10 text-azul text-xs font-bold">{initials}</div>
              <ChevronDown size={14} className="text-muted" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-petroleo">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}



