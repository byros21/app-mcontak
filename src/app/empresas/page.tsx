"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Building2, Phone, Mail, MapPin, Users, CreditCard, FileText } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Datos de ejemplo para empresas
const empresasData = [
  {
    id: "1",
    nombre: "Empresa ABC S.A.",
    codigoRuc: "123456789001",
    direccion: "Av. Principal 123, Quito",
    responsable: "Juan Carlos Pérez",
    logo: null,
    contacto: JSON.stringify({
      telefono: "022345678",
      email: "contacto@empresaabc.com",
      website: "www.empresaabc.com"
    }),
    totalClientes: 150,
    totalCartera: 2500000,
    totalTareas: 45,
    createdAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "2",
    nombre: "Comercial XYZ Cía. Ltda.",
    codigoRuc: "987654321002",
    direccion: "Calle Secundaria 456, Guayaquil",
    responsable: "María García López",
    logo: null,
    contacto: JSON.stringify({
      telefono: "042345678",
      email: "info@comercialxyz.com",
      website: "www.comercialxyz.com"
    }),
    totalClientes: 89,
    totalCartera: 1800000,
    totalTareas: 32,
    createdAt: "2024-02-20T00:00:00Z"
  },
  {
    id: "3",
    nombre: "Negocios Globales S.A.",
    codigoRuc: "456789123003",
    direccion: "Av. Central 789, Cuenca",
    responsable: "Carlos Rodríguez Martínez",
    logo: null,
    contacto: JSON.stringify({
      telefono: "072345678",
      email: "contacto@negociosglobales.com",
      website: "www.negociosglobales.com"
    }),
    totalClientes: 203,
    totalCartera: 3200000,
    totalTareas: 67,
    createdAt: "2024-03-10T00:00:00Z"
  }
]

export default function EmpresasPage() {
  const [empresas, setEmpresas] = useState(empresasData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingEmpresa, setEditingEmpresa] = useState<any>(null)

  const [formData, setFormData] = useState({
    nombre: "",
    codigoRuc: "",
    direccion: "",
    responsable: "",
    telefono: "",
    email: "",
    website: ""
  })

  // Filtrar empresas
  const empresasFiltradas = empresas.filter(empresa => {
    const matchesSearch = empresa.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         empresa.codigoRuc.includes(searchTerm) ||
                         empresa.responsable.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    const contacto = {
      telefono: formData.telefono,
      email: formData.email,
      website: formData.website
    }

    if (editingEmpresa) {
      // Editar empresa existente
      setEmpresas(prev => prev.map(e => 
        e.id === editingEmpresa.id ? { 
          ...e, 
          ...formData,
          contacto: JSON.stringify(contacto)
        } : e
      ))
    } else {
      // Crear nueva empresa
      const nuevaEmpresa = {
        id: Date.now().toString(),
        ...formData,
        contacto: JSON.stringify(contacto),
        totalClientes: 0,
        totalCartera: 0,
        totalTareas: 0,
        createdAt: new Date().toISOString()
      }
      setEmpresas(prev => [...prev, nuevaEmpresa])
    }
    
    // Resetear formulario
    setFormData({
      nombre: "",
      codigoRuc: "",
      direccion: "",
      responsable: "",
      telefono: "",
      email: "",
      website: ""
    })
    setEditingEmpresa(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (empresa: any) => {
    const contacto = JSON.parse(empresa.contacto)
    setEditingEmpresa(empresa)
    setFormData({
      nombre: empresa.nombre,
      codigoRuc: empresa.codigoRuc,
      direccion: empresa.direccion,
      responsable: empresa.responsable,
      telefono: contacto.telefono || "",
      email: contacto.email || "",
      website: contacto.website || ""
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setEmpresas(prev => prev.filter(e => e.id !== id))
  }

  const parseContacto = (contactoStr: string) => {
    try {
      return JSON.parse(contactoStr)
    } catch {
      return {}
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Empresas</h1>
          <p className="text-muted-foreground">
            Gestiona las empresas, su información y datos de contacto
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Empresa
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>
                {editingEmpresa ? "Editar Empresa" : "Nueva Empresa"}
              </DialogTitle>
              <DialogDescription>
                {editingEmpresa 
                  ? "Actualiza la información de la empresa"
                  : "Agrega una nueva empresa al sistema"
                }
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre de la Empresa</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange("nombre", e.target.value)}
                    placeholder="Empresa ABC S.A."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codigoRuc">RUC</Label>
                  <Input
                    id="codigoRuc"
                    value={formData.codigoRuc}
                    onChange={(e) => handleInputChange("codigoRuc", e.target.value)}
                    placeholder="123456789001"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Input
                  id="direccion"
                  value={formData.direccion}
                  onChange={(e) => handleInputChange("direccion", e.target.value)}
                  placeholder="Av. Principal 123, Quito"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="responsable">Responsable</Label>
                <Input
                  id="responsable"
                  value={formData.responsable}
                  onChange={(e) => handleInputChange("responsable", e.target.value)}
                  placeholder="Juan Carlos Pérez"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input
                    id="telefono"
                    value={formData.telefono}
                    onChange={(e) => handleInputChange("telefono", e.target.value)}
                    placeholder="022345678"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="contacto@empresa.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="website">Sitio Web</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                  placeholder="www.empresa.com"
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button onClick={handleSubmit}>
                {editingEmpresa ? "Actualizar" : "Crear"} Empresa
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Empresas</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{empresas.length}</div>
            <p className="text-xs text-muted-foreground">
              Registradas en el sistema
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {empresas.reduce((sum, e) => sum + e.totalClientes, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Clientes totales
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cartera Total</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${empresas.reduce((sum, e) => sum + e.totalCartera, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Valor total de cartera
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tareas Activas</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {empresas.reduce((sum, e) => sum + e.totalTareas, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Tareas en proceso
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, RUC o responsable..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de empresas */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Empresas</CardTitle>
          <CardDescription>
            Empresas registradas en el sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>RUC</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Clientes</TableHead>
                <TableHead>Cartera</TableHead>
                <TableHead>Tareas</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {empresasFiltradas.map((empresa) => {
                const contacto = parseContacto(empresa.contacto)
                return (
                  <TableRow key={empresa.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={empresa.logo || undefined} />
                          <AvatarFallback>
                            {empresa.nombre.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{empresa.nombre}</div>
                          <div className="text-sm text-muted-foreground">
                            {empresa.direccion}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <Badge variant="outline">
                        {empresa.codigoRuc}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="font-medium">{empresa.responsable}</div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="space-y-1">
                        {contacto.telefono && (
                          <div className="flex items-center gap-1 text-sm">
                            <Phone className="h-3 w-3" />
                            {contacto.telefono}
                          </div>
                        )}
                        {contacto.email && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {contacto.email}
                          </div>
                        )}
                        {contacto.website && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {contacto.website}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">{empresa.totalClientes}</div>
                        <div className="text-sm text-muted-foreground">clientes</div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">
                          ${(empresa.totalCartera / 1000000).toFixed(1)}M
                        </div>
                        <div className="text-sm text-muted-foreground">USD</div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">{empresa.totalTareas}</div>
                        <div className="text-sm text-muted-foreground">tareas</div>
                      </div>
                    </TableCell>
                    
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(empresa)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDelete(empresa.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
          
          {empresasFiltradas.length === 0 && (
            <div className="text-center py-6 text-muted-foreground">
              No se encontraron empresas con los filtros seleccionados
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}