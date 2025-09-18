"use client"

import { ClientesTable } from "@/components/clientes/clientes-table"
import { MetricCard } from "@/components/dashboard/metric-card"
import { ImportActionButton } from "@/components/import/import-action-button"
import { Users, TrendingUp, UserPlus, AlertTriangle } from "lucide-react"

// Datos de ejemplo para las métricas
const metricsData = [
  {
    title: "Total Clientes",
    value: "1,843",
    icon: Users,
    trend: { value: 8, isPositive: true }
  },
  {
    title: "Clientes Activos",
    value: "1,652",
    icon: TrendingUp,
    trend: { value: 12, isPositive: true }
  },
  {
    title: "Nuevos Clientes",
    value: "45",
    icon: UserPlus,
    trend: { value: 15, isPositive: true }
  },
  {
    title: "Clientes Morosos",
    value: "191",
    icon: AlertTriangle,
    trend: { value: 5, isPositive: false }
  }
]

export default function ClientesPage() {
  const handleImportClientes = async (file: File) => {
    // Simular importación de clientes
    console.log("Importando clientes:", file.name)
    // Aquí iría la lógica real de importación
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
          <p className="text-muted-foreground">
            Gestiona tus clientes y su información
          </p>
        </div>
        <ImportActionButton onImportClientes={handleImportClientes} />
      </div>

      {/* Métricas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metricsData.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            icon={metric.icon}
            trend={metric.trend}
          />
        ))}
      </div>

      {/* Tabla de Clientes */}
      <ClientesTable />
    </div>
  )
}