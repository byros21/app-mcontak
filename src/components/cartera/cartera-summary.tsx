import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

interface CarteraSummaryProps {
  data: {
    totalCartera: number
    totalVencido: number
    porcentajeVencido: number
    clientesVencidos: number
    clientesAlDia: number
    promedioDiasVencido: number
  }
}

export function CarteraSummary({ data }: CarteraSummaryProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Cartera</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(data.totalCartera)}</div>
          <p className="text-xs text-muted-foreground">
            Monto total de créditos
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Vencido</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{formatCurrency(data.totalVencido)}</div>
          <p className="text-xs text-muted-foreground">
            {data.porcentajeVencido}% del total
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Clientes Vencidos</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.clientesVencidos}</div>
          <p className="text-xs text-muted-foreground">
            Promedio {data.promedioDiasVencido} días vencido
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Clientes al Día</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{data.clientesAlDia}</div>
          <p className="text-xs text-muted-foreground">
            Pagos al corriente
          </p>
        </CardContent>
      </Card>
    </div>
  )
}