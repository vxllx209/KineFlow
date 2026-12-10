"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { revenueByMonth, appointments, payments } from "@/data/mock";
import { formatCLP } from "@/lib/utils";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const byService = [
  { name: "Traumatológica", value: 24 },
  { name: "Deportiva", value: 18 },
  { name: "Musculoesquelética", value: 22 },
  { name: "Postoperatoria", value: 14 },
  { name: "Respiratoria", value: 10 },
  { name: "Domicilio", value: 6 },
];
const COLORS = ["#167D9A","#35B6AC","#123B50","#7CC7C0","#5AAFC2","#9AD9D2"];

export default function ReportesPage(){
  const total = payments.filter(p=>p.status!=="pendiente").reduce((s,p)=>s+p.amount,0);
  const attended = appointments.filter(a=>a.status==="asistio").length;
  const noShow = appointments.filter(a=>a.status==="no_asistio").length;
  return (
    <PanelShell title="Reportes" subtitle="Indicadores operativos y financieros para tomar decisiones.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        {[{l:"Ingresos período",v:formatCLP(total)},{l:"Citas atendidas",v:String(attended)},{l:"Inasistencias",v:String(noShow)},{l:"Tasa de ocupación",v:"78%"}].map(k=>(
          <div key={k.l} className="card p-5"><p className="text-sm text-muted">{k.l}</p><p className="mt-2 text-2xl font-bold text-petroleo">{k.v}</p></div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-base font-bold text-petroleo">Ingresos mensuales</h2>
          <p className="text-sm text-muted mb-4">últimos 6 meses</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF0" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:"#71818D",fontSize:12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fill:"#71818D",fontSize:12}} tickFormatter={(v)=>"$"+(v/1000000).toFixed(1)+"M"} width={52}/>
                <Tooltip formatter={(v)=>formatCLP(Number(v))} contentStyle={{borderRadius:12,border:"1px solid #E3EAF0"}}/>
                <Bar dataKey="ingresos" fill="#167D9A" radius={[6,6,0,0]} name="Ingresos"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-base font-bold text-petroleo">Citas por servicio</h2>
          <p className="text-sm text-muted mb-4">distribución del período</p>
          <div className="h-72 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byService} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={3}>
                  {byService.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{borderRadius:12,border:"1px solid #E3EAF0"}}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-muted">
            {byService.map((s,i)=>(<div key={s.name} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{backgroundColor:COLORS[i]}}/>{s.name} <span className="ml-auto text-petroleo font-medium">{s.value}</span></div>))}
          </div>
        </div>
        <div className="card p-6 xl:col-span-2">
          <h2 className="text-base font-bold text-petroleo">Evolución de citas</h2>
          <p className="text-sm text-muted mb-4">Cantidad mensual</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF0" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:"#71818D",fontSize:12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fill:"#71818D",fontSize:12}} width={32}/>
                <Tooltip contentStyle={{borderRadius:12,border:"1px solid #E3EAF0"}}/>
                <Line type="monotone" dataKey="citas" stroke="#35B6AC" strokeWidth={3} dot={{r:4,fill:"#35B6AC"}} name="Citas"/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}
