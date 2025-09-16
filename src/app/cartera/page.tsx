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
import { 
  CreditCard, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Upload,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Calendar,
  MapPin
} from 'lucide-react'
import { ImportCSVModal } from '@/components/import/import-csv-modal'

interface Cartera {
  id: string
  car_codigo: string
  car_cliente: string
  car_cliente_nombre: string
  car_ctasocio?: string
  car_numsucursal?: string
  car_monto: number
  car_tasa: number
  car_totaldeuda: number
  car_fc_desembolso?: string
  car_fc_vencimiento?: string
  car_fc_ultimopago?: string
  car_fc_corte?: string
  car_fc_carga?: string
  car_cap_vigente: number
  car_cap_vencido: number
  car_cap_legal: number
  car_cap_castigado: number
  car_mora: number
  car_interes: number
  car_cap_cuotas?: number
  car_valor_cuota?: number
  car_frecuencia?: string
  car_plazo?: number
  car_diasvencidos?: number
  car_status?: string
  car_condicion?: string
  car_primero?: string
  car_ejecutivo?: string
  car_cejecutivo?: string
  car_gestor?: string
  car_producto?: string
  car_tipo_prod?: string
  car_garante?: string
  car_garantia?: string
  car_abogado?: string
  car_usuario_apro?: string
  car_observaciones?: string
  createdAt: string
  updatedAt: string
  cliente?: {
    cli_nombres: string
    cli_numid: string
    cli_telefonos?: string
    cli_direccion?: string
    cli_provincia?: string
    cli_canton?: string
  }
}

interface CarteraResponse {
  cartera: Cartera[]
  summary: Array<{
    car_status: string
    _count: { car_status: number }
    _sum: {
      car_monto: number | null
      car_totaldeuda: number | null
      car_mora: number | null
    }
  }>
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export default function CarteraPage() {
  const [cartera, setCartera] = useState<Cartera[]>([])
  const [summary, setSummary] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedCartera, setSelectedCartera] = useState<Cartera | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const statusOptions = [
    { value: 'all', label: 'Todos los estados' },
    { value: 'VIGENTE', label: 'Vigente' },
    { value: 'VENCIDO', label: 'Vencido' },
    { value: 'LEGAL', label: 'Legal' },
    { value: 'CASTIGADO', label: 'Castigado' }
  ]

  useEffect(() => {
    fetchCartera()
  }, [currentPage, searchTerm, statusFilter])

