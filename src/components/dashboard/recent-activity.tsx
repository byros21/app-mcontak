import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, CheckCircle, AlertCircle, Clock } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "payment",
    title: "Cobro Realizado",
    details: "$174,22 - PERUGACHI MORALES JUAN ELIAS",
    time: "Hace 2 horas",
    icon: CreditCard,
    status: "completed"
  },
  {
    id: 2,
    type: "task",
    title: "Tarea Completada",
    details: "Llamada de seguimiento - CERVANTES MOROCHO ROSA EMERITA",
    time: "Hace 4 horas",
    icon: CheckCircle,
    status: "completed"
  },
  {
    id: 3,
    type: "alert",
    title: "Pago Vencido",
    details: "$80,30 - MASHABANDA LUMBI SEGUNDO PAUL",
    time: "Hace 6 horas",
    icon: AlertCircle,
    status: "overdue"
  },
  {
    id: 4,
    type: "reminder",
    title: "Recordatorio",
    details: "Visita programada - MEDINA MORAN LEONOR EUGENIA",
    time: "Mañana",
    icon: Clock,
    status: "pending"
  },
  {
    id: 5,
    type: "payment",
    title: "Cobro Realizado",
    details: "$195,75 - LUMBI PATIN JONATHAN SAUL",
    time: "Ayer",
    icon: CreditCard,
    status: "completed"
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800"
    case "overdue":
      return "bg-red-100 text-red-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg border">
                <div className="flex-shrink-0">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.title}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    {activity.details}
                  </p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <Badge variant="outline" className={getStatusColor(activity.status)}>
                    {activity.status === "completed" ? "Completado" : 
                     activity.status === "overdue" ? "Vencido" : "Pendiente"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}