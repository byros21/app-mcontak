"use client"

import { CarteraTable } from "@/components/cartera/cartera-table"
import { CarteraSummary } from "@/components/cartera/cartera-summary"
import { ImportActionButton } from "@/components/import/import-action-button"

// Datos de ejemplo para el resumen
const summaryData = {
  totalCartera: 2850000,
  totalVencido: 425000,
  porcentajeVencido: 15,
  clientesVencidos: 191,
  clientesAlDia: 1652,
  promedioDiasVencido: 45
}

export default function CarteraPage() {
  const handleImportCartera = async (file: File) => {
    // Simular importación de cartera
    console.log("Importando cartera:", file.name)
    // Aquí iría la lógica real de importación
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cartera</h1>
          <p className="text-muted-foreground">
            Gestiona tu cartera de créditos y cuentas por cobrar
          </p>
        </div>
        <ImportActionButton onImportCartera={handleImportCartera} />
      </div>

      {/* Resumen de Cartera */}
      <CarteraSummary data={summaryData} />

      {/* Tabla de Cartera */}
      <CarteraTable />
    </div>
  )
}