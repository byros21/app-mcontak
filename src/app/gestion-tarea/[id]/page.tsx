"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar, 
  Clock, 
  User, 
  DollarSign, 
  AlertCircle,
  CheckCircle,
  PhoneCall,
  PhoneOff,
  CalendarPlus,
  MessageCircle,
  ArrowLeft,
  Save,
  Send,
  PhoneForwarded,
  PhoneMissed,
  Volume2,
  VolumeX
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface Actividad {
  id: string
  tipo: 'llamada' | 'visita' | 'correo' | 'mensaje' | 'pago' | 'agendamiento' | 'otro'
  fecha: string
  descripcion: string
  resultado?: string
  proximoContacto?: string
  duracion?: number
  estado?: 'contactado' | 'no_contactado' | 'agendado' | 'completado'
}

interface TareaGestion {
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
    direccion?: string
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

// Datos de ejemplo
const tareaEjemplo: TareaGestion = {
  id: "1",
  titulo: "Cobro de deuda hipotecaria",
  descripcion: "Gestionar el cobro de la deuda hipotecaria vencida",
  estado: "asignada",
  prioridad: "alta",
  fechaLimite: "2024-12-30",
  asignadoA: "Ana Martínez",
  cliente: {
    id: "1",
    nombre: "Juan Carlos Pérez",
    identificacion: "1234567890",
    telefonos: "0987654321, 022345678",
    email: "juan.perez@email.com",
    direccion: "Av. Principal 123, Quito"
  },
  cartera: {
    id: "1",
    montoOriginal: "$50,000",
    saldoVencido: "$15,000",
    diasVencido: 45,
    producto: "Crédito Hipotecario",
    fechaVencimiento: "2024-11-15"
  },
  actividad: [
    {
      id: "1",
      tipo: "llamada",
      fecha: "2024-12-01T10:30:00",
      descripcion: "Llamada inicial para notificar sobre deuda vencida",
      resultado: "Cliente tomó conocimiento, prometió pagar en 15 días",
      estado: "contactado",
      duracion: 5
    },
    {
      id: "2",
      tipo: "agendamiento",
      fecha: "2024-12-05T14:00:00",
      descripcion: "Seguimiento programado",
      resultado: "No contestó el teléfono",
      estado: "no_contactado",
      proximoContacto: "2024-12-06T10:00:00"
    }
  ]
}

export default function GestionTareaPage() {
  const params = useParams()
  const router = useRouter()
  const [tarea, setTarea] = useState<TareaGestion>(tareaEjemplo)
  const [isCalling, setIsCalling] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [showAgendarModal, setShowAgendarModal] = useState(false)
  const [showNuevaActividadModal, setShowNuevaActividadModal] = useState(false)
  const [nuevaActividad, setNuevaActividad] = useState({
    tipo: "llamada",
    descripcion: "",
    resultado: "",
    proximoContacto: ""
  })

  // Simular llamada telefónica
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isCalling) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isCalling])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleLlamar = () => {
    setIsCalling(true)
    setCallDuration(0)
  }

  const handleColgar = () => {
    setIsCalling(false)
    // Registrar la llamada automáticamente
    const actividad: Actividad = {
      id: Date.now().toString(),
      tipo: "llamada",
      fecha: new Date().toISOString(),
      descripcion: "Llamada telefónica de gestión",
      resultado: `Llamada de ${formatDuration(callDuration)}`,
      estado: "contactado",
      duracion: callDuration
    }
    
    setTarea(prev => ({
      ...prev,
      actividad: [...(prev.actividad || []), actividad]
    }))
    
    setCallDuration(0)
  }

  const handleAgendar = () => {
    setShowAgendarModal(true)
  }

  const handleGuardarActividad = () => {
    const actividad: Actividad = {
      id: Date.now().toString(),
      tipo: nuevaActividad.tipo as any,
      fecha: new Date().toISOString(),
      descripcion: nuevaActividad.descripcion,
      resultado: nuevaActividad.resultado,
      proximoContacto: nuevaActividad.proximoContacto,
      estado: "completado"
    }
    
    setTarea(prev => ({
      ...prev,
      actividad: [...(prev.actividad || []), actividad]
    }))
    
    setNuevaActividad({
      tipo: "llamada",
      descripcion: "",
      resultado: "",
      proximoContacto: ""
    })
    setShowNuevaActividadModal(false)
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "nueva": return "bg-gray-100 text-gray-800"
      case "asignada": return "bg-blue-100 text-blue-800"
      case "en_progreso": return "bg-yellow-100 text-yellow-800"
      case "completada": return "bg-green-100 text-green-800"
      case "cancelada": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getActividadIcon = (tipo: string) => {
    switch (tipo) {
      case "llamada": return <PhoneCall className="h-4 w-4" />
      case "visita": return <User className="h-4 w-4" />
      case "correo": return <Mail className="h-4 w-4" />
      case "mensaje": return <MessageSquare className="h-4 w-4" />
      case "pago": return <DollarSign className="h-4 w-4" />
      case "agendamiento": return <CalendarPlus className="h-4 w-4" />
      default: return <MessageCircle className="h-4 w-4" />
    }
  }

  const getActividadEstadoIcon = (estado?: string) => {
    switch (estado) {
      case "contactado": return <CheckCircle className="h-3 w-3 text-green-600" />
      case "no_contactado": return <PhoneMissed className="h-3 w-3 text-red-600" />
      case "agendado": return <Calendar className="h-3 w-3 text-blue-600" />
      case "completado": return <CheckCircle className="h-3 w-3 text-green-600" />
      default: return <AlertCircle className="h-3 w-3 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Gestión de Tarea</h1>
            <p className="text-muted-foreground">
              Gestión call center de la tarea de cobranza
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className={`${getEstadoColor(tarea.estado)}`}>
            {tarea.estado.toUpperCase()}
          </Badge>
          <Badge variant="outline">
            {tarea.prioridad.toUpperCase()}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Panel Izquierdo - Información */}
        <div className="lg:col-span-1 space-y-6">
          {/* Información del Cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Información del Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {tarea.cliente && (
                <>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={`/placeholder-${tarea.cliente.nombre}.jpg`} />
                      <AvatarFallback>
                        {tarea.cliente.nombre.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{tarea.cliente.nombre}</h3>
                      <p className="text-sm text-muted-foreground">{tarea.cliente.identificacion}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{tarea.cliente.telefonos}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{tarea.cliente.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{tarea.cliente.direccion}</span>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Información de la Deuda */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Detalles de la Deuda
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {tarea.cartera && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Monto Original:</span>
                    <span className="font-medium">{tarea.cartera.montoOriginal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Saldo Vencido:</span>
                    <span className="font-medium text-red-600">{tarea.cartera.saldoVencido}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Días Vencido:</span>
                    <span className="font-medium">{tarea.cartera.diasVencido} días</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Producto:</span>
                    <span className="font-medium">{tarea.cartera.producto}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Vencimiento:</span>
                    <span className="font-medium">
                      {format(new Date(tarea.cartera.fechaVencimiento), "dd/MM/yyyy", { locale: es })}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Panel de Control de Llamada */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Panel de Llamada
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-3">
                {isCalling ? (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-mono">{formatDuration(callDuration)}</div>
                      <p className="text-sm text-muted-foreground">Llamando...</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="destructive" 
                        className="flex-1"
                        onClick={handleColgar}
                      >
                        <PhoneOff className="h-4 w-4 mr-2" />
                        Colgar
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => setIsCalling(false)}
                      >
                        <VolumeX className="h-4 w-4 mr-2" />
                        Silenciar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={handleLlamar}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Iniciar Llamada
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleAgendar}
                    >
                      <CalendarPlus className="h-4 w-4 mr-2" />
                      Agendar Seguimiento
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setShowNuevaActividadModal(true)}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Registrar Actividad
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel Derecho - Gestión */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="actividad" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="actividad">Actividad</TabsTrigger>
              <TabsTrigger value="detalles">Detalles</TabsTrigger>
              <TabsTrigger value="historial">Historial</TabsTrigger>
            </TabsList>

            <TabsContent value="actividad" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Actividad Reciente</CardTitle>
                  <CardDescription>
                    Registro de actividades y gestiones realizadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tarea.actividad && tarea.actividad.length > 0 ? (
                      tarea.actividad.map((actividad) => (
                        <div key={actividad.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {getActividadIcon(actividad.tipo)}
                              <Badge variant="outline" className="text-xs">
                                {actividad.tipo}
                              </Badge>
                              {getActividadEstadoIcon(actividad.estado)}
                            </div>
                            <div className="text-right text-sm text-muted-foreground">
                              {format(new Date(actividad.fecha), "dd/MM/yyyy HH:mm", { locale: es })}
                              {actividad.duracion && (
                                <span className="ml-2">({actividad.duracion}s)</span>
                              )}
                            </div>
                          </div>
                          <p className="text-sm font-medium mb-1">{actividad.descripcion}</p>
                          {actividad.resultado && (
                            <p className="text-sm text-muted-foreground mb-1">
                              Resultado: {actividad.resultado}
                            </p>
                          )}
                          {actividad.proximoContacto && (
                            <p className="text-sm text-blue-600">
                              Próximo contacto: {format(new Date(actividad.proximoContacto), "dd/MM/yyyy HH:mm", { locale: es })}
                            </p>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No hay actividades registradas</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="detalles" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Detalles de la Tarea</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Título</Label>
                    <p className="text-lg font-medium">{tarea.titulo}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Descripción</Label>
                    <p className="text-muted-foreground">{tarea.descripcion}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Fecha Límite</Label>
                      <p className="text-muted-foreground">
                        {tarea.fechaLimite ? format(new Date(tarea.fechaLimite), "dd/MM/yyyy", { locale: es }) : 'Sin fecha'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Asignado a</Label>
                      <p className="text-muted-foreground">{tarea.asignadoA || 'Sin asignar'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="historial" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Historial Completo</CardTitle>
                  <CardDescription>
                    Todas las actividades registradas en orden cronológico
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {tarea.actividad && tarea.actividad.length > 0 ? (
                      tarea.actividad
                        .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
                        .map((actividad) => (
                          <div key={actividad.id} className="flex items-center gap-3 p-2 border-b">
                            {getActividadIcon(actividad.tipo)}
                            <div className="flex-1">
                              <p className="text-sm font-medium">{actividad.descripcion}</p>
                              <p className="text-xs text-muted-foreground">
                                {format(new Date(actividad.fecha), "dd/MM/yyyy HH:mm", { locale: es })}
                              </p>
                            </div>
                            {getActividadEstadoIcon(actividad.estado)}
                          </div>
                        ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No hay historial disponible</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Modal Agendar Seguimiento */}
      <Dialog open={showAgendarModal} onOpenChange={setShowAgendarModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Agendar Seguimiento</DialogTitle>
            <DialogDescription>
              Programa un nuevo seguimiento para esta tarea
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="fecha">Fecha y Hora</Label>
              <Input 
                id="fecha" 
                type="datetime-local" 
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo de Seguimiento</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="llamada">Llamada</SelectItem>
                  <SelectItem value="visita">Visita</SelectItem>
                  <SelectItem value="correo">Correo</SelectItem>
                  <SelectItem value="mensaje">Mensaje</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notas">Notas</Label>
              <Textarea 
                id="notas" 
                placeholder="Agrega notas sobre el seguimiento..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAgendarModal(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setShowAgendarModal(false)}>
              Agendar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Nueva Actividad */}
      <Dialog open={showNuevaActividadModal} onOpenChange={setShowNuevaActividadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Nueva Actividad</DialogTitle>
            <DialogDescription>
              Registra una nueva actividad en la gestión de esta tarea
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tipo-actividad">Tipo de Actividad</Label>
              <Select 
                value={nuevaActividad.tipo} 
                onValueChange={(value) => setNuevaActividad(prev => ({ ...prev, tipo: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="llamada">Llamada</SelectItem>
                  <SelectItem value="visita">Visita</SelectItem>
                  <SelectItem value="correo">Correo</SelectItem>
                  <SelectItem value="mensaje">Mensaje</SelectItem>
                  <SelectItem value="pago">Pago</SelectItem>
                  <SelectItem value="agendamiento">Agendamiento</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea 
                id="descripcion"
                value={nuevaActividad.descripcion}
                onChange={(e) => setNuevaActividad(prev => ({ ...prev, descripcion: e.target.value }))}
                placeholder="Describe la actividad realizada..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="resultado">Resultado</Label>
              <Textarea 
                id="resultado"
                value={nuevaActividad.resultado}
                onChange={(e) => setNuevaActividad(prev => ({ ...prev, resultado: e.target.value }))}
                placeholder="Resultado de la actividad..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proximo-contacto">Próximo Contacto</Label>
              <Input 
                id="proximo-contacto"
                type="datetime-local"
                value={nuevaActividad.proximoContacto}
                onChange={(e) => setNuevaActividad(prev => ({ ...prev, proximoContacto: e.target.value }))}
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNuevaActividadModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleGuardarActividad}>
              <Save className="h-4 w-4 mr-2" />
              Guardar Actividad
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}