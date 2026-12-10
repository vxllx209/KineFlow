"use client";
import { useEffect, useMemo, useState } from "react";
import { getBookings, type StoredBooking } from "@/lib/storage";
import { PanelShell } from "@/components/admin/PanelShell";
import { appointments as seed, professionals } from "@/data/mock";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Plus, X, Calendar as CalIcon, Clock, MapPin, User } from "lucide-react";
import type { Appointment, AppointmentStatus } from "@/types";

const statusMeta: Record<AppointmentStatus,{l:string;c:string;dot:string}> = {
  reservada:{l:"Reservada",c:"bg-sky-50 text-sky-700 border-sky-100",dot:"bg-sky-500"},
  confirmada:{l:"Confirmada",c:"bg-emerald-50 text-emerald-700 border-emerald-100",dot:"bg-emerald-500"},
  asistio:{l:"Asistió",c:"bg-slate-100 text-slate-700 border-slate-200",dot:"bg-slate-500"},
  no_asistio:{l:"No asistió",c:"bg-amber-50 text-amber-700 border-amber-100",dot:"bg-amber-500"},
  cancelada:{l:"Cancelada",c:"bg-rose-50 text-rose-700 border-rose-100",dot:"bg-rose-400"},
  reagendada:{l:"Reagendada",c:"bg-violet-50 text-violet-700 border-violet-100",dot:"bg-violet-500"},
};

const hours=["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30"];
function weekOf(iso:string){ const d=new Date(iso+"T00:00:00"); const day=d.getDay(); const diff=(day===0?-6:1-day); const mon=new Date(d); mon.setDate(d.getDate()+diff); return Array.from({length:7},(_,i)=>{const x=new Date(mon); x.setDate(mon.getDate()+i); return x.toISOString().slice(0,10);}); }
function fmtDay(iso:string){ return new Date(iso+"T00:00:00").toLocaleDateString("es-CL",{weekday:"short", day:"2-digit"}); }
function fmtLong(iso:string){ return new Date(iso+"T00:00:00").toLocaleDateString("es-CL",{weekday:"long", day:"numeric", month:"long", year:"numeric"}); }

