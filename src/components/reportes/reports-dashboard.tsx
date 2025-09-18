"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartBar } from "./chart-bar"
import { ChartLine } from "./chart-line"
import { TrendingUp, TrendingDown, DollarSign, Users, AlertTriangle, CheckCircle } from "lucide-react"

// Datos de ejemplo para los gráficos
const cobranzaMensualData = [
  { mes: "Ene", cobrado: 45000, objetivo: 50000 },
  { mes: "Feb", cobrado: 52000, objetivo: 50000 },
  { mes: "Mar", cobrado: 48000, objetivo: 55000 },
  { mes: "Abr", cobrado: 58000, objetivo: 55000 },
  { mes: "May", cobrado: 62000, objetivo: 60000 },
  { mes: "Jun", cobrado: 59000, objetivo: 65000 },
]

const estadoCarteraData = [
  { estado: "Al día", cantidad: 1652, monto: 2425000 },
  { estado: "1-30 días", cantidad: 85, monto: 185000 },
  { estado: "31-60 días", cantidad: 65, monto: 145000 },
  { estado: "+60 días", cantidad: 41, monto: 95000 },
]

const tendenciasData = [
  { mes: "Ene", clientes: 1600, cartera: 2500000, morosidad: 18 },
  { mes: "Feb", clientes: 1650, cartera: 2650000, morosidad: 17 },
  { mes: "Mar", clientes: 1720, cartera: 2750000, morosidad: 16 },
  { mes: "Abr", clientes: 1780, cartera: 2800000, morosidad: 15 },
  { mes: "May", clientes: 1820, cartera: 2850000, morosidad: 14 },
  { mes: "Jun", clientes: 1843, cartera: 2850000, morosidad: 15 },
]

const kpisData = [
  {
    titulo: "Tasa de Cobranza",
    valor: "94.5%",
    tendencia: 2.5,
    esPositivo: true,
    icono: DollarSign,
    descripcion: "vs mes anterior"
  },
  {
    titulo: "Índice de Morosidad",
    valor: "15%",
    tendencia: 1,
    esPositivo: false,
    icono: AlertTriangle,
    descripcion: "vs mes anterior"
  },
  {
    titulo: "Retención Clientes",
    valor: "92%",
    tendencia: 3,
    esPositivo: true,
    icono: Users,
    descripcion: "vs mes anterior"
  },
  {
    titulo: "Eficiencia Operativa",
    valor: "87%",
    tendencia: 5,
    esPositivo: true,
    icono: CheckCircle,
    descripcion: "vs mes anterior"
  }
]

export function ReportsDashboard() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpisData.map((kpi, index) => {
          const Icono = kpi.icono
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.titulo}</CardTitle>
                <Icono className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.valor}</div>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  {kpi.esPositivo ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={kpi.esPositivo ? "text-green-600" : "text-red-600"}>
                    {kpi.esPositivo ? '+' : ''}{kpi.tendencia}%
                  </span>
                  <span>{kpi.descripcion}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartBar
          data={cobranzaMensualData}
          title="Cobranza Mensual vs Objetivo"
          dataKeys={[
            { key: "cobrado", name: "Cobrado", color: "#10b981" },
            { key: "objetivo", name: "Objetivo", color: "#6b7280" }
          ]}
        />

        <ChartBar
          data={estadoCarteraData}
          title="Estado de la Cartera"
          dataKeys={[
            { key: "cantidad", name: "Cantidad Clientes", color: "#3b82f6" },
            { key: "monto", name: "Monto", color: "#f59e0b" }
          ]}
        />
      </div>

      <ChartLine
        data={tendenciasData}
        title="Tendencias del Último Semestre"
        dataKeys={[
          { key: "clientes", name: "Clientes", color: "#3b82f6" },
          { key: "cartera", name: "Cartera", color: "#10b981" },
          { key: "morosidad", name: "Morosidad %", color: "#ef4444" }
        ]}
      />

      {/* Resumen Ejecutivo */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Ejecutivo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">1,843</div>
              <div className="text-sm text-muted-foreground">Total Clientes</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">$2.85M</div>
              <div className="text-sm text-muted-foreground">Cartera Total</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-red-600">$425K</div>
              <div className="text-sm text-muted-foreground">Total Vencido</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">15%</div>
              <div className="text-sm text-muted-foreground">Índice Morosidad</div>
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Crecimiento anual</span>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                +12.5%
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Recuperación de cartera</span>
              <Badge variant="outline" className="bg-blue-100 text-blue-800">
                +8.3%
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Satisfacción clientes</span>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                94%
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}