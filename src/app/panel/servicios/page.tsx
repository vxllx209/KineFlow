"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { services } from "@/data/mock";
import { formatCLP } from "@/lib/utils";
import { Plus, Clock, Pencil } from "lucide-react";

export default function ServiciosPage(){
  return (
    <PanelShell title="Servicios" subtitle="Catálogo de prestaciones, duración y precios (configurables)." actions={<button className="btn-primary"><Plus size={16}/>Nuevo servicio</button>}>
      <div className="card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-muted border-b border-border">
              <th className="py-3 pr-4 font-medium">Servicio</th><th className="py-3 pr-4 font-medium">Categoría</th><th className="py-3 pr-4 font-medium">Duración</th><th className="py-3 pr-4 font-medium">Precio</th><th className="py-3 pr-4 font-medium">Estado</th><th className="py-3 pr-4 font-medium"></th>
            </tr></thead>
            <tbody>
              {services.map(s=>(
                <tr key={s.id} className="border-b border-border/60 last:border-0">
                  <td className="py-3 pr-4"><p className="font-medium text-petroleo">{s.name}</p><p className="text-xs text-muted mt-0.5 max-w-md">{s.description}</p></td>
                  <td className="py-3 pr-4 text-muted">{s.category}</td>
                  <td className="py-3 pr-4 text-muted whitespace-nowrap"><span className="inline-flex items-center gap-1"><Clock size={14}/>{s.durationMin} min</span></td>
                  <td className="py-3 pr-4 font-semibold text-petroleo whitespace-nowrap">{formatCLP(s.price)}</td>
                  <td className="py-3 pr-4"><span className="badge bg-emerald-50 text-emerald-700">Activo</span></td>
                  <td className="py-3 pr-4"><button className="text-muted hover:text-azul" aria-label="Editar"><Pencil size={16}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted">Los cambios aquí se reflejan en la página pública y en el flujo de reservas (al conectar persistencia).</p>
      </div>
    </PanelShell>
  );
}
