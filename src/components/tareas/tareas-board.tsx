"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  MoreHorizontal, 
  Plus, 
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  User,
  Flag
} from "lucide-react"

interface Tarea {
  id: string
  titulo: string
  descripcion: string
  estado: "pendiente" | "en_progreso" | "completada"
  prioridad: "baja" | "media" | "alta"
  fechaLimite?: string
  asignadoA?: string
  cliente?: string
}

const tareasData: Tarea[] = [
  {
    id: "1",
    titulo: "Llamada de seguimiento",
    descripcion: "Contactar a PERUGACHI MORALES JUAN ELIAS para recordar pago vencido",
    estado: "en_progreso",
    prioridad: "alta",
    fechaLimite: "2024-12-20",
    asignadoA: "Juan Pérez",
    cliente: "PERUGACHI MORALES JUAN ELIAS"
  },
  {
    id: "2",
    titulo: "Visita domiciliaria",
    descripcion: "Realizar visita a CERVANTES MOROCHO ROSA EMERITA",
    estado: "pendiente",
    prioridad: "media",
    fechaLimite: "2024-12-22",
    asignadoA: "María García",
    cliente: "CERVANTES MOROCHO ROSA EMERITA"
  },
  {
    id: "3",
    titulo: "Enviar recordatorio por correo",
    descripcion: "Enviar recordatorio de pago a MASHABANDA LUMBI SEGUNDO PAUL",
    estado: "completada",
    prioridad: "baja",
    fechaLimite: "2024-12-18",
    asignadoA: "Carlos López",
    cliente: "MASHABANDA LUMBI SEGUNDO PAUL"
  },
  {
    id: "4",
    titulo: "Actualizar información del cliente",
    descripcion: "Verificar y actualizar datos de MEDINA MORAN LEONOR EUGENIA",
    estado: "pendiente",
    prioridad: "media",
    asignadoA: "Ana Martínez",
    cliente: "MEDINA MORAN LEONOR EUGENIA"
  },
  {
    id: "5",
    titulo: "Gestión de cobro",
    descripcion: "Iniciar proceso de cobro a LUMBI PATIN JONATHAN SAUL",
    estado: "en_progreso",
    prioridad: "alta",
    fechaLimite: "2024-12-21",
    asignadoA: "Juan Pérez",
    cliente: "LUMBI PATIN JONATHAN SAUL"
  }
]

const getEstadoColor = (estado: string) => {
  switch (estado) {
    case "pendiente":
      return "bg-gray-100 text-gray-800"
    case "en_progreso":
      return "bg-blue-100 text-blue-800"
    case "completada":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getPrioridadColor = (prioridad: string) => {
  switch (prioridad) {
    case "baja":
      return "bg-green-100 text-green-800"
    case "media":
      return "bg-yellow-100 text-yellow-800"
    case "alta":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getPrioridadIcon = (prioridad: string) => {
  switch (prioridad) {
    case "alta":
      return <AlertCircle className="h-3 w-3" />
    case "media":
      return <Clock className="h-3 w-3" />
    case "baja":
      return <CheckCircle className="h-3 w-3" />
    default:
      return null
  }
}

const getInitials = (nombre: string) => {
  return nombre.split(' ').map(word => word[0]).join('').substring(0, 2)
}

const TareaCard = ({ tarea }: { tarea: Tarea }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="mb-3 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(!isExpanded)}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-sm font-medium mb-1">{tarea.titulo}</CardTitle>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className={getEstadoColor(tarea.estado)}>
                {tarea.estado === "pendiente" ? "Pendiente" : 
                 tarea.estado === "en_progreso" ? "En Progreso" : "Completada"}
              </Badge>
              <Badge variant="outline" className={getPrioridadColor(tarea.prioridad)}>
                <span className="flex items-center gap-1">
                  {getPrioridadIcon(tarea.prioridad)}
                  {tarea.prioridad}
                </span>
              </Badge>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" className="h-6 w-6 p-0">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Cambiar estado</DropdownMenuItem>
              <DropdownMenuItem>Asignar</DropdownMenuItem>
              <DropdownMenuItem>Eliminar</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {tarea.descripcion}
        </p>
        
        <div className="space-y-2">
          {tarea.cliente && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <User className="h-3 w-3" />
              <span>{tarea.cliente}</span>
            </div>
          )}
          
          {tarea.fechaLimite && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(tarea.fechaLimite).toLocaleDateString('es-ES')}</span>
            </div>
          )}
          
          {tarea.asignadoA && (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={`/placeholder-${tarea.asignadoA}.jpg`} />
                <AvatarFallback className="text-xs">{getInitials(tarea.asignadoA)}</AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{tarea.asignadoA}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function TareasBoard() {
  const [tareas] = useState<Tarea[]>(tareasData)

  const tareasPorEstado = {
    pendiente: tareas.filter(t => t.estado === "pendiente"),
    en_progreso: tareas.filter(t => t.estado === "en_progreso"),
    completada: tareas.filter(t => t.estado === "completada")
  }

  const columnas = [
    {
      id: "pendiente",
      titulo: "Pendientes",
      color: "border-gray-200",
      tareas: tareasPorEstado.pendiente
    },
    {
      id: "en_progreso",
      titulo: "En Progreso",
      color: "border-blue-200",
      tareas: tareasPorEstado.en_progreso
    },
    {
      id: "completada",
      titulo: "Completadas",
      color: "border-green-200",
      tareas: tareasPorEstado.completada
    }
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Tablero de Tareas</h2>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columnas.map((columna) => (
          <div key={columna.id} className={`border rounded-lg p-4 ${columna.color} bg-muted/20`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">{columna.titulo}</h3>
              <Badge variant="secondary">{columna.tareas.length}</Badge>
            </div>
            
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {columna.tareas.map((tarea) => (
                <TareaCard key={tarea.id} tarea={tarea} />
              ))}
              
              {columna.tareas.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">No hay tareas en esta columna</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}