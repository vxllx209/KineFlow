"use client";
import { useState } from "react";
import { PanelShell } from "@/components/admin/PanelShell";
import { patients as seed } from "@/data/mock";
import { cn } from "@/lib/utils";
import { Search, Plus, Phone, Mail, Calendar, X } from "lucide-react";

const statusPill:Record<string,string>={activo:"bg-emerald-50 text-emerald-700",en_tratamiento:"bg-azul/10 text-azul",alta:"bg-slate-100 text-slate-600"};
const statusLabel:Record<string,string>={activo:"Activo",en_tratamiento:"En tratamiento",alta:"Alta"};

export default function PacientesPage(){
  const [q,setQ]=useState("");
  const [status,setStatus]=useState("all");
  const [items]=useState(seed);
  const [sel,setSel]=useState(seed[0]);
  const [openNew,setOpenNew]=useState(false);
  const filtered=items.filter(p=>(status==="all"||p.status===status) && (p.name.toLowerCase().includes(q.toLowerCase())||p.rut.includes(q)));
  return (
    <PanelShell title="Pacientes" subtitle="Registro y seguimiento de pacientes." actions={<button className="btn-primary" onClick={()=>setOpenNew(true)}><Plus size={16}/>Nuevo paciente</button>}>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="card p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="relative w-full sm:max-w-xs">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/>
              <input className="input pl-9" placeholder="Buscar por nombre o RUT" value={q} onChange={e=>setQ(e.target.value)} />
            </div>
            <select className="input !w-auto" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="all">Todos los estados</option>
              <option value="activo">Activo</option>
              <option value="en_tratamiento">En tratamiento</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-muted border-b border-border">
                <th className="py-3 pr-4 font-medium">Paciente</th><th className="py-3 pr-4 font-medium">RUT</th><th className="py-3 pr-4 font-medium">Contacto</th><th className="py-3 pr-4 font-medium">Previsión</th><th className="py-3 pr-4 font-medium">Estado</th>
              </tr></thead>
              <tbody>
                {filtered.map(p=>(
                  <tr key={p.id} onClick={()=>setSel(p)} className={cn("border-b border-border/60 last:border-0 cursor-pointer hover:bg-bg/60", sel?.id===p.id && "bg-azul/5")}>
                    <td className="py-3 pr-4 font-medium text-petroleo">{p.name}<div className="text-xs text-muted font-normal">última visita: {p.lastVisit}</div></td>
                    <td className="py-3 pr-4 text-muted whitespace-nowrap">{p.rut}</td>
                    <td className="py-3 pr-4 text-muted"><div>{p.phone}</div><div className="text-xs">{p.email}</div></td>
                    <td className="py-3 pr-4 text-muted">{p.prevision}</td>
                    <td className="py-3 pr-4"><span className={cn("badge", statusPill[p.status])}>{statusLabel[p.status]}</span></td>
                  </tr>
                ))}
                {filtered.length===0 && <tr><td colSpan={5} className="py-10 text-center text-muted">No se encontraron pacientes.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6 h-fit">
          {sel ? (<>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-azul/10 text-azul text-lg font-bold">{sel.name.split(" ").slice(0,2).map(w=>w[0]).join("")}</div>
              <div>
                <h3 className="text-lg font-bold text-petroleo">{sel.name}</h3>
                <span className={cn("badge mt-1", statusPill[sel.status])}>{statusLabel[sel.status]}</span>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">RUT</span><span className="text-petroleo font-medium">{sel.rut}</span></div>
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">Teléfono</span><span className="text-petroleo flex items-center gap-1.5"><Phone size={14} className="text-azul"/>{sel.phone}</span></div>
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">Correo</span><span className="text-petroleo flex items-center gap-1.5 break-all"><Mail size={14} className="text-azul shrink-0"/>{sel.email}</span></div>
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">Previsión</span><span className="text-petroleo">{sel.prevision}</span></div>
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">última visita</span><span className="text-petroleo">{sel.lastVisit}</span></div>
              <div className="flex gap-3"><span className="text-muted w-24 shrink-0">Próxima</span><span className="text-petroleo">{sel.nextVisit || "?"}</span></div>
            </dl>
            <div className="mt-6 pt-5">
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Accesos rápidos</p>
              <div className="flex flex-col gap-2">
                <a href="/panel/fichas" className="btn-secondary w-full justify-start"><Calendar size={15}/>Ver ficha clínica</a>
                <a href="/panel/calendario" className="btn-secondary w-full justify-start"><Calendar size={15}/>Agendar cita</a>
              </div>
            </div>
          </>) : <p className="text-sm text-muted">Selecciona un paciente.</p>}
        </div>
      </div>

      {openNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-petroleo/30 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg card p-6">
            <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-bold text-petroleo">Nuevo paciente</h3><button onClick={()=>setOpenNew(false)} className="text-muted hover:text-petroleo"><X size={20}/></button></div>
            <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); setOpenNew(false);}}>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Nombre completo</label><input className="input" required/></div>
                <div><label className="label">RUT</label><input className="input" required placeholder="12.345.678-9"/></div>
                <div><label className="label">Teléfono</label><input className="input"/></div>
                <div><label className="label">Correo</label><input type="email" className="input"/></div>
                <div><label className="label">Previsión</label><select className="input"><option>Fonasa</option><option>Isapre</option><option>Particular</option></select></div>
                <div><label className="label">Fecha nacimiento</label><input type="date" className="input"/></div>
              </div>
              <div className="flex justify-end gap-2 pt-2"><button type="button" className="btn-secondary" onClick={()=>setOpenNew(false)}>Cancelar</button><button type="submit" className="btn-primary">Guardar (demo)</button></div>
              <p className="text-xs text-muted">* En esta fase el guardado es demostrativo. La persistencia se conectará a PostgreSQL/Prisma.</p>
            </form>
          </div>
        </div>
      )}
    </PanelShell>
  );
}
