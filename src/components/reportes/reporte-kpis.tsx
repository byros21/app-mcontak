import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, Target, Clock } from "lucide-react"

interface ReporteKPIsProps {
  data: {
    totalCartera: number
    totalVencido: number
    porcentajeRecuperacion: number
    eficienciaGeneral: number
    promedioDiasRecuperacion: number
    clientesActivos: number
    tendenciaCartera: number
    tendenciaRecuperacion: number
  }
}

export function ReporteKPIs({ data }: ReporteKPIsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(value)
  }

  const formatPercent = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const KPICard = ({ 
    title, 
    value, 
    icon: Icon, 
    trend, 
    trendValue,
    color = "text-foreground"
  }: {
    title: string
    value: string
    icon: any
    trend?: 'up' | 'down'
    trendValue?: number
    color?: string
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${color}`}>{value}</div>
        {trend && trendValue && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            {trend === 'up' ? (
              <TrendingUp className="h-3 w-3 text-green-600" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-600" />
            )}
            <span className={trend === 'up' ? 'text-green-600' : 'text-red-600'}>
              {trend === 'up' ? '+' : ''}{trendValue}% respecto al mes anterior
            </span>
          </p>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <KPICard
        title="Total Cartera"
        value={formatCurrency(data.totalCartera)}
        icon={DollarSign}
        trend={data.tendenciaCartera > 0 ? 'up' : 'down'}
        trendValue={Math.abs(data.tendenciaCartera)}
      />
      
      <KPICard
        title="Total Vencido"
        value={formatCurrency(data.totalVencido)}
        icon={Clock}
        color="text-red-600"
      />
      
      <KPICard
        title="% Recuperación"
        value={formatPercent(data.porcentajeRecuperacion)}
        icon={Target}
        trend={data.tendenciaRecuperacion > 0 ? 'up' : 'down'}
        trendValue={Math.abs(data.tendenciaRecuperacion)}
        color={data.porcentajeRecuperacion >= 80 ? 'text-green-600' : 'text-yellow-600'}
      />
      
      <KPICard
        title="Eficiencia General"
        value={formatPercent(data.eficienciaGeneral)}
        icon={TrendingUp}
        color={data.eficienciaGeneral >= 75 ? 'text-green-600' : 'text-yellow-600'}
      />
      
      <KPICard
        title="Días Promedio"
        value={`${data.promedioDiasRecuperacion} días`}
        icon={Clock}
        color={data.promedioDiasRecuperacion <= 30 ? 'text-green-600' : 'text-orange-600'}
      />
      
      <KPICard
        title="Clientes Activos"
        value={data.clientesActivos.toString()}
        icon={Users}
      />
    </div>
  )
}