  const fetchCartera = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '18'
      })

      if (searchTerm) {
        params.append('search', searchTerm)
      }
      if (statusFilter !== 'all') {
        params.append('status', statusFilter)
      }

      const response = await fetch(`/api/cartera?${params}`)
      const data: CarteraResponse = await response.json()
      
      setCartera(data.cartera)
      setSummary(data.summary)
      setTotalPages(data.pagination.pages)
    } catch (error) {
      console.error('Error fetching cartera:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value)
    setCurrentPage(1)
  }

  const getStatusColor = (status?: string) => {
    if (!status) return 'bg-gray-100 text-gray-800'
    
    switch (status.toUpperCase()) {
      case 'VIGENTE':
        return 'bg-green-100 text-green-800'
      case 'VENCIDO':
        return 'bg-yellow-100 text-yellow-800'
      case 'LEGAL':
        return 'bg-red-100 text-red-800'
      case 'CASTIGADO':
        return 'bg-red-200 text-red-900'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status?: string) => {
    if (!status) return <Clock className="h-4 w-4" />
    
    switch (status.toUpperCase()) {
      case 'VIGENTE':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'VENCIDO':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'LEGAL':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case 'CASTIGADO':
        return <TrendingDown className="h-4 w-4 text-red-700" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  // Calculate summary statistics
  const totalMonto = summary.reduce((sum, item) => sum + (item._sum.car_monto || 0), 0)
  const totalDeuda = summary.reduce((sum, item) => sum + (item._sum.car_totaldeuda || 0), 0)
  const totalMora = summary.reduce((sum, item) => sum + (item._sum.car_mora || 0), 0)
  const totalRecords = summary.reduce((sum, item) => sum + (item._count.car_status || 0), 0)

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Cartera</h1>
            <p className="text-gray-600 mt-2">Control de préstamos y deudas</p>
          </div>
          <div className="flex items-center space-x-2">
            <ImportCSVModal
              type="cartera"
              title="Importar Cartera desde CSV"
              description="Selecciona un archivo CSV para importar registros de cartera masivamente."
              onImportComplete={(result) => {
                if (result.success > 0) {
                  fetchCartera()
                }
              }}
            >
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Importar CSV
              </Button>
            </ImportCSVModal>
            
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nuevo Préstamo
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Nuevo Registro de Cartera</DialogTitle>
                  <DialogDescription>
                    Ingresa la información del nuevo préstamo o deuda
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="codigo">Código de Operación</Label>
                      <Input id="codigo" placeholder="Código único" />
                    </div>
                    <div>
                      <Label htmlFor="cliente">Cliente</Label>
                      <Input id="cliente" placeholder="Nombre del cliente" />
                    </div>
                    <div>
                      <Label htmlFor="identificacion">Identificación</Label>
                      <Input id="identificacion" placeholder="Número de identificación" />
                    </div>
                    <div>
                      <Label htmlFor="cuenta">Cuenta Socio</Label>
                      <Input id="cuenta" placeholder="Número de cuenta" />
                    </div>
                    <div>
                      <Label htmlFor="monto">Monto del Préstamo</Label>
                      <Input id="monto" type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="tasa">Tasa de Interés (%)</Label>
                      <Input id="tasa" type="number" step="0.01" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="desembolso">Fecha Desembolso</Label>
                      <Input id="desembolso" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="vencimiento">Fecha Vencimiento</Label>
                      <Input id="vencimiento" type="date" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="plazo">Plazo (meses)</Label>
                      <Input id="plazo" type="number" placeholder="12" />
                    </div>
                    <div>
                      <Label htmlFor="frecuencia">Frecuencia</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MENSUAL">Mensual</SelectItem>
                          <SelectItem value="QUINCENAL">Quincenal</SelectItem>
                          <SelectItem value="SEMANAL">Semanal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="valor_cuota">Valor Cuota</Label>
                      <Input id="valor_cuota" type="number" step="0.01" placeholder="0.00" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="ejecutivo">Ejecutivo</Label>
                      <Input id="ejecutivo" placeholder="Nombre del ejecutivo" />
                    </div>
                    <div>
                      <Label htmlFor="producto">Producto</Label>
                      <Input id="producto" placeholder="Tipo de producto" />
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button>
                      Guardar Préstamo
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
              <CardTitle className="text-sm font-medium">Total Préstamos</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalMonto)}</div>
              <p className="text-xs text-muted-foreground">
                {totalRecords} registros
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Deuda Total</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalDeuda)}</div>
              <p className="text-xs text-muted-foreground">
                Capital + Intereses
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mora Total</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{formatCurrency(totalMora)}</div>
              <p className="text-xs text-muted-foreground">
                Intereses de mora
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vigentes</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {summary.find(s => s.car_status === 'VIGENTE')?._count.car_status || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                Préstamos al día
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
                    placeholder="Buscar en cartera..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={statusFilter} onValueChange={handleStatusFilter}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Table */}
        <Card>
          <CardHeader>
            <CardTitle>Registros de Cartera</CardTitle>
            <CardDescription>
              {cartera.length} registros encontrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-4 text-gray-600">Cargando cartera...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Código</TableHead>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Monto</TableHead>
                        <TableHead>Deuda Total</TableHead>
                        <TableHead>Días Vencidos</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Ejecutivo</TableHead>
                        <TableHead>Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cartera.map((registro) => (
                        <TableRow key={registro.id}>
                          <TableCell>
                            <span className="font-mono text-sm">{registro.car_codigo}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <User className="h-4 w-4 text-gray-600" />
                              <div>
                                <p className="font-medium">{registro.car_cliente_nombre}</p>
                                <p className="text-sm text-gray-500">
                                  {registro.car_ctasocio || 'N/A'}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{formatCurrency(registro.car_monto)}</span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{formatCurrency(registro.car_totaldeuda)}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3 text-gray-400" />
                              <span className="text-sm">{registro.car_diasvencidos || 0}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(registro.car_status)}
                              <Badge className={getStatusColor(registro.car_status)}>
                                {registro.car_status || 'SIN ESTADO'}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{registro.car_ejecutivo || '-'}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedCartera(registro)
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