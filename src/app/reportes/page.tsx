"use client"

import { useState } from "react"
import { ReporteKPIs } from "@/components/reportes/reporte-kpis"
import { ReporteMetricas } from "@/components/reportes/reporte-metricas"
import { FiltrosReportes } from "@/components/reportes/filtros-reportes"

// Datos de ejemplo para los KPIs
const kpisData = {
  totalCartera: 2850000,
  totalVencido: 425000,
  porcentajeRecuperacion: 72.5,
  eficienciaGeneral: 78.3,
  promedioDiasRecuperacion: 35,
  clientesActivos: 1843,
  tendenciaCartera: 5.2,
  tendenciaRecuperacion: 8.7
}

// Datos de ejemplo para los gráficos
const metricasData = {
  cobranzaMensual: [
    { mes: "Ene", cobrado: 45000, meta: 50000 },
    { mes: "Feb", cobrado: 52000, meta: 50000 },
    { mes: "Mar", cobrado: 48000, meta: 55000 },
    { mes: "Abr", cobrado: 58000, meta: 55000 },
    { mes: "May", cobrado: 62000, meta: 60000 },
    { mes: "Jun", cobrado: 67000, meta: 65000 }
  ],
  carteraPorEstado: [
    { nombre: "Al día", valor: 1850000, color: "#00C49F" },
    { nombre: "1-30 días", valor: 425000, color: "#FFBB28" },
    { nombre: "31-60 días", valor: 350000, color: "#FF8042" },
    { nombre: "+60 días", valor: 225000, color: "#FF4444" }
  ],
  eficienciaGestores: [
    { gestor: "Ana", tareas: 25, completadas: 22, eficiencia: 88 },
    { gestor: "Luis", tareas: 30, completadas: 24, eficiencia: 80 },
    { gestor: "Carlos", tareas: 28, completadas: 20, eficiencia: 71 },
    { gestor: "María", tareas: 32, completadas: 28, eficiencia: 87 }
  ],
  tendencias: [
    { mes: "Ene", nuevas: 45, recuperadas: 38, canceladas: 2 },
    { mes: "Feb", nuevas: 52, recuperadas: 45, canceladas: 3 },
    { mes: "Mar", nuevas: 48, recuperadas: 42, canceladas: 1 },
    { mes: "Abr", nuevas: 58, recuperadas: 52, canceladas: 4 },
    { mes: "May", nuevas: 62, recuperadas: 58, canceladas: 2 },
    { mes: "Jun", nuevas: 67, recuperadas: 63, canceladas: 3 }
  ]
}

// Empresas de ejemplo (mismo formato que en la página Empresas)
const empresasData = [
  {
    id: "1",
    nombre: "Empresa ABC S.A.",
    codigoRuc: "123456789001",
    direccion: "Av. Principal 123, Quito",
    responsable: "Juan Carlos Pérez",
    logo: null,
    contacto: JSON.stringify({
      telefono: "022345678",
      email: "contacto@empresaabc.com",
      website: "www.empresaabc.com"
    }),
    totalClientes: 150,
    totalCartera: 2500000,
    totalTareas: 45,
    createdAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "2",
    nombre: "Comercial XYZ Cía. Ltda.",
    codigoRuc: "987654321002",
    direccion: "Calle Secundaria 456, Guayaquil",
    responsable: "María García López",
    logo: null,
    contacto: JSON.stringify({
      telefono: "042345678",
      email: "info@comercialxyz.com",
      website: "www.comercialxyz.com"
    }),
    totalClientes: 89,
    totalCartera: 1800000,
    totalTareas: 32,
    createdAt: "2024-02-20T00:00:00Z"
  },
  {
    id: "3",
    nombre: "Negocios Globales S.A.",
    codigoRuc: "456789123003",
    direccion: "Av. Central 789, Cuenca",
    responsable: "Carlos Rodríguez Martínez",
    logo: null,
    contacto: JSON.stringify({
      telefono: "072345678",
      email: "contacto@negociosglobales.com",
      website: "www.negociosglobales.com"
    }),
    totalClientes: 203,
    totalCartera: 3200000,
    totalTareas: 67,
    createdAt: "2024-03-10T00:00:00Z"
  }
]

export default function ReportesPage() {
  const [filtrosAplicados, setFiltrosAplicados] = useState<any>(null)

  const handleAplicarFiltros = (filtros: any) => {
    console.log("Aplicando filtros:", filtros)
    setFiltrosAplicados(filtros)
    // Aquí iría la lógica para filtrar los datos según los filtros seleccionados
  }

  const handleExportar = () => {
    console.log("Exportando reporte...")
    // Aquí iría la lógica para exportar el reporte a PDF, Excel, etc.
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
        <p className="text-muted-foreground">
          Análisis detallado de métricas y estadísticas de gestión
        </p>
      </div>

      {/* Filtros */}
      <FiltrosReportes
        onAplicarFiltros={handleAplicarFiltros}
        onExportar={handleExportar}
        empresas={empresasData}
      />

      {/* KPIs */}
      <ReporteKPIs data={kpisData} />

      {/* Gráficos y Métricas */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Análisis Detallado</h2>
          <ReporteMetricas data={metricasData} />
        </div>
      </div>

      {/* Indicador de filtros aplicados */}
      {filtrosAplicados && (
        <div className="bg-muted/50 p-4 rounded-lg">
          <h3 className="text-sm font-medium mb-2">Filtros aplicados:</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            {filtrosAplicados.empresa && (
              <p>Empresa: {empresasData.find(e => e.id === filtrosAplicados.empresa)?.nombre}</p>
            )}
            {filtrosAplicados.fechaInicio && (
              <p>Fecha inicio: {filtrosAplicados.fechaInicio.toLocaleDateString('es-ES')}</p>
            )}
            {filtrosAplicados.fechaFin && (
              <p>Fecha fin: {filtrosAplicados.fechaFin.toLocaleDateString('es-ES')}</p>
            )}
            {filtrosAplicados.gestor && (
              <p>Gestor: {filtrosAplicados.gestor}</p>
            )}
            {filtrosAplicados.estado && (
              <p>Estado: {filtrosAplicados.estado}</p>
            )}
            {filtrosAplicados.tipoReporte && (
              <p>Tipo reporte: {filtrosAplicados.tipoReporte}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}