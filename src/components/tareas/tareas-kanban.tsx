"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TareaCardKanban } from "./tarea-card-kanban"
import { 
  Plus, 
  Flag,
  Users,
  Target,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react"

interface TareaKanban {
  id: string
  titulo: string
  descripcion: string
  estado: "nueva" | "asignada" | "en_progreso" | "completada" | "cancelada"
  prioridad: "baja" | "media" | "alta"
  fechaLimite?: string
  asignadoA?: string
  cliente?: {
    id: string
    nombre: string
    identificacion: string
    telefonos?: string
    email?: string
  }
  cartera?: {
    id: string
    montoOriginal: string
    saldoVencido: string
    diasVencido: number
    producto: string
    fechaVencimiento: string
  }
  actividad?: Array<{
    tipo: 'llamada' | 'visita' | 'correo' | 'mensaje' | 'pago' | 'otro'
    fecha: string
    descripcion: string
    resultado?: string
    proximoContacto?: string
  }>
}

interface TareasKanbanProps {
  tareas: TareaKanban[]
  onEstadoChange: (tareaId: string, nuevoEstado: string) => void
  onTareaClick: (tarea: TareaKanban) => void
  onGestionar: (tarea: TareaKanban) => void
}

export function TareasKanban({ tareas, onEstadoChange, onTareaClick, onGestionar }: TareasKanbanProps) {
  const [draggedTarea, setDraggedTarea] = useState<TareaKanban | null>(null)

  const tareasPorEstado = {
    nueva: tareas.filter(t => t.estado === "nueva"),
    asignada: tareas.filter(t => t.estado === "asignada"),
    en_progreso: tareas.filter(t => t.estado === "en_progreso"),
    completada: tareas.filter(t => t.estado === "completada"),
    cancelada: tareas.filter(t => t.estado === "cancelada")
  }

  const handleDragStart = (tarea: TareaKanban) => {
    setDraggedTarea(tarea)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, estadoDestino: string) => {
    e.preventDefault()
    if (draggedTarea && draggedTarea.estado !== estadoDestino) {
      onEstadoChange(draggedTarea.id, estadoDestino)
    }
    setDraggedTarea(null)
  }

  const columnas = [
    {
      id: "nueva",
      titulo: "NUEVAS",
      color: "border-gray-300 bg-gray-50",
      icon: <Flag className="h-4 w-4" />,
      tareas: tareasPorEstado.nueva
    },
    {
      id: "asignada",
      titulo: "ASIGNADAS",
      color: "border-blue-300 bg-blue-50",
      icon: <Users className="h-4 w-4" />,
      tareas: tareasPorEstado.asignada
    },
    {
      id: "en_progreso",
      titulo: "PROCESO",
      color: "border-yellow-300 bg-yellow-50",
      icon: <Target className="h-4 w-4" />,
      tareas: tareasPorEstado.en_progreso
    },
    {
      id: "completada",
      titulo: "COMPLETADAS",
      color: "border-green-300 bg-green-50",
      icon: <CheckCircle className="h-4 w-4" />,
      tareas: tareasPorEstado.completada
    },
    {
      id: "cancelada",
      titulo: "CANCELADAS",
      color: "border-red-300 bg-red-50",
      icon: <AlertCircle className="h-4 w-4" />,
      tareas: tareasPorEstado.cancelada
    }
  ]

  const getPrioridadStats = (tareas: TareaKanban[]) => {
    const stats = { alta: 0, media: 0, baja: 0 }
    tareas.forEach(tarea => {
      stats[tarea.prioridad]++
    })
    return stats
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Tablero Kanban</h2>
        <div className="flex items-center gap-2">
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Nueva Tarea
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {columnas.map((columna) => {
          const stats = getPrioridadStats(columna.tareas)
          
          return (
            <div 
              key={columna.id}
              className={`border rounded-lg p-4 ${columna.color} min-h-[600px]`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, columna.id)}
            >
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {columna.icon}
                    <h3 className="font-medium text-sm">{columna.titulo}</h3>
                  </div>
                  <Badge variant="secondary">{columna.tareas.length}</Badge>
                </div>
                
                {/* Indicadores de prioridad */}
                <div className="flex gap-1">
                  {stats.alta > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {stats.alta}
                    </Badge>
                  )}
                  {stats.media > 0 && (
                    <Badge variant="outline" className="text-xs border-yellow-400 text-yellow-700">
                      {stats.media}
                    </Badge>
                  )}
                  {stats.baja > 0 && (
                    <Badge variant="outline" className="text-xs border-green-400 text-green-700">
                      {stats.baja}
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {columna.tareas.map((tarea) => (
                  <div
                    key={tarea.id}
                    draggable
                    onDragStart={() => handleDragStart(tarea)}
                  >
                    <TareaCardKanban
                      tarea={tarea}
                      onEstadoChange={onEstadoChange}
                      onTareaClick={onTareaClick}
                      onGestionar={onGestionar}
                    />
                  </div>
                ))}
                
                {columna.tareas.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No hay tareas en esta columna</p>
                    <p className="text-xs">Arrastra tareas aquí</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}