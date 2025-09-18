'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Clock, 
  User, 
  DollarSign, 
  Calendar,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  MoreVertical
} from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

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

interface TareaCardProps {
  tarea: TareaCobranza
  onEstadoChange?: (tareaId: string, nuevoEstado: string) => void
  onAsignarGestor?: (tareaId: string, gestorId: string) => void
}

export function TareaCard({ tarea, onEstadoChange, onAsignarGestor }: TareaCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const getEstadoColor = (estado: string) => {
    switch (estado.toUpperCase()) {
      case 'NUEVAS': return 'bg-gray-100 text-gray-800'
      case 'ASIGNADAS': return 'bg-blue-100 text-blue-800'
      case 'PROCESO': return 'bg-yellow-100 text-yellow-800'
      case 'SUSPENDIDAS': return 'bg-orange-100 text-orange-800'
      case 'NOTIFICAR': return 'bg-purple-100 text-purple-800'
      case 'FINALIZADAS': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad.toUpperCase()) {
      case 'ALTA': return 'bg-red-100 text-red-800'
      case 'MEDIA': return 'bg-yellow-100 text-yellow-800'
      case 'BAJA': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTipoContactoIcon = (tipo?: string) => {
    switch (tipo?.toUpperCase()) {
      case 'LLAMADA': return <Phone className="h-4 w-4" />
      case 'VISITA': return <User className="h-4 w-4" />
      case 'EMAIL': return <Mail className="h-4 w-4" />
      case 'WHATSAPP': return <MessageCircle className="h-4 w-4" />
      default: return <Phone className="h-4 w-4" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  return (
    <div 
      className="relative w-full h-48 cursor-pointer perspective-1000"
      onMouseEnter={handleFlip}
      onMouseLeave={handleFlip}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front Side */}
        <Card className="absolute w-full h-full backface-hidden border-2 hover:border-blue-300 transition-colors">
          <CardContent className="p-4 h-full flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-sm text-gray-900 mb-1 line-clamp-2">
                  {tarea.tar_titulo}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {tarea.deuda.deu_cliente_nombre}
                </p>
              </div>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <MoreVertical className="h-3 w-3" />
              </Button>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge className={`text-xs ${getEstadoColor(tarea.tar_estado)}`}>
                {tarea.tar_estado}
              </Badge>
              <Badge className={`text-xs ${getPrioridadColor(tarea.tar_prioridad)}`}>
                {tarea.tar_prioridad}
              </Badge>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
              <DollarSign className="h-3 w-3" />
              <span className="font-medium">{formatCurrency(tarea.deuda.deu_monto)}</span>
              {tarea.deuda.deu_diasvencidos && tarea.deuda.deu_diasvencidos > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {tarea.deuda.deu_diasvencidos} días vencido
                </Badge>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="h-3 w-3" />
                <span>
                  {tarea.tar_fecha_vencimiento 
                    ? format(new Date(tarea.tar_fecha_vencimiento), 'dd/MM', { locale: es })
                    : 'Sin fecha'
                  }
                </span>
              </div>
              {tarea.gestor && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <User className="h-3 w-3" />
                  <span>{tarea.gestor.ges_nombre.split(' ')[0]}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Back Side */}
        <Card className="absolute w-full h-full backface-hidden rotate-y-180 border-2 border-blue-300">
          <CardContent className="p-4 h-full flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-sm text-gray-900">
                Detalles de la Tarea
              </h3>
              <Badge className={`text-xs ${getEstadoColor(tarea.tar_estado)}`}>
                {tarea.tar_estado}
              </Badge>
            </div>

            <div className="space-y-2 text-xs flex-1 overflow-y-auto">
              <div>
                <span className="font-medium text-gray-700">Cliente:</span>
                <p className="text-gray-600">{tarea.deuda.deu_cliente_nombre}</p>
                <p className="text-gray-500">{tarea.deuda.cliente.cli_numid}</p>
              </div>

              <div>
                <span className="font-medium text-gray-700">Deuda:</span>
                <p className="text-gray-600">{tarea.deuda.deu_codigo}</p>
                <p className="text-gray-600">
                  Total: {formatCurrency(tarea.deuda.deu_totaldeuda)}
                </p>
              </div>

              {tarea.deuda.cliente.cli_telefonos && (
                <div className="flex items-center gap-1">
                  <Phone className="h-3 w-3 text-gray-500" />
                  <span className="text-gray-600">{tarea.deuda.cliente.cli_telefonos}</span>
                </div>
              )}

              {tarea.tar_observaciones && (
                <div>
                  <span className="font-medium text-gray-700">Observaciones:</span>
                  <p className="text-gray-600 line-clamp-3">{tarea.tar_observaciones}</p>
                </div>
              )}

              {tarea.tar_acuerdos_pago && (
                <div>
                  <span className="font-medium text-gray-700">Acuerdos:</span>
                  <p className="text-gray-600">{tarea.tar_acuerdos_pago}</p>
                </div>
              )}
            </div>

            <div className="mt-auto pt-2 border-t">
              <div className="flex items-center justify-between">
                {tarea.tar_tipo_contacto && (
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    {getTipoContactoIcon(tarea.tar_tipo_contacto)}
                    <span>{tarea.tar_tipo_contacto}</span>
                  </div>
                )}
                {tarea.tar_fecha_completada && (
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <CheckCircle className="h-3 w-3" />
                    <span>Completada</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}