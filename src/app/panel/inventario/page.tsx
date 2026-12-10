"use client";
import { useState } from "react";
import { PanelShell } from "@/components/admin/PanelShell";
import { inventory as seed } from "@/data/mock";
import { Plus, AlertTriangle, Package, ArrowDownCircle, ArrowUpCircle, Search } from "lucide-react";

export default function InventarioPage(){
  const [items]=useState(seed);
  const [q,setQ]=useState("");
  const filtered=items.filter(i=>i.name.toLowerCase().includes(q.toLowerCase())||i.category.toLowerCase().includes(q.toLowerCase()));
  const low=items.filter(i=>i.stock<=i.minStock).length;

  return (
    <PanelShell title="Inventario" subtitle="Control de insumos, stock y movimientos."
      actions={<><button className="btn-secondary"><ArrowDownCircle size={16}/>Registrar consumo</button><button className="btn-primary"><Plus size={16}/>Nuevo insumo</button></>}>
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-azul/10 text-azul flex items-center justify-center"><Package size={20}/></div><div><p className="text-sm text-muted">Insumos registrados</p><p className="text-xl font-bold text-petroleo">{items.length}</p></div></div>
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><AlertTriangle size={20}/></div><div><p className="text-sm text-muted">Bajo stock mínimo</p><p className="text-xl font-bold text-petroleo">{low}</p></div></div>
        <div className="card p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><ArrowUpCircle size={20}/></div><div><p className="text-sm text-muted">Movimientos (mes)</p><p className="text-xl font-bold text-petroleo">18</p></div></div>
      </div>

      <div className="card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-base font-bold text-petroleo">Stock de insumos</h2>
          <div className="relative w-full sm:max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/><input className="input pl-9" placeholder="Buscar insumo o categoría" value={q} onChange={e=>setQ(e.target.value)}/></div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-muted border-b border-border">
              <th className="py-3 pr-4 font-medium">Insumo</th><th className="py-3 pr-4 font-medium">Categoría</th><th className="py-3 pr-4 font-medium">Stock</th><th className="py-3 pr-4 font-medium">Mínimo</th><th className="py-3 pr-4 font-medium">Ubicación</th><th className="py-3 pr-4 font-medium">Vencimiento</th><th className="py-3 pr-4 font-medium">Estado</th>
            </tr></thead>
            <tbody>
              {filtered.map(i=>{ const low=i.stock<=i.minStock; return (
                <tr key={i.id} className="border-b border-border/60 last:border-0">
                  <td className="py-3 pr-4 font-medium text-petroleo">{i.name}</td>
                  <td className="py-3 pr-4 text-muted">{i.category}</td>
                  <td className="py-3 pr-4 text-petroleo font-medium">{i.stock} <span className="text-muted font-normal text-xs">{i.unit}</span></td>
                  <td className="py-3 pr-4 text-muted">{i.minStock}</td>
                  <td className="py-3 pr-4 text-muted">{i.location}</td>
                  <td className="py-3 pr-4 text-muted">{i.expires || "?"}</td>
                  <td className="py-3 pr-4">{low ? <span className="badge bg-amber-50 text-amber-700 inline-flex items-center gap-1"><AlertTriangle size={12}/>Bajo stock</span> : <span className="badge bg-emerald-50 text-emerald-700">OK</span>}</td>
                </tr>
              );})}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted">Los movimientos (compras, consumos por sesión, ajustes) registrarán fecha, usuario responsable y motivo al conectar la base de datos.</p>
      </div>
    </PanelShell>
  );
}
