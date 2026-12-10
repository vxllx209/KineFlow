"use client";
import { useState } from "react";
import { PanelShell } from "@/components/admin/PanelShell";
import { payments as seed } from "@/data/mock";
import { formatCLP, cn } from "@/lib/utils";
import { Plus, Download, CreditCard, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const statusMeta:Record<string,{l:string;c:string}>={
  pagado:{l:"Pagado",c:"bg-emerald-50 text-emerald-700"},
  abonado:{l:"Abonado",c:"bg-amber-50 text-amber-700"},
  pendiente:{l:"Pendiente",c:"bg-rose-50 text-rose-700"},
  reembolsado:{l:"Reembolsado",c:"bg-slate-100 text-slate-600"},
};

export default function PagosPage(){
  const [items]=useState(seed);
  const [filter,setFilter]=useState("all");
  const filtered=items.filter(p=>filter==="all"||p.status===filter);
  const total=items.filter(p=>p.status==="pagado"||p.status==="abonado").reduce((s,p)=>s+p.amount,0);
  const pending=items.filter(p=>p.status==="pendiente").reduce((s,p)=>s+p.amount,0);

  return (
    <PanelShell title="Pagos y boletas" subtitle="Registro de pagos y comprobantes internos. Preparado para integración tributaria (SII) y pasarela de pago."
      actions={<><button className="btn-secondary"><Download size={16}/>Exportar</button><button className="btn-primary"><Plus size={16}/>Registrar pago</button></>}>
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><CheckCircle2 size={20}/></div><div><p className="text-sm text-muted">Ingresos registrados</p><p className="text-xl font-bold text-petroleo">{formatCLP(total)}</p></div></div>
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Clock size={20}/></div><div><p className="text-sm text-muted">Pagos pendientes</p><p className="text-xl font-bold text-petroleo">{formatCLP(pending)}</p></div></div>
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-azul/10 text-azul flex items-center justify-center"><CreditCard size={20}/></div><div><p className="text-sm text-muted">Transacciones</p><p className="text-xl font-bold text-petroleo">{items.length}</p></div></div>
      </div>

      <div className="mb-4 flex items-start gap-3 rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-800">
        <AlertCircle size={18} className="mt-0.5 shrink-0"/>
        <p><span className="font-semibold">Nota:</span> los documentos mostrados son <strong>comprobantes internos</strong> de demostración. La emisión de boletas electrónicas válidas ante el SII se habilitará al integrar un proveedor tributario autorizado (fase 3/4).</p>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-base font-bold text-petroleo">Historial de pagos</h2>
          <select className="input !w-auto" value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="all">Todos</option><option value="pagado">Pagado</option><option value="abonado">Abonado</option><option value="pendiente">Pendiente</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-muted border-b border-border">
              <th className="py-3 pr-4 font-medium">Fecha</th><th className="py-3 pr-4 font-medium">Paciente</th><th className="py-3 pr-4 font-medium">Servicio</th><th className="py-3 pr-4 font-medium">Método</th><th className="py-3 pr-4 font-medium">Tipo</th><th className="py-3 pr-4 font-medium">Monto</th><th className="py-3 pr-4 font-medium">Documento</th><th className="py-3 pr-4 font-medium">Estado</th>
            </tr></thead>
            <tbody>
              {filtered.map(p=>(
                <tr key={p.id} className="border-b border-border/60 last:border-0">
                  <td className="py-3 pr-4 text-muted whitespace-nowrap">{p.date}</td>
                  <td className="py-3 pr-4 font-medium text-petroleo">{p.patientName}</td>
                  <td className="py-3 pr-4 text-muted">{p.serviceName}</td>
                  <td className="py-3 pr-4 text-muted">{p.method}</td>
                  <td className="py-3 pr-4 text-muted capitalize">{p.type}</td>
                  <td className="py-3 pr-4 font-semibold text-petroleo whitespace-nowrap">{formatCLP(p.amount)}</td>
                  <td className="py-3 pr-4 text-xs text-muted">{p.document==="comprobante_interno"?"Comprobante interno":"Boleta (pendiente)"}</td>
                  <td className="py-3 pr-4"><span className={cn("badge", statusMeta[p.status].c)}>{statusMeta[p.status].l}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PanelShell>
  );
}
