'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Clock, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Circle,
  User,
  Calendar,
  CreditCard,
  Flag,
  MoreHorizontal
} from 'lucide-react'

interface Tarea {
  id: string
  tar_titulo: string
  tar_descripcion?: string
  tar_estado: string
  tar_prioridad: string
  tar_fecha_creacion: string
  tar_fecha_vencimiento?: string
  tar_fecha_completada?: string
  tar_tipo?: string
  tar_observaciones?: string
  createdAt: string
  updatedAt: string
  asesor?: {
    ase_nombre: string
    ase_codigo: string
  }
  cartera?: {
    car_codigo: string
    car_cliente_nombre: string
    car_monto: number
  }
}

interface TareasResponse {
  tareas: Tarea[]
  summary: Array<{
    tar_estado: string
    _count: { tar_estado: number }
  }>
  prioritySummary: Array<{
    tar_prioridad: string
    _count: { tar_prioridad: number }
  }>
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export default function TareasPage() {
  const [tareas, setTareas] = useState<Tarea[]>([])
  const [summary, setSummary] = useState<any[]>([])
  const [prioritySummary, setPrioritySummary] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('all')
  const [prioridadFilter, setPrioridadFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedTarea, setSelectedTarea] = useState<Tarea | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const estadoOptions = [
    { value: 'all', label: 'Todos los estados' },
    { value: 'PENDIENTE', label: 'Pendiente' },
    { value: 'EN_PROGRESO', label: 'En Progreso' },
    { value: 'COMPLETADA', label: 'Completada' },
    { value: 'CANCELADA', label: 'Cancelada' }
  ]

  const prioridadOptions = [
    { value: 'all', label: 'Todas las prioridades' },
    { value: 'ALTA', label: 'Alta' },
    { value: 'MEDIA', label: 'Media' },
    { value: 'BAJA', label: 'Baja' }
  ]

  useEffect(() => {
    fetchTareas()
  }, [currentPage, searchTerm, estadoFilter, prioridadFilter])

  const fetchTareas = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '20'
      })

      if (searchTerm) {
        params.append('search', searchTerm)
      }
      if (estadoFilter !== 'all') {
        params.append('estado', estadoFilter)
      }
      if (prioridadFilter !== 'all') {
        params.append('prioridad', prioridadFilter)
      }

      const response = await fetch(`/api/tareas?${params}`)
      const data: TareasResponse = await response.json()
      
      setTareas(data.tareas)
      setSummary(data.summary)
      setPrioritySummary(data.prioritySummary)
      setTotalPages(data.pagination.pages)
    } catch (error) {
      console.error('Error fetching tareas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const handleEstadoFilter = (value: string) => {
    setEstadoFilter(value)
    setCurrentPage(1)
  }

  const handlePrioridadFilter = (value: string) => {
    setPrioridadFilter(value)
    setCurrentPage(1)
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'PENDIENTE':
        return 'bg-yellow-100 text-yellow-800'
      case 'EN_PROGRESO':
        return 'bg-blue-100 text-blue-800'
      case 'COMPLETADA':
        return 'bg-green-100 text-green-800'
      case 'CANCELADA':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'PENDIENTE':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'EN_PROGRESO':
        return <Circle className="h-4 w-4 text-blue-600" />
      case 'COMPLETADA':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'CANCELADA':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'ALTA':
        return 'bg-red-100 text-red-800'
      case 'MEDIA':
        return 'bg-yellow-100 text-yellow-800'
      case 'BAJA':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPrioridadIcon = (prioridad: string) => {
    switch (prioridad) {
      case 'ALTA':
        return <Flag className="h-4 w-4 text-red-600" />
      case 'MEDIA':
        return <Flag className="h-4 w-4 text-yellow-600" />
      case 'BAJA':
        return <Flag className="h-4 w-4 text-green-600" />
      default:
        return <Flag className="h-4 w-4" />
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('es-EC')
  }

  const isOverdue = (fechaVencimiento?: string) => {
    if (!fechaVencimiento) return false
    return new Date(fechaVencimiento) < new Date()
  }

  // Calculate summary statistics
  const totalTareas = summary.reduce((sum, item) => sum + (item._count.tar_estado || 0), 0)
  const pendientes = summary.find(s => s.tar_estado === 'PENDIENTE')?._count.tar_estado || 0
  const enProgreso = summary.find(s => s.tar_estado === 'EN_PROGRESO')?._count.tar_estado || 0
  const completadas = summary.find(s => s.tar_estado === 'COMPLETADA')?._count.tar_estado || 0

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sistema de Tareas</h1>
            <p className="text-gray-600 mt-2">Asignación y seguimiento de actividades</p>
          </div>
          <div className="flex items-center space-x-2">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Tarea
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Nueva Tarea</DialogTitle>
                  <DialogDescription>
                    Crea una nueva tarea y asígnala a un asesor
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="titulo">Título de la Tarea</Label>
                    <Input id="titulo" placeholder="Título descriptivo" />
                  </div>
                  
                  <div>
                    <Label htmlFor="descripcion">Descripción</Label>
                    <Textarea id="descripcion" placeholder="Descripción detallada de la tarea" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tipo">Tipo de Tarea</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="LLAMADA">Llamada</SelectItem>
                          <SelectItem value="VISITA">Visita</SelectItem>
                          <SelectItem value="EMAIL">Email</SelectItem>
                          <SelectItem value="REPORTE">Reporte</SelectItem>
                          <SelectItem value="GESTION">Gestión</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="prioridad">Prioridad</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar prioridad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ALTA">Alta</SelectItem>
                          <SelectItem value="MEDIA">Media</SelectItem>
                          <SelectItem value="BAJA">Baja</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vencimiento">Fecha Vencimiento</Label>
                      <Input id="vencimiento" type="datetime-local" />
                    </div>
                    <div>
                      <Label htmlFor="asesor">Asesor</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar asesor" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asesor1">Juan Pérez</SelectItem>
                          <SelectItem value="asesor2">María García</SelectItem>
                          <SelectItem value="asesor3">Carlos López</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="cartera">Relacionado con (opcional)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar préstamo o cliente" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cartera1">Préstamo 001 - Juan Pérez</SelectItem>
                        <SelectItem value="cartera2">Préstamo 002 - María García</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="observaciones">Observaciones</Label>
                    <Textarea id="observaciones" placeholder="Notas adicionales" />
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button>
                      Crear Tarea
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalTareas}</div>
              <p className="text-xs text-muted-foreground">
                Actividades registradas
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendientes}</div>
              <p className="text-xs text-muted-foreground">
                Por realizar
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
              <Circle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{enProgreso}</div>
              <p className="text-xs text-muted-foreground">
                En ejecución
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completadas</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completadas}</div>
              <p className="text-xs text-muted-foreground">
                Finalizadas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar tareas..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-full md:w-40">
                  <Select value={estadoFilter} onValueChange={handleEstadoFilter}>
                    <SelectTrigger>
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                    <SelectContent>
                      {estadoOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full md:w-40">
                  <Select value={prioridadFilter} onValueChange={handlePrioridadFilter}>
                    <SelectTrigger>
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Prioridad" />
                    </SelectTrigger>
                    <SelectContent>
                      {prioridadOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Tareas</CardTitle>
            <CardDescription>
              {tareas.length} tareas encontradas
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-4 text-gray-600">Cargando tareas...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tarea</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Asesor</TableHead>
                        <TableHead>Prioridad</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Vencimiento</TableHead>
                        <TableHead>Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tareas.map((tarea) => (
                        <TableRow key={tarea.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{tarea.tar_titulo}</p>
                              {tarea.tar_descripcion && (
                                <p className="text-sm text-gray-500 truncate max-w-48">
                                  {tarea.tar_descripcion}
                                </p>
                              )}
                              {tarea.cartera && (
                                <div className="flex items-center space-x-1 mt-1">
                                  <CreditCard className="h-3 w-3 text-gray-400" />
                                  <span className="text-xs text-gray-500">
                                    {tarea.cartera.car_cliente_nombre}
                                  </span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {tarea.tar_tipo || 'SIN TIPO'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-gray-600" />
                              <span className="text-sm">
                                {tarea.asesor?.ase_nombre || 'Sin asignar'}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getPrioridadIcon(tarea.tar_prioridad)}
                              <Badge className={getPrioridadColor(tarea.tar_prioridad)}>
                                {tarea.tar_prioridad}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getEstadoIcon(tarea.tar_estado)}
                              <Badge className={getEstadoColor(tarea.tar_estado)}>
                                {tarea.tar_estado}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3 text-gray-400" />
                              <span className={`text-sm ${isOverdue(tarea.tar_fecha_vencimiento) ? 'text-red-600 font-medium' : ''}`}>
                                {formatDate(tarea.tar_fecha_vencimiento)}
                              </span>
                              {isOverdue(tarea.tar_fecha_vencimiento) && (
                                <AlertTriangle className="h-3 w-3 text-red-600" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedTarea(tarea)
                                  setIsModalOpen(true)
                                }}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-gray-600">
                      Página {currentPage} de {totalPages}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Anterior
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Siguiente
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}