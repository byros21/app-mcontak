"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Download, Filter, RotateCcw } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface FiltrosReportesProps {
  onAplicarFiltros: (filtros: any) => void
  onExportar: () => void
  empresas: Array<{ id: string; nombre: string }>
}

export function FiltrosReportes({ onAplicarFiltros, onExportar, empresas }: FiltrosReportesProps) {
  const [filtros, setFiltros] = useState({
    empresa: '',
    fechaInicio: undefined as Date | undefined,
    fechaFin: undefined as Date | undefined,
    gestor: '',
    estado: '',
    tipoReporte: 'general'
  })

  const handleAplicar = () => {
    onAplicarFiltros(filtros)
  }

  const handleLimpiar = () => {
    setFiltros({
      empresa: '',
      fechaInicio: undefined,
      fechaFin: undefined,
      gestor: '',
      estado: '',
      tipoReporte: 'general'
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Filtros del Reporte
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleLimpiar}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Limpiar
            </Button>
            <Button size="sm" onClick={onExportar}>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {/* Empresa */}
          <div className="space-y-2">
            <Label>Empresa</Label>
            <Select value={filtros.empresa} onValueChange={(value) => setFiltros(prev => ({ ...prev, empresa: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todas</SelectItem>
                {empresas.map((empresa) => (
                  <SelectItem key={empresa.id} value={empresa.id}>
                    {empresa.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fecha Inicio */}
          <div className="space-y-2">
            <Label>Fecha Inicio</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filtros.fechaInicio ? (
                    format(filtros.fechaInicio, "PPP", { locale: es })
                  ) : (
                    <span>Seleccionar fecha</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={filtros.fechaInicio}
                  onSelect={(date) => setFiltros(prev => ({ ...prev, fechaInicio: date }))}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Fecha Fin */}
          <div className="space-y-2">
            <Label>Fecha Fin</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filtros.fechaFin ? (
                    format(filtros.fechaFin, "PPP", { locale: es })
                  ) : (
                    <span>Seleccionar fecha</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={filtros.fechaFin}
                  onSelect={(date) => setFiltros(prev => ({ ...prev, fechaFin: date }))}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Gestor */}
          <div className="space-y-2">
            <Label>Gestor</Label>
            <Input
              placeholder="Todos los gestores"
              value={filtros.gestor}
              onChange={(e) => setFiltros(prev => ({ ...prev, gestor: e.target.value }))}
            />
          </div>

          {/* Estado */}
          <div className="space-y-2">
            <Label>Estado</Label>
            <Select value={filtros.estado} onValueChange={(value) => setFiltros(prev => ({ ...prev, estado: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todos</SelectItem>
                <SelectItem value="nueva">Nuevas</SelectItem>
                <SelectItem value="asignada">Asignadas</SelectItem>
                <SelectItem value="en_progreso">En Progreso</SelectItem>
                <SelectItem value="completada">Completadas</SelectItem>
                <SelectItem value="cancelada">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tipo Reporte */}
          <div className="space-y-2">
            <Label>Tipo Reporte</Label>
            <Select value={filtros.tipoReporte} onValueChange={(value) => setFiltros(prev => ({ ...prev, tipoReporte: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="eficiencia">Eficiencia</SelectItem>
                <SelectItem value="cobranza">Cobranza</SelectItem>
                <SelectItem value="gestores">Gestores</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button onClick={handleAplicar}>
            <Filter className="h-4 w-4 mr-2" />
            Aplicar Filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}