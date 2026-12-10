"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { Shield, Check, X } from "lucide-react";

const users = [
  { name:"Administración KineFlow", email:"admin@kineflow.cl", role:"Administrador", status:"Activo" },
  { name:"Dra. Camila Rojas", email:"camila@kineflow.cl", role:"Kinesiólogo", status:"Activo" },
  { name:"Klgo. Matías Fuentes", email:"matias@kineflow.cl", role:"Kinesiólogo", status:"Activo" },
  { name:"Dra. Valentina Ortiz", email:"valentina@kineflow.cl", role:"Kinesiólogo", status:"Activo" },
  { name:"Recepción KineFlow", email:"recepcion@kineflow.cl", role:"Recepción", status:"Activo" },
];

const perms = [
  { feature:"Ver agenda completa", admin:true, kine:true, recep:true, pac:false },
  { feature:"Gestionar citas", admin:true, kine:true, recep:true, pac:false },
  { feature:"Ver datos de contacto pacientes", admin:true, kine:true, recep:true, pac:false },
  { feature:"Acceder a fichas clínicas", admin:true, kine:true, recep:false, pac:false },
  { feature:"Registrar evoluciones clínicas", admin:true, kine:true, recep:false, pac:false },
  { feature:"Registrar pagos", admin:true, kine:false, recep:true, pac:false },
  { feature:"Gestionar inventario", admin:true, kine:false, recep:true, pac:false },
  { feature:"Configurar servicios y precios", admin:true, kine:false, recep:false, pac:false },
  { feature:"Gestionar usuarios y permisos", admin:true, kine:false, recep:false, pac:false },
  { feature:"Ver reportes financieros", admin:true, kine:false, recep:false, pac:false },
  { feature:"Reservar hora en línea", admin:true, kine:true, recep:true, pac:true },
  { feature:"Ver sus propias citas", admin:false, kine:false, recep:false, pac:true },
];

function Dot({ok}:{ok:boolean}){ return ok ? <Check size={16} className="text-emerald-600 mx-auto"/> : <X size={16} className="text-slate-300 mx-auto"/>; }

export default function UsuariosPage(){
  return (
    <PanelShell title="Usuarios y permisos" subtitle="Control de acceso basado en roles. Los permisos se validan en backend (a implementar).">
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4"><Shield size={18} className="text-azul"/><h2 className="text-base font-bold text-petroleo">Usuarios</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-muted border-b border-border"><th className="py-3 pr-3 font-medium">Nombre</th><th className="py-3 pr-3 font-medium">Rol</th><th className="py-3 font-medium">Estado</th></tr></thead>
              <tbody>
                {users.map(u=>(
                  <tr key={u.email} className="border-b border-border/60 last:border-0">
                    <td className="py-3 pr-3"><p className="font-medium text-petroleo">{u.name}</p><p className="text-xs text-muted">{u.email}</p></td>
                    <td className="py-3 pr-3 text-muted">{u.role}</td>
                    <td className="py-3"><span className="badge bg-emerald-50 text-emerald-700">{u.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-bold text-petroleo mb-1">Matriz de permisos</h2>
          <p className="text-xs text-muted mb-4">Definición base. Se aplicará en API/middleware (no solo UI).</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-xs text-muted border-b border-border"><th className="py-2 pr-3 text-left font-medium">Funcionalidad</th><th className="py-2 px-2 font-medium">Admin</th><th className="py-2 px-2 font-medium">Kine</th><th className="py-2 px-2 font-medium">Recep.</th><th className="py-2 px-2 font-medium">Paciente</th></tr></thead>
              <tbody>
                {perms.map(p=>(
                  <tr key={p.feature} className="border-b border-border/60 last:border-0">
                    <td className="py-2.5 pr-3 text-petroleo">{p.feature}</td>
                    <td className="py-2.5 px-2"><Dot ok={p.admin}/></td>
                    <td className="py-2.5 px-2"><Dot ok={p.kine}/></td>
                    <td className="py-2.5 px-2"><Dot ok={p.recep}/></td>
                    <td className="py-2.5 px-2"><Dot ok={p.pac}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}
