"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Phone, Mail, MapPin, Building2, Users, CheckSquare, TrendingUp } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Datos de ejemplo para gestores
const gestoresData = [
  {
    id: "1",
    nombres: "Juan Pérez",
    dni: "12345678",
    foto: null,
    telefono: "0987654321",
    direccion: "Av. Principal 123",
    email: "juan.perez@email.com",
    especialidad: "cobranza",
    estado: "activo",
    totalRecaudaciones: 15,
    totalTareas: 25,
    montoRecaudado: 15420.50
  },
  {
    id: "2",
    nombres: "Ana Martínez",
    dni: "87654321",
    foto: null,
    telefono: "0998765432",
    direccion: "Calle Secundaria 456",
    email: "ana.martinez@email.com",
    especialidad: "negociación",
    estado: "activo",
    totalRecaudaciones: 12,
    totalTareas: 20,
    montoRecaudado: 12350.00
  },
  {
    id: "3",
    nombres: "Carlos López",
    dni: "11223344",
    foto: null,
    telefono: "0976543210",
    direccion: "Av. Central 789",
    email: "carlos.lopez@email.com",
    especialidad: "legal",
    estado: "inactivo",
    totalRecaudaciones: 8,
    totalTareas: 15,
    montoRecaudado: 8750.25
  }
]

