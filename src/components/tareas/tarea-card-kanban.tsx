"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  MoreHorizontal, 
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  User,
  Phone,
  Mail,
  MessageSquare,
  DollarSign,
  FileText,
  Settings
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Actividad {
  tipo: 'llamada' | 'visita' | 'correo' | 'mensaje' | 'pago' | 'otro'
  fecha: string
  descripcion: string
  resultado?: string
  proximoContacto?: string
}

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
  actividad?: Actividad[]
}

interface TareaCardKanbanProps {
  tarea: TareaKanban
  onEstadoChange: (tareaId: string, nuevoEstado: string) => void
  onTareaClick: (tarea: TareaKanban) => void
  onGestionar: (tarea: TareaKanban) => void
}

const getEstadoColor = (estado: string) => {
  switch (estado) {
    case "nueva":
      return "bg-gray-100 text-gray-800"
    case "asignada":
      return "bg-blue-100 text-blue-800"
    case "en_progreso":
      return "bg-yellow-100 text-yellow-800"
    case "completada":
      return "bg-green-100 text-green-800"
    case "cancelada":
      return "bg-red-100 text-red-800"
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

const getActividadIcon = (tipo: string) => {
  switch (tipo) {
    case "llamada":
      return <Phone className="h-4 w-4" />
    case "visita":
      return <User className="h-4 w-4" />
    case "correo":
      return <Mail className="h-4 w-4" />
    case "mensaje":
      return <MessageSquare className="h-4 w-4" />
    case "pago":
      return <DollarSign className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

const getInitials = (nombre: string) => {
  return nombre.split(' ').map(word => word[0]).join('').substring(0, 2)
}

export function TareaCardKanban({ tarea, onEstadoChange, onTareaClick, onGestionar }: TareaCardKanbanProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    if (!showDropdown) {
      setIsFlipped(!isFlipped)
      onTareaClick(tarea)
    }
  }

  const handleDropdownClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowDropdown(!showDropdown)
  }

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case "nueva": return "NUEVA"
      case "asignada": return "ASIGNADA"
      case "en_progreso": return "PROCESO"
      case "completada": return "COMPLETADA"
      case "cancelada": return "CANCELADA"
      default: return estado
    }
  }

  return (
    <div className="relative group">
      <Card 
        className={`mb-3 cursor-pointer transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] ${
          isFlipped ? 'bg-blue-50 border-blue-200' : ''
        }`}
        onClick={handleClick}
      >
        <CardContent className="p-4">
          {/* Front Side */}
          <div className={`${isFlipped ? 'hidden' : 'block'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-sm mb-1 line-clamp-2">{tarea.titulo}</h4>
                <div className="flex items-center gap-1 mb-2">
                  <Badge variant="outline" className={`${getEstadoColor(tarea.estado)} text-xs`}>
                    {getEstadoLabel(tarea.estado)}
                  </Badge>
                  <Badge variant="outline" className={`${getPrioridadColor(tarea.prioridad)} text-xs`}>
                    <span className="flex items-center gap-1">
                      {getPrioridadIcon(tarea.prioridad)}
                      {tarea.prioridad}
                    </span>
                  </Badge>
                </div>
              </div>
              <DropdownMenu open={showDropdown} onOpenChange={setShowDropdown}>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={handleDropdownClick}
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEstadoChange(tarea.id, 'asignada')}>
                    Asignar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEstadoChange(tarea.id, 'en_progreso')}>
                    Iniciar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEstadoChange(tarea.id, 'completada')}>
                    Completar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEstadoChange(tarea.id, 'cancelada')}>
                    Cancelar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2">
              {tarea.cliente && (
                <div className="flex items-center gap-2">
                  <User className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground truncate">
                    {tarea.cliente.nombre}
                  </span>
                </div>
              )}
              
              {tarea.fechaLimite && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(tarea.fechaLimite), "dd/MM/yyyy", { locale: es })}
                  </span>
                </div>
              )}
              
              {tarea.asignadoA && (
                <div className="flex items-center gap-2">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={`/placeholder-${tarea.asignadoA}.jpg`} />
                    <AvatarFallback className="text-xs">{getInitials(tarea.asignadoA)}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{tarea.asignadoA}</span>
                </div>
              )}
              
              {/* Botón Gestionar */}
              <Button 
                size="sm" 
                className="w-full mt-2 text-xs"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowDetailsModal(true)
                }}
              >
                <Settings className="h-3 w-3 mr-1" />
                Gestionar
              </Button>
            </div>
          </div>

          {/* Back Side */}
          <div className={`${isFlipped ? 'block' : 'hidden'}`}>
            <div className="space-y-3">
              <div>
                <h5 className="font-medium text-sm mb-2">Detalles de la Deuda</h5>
                {tarea.cartera && (
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monto Original:</span>
                      <span className="font-medium">{tarea.cartera.montoOriginal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saldo Vencido:</span>
                      <span className="font-medium text-red-600">{tarea.cartera.saldoVencido}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Días Vencido:</span>
                      <span className="font-medium">{tarea.cartera.diasVencido}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Producto:</span>
                      <span className="font-medium">{tarea.cartera.producto}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vencimiento:</span>
                      <span className="font-medium">
                        {format(new Date(tarea.cartera.fechaVencimiento), "dd/MM/yyyy", { locale: es })}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {tarea.actividad && tarea.actividad.length > 0 && (
                <div>
                  <h5 className="font-medium text-sm mb-2">Actividad Reciente</h5>
                  <div className="space-y-1">
                    {tarea.actividad.slice(0, 2).map((act, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs">
                        {getActividadIcon(act.tipo)}
                        <div className="flex-1">
                          <p className="font-medium">{act.descripcion}</p>
                          {act.resultado && (
                            <p className="text-muted-foreground">{act.resultado}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal Detallado de la Tarea */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Gestión de Tarea
            </DialogTitle>
            <DialogDescription>
              Detalles completos y gestión de la tarea de cobranza
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-4">
            {/* Información Principal */}
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Información de la Tarea</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Título</Label>
                  <p className="text-sm text-muted-foreground">{tarea.titulo}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Estado</Label>
                  <Badge className={`${getEstadoColor(tarea.estado)} mt-1`}>
                    {getEstadoLabel(tarea.estado)}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Prioridad</Label>
                  <Badge className={`${getPrioridadColor(tarea.prioridad)} mt-1`}>
                    <span className="flex items-center gap-1">
                      {getPrioridadIcon(tarea.prioridad)}
                      {tarea.prioridad}
                    </span>
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Fecha Límite</Label>
                  <p className="text-sm text-muted-foreground">
                    {tarea.fechaLimite ? format(new Date(tarea.fechaLimite), "dd/MM/yyyy", { locale: es }) : 'Sin fecha'}
                  </p>
                </div>
              </div>
              
              {tarea.descripcion && (
                <div>
                  <Label className="text-sm font-medium">Descripción</Label>
                  <p className="text-sm text-muted-foreground">{tarea.descripcion}</p>
                </div>
              )}
            </div>

            {/* Información del Cliente */}
            {tarea.cliente && (
              <div className="space-y-4">
                <h4 className="font-medium text-lg">Información del Cliente</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Nombre</Label>
                    <p className="text-sm text-muted-foreground">{tarea.cliente.nombre}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Identificación</Label>
                    <p className="text-sm text-muted-foreground">{tarea.cliente.identificacion}</p>
                  </div>
                  {tarea.cliente.telefonos && (
                    <div>
                      <Label className="text-sm font-medium">Teléfonos</Label>
                      <p className="text-sm text-muted-foreground">{tarea.cliente.telefonos}</p>
                    </div>
                  )}
                  {tarea.cliente.email && (
                    <div>
                      <Label className="text-sm font-medium">Email</Label>
                      <p className="text-sm text-muted-foreground">{tarea.cliente.email}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Información de la Cartera */}
            {tarea.cartera && (
              <div className="space-y-4">
                <h4 className="font-medium text-lg">Detalles de la Deuda</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Monto Original</Label>
                    <p className="text-sm text-muted-foreground">{tarea.cartera.montoOriginal}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Saldo Vencido</Label>
                    <p className="text-sm text-muted-foreground text-red-600 font-medium">{tarea.cartera.saldoVencido}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Días Vencido</Label>
                    <p className="text-sm text-muted-foreground">{tarea.cartera.diasVencido} días</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Producto</Label>
                    <p className="text-sm text-muted-foreground">{tarea.cartera.producto}</p>
                  </div>
                  <div className="col-span-2">
                    <Label className="text-sm font-medium">Fecha Vencimiento</Label>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(tarea.cartera.fechaVencimiento), "dd/MM/yyyy", { locale: es })}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Actividad Reciente */}
            {tarea.actividad && tarea.actividad.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-medium text-lg">Actividad Reciente</h4>
                <div className="space-y-3">
                  {tarea.actividad.map((act, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-start gap-3">
                        {getActividadIcon(act.tipo)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {act.tipo}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {format(new Date(act.fecha), "dd/MM/yyyy HH:mm", { locale: es })}
                            </span>
                          </div>
                          <p className="text-sm font-medium">{act.descripcion}</p>
                          {act.resultado && (
                            <p className="text-sm text-muted-foreground mt-1">Resultado: {act.resultado}</p>
                          )}
                          {act.proximoContacto && (
                            <p className="text-sm text-blue-600 mt-1">
                              Próximo contacto: {format(new Date(act.proximoContacto), "dd/MM/yyyy HH:mm", { locale: es })}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Acciones Rápidas */}
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Acciones Rápidas</h4>
              <div className="flex flex-wrap gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    onGestionar(tarea)
                    setShowDetailsModal(false)
                  }}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Iniciar Gestión Call Center
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onEstadoChange(tarea.id, 'en_progreso')}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Marcar en Progreso
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onEstadoChange(tarea.id, 'completada')}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Marcar Completada
                </Button>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}