"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
  CreditCard,
  AlertCircle
} from "lucide-react"

// Datos de ejemplo
const carteraData = [
  {
    id: "1",
    cliente: "PERUGACHI MORALES JUAN ELIAS",
    operacion: "064000128206",
    producto: "LÍNEA MICROCREDITO",
    montoOriginal: "$5,000.00",
    saldoVencido: "$1,707.68",
    diasVencido: 1521,
    fechaVencimiento: "15/08/2019",
    estado: "vencido",
    calificacion: "E"
  },
  {
    id: "2",
    cliente: "CERVANTES MOROCHO ROSA EMERITA",
    operacion: "064000128207",
    producto: "CRÉDITO CONSUMO",
    montoOriginal: "$3,000.00",
    saldoVencido: "$850.00",
    diasVencido: 15,
    fechaVencimiento: "15/12/2024",
    estado: "vencido",
    calificacion: "C"
  },
  {
    id: "3",
    cliente: "MASHABANDA LUMBI SEGUNDO PAUL",
    operacion: "064000128208",
    producto: "LÍNEA MICROCREDITO",
    montoOriginal: "$7,500.00",
    saldoVencido: "$2,150.50",
    diasVencido: 45,
    fechaVencimiento: "01/11/2024",
    estado: "vencido",
    calificacion: "D"
  },
  {
    id: "4",
    cliente: "MEDINA MORAN LEONOR EUGENIA",
    operacion: "064000128209",
    producto: "CRÉDITO HIPOTECARIO",
    montoOriginal: "$50,000.00",
    saldoVencido: "$0.00",
    diasVencido: 0,
    fechaVencimiento: "15/03/2025",
    estado: "al_dia",
    calificacion: "A"
  },
  {
    id: "5",
    cliente: "LUMBI PATIN JONATHAN SAUL",
    operacion: "064000128210",
    producto: "LÍNEA MICROCREDITO",
    montoOriginal: "$4,000.00",
    saldoVencido: "$1,200.00",
    diasVencido: 30,
    fechaVencimiento: "01/12/2024",
    estado: "vencido",
    calificacion: "C"
  }
]

const getEstadoColor = (estado: string) => {
  switch (estado) {
    case "al_dia":
      return "bg-green-100 text-green-800"
    case "vencido":
      return "bg-red-100 text-red-800"
    case "judicial":
      return "bg-purple-100 text-purple-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getEstadoLabel = (estado: string) => {
  switch (estado) {
    case "al_dia":
      return "Al día"
    case "vencido":
      return "Vencido"
    case "judicial":
      return "Judicial"
    default:
      return estado
  }
}

const getCalificacionColor = (calificacion: string) => {
  switch (calificacion) {
    case "A":
      return "bg-green-100 text-green-800"
    case "B":
      return "bg-blue-100 text-blue-800"
    case "C":
      return "bg-yellow-100 text-yellow-800"
    case "D":
      return "bg-orange-100 text-orange-800"
    case "E":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getVencidoColor = (dias: number) => {
  if (dias === 0) return "text-green-600"
  if (dias <= 30) return "text-yellow-600"
  if (dias <= 60) return "text-orange-600"
  return "text-red-600"
}

export function CarteraTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredCartera, setFilteredCartera] = useState(carteraData)

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    const filtered = carteraData.filter(item =>
      item.cliente.toLowerCase().includes(value.toLowerCase()) ||
      item.operacion.includes(value) ||
      item.producto.toLowerCase().includes(value.toLowerCase())
    )
    setFilteredCartera(filtered)
  }

  const totalVencido = carteraData.reduce((sum, item) => {
    return sum + parseFloat(item.saldoVencido.replace('$', '').replace(',', ''))
  }, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Cartera de Créditos</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Total Vencido: ${totalVencido.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Crédito
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar en cartera..."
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
                <TableHead>Operación</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Monto Original</TableHead>
                <TableHead>Saldo Vencido</TableHead>
                <TableHead>Días Vencido</TableHead>
                <TableHead>Fecha Vencimiento</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Calificación</TableHead>
                <TableHead className="w-[100px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCartera.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    {item.cliente}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {item.operacion}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{item.producto}</span>
                  </TableCell>
                  <TableCell className="font-medium">
                    {item.montoOriginal}
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${item.saldoVencido === '$0.00' ? 'text-green-600' : 'text-red-600'}`}>
                      {item.saldoVencido}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${getVencidoColor(item.diasVencido)}`}>
                      {item.diasVencido}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{item.fechaVencimiento}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getEstadoColor(item.estado)}>
                      {getEstadoLabel(item.estado)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getCalificacionColor(item.calificacion)}>
                      {item.calificacion}
                    </Badge>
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
                          <CreditCard className="h-4 w-4 mr-2" />
                          Registrar pago
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Generar recordatorio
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