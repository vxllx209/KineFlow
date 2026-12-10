"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { professionals } from "@/data/mock";
import { Plus, Mail, Clock, Shield } from "lucide-react";

export default function ProfesionalesPage(){
  return (
    <PanelShell title="Profesionales" subtitle="Equipo clínico, especialidades y disponibilidad." actions={<button className="btn-primary"><Plus size={16}/>Nuevo profesional</button>}>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {professionals.map(p=>(
          <div key={p.id} className="card p-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-white font-bold" style={{backgroundColor:p.color}}>{p.initials}</div>
              <div>
                <h3 className="font-bold text-petroleo">{p.name}</h3>
                <p className="text-sm text-azul">{p.specialty}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">{p.bio}</p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <div className="flex items-center gap-2"><Clock size={15} className="text-turquesa"/>{p.availability}</div>
              <div className="flex items-center gap-2"><Mail size={15} className="text-turquesa"/>{p.name.toLowerCase().split(" ")[1]}@kineflow.cl</div>
              <div className="flex items-center gap-2"><Shield size={15} className="text-turquesa"/>Rol: Kinesiólogo (acceso clínico)</div>
            </div>
            <div className="mt-5 pt-4 flex gap-2">
              <button className="btn-secondary flex-1">Editar</button>
              <a href="/panel/calendario" className="btn-ghost">Ver agenda</a>
            </div>
          </div>
        ))}
        <div className="card p-6 border-dashed flex flex-col items-center justify-center text-center min-h-[260px]">
          <div className="h-12 w-12 rounded-2xl bg-bg flex items-center justify-center text-muted mb-3"><Plus size={22}/></div>
          <p className="font-semibold text-petroleo">Agregar profesional</p>
          <p className="text-sm text-muted mt-1">Crea un perfil, asigna rol y configura su disponibilidad.</p>
        </div>
      </div>
    </PanelShell>
  );
}
