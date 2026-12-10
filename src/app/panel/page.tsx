"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { appointments, payments, patients, inventory, revenueByMonth, recentActivity } from "@/data/mock";
import { formatCLP } from "@/lib/utils";
import { CalendarDays, Users, Wallet, AlertTriangle, TrendingUp, Clock, ArrowUpRight, Plus, CalendarCheck, UserX } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Link from "next/link";

const statusLabel: Record<string,{l:string;c:string}> = {
  reservada:{l:"Reservada",c:"bg-sky-50 text-sky-700"},
  confirmada:{l:"Confirmada",c:"bg-emerald-50 text-emerald-700"},
  asistio:{l:"Asistió",c:"bg-slate-100 text-slate-700"},
  no_asistio:{l:"No asistió",c:"bg-amber-50 text-amber-700"},
  cancelada:{l:"Cancelada",c:"bg-rose-50 text-rose-700"},
  reagendada:{l:"Reagendada",c:"bg-violet-50 text-violet-700"},
};

export default function DashboardPage(){
  const today = "2026-12-09";
  const todayAppts = appointments.filter(a=>a.date===today);
  const pending = appointments.filter(a=>a.status==="reservada"||a.status==="confirmada").length;
  const monthIncome = payments.filter(p=>p.status==="pagado"||p.status==="abonado").reduce((s,p)=>s+p.amount,0);
  const noShows = appointments.filter(a=>a.status==="no_asistio").length;
  const lowStock = inventory.filter(i=>i.stock <= i.minStock);
  const upcoming = appointments.filter(a=>a.date>=today && (a.status==="reservada"||a.status==="confirmada")).slice(0,5);

  return (
    <PanelShell
      title="Dashboard"
      subtitle="Resumen de tu consulta ? Martes, 9 de diciembre de 2026"
      actions={<Link href="/reservar" className="btn-primary"><Plus size={16}/>Nueva cita</Link>}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon={CalendarDays} label="citas del día" value={String(todayAppts.length)} note="+2 vs. ayer" tone="azul" />
        <Kpi icon={Clock} label="Citas pendientes" value={String(pending)} note="Próximos 7 días" tone="turquesa" />
        <Kpi icon={Users} label="Pacientes registrados" value={String(patients.length)} note="2 nuevos este mes" tone="petroleo" />
        <Kpi icon={Wallet} label="Ingresos del período" value={formatCLP(monthIncome)} note="Diciembre (demo)" tone="success" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon={UserX} label="Inasistencias" value={String(noShows)} note="Este mes" tone="warning" />
        <Kpi icon={CalendarCheck} label="Próximas sesiones" value="6" note="Próximos 3 días" tone="azul" />
        <Kpi icon={TrendingUp} label="Tasa de asistencia" value="92%" note="+3 pts vs. mes anterior" tone="success" />
        <Kpi icon={AlertTriangle} label="Alertas de inventario" value={String(lowStock.length)} note="Bajo stock mínimo" tone="warning" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-6 xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-petroleo">Ingresos y citas</h2>
              <p className="text-sm text-muted">últimos 6 meses (datos de demostración)</p>
            </div>
            <span className="badge bg-emerald-50 text-emerald-700">+17% vs. semestre ant.</span>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueByMonth} margin={{left:0,right:0,top:10,bottom:0}}>
                <defs>
                  <linearGradient id="gIng" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#167D9A" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#167D9A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF0" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:"#71818D", fontSize:12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fill:"#71818D", fontSize:12}} tickFormatter={(v)=>'$'+(Number(v)/1000000).toFixed(1)+'M'} width={52} />
                <Tooltip formatter={(v)=>formatCLP(Number(v))} contentStyle={{borderRadius:12,border:"1px solid #E3EAF0", fontSize:12}} />
                <Area type="monotone" dataKey="ingresos" stroke="#167D9A" strokeWidth={2.5} fill="url(#gIng)" name="Ingresos" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-base font-bold text-petroleo">Reservas por mes</h2>
          <p className="text-sm text-muted">Volumen de citas</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByMonth} margin={{left:0,right:0,top:10,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF0" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:"#71818D", fontSize:12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fill:"#71818D", fontSize:12}} width={32} />
                <Tooltip contentStyle={{borderRadius:12,border:"1px solid #E3EAF0", fontSize:12}} />
                <Bar dataKey="citas" fill="#35B6AC" radius={[6,6,0,0]} name="Citas" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-6 xl:col-span-2">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-bold text-petroleo">Próximas citas</h2>
              <p className="text-sm text-muted">Agenda inmediata del equipo</p>
            </div>
            <Link href="/panel/calendario" className="text-sm font-semibold text-azul hover:text-petroleo inline-flex items-center gap-1">Ver calendario <ArrowUpRight size={15}/></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted border-b border-border">
                  <th className="py-3 pr-4 font-medium">Hora</th>
                  <th className="py-3 pr-4 font-medium">Paciente</th>
                  <th className="py-3 pr-4 font-medium">Servicio</th>
                  <th className="py-3 pr-4 font-medium">Profesional</th>
                  <th className="py-3 pr-4 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map(a=>{
                  const st = statusLabel[a.status];
                  const prof = a.professionalId==="p1"?"C. Rojas":a.professionalId==="p2"?"M. Fuentes":"V. Ortiz";
                  return (
                    <tr key={a.id} className="border-b border-border/60 last:border-0">
                      <td className="py-3 pr-4 whitespace-nowrap"><span className="font-medium text-petroleo">{a.time}</span> <span className="text-muted text-xs ml-1">{a.date.slice(8,10)}/{a.date.slice(5,7)}</span></td>
                      <td className="py-3 pr-4 font-medium text-petroleo">{a.patientName}</td>
                      <td className="py-3 pr-4 text-muted">{a.serviceName}</td>
                      <td className="py-3 pr-4 text-muted">{prof}</td>
                      <td className="py-3 pr-4"><span className={`badge ${st.c}`}>{st.l}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-bold text-petroleo">Actividad reciente</h2>
            <ul className="mt-4 space-y-4">
              {recentActivity.map(r=>(
                <li key={r.id} className="flex gap-3 text-sm">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${r.tone==="success"?"bg-emerald-500":r.tone==="warning"?"bg-amber-400":"bg-azul"}`} />
                  <div><p className="text-petroleo">{r.text}</p><p className="text-xs text-muted mt-0.5">{r.time}</p></div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-petroleo">Alertas de inventario</h2>
              <span className="badge bg-amber-50 text-amber-700">{lowStock.length} alertas</span>
            </div>
            <ul className="mt-4 space-y-3">
              {lowStock.map(i=>(
                <li key={i.id} className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2 min-w-0">
                    <AlertTriangle size={15} className="text-amber-500 shrink-0" />
                    <span className="text-petroleo truncate">{i.name}</span>
                  </div>
                  <span className="text-xs text-muted whitespace-nowrap">{i.stock} / {i.minStock} {i.unit}</span>
                </li>
              ))}
            </ul>
            <Link href="/panel/inventario" className="mt-4 inline-flex text-sm font-semibold text-azul hover:text-petroleo">Ver inventario ?</Link>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}

function Kpi({icon:Icon,label,value,note,tone}:{icon: React.ElementType;label:string;value:string;note:string;tone:"azul"|"turquesa"|"petroleo"|"success"|"warning"}){
  const tones:Record<string,string>={azul:"bg-azul/10 text-azul",turquesa:"bg-turquesa/10 text-turquesa",petroleo:"bg-petroleo/10 text-petroleo",success:"bg-emerald-50 text-emerald-600",warning:"bg-amber-50 text-amber-600"};
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold text-petroleo">{value}</p>
          <p className="mt-1 text-xs text-muted">{note}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}><Icon size={20}/></div>
      </div>
    </div>
  );
}
