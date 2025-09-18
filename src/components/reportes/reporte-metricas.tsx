import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts"

interface ReporteMetricasProps {
  data: {
    cobranzaMensual: Array<{
      mes: string
      cobrado: number
      meta: number
    }>
    carteraPorEstado: Array<{
      nombre: string
      valor: number
      color: string
    }>
    eficienciaGestores: Array<{
      gestor: string
      tareas: number
      completadas: number
      eficiencia: number
    }>
    tendencias: Array<{
      mes: string
      nuevas: number
      recuperadas: number
      canceladas: number
    }>
  }
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export function ReporteMetricas({ data }: ReporteMetricasProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Gráfico de Cobranza Mensual */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Cobranza Mensual vs Meta</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.cobranzaMensual}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              <Bar dataKey="cobrado" fill="#00C49F" name="Cobrado" />
              <Bar dataKey="meta" fill="#FF8042" name="Meta" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gráfico de Cartera por Estado */}
      <Card>
        <CardHeader>
          <CardTitle>Estado de la Cartera</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.carteraPorEstado}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="valor"
              >
                {data.carteraPorEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gráfico de Eficiencia de Gestores */}
      <Card>
        <CardHeader>
          <CardTitle>Eficiencia de Gestores</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.eficienciaGestores} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="gestor" type="category" width={80} />
              <Tooltip formatter={(value) => [`${value}%`, 'Eficiencia']} />
              <Bar dataKey="eficiencia" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gráfico de Tendencias */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Tendencias de Recuperación</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.tendencias}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="nuevas" stroke="#FF8042" name="Nuevas Deudas" />
              <Line type="monotone" dataKey="recuperadas" stroke="#00C49F" name="Recuperadas" />
              <Line type="monotone" dataKey="canceladas" stroke="#FF4444" name="Canceladas" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}