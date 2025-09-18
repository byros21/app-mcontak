'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Plus, 
  Users, 
  ArrowRight,
  RotateCcw,
  LayoutList,
  Kanban
} from 'lucide-react'
import { TareaCard } from './tarea-card'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface TareaCobranza {
  id: string
  tar_titulo: string
  tar_descripcion?: string
  tar_estado: string
  tar_prioridad: string
  tar_fecha_creacion: string
  tar_fecha_asignacion?: string
  tar_fecha_vencimiento?: string
  tar_fecha_completada?: string
  tar_tipo_contacto?: string
  tar_resultado_contacto?: string
  tar_observaciones?: string
  tar_acuerdos_pago?: string
  tar_proximo_contacto?: string
  tar_monto_acordado?: number
  tar_fecha_acuerdo?: string
  deuda: {
    id: string
    deu_codigo: string
    deu_cliente_nombre: string
    deu_monto: number
    deu_totaldeuda: number
    deu_diasvencidos?: number
    deu_status: string
    cliente: {
      cli_nombres: string
      cli_numid: string
      cli_telefonos?: string
    }
  }
  gestor?: {
    id: string
    ges_nombre: string
    ges_codigo: string
  }
}

interface KanbanColumnProps {
  title: string
  estado: string
  tareas: TareaCobranza[]
  color: string
  onTareaMove: (tareaId: string, nuevoEstado: string) => void
  onAsignarGestor: (tareaId: string, gestorId: string) => void
}

function SortableTareaCard({ tarea, onAsignarGestor }: { tarea: TareaCobranza, onAsignarGestor: (tareaId: string, gestorId: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: tarea.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TareaCard 
        tarea={tarea} 
        onAsignarGestor={onAsignarGestor}
      />
    </div>
  )
}

function KanbanColumn({ title, estado, tareas, color, onTareaMove, onAsignarGestor }: KanbanColumnProps) {
  const { setNodeRef } = useSortable({ id: estado })

  return (
    <Card className="flex-1 min-w-80 h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            {title}
          </span>
          <Badge variant="secondary" className="text-xs">
            {tareas.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3">
        <SortableContext 
          id={estado} 
          items={tareas.map(t => t.id)} 
          strategy={verticalListSortingStrategy}
        >
          <div ref={setNodeRef} className="space-y-3 max-h-96 overflow-y-auto">
            {tareas.map((tarea) => (
              <SortableTareaCard 
                key={tarea.id} 
                tarea={tarea} 
                onAsignarGestor={onAsignarGestor}
              />
            ))}
          </div>
        </SortableContext>
      </CardContent>
    </Card>
  )
}

interface KanbanBoardProps {
  onToggleView: () => void
}

export function KanbanBoard({ onToggleView }: KanbanBoardProps) {
  const [tareas, setTareas] = useState<TareaCobranza[]>([])
  const [gestores, setGestores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [selectedGestor, setSelectedGestor] = useState<string>('all')

  const sensores = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const columns = [
    { title: 'NUEVAS', estado: 'NUEVAS', color: 'bg-gray-400' },
    { title: 'ASIGNADAS', estado: 'ASIGNADAS', color: 'bg-blue-400' },
    { title: 'PROCESO', estado: 'PROCESO', color: 'bg-yellow-400' },
    { title: 'SUSPENDIDAS', estado: 'SUSPENDIDAS', color: 'bg-orange-400' },
    { title: 'NOTIFICAR', estado: 'NOTIFICAR', color: 'bg-purple-400' },
    { title: 'FINALIZADAS', estado: 'FINALIZADAS', color: 'bg-green-400' },
  ]

  useEffect(() => {
    fetchTareas()
    fetchGestores()
  }, [])

  const fetchTareas = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/tareas-cobranza')
      const data = await response.json()
      setTareas(data.tareas || [])
    } catch (error) {
      console.error('Error fetching tareas:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchGestores = async () => {
    try {
      const response = await fetch('/api/gestores')
      const data = await response.json()
      setGestores(data.gestores || [])
    } catch (error) {
      console.error('Error fetching gestores:', error)
    }
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const tareaId = active.id as string
      const nuevoEstado = over.id as string

      // Actualizar estado en la UI
      setTareas(prev => prev.map(tarea => 
        tarea.id === tareaId ? { ...tarea, tar_estado: nuevoEstado } : tarea
      ))

      // Actualizar en la base de datos
      updateTareaEstado(tareaId, nuevoEstado)
    }

    setActiveId(null)
  }

  const updateTareaEstado = async (tareaId: string, nuevoEstado: string) => {
    try {
      await fetch(`/api/tareas-cobranza/${tareaId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tar_estado: nuevoEstado })
      })
    } catch (error) {
      console.error('Error updating tarea estado:', error)
      // Revertir cambio en caso de error
      fetchTareas()
    }
  }

  const handleAsignarGestor = async (tareaId: string, gestorId: string) => {
    try {
      await fetch(`/api/tareas-cobranza/${tareaId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          gestorId,
          tar_estado: 'ASIGNADAS'
        })
      })
      fetchTareas()
    } catch (error) {
      console.error('Error asignando gestor:', error)
    }
  }

  const filteredTareas = selectedGestor === 'all' 
    ? tareas 
    : tareas.filter(tarea => tarea.gestor?.id === selectedGestor)

  const getTareasByEstado = (estado: string) => {
    return filteredTareas.filter(tarea => tarea.tar_estado === estado)
  }

  const activeTarea = activeId ? tareas.find(t => t.id === activeId) : null

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tablero Kanban</h2>
          <p className="text-gray-600">Gestiona visualmente el flujo de tareas de cobranza</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedGestor} onValueChange={setSelectedGestor}>
            <SelectTrigger className="w-48">
              <Users className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filtrar por gestor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los gestores</SelectItem>
              {gestores.map(gestor => (
                <SelectItem key={gestor.id} value={gestor.id}>
                  {gestor.ges_nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={fetchTareas}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Actualizar
          </Button>
          <Button onClick={onToggleView}>
            <LayoutList className="h-4 w-4 mr-2" />
            Vista Resumen
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <DndContext 
        sensors={sensores}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <KanbanColumn
              key={column.estado}
              title={column.title}
              estado={column.estado}
              tareas={getTareasByEstado(column.estado)}
              color={column.color}
              onTareaMove={updateTareaEstado}
              onAsignarGestor={handleAsignarGestor}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTarea ? (
            <TareaCard tarea={activeTarea} />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {columns.map(column => {
          const count = getTareasByEstado(column.estado).length
          return (
            <Card key={column.estado}>
              <CardContent className="p-4 text-center">
                <div className={`w-3 h-3 rounded-full ${column.color} mx-auto mb-2`} />
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-xs text-gray-600">{column.title}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}