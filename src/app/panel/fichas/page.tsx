"use client";
import { useState } from "react";
import { PanelShell } from "@/components/admin/PanelShell";
import { patients } from "@/data/mock";
import { cn } from "@/lib/utils";
import { FileHeart, Lock, Plus, Search, ShieldAlert, Paperclip } from "lucide-react";

const notes = [
  {id:"n1", date:"2026-12-08", prof:"Dra. Camila Rojas", text:"Paciente refiere dolor lumbar 5/10. Se realiza evaluación de movilidad y se indica ejercicio terapéutico de estabilización lumbar. Buena tolerancia."},
  {id:"n2", date:"2026-12-01", prof:"Dra. Camila Rojas", text:"Progreso favorable. Aumenta rango de flexión lumbar. Se avanza en fortalecimiento de core y educación postural."},
  {id:"n3", date:"2026-11-24", prof:"Dra. Camila Rojas", text:"Evaluación inicial. Lumbalgia mecúnica. Se define plan de 8 sesiones con objetivo de retorno a actividad deportiva."},
];

export default function FichasPage(){
  const [q,setQ]=useState("");
  const [selected,setSelected]=useState(patients[0]);
  const [tab,setTab]=useState<"resumen"|"evolucion"|"plan"|"adjuntos">("resumen");
  const list=patients.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <PanelShell title="Fichas clínicas" subtitle="Registro clínico protegido. Acceso restringido por rol (solo kinesiólogo/admin).">
      <div className="mb-4 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <ShieldAlert size={18} className="mt-0.5 shrink-0"/>
        <p><span className="font-semibold">Información sensible:</span> las fichas clínicas contienen antecedentes de salud. Su acceso queda limitado al profesional tratante y administración autorizada. Recepción no tiene acceso a este módulo.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
        <div className="card p-4">
          <div className="relative mb-3">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/>
            <input className="input pl-9" placeholder="Buscar paciente" value={q} onChange={e=>setQ(e.target.value)}/>
          </div>
          <ul className="space-y-1">
            {list.map(p=>(
              <li key={p.id}>
                <button onClick={()=>setSelected(p)} className={cn("w-full text-left rounded-xl px-3 py-2.5 transition", selected.id===p.id?"bg-azul/10 text-azul":"hover:bg-bg text-petroleo")}>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted">{p.rut}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turquesa/10 text-turquesa"><FileHeart size={22}/></div>
              <div>
                <h2 className="text-xl font-bold text-petroleo">{selected.name}</h2>
                <p className="text-sm text-muted">{selected.rut} ? {selected.prevision} ? {selected.status === "en_tratamiento" ? "En tratamiento" : selected.status === "alta" ? "Alta" : "Activo"}</p>
              </div>
            </div>
            <button className="btn-primary"><Plus size={16}/>Nueva evolución</button>
          </div>

          <div className="mt-6 flex gap-1 border-b border-border overflow-x-auto">
            {[["resumen","Resumen"],["evolucion","Evolución por sesión"],["plan","Plan de tratamiento"],["adjuntos","Adjuntos"]].map(([k,l])=>(
              <button key={k} onClick={()=>setTab(k as "resumen"|"evolucion"|"plan"|"adjuntos")} className={cn("px-4 py-2.5 text-sm font-medium border-b-2 -mb-px whitespace-nowrap", tab===k?"border-azul text-azul":"border-transparent text-muted hover:text-petroleo")}>{l}</button>
            ))}
          </div>

          <div className="mt-6">
            {tab==="resumen" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoBlock label="Motivo de consulta" value="Dolor lumbar mecúnico de 3 semanas de evolución, asociado a trabajo sedentario."/>
                <InfoBlock label="Diagnóstico kinesiológico" value="Lumbalgia mecúnica inespecífica. Disfunción de control motor lumbar."/>
                <InfoBlock label="Antecedentes relevantes" value="Hipertensión controlada. Sin cirugías previas. Práctica de running recreativo."/>
                <InfoBlock label="Objetivo terapéutico" value="Disminuir dolor a ? 2/10, recuperar movilidad y retornar a running en 8 semanas."/>
                <InfoBlock label="Alergias / alertas" value="Sin alergias conocidas."/>
                <InfoBlock label="Consentimiento informado" value="Firmado el 2026-11-24 (registro digital)." />
              </div>
            )}
            {tab==="evolucion" && (
              <div className="space-y-4">
                {notes.map(n=>(
                  <div key={n.id} className="rounded-2xl border border-border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-petroleo">{n.date} ? {n.prof}</p>
                      <span className="text-xs text-muted inline-flex items-center gap-1"><Lock size={12}/>Registro clínico</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">{n.text}</p>
                  </div>
                ))}
              </div>
            )}
            {tab==="plan" && (
              <div className="rounded-2xl border border-border p-5">
                <h3 className="font-semibold text-petroleo">Plan de tratamiento (8 sesiones)</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {["Fase 1 (1-2): control de dolor, educación postural, movilidad suave.","Fase 2 (3-5): fortalecimiento core/glúteo medio, control motor.","Fase 3 (6-8): reintegro funcional, carrera progresiva, prevención de recaída."].map((t,i)=>(
                    <li key={i} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-azul/10 text-azul text-xs font-bold">{i+1}</span><span>{t}</span></li>
                  ))}
                </ul>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-bg p-3 text-center"><p className="text-lg font-bold text-petroleo">3/8</p><p className="text-xs text-muted">Sesiones realizadas</p></div>
                  <div className="rounded-xl bg-bg p-3 text-center"><p className="text-lg font-bold text-azul">5/10</p><p className="text-xs text-muted">Dolor inicial</p></div>
                  <div className="rounded-xl bg-bg p-3 text-center"><p className="text-lg font-bold text-emerald-600">2/10</p><p className="text-xs text-muted">Dolor actual</p></div>
                </div>
              </div>
            )}
            {tab==="adjuntos" && (
              <div className="rounded-2xl border border-dashed border-border p-8 text-center text-muted">
                <Paperclip size={24} className="mx-auto mb-2 text-muted/60"/>
                <p className="text-sm font-medium text-petroleo">Sin adjuntos</p>
                <p className="text-sm mt-1">Aquí se almacenarán órdenes médicas, informes e imágenes (PDF/JPG). Carga disponible al conectar almacenamiento seguro.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </PanelShell>
  );
}

function InfoBlock({label,value}:{label:string;value:string}){
  return <div className="rounded-2xl bg-bg border border-border p-4"><p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p><p className="mt-2 text-sm leading-6 text-petroleo">{value}</p></div>;
}
