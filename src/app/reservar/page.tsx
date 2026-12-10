"use client";
import { Suspense } from "react";
import { useMemo, useState } from "react";
import { saveBooking, type StoredBooking } from "@/lib/storage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { services, professionals } from "@/data/mock";
import { formatCLP, cn } from "@/lib/utils";
import { Check, ChevronLeft, ChevronRight, Calendar, Clock, User, CreditCard, ShieldCheck, Info } from "lucide-react";

type Step = 1|2|3|4|5;
const steps = ["Servicio","Profesional","Fecha y hora","Tus datos","Confirmación"];

function getNextDays(n:number){
  const out:{iso:string; label:string; day:string; num:string}[]=[];
  const base=new Date("2026-12-09T00:00:00");
  for(let i=0;i<n;i++){const d=new Date(base); d.setDate(base.getDate()+i);
    const iso=d.toISOString().slice(0,10);
    out.push({iso, label:d.toLocaleDateString("es-CL",{weekday:"long"}), day:d.toLocaleDateString("es-CL",{weekday:"short"}), num:d.toLocaleDateString("es-CL",{day:"2-digit",month:"short"})});
  } return out;
}
const allSlots=["08:30","09:30","10:30","11:30","12:00","15:00","16:00","17:00","18:00"];
const takenByKey:Record<string,string[]> = {
  "2026-12-09|p1":["08:30","09:30","16:00"],
  "2026-12-09|p2":["10:30"],
  "2026-12-09|p3":["12:00"],
  "2026-12-10|p1":["09:00"],
};

