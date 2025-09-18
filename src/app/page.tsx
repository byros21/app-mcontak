"use client"

import { MetricCard } from "@/components/dashboard/metric-card"
import { ChartPie } from "@/components/dashboard/chart-pie"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { TopMembers } from "@/components/dashboard/top-members"
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  CreditCard,
  PieChart as PieChartIcon
} from "lucide-react"

// Datos de ejemplo para las métricas
const metricsData = [
  {
    title: "Ingresos",
    value: "$9,587",
    icon: DollarSign,
    trend: { value: 12, isPositive: true }
  },
  {
    title: "Clientes Activos",
    value: "1,843",
    icon: Users,
    trend: { value: 8, isPositive: true }
  },
  {
    title: "Nuevos Clientes",
    value: "975",
    icon: TrendingUp,
    trend: { value: 15, isPositive: true }
  },
  {
    title: "Cartera Total",
    value: "$300K",
    icon: CreditCard,
    trend: { value: 5, isPositive: false }
  }
]

// Datos de ejemplo para el gráfico circular
const chartData = [
  { name: "Al día", value: 45, color: "#00C49F" },
  { name: "1-30 días", value: 25, color: "#FFBB28" },
  { name: "31-60 días", value: 20, color: "#FF8042" },
  { name: "+60 días", value: 10, color: "#FF4444" }
]

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido a tu panel de control de CRM
        </p>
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

      {/* Gráficos y Tablas */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Gráfico Circular */}
        <div className="lg:col-span-3">
          <ChartPie 
            data={chartData}
            title="Estado de la Cartera"
          />
        </div>

        {/* Actividad Reciente */}
        <div className="lg:col-span-4">
          <RecentActivity />
        </div>

        {/* Mejores Clientes */}
        <div className="lg:col-span-4">
          <TopMembers />
        </div>

        {/* Tarjeta de Resumen */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-center h-full p-6 border rounded-lg bg-muted/50">
            <div className="text-center space-y-2">
              <PieChartIcon className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="text-lg font-semibold">Análisis Detallado</h3>
              <p className="text-sm text-muted-foreground">
                Visualiza estadísticas detalladas de tu cartera y clientes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}