export default function GestoresPage() {
  const [gestores, setGestores] = useState(gestoresData)
  const [searchTerm, setSearchTerm] = useState("")
  const [filtroEstado, setFiltroEstado] = useState("todos")
  const [filtroEspecialidad, setFiltroEspecialidad] = useState("todos")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGestor, setEditingGestor] = useState<any>(null)

  const [formData, setFormData] = useState({
    nombres: "",
    dni: "",
    telefono: "",
    direccion: "",
    email: "",
    especialidad: "cobranza",
    estado: "activo"
  })

  // Filtrar gestores
  const gestoresFiltrados = gestores.filter(gestor => {
    const matchesSearch = gestor.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gestor.dni.includes(searchTerm) ||
                         gestor.email?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesEstado = filtroEstado === "todos" || gestor.estado === filtroEstado
    const matchesEspecialidad = filtroEspecialidad === "todos" || gestor.especialidad === filtroEspecialidad
    
    return matchesSearch && matchesEstado && matchesEspecialidad
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (editingGestor) {
      // Editar gestor existente
      setGestores(prev => prev.map(g => 
        g.id === editingGestor.id ? { ...g, ...formData } : g
      ))
    } else {
      // Crear nuevo gestor
      const nuevoGestor = {
        id: Date.now().toString(),
        ...formData,
        totalRecaudaciones: 0,
        totalTareas: 0,
        montoRecaudado: 0
      }
      setGestores(prev => [...prev, nuevoGestor])
    }
    
    // Resetear formulario
    setFormData({
      nombres: "",
      dni: "",
      telefono: "",
      direccion: "",
      email: "",
      especialidad: "cobranza",
      estado: "activo"
    })
    setEditingGestor(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (gestor: any) => {
    setEditingGestor(gestor)
    setFormData({
      nombres: gestor.nombres,
      dni: gestor.dni,
      telefono: gestor.telefono,
      direccion: gestor.direccion,
      email: gestor.email,
      especialidad: gestor.especialidad,
      estado: gestor.estado
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setGestores(prev => prev.filter(g => g.id !== id))
  }

  const getEstadoBadge = (estado: string) => {
    return estado === "activo" ? (
      <Badge className="bg-green-100 text-green-800">Activo</Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800">Inactivo</Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestores de Cobranza</h1>
          <p className="text-muted-foreground">
            Gestiona los agentes de cobranza, su desempeño y actividades
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Gestor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>
                {editingGestor ? "Editar Gestor" : "Nuevo Gestor"}
              </DialogTitle>
              <DialogDescription>
                {editingGestor 
                  ? "Actualiza la información del gestor de cobranza"
                  : "Agrega un nuevo gestor de cobranza al sistema"
                }
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombres">Nombres</Label>
                  <Input
                    id="nombres"
                    value={formData.nombres}
                    onChange={(e) => handleInputChange("nombres", e.target.value)}
                    placeholder="Juan Pérez"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dni">DNI</Label>
                  <Input
                    id="dni"
                    value={formData.dni}
                    onChange={(e) => handleInputChange("dni", e.target.value)}
                    placeholder="12345678"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input
                    id="telefono"
                    value={formData.telefono}
                    onChange={(e) => handleInputChange("telefono", e.target.value)}
                    placeholder="0987654321"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="juan@email.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Input
                  id="direccion"
                  value={formData.direccion}
                  onChange={(e) => handleInputChange("direccion", e.target.value)}
                  placeholder="Av. Principal 123"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="especialidad">Especialidad</Label>
                  <Select 
                    value={formData.especialidad} 
                    onValueChange={(value) => handleInputChange("especialidad", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cobranza">Cobranza</SelectItem>
                      <SelectItem value="negociación">Negociación</SelectItem>
                      <SelectItem value="legal">Legal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estado">Estado</Label>
                  <Select 
                    value={formData.estado} 
                    onValueChange={(value) => handleInputChange("estado", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="activo">Activo</SelectItem>
                      <SelectItem value="inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              <Button onClick={handleSubmit}>
                {editingGestor ? "Actualizar" : "Crear"} Gestor
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gestores</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{gestores.length}</div>
            <p className="text-xs text-muted-foreground">
              {gestores.filter(g => g.estado === "activo").length} activos
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recaudaciones</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {gestores.reduce((sum, g) => sum + g.totalRecaudaciones, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              En el último mes
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {gestores.reduce((sum, g) => sum + g.totalTareas, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Asignadas actualmente
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monto Recaudado</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${gestores.reduce((sum, g) => sum + g.montoRecaudado, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Total recaudado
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
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, DNI o email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={filtroEstado} onValueChange={setFiltroEstado}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los estados</SelectItem>
                <SelectItem value="activo">Activos</SelectItem>
                <SelectItem value="inactivo">Inactivos</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={filtroEspecialidad} onValueChange={setFiltroEspecialidad}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Especialidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas las especialidades</SelectItem>
                <SelectItem value="cobranza">Cobranza</SelectItem>
                <SelectItem value="negociación">Negociación</SelectItem>
                <SelectItem value="legal">Legal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de gestores */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Gestores</CardTitle>
          <CardDescription>
            Gestores de cobranza registrados en el sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gestor</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Especialidad</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Recaudaciones</TableHead>
                <TableHead>Tareas</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {gestoresFiltrados.map((gestor) => (
                <TableRow key={gestor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={gestor.foto || undefined} />
                        <AvatarFallback>
                          {gestor.nombres.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{gestor.nombres}</div>
                        <div className="text-sm text-muted-foreground">DNI: {gestor.dni}</div>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3" />
                        {gestor.telefono}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {gestor.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {gestor.direccion}
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <Badge variant="outline">
                      {gestor.especialidad}
                    </Badge>
                  </TableCell>
                  
                  <TableCell>
                    {getEstadoBadge(gestor.estado)}
                  </TableCell>
                  
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium">{gestor.totalRecaudaciones}</div>
                      <div className="text-sm text-muted-foreground">recaudaciones</div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium">{gestor.totalTareas}</div>
                      <div className="text-sm text-muted-foreground">tareas</div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="text-right font-medium">
                      ${gestor.montoRecaudado.toLocaleString()}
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
                        <DropdownMenuItem onClick={() => handleEdit(gestor)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(gestor.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {gestoresFiltrados.length === 0 && (
            <div className="text-center py-6 text-muted-foreground">
              No se encontraron gestores con los filtros seleccionados
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}