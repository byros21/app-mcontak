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
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Upload,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  User,
  CreditCard,
  Calendar,
  MapPin
} from 'lucide-react'
import { ImportCSVModal } from '@/components/import/import-csv-modal'

interface Cliente {
  id: string
  cli_numid: string
  cli_ctasocio?: string
  cli_nombres: string
  cli_fh_nacimiento?: string
  cli_genero?: string
  cli_tipoiden?: string
  cli_ecivil?: string
  cli_telefonos?: string
  cli_direccion?: string
  cli_referencia?: string
  cli_provincia?: string
  cli_canton?: string
  cli_parroquia?: string
  cli_calificacioninterna?: string
  cli_calificacionexterna?: string
  cli_calificacionzima?: string
  cli_observaciones?: string
  createdAt: string
  updatedAt: string
  carteras?: Array<{
    car_monto: number
    car_totaldeuda: number
    car_diasvencidos: number
    car_status: string
  }>
}

interface ClientesResponse {
  clientes: Cliente[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterField, setFilterField] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filterOptions = [
    { value: '', label: 'Todos los campos' },
    { value: 'cli_nombres', label: 'Nombres' },
    { value: 'cli_numid', label: 'Identificación' },
    { value: 'cli_ctasocio', label: 'Cuenta Socio' },
    { value: 'cli_direccion', label: 'Dirección' },
    { value: 'cli_provincia', label: 'Provincia' }
  ]

  useEffect(() => {
    fetchClientes()
  }, [currentPage, searchTerm, filterField])

  const fetchClientes = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '18'
      })

      if (searchTerm) {
        params.append('search', searchTerm)
      }
      if (filterField) {
        params.append('filter', filterField)
      }

      const response = await fetch(`/api/clientes?${params}`)
      const data: ClientesResponse = await response.json()
      
      setClientes(data.clientes)
      setTotalPages(data.pagination.pages)
    } catch (error) {
      console.error('Error fetching clientes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const handleFilterChange = (value: string) => {
    setFilterField(value)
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

  const getGeneroIcon = (genero?: string) => {
    if (genero?.toUpperCase() === 'M') {
      return <User className="h-4 w-4 text-blue-600" />
    } else if (genero?.toUpperCase() === 'F') {
      return <User className="h-4 w-4 text-pink-600" />
    }
    return <User className="h-4 w-4 text-gray-600" />
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Clientes</h1>
            <p className="text-gray-600 mt-2">Administra la información de tus clientes</p>
          </div>
          <div className="flex items-center space-x-2">
            <ImportCSVModal
              type="clientes"
              title="Importar Clientes desde CSV"
              description="Selecciona un archivo CSV para importar clientes masivamente."
              onImportComplete={(result) => {
                if (result.success > 0) {
                  fetchClientes()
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
                  Nuevo Cliente
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Nuevo Cliente</DialogTitle>
                  <DialogDescription>
                    Ingresa la información del nuevo cliente
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nombres">Nombres Completos</Label>
                      <Input id="nombres" placeholder="Nombres completos" />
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
                      <Label htmlFor="tipoId">Tipo Identificación</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CEDULA">Cédula</SelectItem>
                          <SelectItem value="RUC">RUC</SelectItem>
                          <SelectItem value="PASAPORTE">Pasaporte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="genero">Género</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar género" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="M">Masculino</SelectItem>
                          <SelectItem value="F">Femenino</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="civil">Estado Civil</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar estado" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SOLTERO/A">Soltero/a</SelectItem>
                          <SelectItem value="CASADO/A">Casado/a</SelectItem>
                          <SelectItem value="DIVORCIADO/A">Divorciado/a</SelectItem>
                          <SelectItem value="VIUDO/A">Viudo/a</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="direccion">Dirección</Label>
                    <Input id="direccion" placeholder="Dirección completa" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="provincia">Provincia</Label>
                      <Input id="provincia" placeholder="Provincia" />
                    </div>
                    <div>
                      <Label htmlFor="canton">Cantón</Label>
                      <Input id="canton" placeholder="Cantón" />
                    </div>
                    <div>
                      <Label htmlFor="parroquia">Parroquia</Label>
                      <Input id="parroquia" placeholder="Parroquia" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="telefonos">Teléfonos</Label>
                    <Input id="telefonos" placeholder="Teléfonos de contacto" />
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button>
                      Guardar Cliente
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar clientes..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={filterField} onValueChange={handleFilterChange}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filtrar por" />
                  </SelectTrigger>
                  <SelectContent>
                    {filterOptions.map((option) => (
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

        {/* Clients Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Clientes</CardTitle>
            <CardDescription>
              {clientes.length} clientes encontrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-4 text-gray-600">Cargando clientes...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Identificación</TableHead>
                        <TableHead>Cuenta</TableHead>
                        <TableHead>Teléfono</TableHead>
                        <TableHead>Dirección</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clientes.map((cliente) => (
                        <TableRow key={cliente.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              {getGeneroIcon(cliente.cli_genero)}
                              <div>
                                <p className="font-medium">{cliente.cli_nombres}</p>
                                <p className="text-sm text-gray-500">
                                  {cliente.cli_provincia}, {cliente.cli_canton}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm">{cliente.cli_numid}</span>
                              {cliente.cli_tipoiden && (
                                <Badge variant="outline" className="text-xs">
                                  {cliente.cli_tipoiden}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-mono text-sm">{cliente.cli_ctasocio || '-'}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <span className="text-sm">{cliente.cli_telefonos || '-'}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3 text-gray-400" />
                              <span className="text-sm truncate max-w-32">
                                {cliente.cli_direccion || '-'}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {cliente.carteras && cliente.carteras.length > 0 ? (
                              <Badge className={getStatusColor(cliente.carteras[0].car_status)}>
                                {cliente.carteras[0].car_status}
                              </Badge>
                            ) : (
                              <Badge variant="outline">Sin cartera</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedCliente(cliente)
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