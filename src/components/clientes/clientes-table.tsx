"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  MoreHorizontal, 
  Search, 
  Plus, 
  Download,
  Filter,
  Eye,
  Edit,
  Trash2
} from "lucide-react"

// Datos de ejemplo
const clientesData = [
  {
    id: "1",
    nombre: "PERUGACHI MORALES JUAN ELIAS",
    identificacion: "1750279539",
    email: "juan.perugachi@email.com",
    telefono: "0979749196",
    direccion: "N85JOSE ORDOÑEZ OE3-414OE3J",
    estado: "activo",
    diasVencido: 0,
    totalDeuda: "$1,707.68"
  },
  {
    id: "2",
    nombre: "CERVANTES MOROCHO ROSA EMERITA",
    identificacion: "1750279540",
    email: "rosa.cervantes@email.com",
    telefono: "0987654321",
    direccion: "Av. Principal 123",
    estado: "activo",
    diasVencido: 15,
    totalDeuda: "$850.00"
  },
  {
    id: "3",
    nombre: "MASHABANDA LUMBI SEGUNDO PAUL",
    identificacion: "1750279541",
    email: "paul.mashabanda@email.com",
    telefono: "0998765432",
    direccion: "Calle Secundaria 456",
    estado: "inactivo",
    diasVencido: 45,
    totalDeuda: "$2,150.50"
  },
  {
    id: "4",
    nombre: "MEDINA MORAN LEONOR EUGENIA",
    identificacion: "1750279542",
    email: "leonor.medina@email.com",
    telefono: "0954321098",
    direccion: "Av. Central 789",
    estado: "activo",
    diasVencido: 0,
    totalDeuda: "$650.25"
  },
  {
    id: "5",
    nombre: "LUMBI PATIN JONATHAN SAUL",
    identificacion: "1750279543",
    email: "jonathan.lumbi@email.com",
    telefono: "0912345678",
    direccion: "Calle Terciaria 321",
    estado: "activo",
    diasVencido: 30,
    totalDeuda: "$1,200.00"
  }
]

const getEstadoColor = (estado: string) => {
  switch (estado) {
    case "activo":
      return "bg-green-100 text-green-800"
    case "inactivo":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getVencidoColor = (dias: number) => {
  if (dias === 0) return "text-green-600"
  if (dias <= 30) return "text-yellow-600"
  return "text-red-600"
}

export function ClientesTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredClientes, setFilteredClientes] = useState(clientesData)

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    const filtered = clientesData.filter(cliente =>
      cliente.nombre.toLowerCase().includes(value.toLowerCase()) ||
      cliente.identificacion.includes(value) ||
      cliente.email.toLowerCase().includes(value.toLowerCase())
    )
    setFilteredClientes(filtered)
  }

  const getInitials = (nombre: string) => {
    return nombre.split(' ').map(word => word[0]).join('').substring(0, 2)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Lista de Clientes</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Cliente
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar clientes..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Identificación</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Días Vencido</TableHead>
                <TableHead>Total Deuda</TableHead>
                <TableHead className="w-[100px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClientes.map((cliente) => (
                <TableRow key={cliente.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={`/placeholder-avatar-${cliente.id}.jpg`} />
                        <AvatarFallback>{getInitials(cliente.nombre)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{cliente.nombre}</p>
                        <p className="text-sm text-muted-foreground truncate max-w-[200px]">
                          {cliente.direccion}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {cliente.identificacion}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{cliente.email}</p>
                      <p className="text-sm text-muted-foreground">{cliente.telefono}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getEstadoColor(cliente.estado)}>
                      {cliente.estado}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${getVencidoColor(cliente.diasVencido)}`}>
                      {cliente.diasVencido}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">
                    {cliente.totalDeuda}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}