function ReservarInner(){
  const sp = useSearchParams();
  const [step,setStep]=useState<Step>(1);
  const [serviceId,setServiceId]=useState(sp.get("servicio")||"");
  const [professionalId,setProfessionalId]=useState(sp.get("profesional")||"");
  const [modality,setModality]=useState<"Presencial"|"Domicilio"|"Online">("Presencial");
  const [date,setDate]=useState("2026-12-09");
  const [time,setTime]=useState("");
  const [payMode,setPayMode]=useState<"abono"|"total"|"presencial">("abono");
  const [agree,setAgree]=useState(false);
  const [done,setDone]=useState(false);
  const [lastId,setLastId]=useState("");
  const [form,setForm]=useState({nombre:"",rut:"",telefono:"",email:"",prevision:"Fonasa",motivo:""});
  const [errors,setErrors]=useState<Record<string,string>>({});

  const service = services.find(s=>s.id===serviceId);
  const professional = professionals.find(p=>p.id===professionalId);
  const days = useMemo(()=>getNextDays(10),[]);

  const slots = useMemo(()=>{
    const taken = takenByKey[`${date}|${professionalId}`] || [];
    return allSlots.map(t=>({t, free: !taken.includes(t)}));
  },[date,professionalId]);

  function isStep4Ready(){
    return form.nombre.trim().length>=3
      && /^[0-9.\-kK]{8,12}$/.test(form.rut.trim())
      && /^\+?[0-9\s]{8,15}$/.test(form.telefono.trim())
      && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      && form.motivo.trim().length>=5;
  }
  function canNext(){
    if(step===1) return !!serviceId;
    if(step===2) return !!professionalId && !!modality;
    if(step===3) return !!date && !!time;
    if(step===4) return isStep4Ready();
    if(step===5) return agree;
    return false;
  }
  function validate(){
    const e:Record<string,string>={};
    if(form.nombre.trim().length<3) e.nombre="Ingresa tu nombre completo.";
    if(!/^[0-9.\-kK]{8,12}$/.test(form.rut.trim())) e.rut="Ingresa un RUT válido.";
    if(!/^\+?[0-9\s]{8,15}$/.test(form.telefono.trim())) e.telefono="Ingresa un teléfono válido.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email="Ingresa un correo válido.";
    if(form.motivo.trim().length<5) e.motivo="Cuéntanos brevemente el motivo de consulta.";
    setErrors(e); return Object.keys(e).length===0;
  }
  function next(){ if(step===4){ if(!validate()) return; } if(step<5) setStep((s)=>(s+1) as Step); }
  function back(){ if(step>1) setStep((s)=>(s-1) as Step); }
  function confirm(){
    if(!agree || !service || !professional) return;
    const booking: StoredBooking = {
      id: "KF-" + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      serviceName: service.name,
      professionalName: professional.name,
      date, time, modality,
      patientName: form.nombre, rut: form.rut, phone: form.telefono, email: form.email,
      prevision: form.prevision, motivo: form.motivo, paymentMode: payMode,
      amount: service.price,
      status: "Pendiente de confirmación",
    };
    saveBooking(booking);
    setLastId(booking.id);
    setDone(true);
  }

  if(done){
    return (<div className="min-h-screen bg-bg"><Navbar/>
      <main className="container-page py-14 lg:py-20">
        <div className="mx-auto max-w-2xl card p-8 sm:p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check size={32}/></div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-azul">Reserva recibida</p>
          {lastId && <p className="mt-2 text-xs text-muted">N° de reserva: <span className="font-semibold text-petroleo">{lastId}</span></p>}
          <h1 className="mt-2 text-3xl font-bold text-petroleo">?Tu hora fue agendada!</h1>
          <p className="mt-3 text-muted">Te enviaremos la confirmación y recordatorio a <span className="font-medium text-text">{form.email}</span>.</p>
          <div className="mt-8 rounded-2xl bg-bg border border-border p-6 text-left space-y-3">
            <Row label="Servicio" value={service?.name||"-"} />
            <Row label="Profesional" value={professional?.name||"-"} />
            <Row label="Fecha" value={new Date(date+"T00:00:00").toLocaleDateString("es-CL",{weekday:"long", day:"numeric", month:"long", year:"numeric"})} />
            <Row label="Hora" value={`${time} hrs`} />
            <Row label="Modalidad" value={modality} />
            <Row label="Paciente" value={form.nombre} />
            <Row label="Pago" value={payMode==="abono"?"Abono en línea (reserva de cupo)":payMode==="total"?"Pago total en línea":"Pago presencial en consulta"} />
            <Row label="Estado" value="Pendiente de confirmación" highlight />
          </div>
          <p className="mt-6 text-xs text-muted flex items-center justify-center gap-2"><ShieldCheck size={14} className="text-turquesa"/>Tus datos se tratan de forma confidencial conforme a la normativa chilena.</p>
          <p className="mt-2 text-[11px] text-muted/80">Demo local: esta reserva qued? guardada en este navegador para que puedas comprobar el flujo. En producción se guardará en base de datos.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-secondary">Volver al inicio</Link>
            <Link href="/login" className="btn-primary">Ir a mi cuenta</Link>
          </div>
        </div>
      </main>
      <Footer/></div>);
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="container-page py-10 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-azul mb-6"><ChevronLeft size={16}/>Volver al inicio</Link>
          <div className="mb-8">
            <p className="section-kicker">Reserva en línea</p>
            <h1 className="mt-2 text-3xl font-bold text-petroleo sm:text-4xl">Agenda tu sesión</h1>
            <p className="mt-2 text-muted">Completa los pasos y confirma tu hora en menos de 2 minutos.</p>
          </div>

          <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
            {steps.map((label,i)=>{const n=(i+1) as Step; const active=n===step; const doneStep=n<step; return (
              <div key={label} className="flex items-center gap-2 shrink-0">
                <button onClick={()=>{ if(n<step) setStep(n); }} className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition", active?"bg-azul text-white": doneStep?"bg-turquesa/10 text-turquesa":"bg-white text-muted border border-border")}>
                  <span className={cn("inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold", active?"bg-white/20":"bg-black/5")}>{doneStep?<Check size={12}/>:n}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
                {i<steps.length-1 && <div className={cn("h-px w-6 sm:w-10", doneStep?"bg-turquesa":"bg-border")} />}
              </div>
            );})}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6 sm:p-8">
              {step===1 && (
                <div>
                  <h2 className="text-xl font-bold text-petroleo">1. Elige el servicio</h2>
                  <p className="mt-1 text-sm text-muted">Selecciona el tratamiento que necesitas.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {services.map(s=>(
                      <button key={s.id} onClick={()=>setServiceId(s.id)} className={cn("text-left rounded-2xl border p-4 transition hover:border-azul/40", serviceId===s.id?"border-azul bg-azul/5 ring-1 ring-azul/30":"border-border bg-white")}>
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-semibold text-petroleo">{s.name}</p>
                          {serviceId===s.id && <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-azul text-white"><Check size={12}/></span>}
                        </div>
                        <p className="mt-1 text-xs text-muted line-clamp-2">{s.description}</p>
                        <div className="mt-3 flex items-center gap-3 text-xs text-muted"><span className="inline-flex items-center gap-1"><Clock size={13}/>{s.durationMin} min</span><span className="font-semibold text-petroleo">{formatCLP(s.price)}</span></div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step===2 && (
                <div>
                  <h2 className="text-xl font-bold text-petroleo">2. Profesional y modalidad</h2>
                  <p className="mt-1 text-sm text-muted">Elige con quién quieres atenderte y cómo.</p>
                  <div className="mt-6 space-y-3">
                    {professionals.map(p=>(
                      <button key={p.id} onClick={()=>setProfessionalId(p.id)} className={cn("w-full text-left rounded-2xl border p-4 transition flex items-center gap-4", professionalId===p.id?"border-azul bg-azul/5 ring-1 ring-azul/30":"border-border bg-white hover:border-azul/30")}>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white shrink-0" style={{backgroundColor:p.color}}>{p.initials}</div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-petroleo">{p.name}</p>
                          <p className="text-sm text-azul">{p.specialty}</p>
                          <p className="text-xs text-muted mt-0.5">{p.availability}</p>
                        </div>
                        {professionalId===p.id && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-azul text-white"><Check size={14}/></span>}
                      </button>
                    ))}
                  </div>
                  <div className="mt-8">
                    <p className="label">Modalidad de atención</p>
                    <div className="grid grid-cols-3 gap-3">
                      {(["Presencial","Domicilio","Online"] as const).map(m=>(
                        <button key={m} onClick={()=>setModality(m)} className={cn("rounded-xl border px-3 py-3 text-sm font-medium transition", modality===m?"border-azul bg-azul/5 text-azul":"border-border text-muted hover:border-azul/30")}>{m}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step===3 && (
                <div>
                  <h2 className="text-xl font-bold text-petroleo">3. Fecha y hora</h2>
                  <p className="mt-1 text-sm text-muted">Selecciona un horario disponible. Los cupos se bloquean temporalmente al avanzar al pago.</p>
                  <div className="mt-6">
                    <p className="label">Fecha</p>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {days.map(d=>(
                        <button key={d.iso} onClick={()=>{setDate(d.iso); setTime("");}} className={cn("flex min-w-[72px] flex-col items-center rounded-xl border px-3 py-3 transition", date===d.iso?"border-azul bg-azul text-white":"border-border bg-white hover:border-azul/30")}>
                          <span className={cn("text-[11px] uppercase", date===d.iso?"text-white/80":"text-muted")}>{d.day}</span>
                          <span className="mt-1 text-sm font-bold">{d.num.split(" ")[0]}</span>
                          <span className={cn("text-[11px]", date===d.iso?"text-white/80":"text-muted")}>{d.num.split(" ")[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="label">Horarios disponibles</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {slots.map(s=>(
                        <button key={s.t} disabled={!s.free} onClick={()=>setTime(s.t)} className={cn("rounded-xl border px-3 py-2.5 text-sm font-medium transition", !s.free?"border-border bg-slate-50 text-slate-300 cursor-not-allowed": time===s.t?"border-azul bg-azul text-white":"border-border bg-white text-petroleo hover:border-azul/40")}>
                          {s.t}
                        </button>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-muted flex items-center gap-1.5"><Info size={13}/>Horarios según disponibilidad del profesional y recursos. Zona horaria: America/Santiago.</p>
                  </div>
                </div>
              )}

              {step===4 && (
                <div>
                  <h2 className="text-xl font-bold text-petroleo">4. Tus datos</h2>
                  <p className="mt-1 text-sm text-muted">Información necesaria para confirmar tu atención.</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field label="Nombre completo *" id="nombre" value={form.nombre} onChange={v=>setForm({...form,nombre:v})} error={errors.nombre} placeholder="Ej: María José Contreras" />
                    <Field label="RUT *" id="rut" value={form.rut} onChange={v=>setForm({...form,rut:v})} error={errors.rut} placeholder="12.345.678-9" />
                    <Field label="Teléfono *" id="telefono" value={form.telefono} onChange={v=>setForm({...form,telefono:v})} error={errors.telefono} placeholder="+56 9 1234 5678" />
                    <Field label="Correo electrónico *" id="email" type="email" value={form.email} onChange={v=>setForm({...form,email:v})} error={errors.email} placeholder="tu@correo.cl" />
                    <div>
                      <label className="label" htmlFor="prevision">Previsión de salud</label>
                      <select id="prevision" className="input" value={form.prevision} onChange={e=>setForm({...form,prevision:e.target.value})}>
                        <option>Fonasa</option><option>Isapre</option><option>Particular</option><option>Otro</option>
                      </select>
                    </div>
                    <div>
                      <label className="label" htmlFor="orden">Orden médica (opcional)</label>
                      <input id="orden" type="file" className="input file:mr-3 file:rounded-lg file:border-0 file:bg-azul/10 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-azul" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label" htmlFor="motivo">Motivo de consulta *</label>
                      <textarea id="motivo" className={cn("input min-h-[100px]", errors.motivo && "border-error")} value={form.motivo} onChange={e=>setForm({...form,motivo:e.target.value})} placeholder="Describe brevemente tu molestia o el motivo de la visita" />
                      {errors.motivo && <p className="mt-1 text-xs text-error">{errors.motivo}</p>}
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-muted">* Campos obligatorios. Tus datos se usan solo para gestionar tu atención.</p>
                </div>
              )}

              {step===5 && (
                <div>
                  <h2 className="text-xl font-bold text-petroleo">5. Confirmación y pago</h2>
                  <p className="mt-1 text-sm text-muted">Revisa tu reserva y elige cómo quieres pagar.</p>
                  <div className="mt-6 rounded-2xl bg-bg border border-border p-5 space-y-3">
                    <Row label="Servicio" value={service?.name||"-"} />
                    <Row label="Profesional" value={professional?.name||"-"} />
                    <Row label="Fecha" value={new Date(date+"T00:00:00").toLocaleDateString("es-CL",{weekday:"long", day:"numeric", month:"long"})} />
                    <Row label="Hora" value={time? time+" hrs" : "-"} />
                    <Row label="Modalidad" value={modality} />
                    <Row label="Duración" value={service? service.durationMin+" min" : "-"} />
                    <Row label="Valor" value={service? formatCLP(service.price):"-"} highlight />
                  </div>

                  <div className="mt-6">
                    <p className="label">Modalidad de pago</p>
                    <div className="space-y-2">
                      {[
                        {id:"abono", t:"Pagar un abono en línea", d:"Reserva tu cupo ahora. El saldo se paga en la consulta. (Integración de pago en fase 4)"},
                        {id:"total", t:"Pagar el total en línea", d:"Paga el valor completo de la sesión de forma segura. (Integración de pago en fase 4)"},
                        {id:"presencial", t:"Pagar presencialmente", d:"Paga en recepción el día de tu atención (efectivo, tarjeta o transferencia)."},
                      ].map(o=>(
                        <label key={o.id} className={cn("flex gap-3 rounded-xl border p-4 cursor-pointer transition", payMode===o.id?"border-azul bg-azul/5":"border-border hover:border-azul/30")}>
                          <input type="radio" name="pay" className="mt-1 accent-[#167D9A]" checked={payMode===o.id} onChange={()=>setPayMode(o.id as "abono"|"total"|"presencial")} />
                          <div><p className="text-sm font-semibold text-petroleo">{o.t}</p><p className="text-xs text-muted mt-0.5">{o.d}</p></div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <label className="mt-6 flex gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="mt-1 accent-[#167D9A]" checked={agree} onChange={e=>setAgree(e.target.checked)} />
                    <span>Confirmo que los datos ingresados son correctos y acepto la política de privacidad y el consentimiento informado de atención.</span>
                  </label>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between gap-4 pt-6">
                <button onClick={back} className={cn("btn-ghost", step===1 && "invisible")}><ChevronLeft size={16}/>Atrás</button>
                {step<5 ? (
                  <button onClick={next} disabled={!canNext()} className="btn-primary">Continuar <ChevronRight size={16}/></button>
                ) : (
                  <button onClick={confirm} disabled={!agree} className="btn-primary">Confirmar reserva <Check size={16}/></button>
                )}
              </div>
            </div>

            <aside className="card p-6 h-fit sticky top-24">
              <p className="text-sm font-semibold text-petroleo">Resumen de tu reserva</p>
              <div className="mt-4 space-y-4 text-sm">
                <Summary icon={Calendar} label="Servicio" value={service?.name || "Por seleccionar"} />
                <Summary icon={User} label="Profesional" value={professional?.name || "Por seleccionar"} />
                <Summary icon={Clock} label="Fecha y hora" value={time ? `${new Date(date+"T00:00:00").toLocaleDateString("es-CL",{day:"numeric",month:"short"})} ? ${time} hrs` : "Por seleccionar"} />
                <Summary icon={CreditCard} label="Modalidad" value={modality} />
              </div>
              <div className="mt-6 pt-4 flex items-end justify-between">
                <span className="text-sm text-muted">Total</span>
                <span className="text-xl font-bold text-petroleo">{service? formatCLP(service.price): "$0"}</span>
              </div>
              <p className="mt-4 text-xs text-muted flex gap-2"><ShieldCheck size={14} className="text-turquesa shrink-0 mt-0.5"/>Reserva segura. Sin cobros duplicados. Retención temporal de cupo durante el proceso.</p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Row({label,value,highlight}:{label:string;value:string;highlight?:boolean}){
  return <div className="flex items-center justify-between gap-4 text-sm"><span className="text-muted">{label}</span><span className={cn("font-medium text-right", highlight?"text-azul":"text-petroleo")}>{value}</span></div>;
}
function Summary({icon:Icon,label,value}:{icon: React.ElementType;label:string;value:string}){
  return <div className="flex gap-3"><div className="mt-0.5 text-azul"><Icon size={16}/></div><div><p className="text-xs text-muted">{label}</p><p className="font-medium text-petroleo">{value}</p></div></div>;
}
function Field({label,id,value,onChange,error,placeholder,type="text"}:{label:string;id:string;value:string;onChange:(v:string)=>void;error?:string;placeholder?:string;type?:string}){
  return (<div>
    <label className="label" htmlFor={id}>{label}</label>
    <input id={id} type={type} className={cn("input", error && "border-error focus:border-error focus:ring-error/15")} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} />
    {error && <p className="mt-1 text-xs text-error">{error}</p>}
  </div>);
}


export default function ReservarPage(){
  return <Suspense fallback={<div className="min-h-screen bg-bg flex items-center justify-center text-muted">Cargando reserva...</div>}><ReservarInner/></Suspense>;
}