export default function CalendarioPage(){
  const [items,setItems]=useState<Appointment[]>(seed);
  const [view,setView]=useState<"dia"|"semana"|"mes">("semana");
  const [cursor,setCursor]=useState("2026-12-09");
  const [prof,setProf]=useState("all");
  const [resource,setResource]=useState("all");
  const [selected,setSelected]=useState<Appointment|null>(null);
  const [showNew,setShowNew]=useState(false);
  const [localBookings,setLocalBookings]=useState<StoredBooking[]>([]);
  useEffect(()=>{ setLocalBookings(getBookings()); },[]);
  const [form,setForm]=useState<{patientName:string;serviceName:string;professionalId:string;date:string;time:string;durationMin:number;modality:"Presencial"|"Domicilio"|"Online";resource:string;status:AppointmentStatus}>({patientName:"",serviceName:"Kinesiología traumatológica",professionalId:"p1",date:"2026-12-09",time:"09:00",durationMin:45,modality:"Presencial",resource:"Box 1",status:"reservada"});

  const week=useMemo(()=>weekOf(cursor),[cursor]);
  const filtered = items.filter(a=>(prof==="all"||a.professionalId===prof) && (resource==="all"||a.resource===resource));

  function move(dir:number){
    const d=new Date(cursor+"T00:00:00");
    d.setDate(d.getDate() + (view==="mes"? dir*30 : view==="semana"? dir*7 : dir));
    setCursor(d.toISOString().slice(0,10));
  }
  function updateStatus(id:string,status:AppointmentStatus){
    setItems(prev=>prev.map(a=>a.id===id?{...a,status}:a));
    setSelected(s=>s&&s.id===id?{...s,status}:s);
  }
  function addAppointment(e:React.FormEvent){
    e.preventDefault();
    const id="a"+(items.length+100);
    const na:Appointment={id, date:form.date, time:form.time, durationMin:form.durationMin, patientId:"new", patientName:form.patientName, professionalId:form.professionalId, serviceId:"s1", serviceName:form.serviceName, modality:form.modality, status:form.status, resource:form.resource};
    setItems(p=>[...p,na]); setShowNew(false); setForm({...form, patientName:""});
  }

  const dayItems = filtered.filter(a=>a.date===cursor).sort((a,b)=>a.time.localeCompare(b.time));

  return (
    <PanelShell title="Calendario" subtitle="Gestiona citas, disponibilidad y recursos. Zona horaria: America/Santiago."
      actions={<button className="btn-primary" onClick={()=>setShowNew(true)}><Plus size={16}/>Nueva cita</button>}>
      <div className="card p-4 sm:p-5 mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <button className="btn-secondary !px-3" onClick={()=>move(-1)}><ChevronLeft size={16}/></button>
          <button className="btn-secondary" onClick={()=>setCursor("2026-12-09")}>Hoy</button>
          <button className="btn-secondary !px-3" onClick={()=>move(1)}><ChevronRight size={16}/></button>
          <p className="ml-2 text-sm font-semibold text-petroleo capitalize">{fmtLong(cursor)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select className="input !w-auto" value={prof} onChange={e=>setProf(e.target.value)}>
            <option value="all">Todos los profesionales</option>
            {professionals.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select className="input !w-auto" value={resource} onChange={e=>setResource(e.target.value)}>
            <option value="all">Todos los recursos</option>
            {["Box 1","Box 2","Box 3","Domicilio","Online"].map(r=><option key={r} value={r}>{r}</option>)}
          </select>
          <div className="flex rounded-xl border border-border overflow-hidden">
            {(["dia","semana","mes"] as const).map(v=>(
              <button key={v} onClick={()=>setView(v)} className={cn("px-3 py-2 text-sm font-medium capitalize", view===v?"bg-azul text-white":"bg-white text-muted hover:text-petroleo")}>{v}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="card p-4 sm:p-5 overflow-x-auto">
          {view==="semana" && (
            <div className="min-w-[760px]">
              <div className="grid grid-cols-[72px_repeat(7,1fr)] border-b border-border">
                <div className="p-2 text-xs text-muted">Hora</div>
                {week.map(d=>(
                  <button key={d} onClick={()=>{setCursor(d); setView("dia");}} className={cn("p-2 text-center text-xs font-medium capitalize border-l border-border hover:bg-bg", d===cursor && "bg-azul/5 text-azul")}>
                    {fmtDay(d)} {d==="2026-12-09"&&<span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-azul align-middle"/>}
                  </button>
                ))}
              </div>
              {hours.map(h=>(
                <div key={h} className="grid grid-cols-[72px_repeat(7,1fr)] border-b border-border/60 min-h-[52px]">
                  <div className="p-2 text-xs text-muted border-r border-border/0">{h}</div>
                  {week.map(d=>{
                    const cell = filtered.filter(a=>a.date===d && a.time===h);
                    return (
                      <div key={d+h} className="border-l border-border/60 p-1 min-h-[52px]">
                        {cell.map(a=>(
                          <button key={a.id} onClick={()=>setSelected(a)} className={cn("w-full text-left rounded-lg border px-2 py-1.5 mb-1 text-[11px] leading-tight", statusMeta[a.status].c)}>
                            <p className="font-semibold truncate">{a.patientName}</p>
                            <p className="truncate opacity-80">{a.serviceName.split(" ").slice(0,2).join(" ")}</p>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {view==="dia" && (
            <div>
              <p className="text-sm font-semibold text-petroleo mb-4 capitalize">{fmtLong(cursor)}</p>
              <div className="space-y-2">
                {hours.map(h=>{
                  const cell = dayItems.filter(a=>a.time===h);
                  return (
                    <div key={h} className="grid grid-cols-[72px_1fr] gap-3 min-h-[44px]">
                      <div className="text-xs text-muted pt-2">{h}</div>
                      <div className="border-l border-border pl-3 min-h-[44px]">
                        {cell.length===0 ? <div className="h-full border border-dashed border-border/70 rounded-lg" /> :
                          cell.map(a=>(
                            <button key={a.id} onClick={()=>setSelected(a)} className={cn("w-full text-left rounded-xl border px-3 py-2 mb-2 flex items-center justify-between gap-3", statusMeta[a.status].c)}>
                              <div>
                                <p className="text-sm font-semibold">{a.patientName}</p>
                                <p className="text-xs opacity-80">{a.serviceName} ? {a.resource} ? {a.modality}</p>
                              </div>
                              <span className="text-xs font-medium">{a.durationMin} min</span>
                            </button>
                          ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view==="mes" && (
            <div>
              <p className="text-sm font-semibold text-petroleo mb-4">Diciembre 2026 (vista resumida)</p>
              <div className="grid grid-cols-7 gap-2">
                {["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(d=><div key={d} className="text-xs text-muted text-center py-2">{d}</div>)}
                {Array.from({length:2}).map((_,i)=><div key={"e"+i} />)}
                {Array.from({length:31},(_,i)=>{ const day=i+1; const iso=`2026-12-${String(day).padStart(2,"0")}`; const count=filtered.filter(a=>a.date===iso).length; const isSel=iso===cursor;
                  return <button key={iso} onClick={()=>{setCursor(iso); setView("dia");}} className={cn("rounded-xl border p-2 min-h-[84px] text-left hover:border-azul/40 transition", isSel?"border-azul bg-azul/5":"border-border bg-white")}>
                    <span className={cn("text-sm font-medium", isSel?"text-azul":"text-petroleo")}>{day}</span>
                    {count>0 && <div className="mt-2"><span className="inline-flex items-center rounded-full bg-azul/10 px-2 py-0.5 text-[10px] font-semibold text-azul">{count} cita{count>1?"s":""}</span></div>}
                  </button>;
                })}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-bold text-petroleo">Detalle de cita</h3>
            {!selected ? <p className="mt-3 text-sm text-muted">Selecciona una cita para ver el detalle y cambiar su estado.</p> : (
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2"><User size={15} className="text-azul"/><span className="font-medium text-petroleo">{selected.patientName}</span></div>
                <div className="flex items-center gap-2 text-muted"><CalIcon size={15} className="text-azul"/><span className="capitalize">{fmtLong(selected.date)}</span></div>
                <div className="flex items-center gap-2 text-muted"><Clock size={15} className="text-azul"/><span>{selected.time} hrs ? {selected.durationMin} min</span></div>
                <div className="flex items-center gap-2 text-muted"><MapPin size={15} className="text-azul"/><span>{selected.resource} ? {selected.modality}</span></div>
                <p className="text-muted"><span className="text-petroleo font-medium">Servicio:</span> {selected.serviceName}</p>
                <div>
                  <p className="text-xs text-muted mb-1.5">Estado</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(statusMeta) as AppointmentStatus[]).map(s=>(
                      <button key={s} onClick={()=>updateStatus(selected.id,s)} className={cn("px-2.5 py-1 rounded-full text-[11px] font-semibold border transition", selected.status===s?statusMeta[s].c:"bg-white border-border text-muted hover:border-azul/30")}>{statusMeta[s].l}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-bold text-petroleo">Leyenda</h3>
            <div className="mt-3 space-y-2">
              {(Object.keys(statusMeta) as AppointmentStatus[]).map(s=>(
                <div key={s} className="flex items-center gap-2 text-xs text-muted"><span className={cn("h-2.5 w-2.5 rounded-full", statusMeta[s].dot)}/>{statusMeta[s].l}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-petroleo/30 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg card p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-petroleo">Nueva cita</h3>
              <button onClick={()=>setShowNew(false)} className="text-muted hover:text-petroleo"><X size={20}/></button>
            </div>
            <form onSubmit={addAppointment} className="space-y-4">
              <div><label className="label">Paciente</label><input className="input" required value={form.patientName} onChange={e=>setForm({...form,patientName:e.target.value})} placeholder="Nombre del paciente"/></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Fecha</label><input type="date" className="input" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
                <div><label className="label">Hora</label><input type="time" className="input" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></div>
              </div>
              <div><label className="label">Servicio</label><select className="input" value={form.serviceName} onChange={e=>setForm({...form,serviceName:e.target.value})}>{["Kinesiología traumatológica","Rehabilitación deportiva","Kinesiología musculoesquelética","Rehabilitación postoperatoria","Kinesiología respiratoria","Atención domiciliaria"].map(s=><option key={s}>{s}</option>)}</select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Profesional</label><select className="input" value={form.professionalId} onChange={e=>setForm({...form,professionalId:e.target.value})}>{professionals.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
                <div><label className="label">Recurso</label><select className="input" value={form.resource} onChange={e=>setForm({...form,resource:e.target.value})}>{["Box 1","Box 2","Box 3","Domicilio","Online"].map(r=><option key={r}>{r}</option>)}</select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Modalidad</label><select className="input" value={form.modality} onChange={e=>setForm({...form,modality:e.target.value as "Presencial"|"Domicilio"|"Online"})}><option>Presencial</option><option>Domicilio</option><option>Online</option></select></div>
                <div><label className="label">Duración (min)</label><input type="number" className="input" value={form.durationMin} onChange={e=>setForm({...form,durationMin:Number(e.target.value)})}/></div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn-secondary" onClick={()=>setShowNew(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Guardar cita</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="mt-6 card p-5">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h3 className="text-sm font-bold text-petroleo">Reservas guardadas desde la web (este navegador)</h3>
          <span className="text-xs text-muted">Demo localStorage</span>
        </div>
        {localBookings.length===0 ? (
          <p className="text-sm text-muted">Aún no hay reservas guardadas. Crea una desde <a className="text-azul font-medium" href="/reservar">/reservar</a> y aparecerá aquí.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-muted border-b border-border">
                <th className="py-2 pr-3 font-medium">N°</th><th className="py-2 pr-3 font-medium">Paciente</th><th className="py-2 pr-3 font-medium">Servicio</th><th className="py-2 pr-3 font-medium">Profesional</th><th className="py-2 pr-3 font-medium">Fecha</th><th className="py-2 pr-3 font-medium">Hora</th><th className="py-2 font-medium">Estado</th>
              </tr></thead>
              <tbody>
                {localBookings.map(b=>(
                  <tr key={b.id} className="border-b border-border/60 last:border-0">
                    <td className="py-2 pr-3 font-medium text-petroleo">{b.id}</td>
                    <td className="py-2 pr-3 text-petroleo">{b.patientName}</td>
                    <td className="py-2 pr-3 text-muted">{b.serviceName}</td>
                    <td className="py-2 pr-3 text-muted">{b.professionalName}</td>
                    <td className="py-2 pr-3 text-muted">{b.date}</td>
                    <td className="py-2 pr-3 text-muted">{b.time}</td>
                    <td className="py-2"><span className="badge bg-amber-50 text-amber-700">{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PanelShell>
  );
}
