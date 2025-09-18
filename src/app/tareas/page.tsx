"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { TareasBoard } from "@/components/tareas/tareas-board"
import { TareasKanban } from "@/components/tareas/tareas-kanban"
import { TareasMetrics } from "@/components/tareas/tareas-metrics"
import { ImportCsvModal } from "@/components/import/import-csv-modal"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Upload, Table, KanbanSquare } from "lucide-react"

// Datos de ejemplo para las métricas
const metricsData = {
  totalTareas: 50, // Actualizado de 45 a 50 (8 tareas en total)
  tareasCompletadas: 12,
  tareasEnProgreso: 8,
  tareasPendientes: 25,
  tareasVencidas: 5,
  tasaCompletitud: 27
}

// Datos de ejemplo para el kanban
const tareasKanbanData = [
  {
    id: "1",
    titulo: "Cobro de deuda hipotecaria",
    descripcion: "Contactar a PERUGACHI MORALES JUAN ELIAS para gestionar pago de deuda hipotecaria vencida",
    estado: "nueva" as const,
    prioridad: "alta" as const,
    fechaLimite: "2024-12-20",
    asignadoA: "Luisa Martinez",
    cliente: {
      id: "1",
      nombre: "PERUGACHI MORALES JUAN ELIAS",
      identificacion: "1750279539",
      telefonos: "0979749196",
      email: "juan.perugachi@email.com"
    },
    cartera: {
      id: "1",
      montoOriginal: "$50,000.00",
      saldoVencido: "$15,000.00",
      diasVencido: 45,
      producto: "CRÉDITO HIPOTECARIO",
      fechaVencimiento: "2024-11-15"
    },
    actividad: [
      {
        tipo: "llamada" as const,
        fecha: "2024-12-15",
        descripcion: "Llamada inicial al cliente",
        resultado: "Cliente promete pagar en 3 días"
      }
    ]
  },
  {
    id: "2",
    titulo: "Renegociación de préstamo personal",
    descripcion: "Renegociar condiciones de préstamo con CERVANTES MOROCHO ROSA EMERITA",
    estado: "asignada" as const,
    prioridad: "media" as const,
    fechaLimite: "2024-12-22",
    asignadoA: "Ana Torres",
    cliente: {
      id: "2",
      nombre: "CERVANTES MOROCHO ROSA EMERITA",
      identificacion: "1750279540",
      telefonos: "0987654321",
      email: "rosa.cervantes@email.com"
    },
    cartera: {
      id: "2",
      montoOriginal: "$10,000.00",
      saldoVencido: "$3,500.00",
      diasVencido: 30,
      producto: "PRÉSTAMO PERSONAL",
      fechaVencimiento: "2024-11-25"
    }
  },
  {
    id: "3",
    titulo: "Gestión de tarjeta de crédito",
    descripcion: "Recuperar deuda de tarjeta de crédito de MASHABANDA LUMBI SEGUNDO PAUL",
    estado: "en_progreso" as const,
    prioridad: "alta" as const,
    fechaLimite: "2024-12-18",
    asignadoA: "Carlos López",
    cliente: {
      id: "3",
      nombre: "MASHABANDA LUMBI SEGUNDO PAUL",
      identificacion: "1750279541",
      telefonos: "0998765432",
      email: "paul.mashabanda@email.com"
    },
    cartera: {
      id: "3",
      montoOriginal: "$5,000.00",
      saldoVencido: "$2,150.50",
      diasVencido: 60,
      producto: "TARJETA DE CRÉDITO",
      fechaVencimiento: "2024-10-25"
    },
    actividad: [
      {
        tipo: "visita" as const,
        fecha: "2024-12-10",
        descripcion: "Visita domiciliaria",
        resultado: "Cliente no encontrado, se dejó nota"
      },
      {
        tipo: "llamada" as const,
        fecha: "2024-12-12",
        descripcion: "Seguimiento telefónico",
        resultado: "Cliente acepta pagar el 50% esta semana"
      }
    ]
  },
  // 5 tareas adicionales
  {
    id: "4",
    titulo: "Recuperación de préstamo vehicular",
    descripcion: "Gestionar pago de préstamo vehicular de MEDINA MORAN LEONOR EUGENIA",
    estado: "nueva" as const,
    prioridad: "alta" as const,
    fechaLimite: "2024-12-25",
    asignadoA: "Luisa Martinez",
    cliente: {
      id: "4",
      nombre: "MEDINA MORAN LEONOR EUGENIA",
      identificacion: "1750279542",
      telefonos: "0965432109",
      email: "leonor.medina@email.com"
    },
    cartera: {
      id: "4",
      montoOriginal: "$25,000.00",
      saldoVencido: "$8,750.00",
      diasVencido: 90,
      producto: "PRÉSTAMO VEHICULAR",
      fechaVencimiento: "2024-09-25"
    }
  },
  {
    id: "5",
    titulo: "Negociación de deuda comercial",
    descripcion: "Negociar plan de pagos con LUMBI PATIN JONATHAN SAUL por deuda comercial",
    estado: "asignada" as const,
    prioridad: "media" as const,
    fechaLimite: "2024-12-28",
    asignadoA: "Ana Torres",
    cliente: {
      id: "5",
      nombre: "LUMBI PATIN JONATHAN SAUL",
      identificacion: "1750279543",
      telefonos: "0954321098",
      email: "jonathan.lumbi@email.com"
    },
    cartera: {
      id: "5",
      montoOriginal: "$35,000.00",
      saldoVencido: "$12,250.00",
      diasVencido: 120,
      producto: "CRÉDITO COMERCIAL",
      fechaVencimiento: "2024-08-28"
    }
  },
  {
    id: "6",
    titulo: "Cobranza judicial de tarjeta",
    descripcion: "Iniciar proceso judicial contra cliente por morosidad en tarjeta de crédito",
    estado: "en_progreso" as const,
    prioridad: "alta" as const,
    fechaLimite: "2024-12-19",
    asignadoA: "Carlos López",
    cliente: {
      id: "6",
      nombre: "GONZALEZ RUIZ MARIA FERNANDA",
      identificacion: "1750279544",
      telefonos: "0943210987",
      email: "maria.gonzalez@email.com"
    },
    cartera: {
      id: "6",
      montoOriginal: "$8,000.00",
      saldoVencido: "$3,200.00",
      diasVencido: 180,
      producto: "TARJETA DE CRÉDITO",
      fechaVencimiento: "2024-06-19"
    },
    actividad: [
      {
        tipo: "llamada" as const,
        fecha: "2024-12-05",
        descripcion: "Notificación de morosidad",
        resultado: "Cliente no responde"
      },
      {
        tipo: "email" as const,
        fecha: "2024-12-08",
        descripcion: "Envío de carta de notificación",
        resultado: "Email devuelto"
      }
    ]
  },
  {
    id: "7",
    titulo: "Refinanciamiento de hipoteca",
    descripcion: "Ofrecer opción de refinanciamiento a cliente con hipoteca vencida",
    estado: "nueva" as const,
    prioridad: "media" as const,
    fechaLimite: "2024-12-30",
    asignadoA: "Luisa Martinez",
    cliente: {
      id: "7",
      nombre: "RODRIGUEZ MORALES PEDRO ANDRES",
      identificacion: "1750279545",
      telefonos: "0932109876",
      email: "pedro.rodriguez@email.com"
    },
    cartera: {
      id: "7",
      montoOriginal: "$120,000.00",
      saldoVencido: "$45,000.00",
      diasVencido: 75,
      producto: "CRÉDITO HIPOTECARIO",
      fechaVencimiento: "2024-10-15"
    }
  },
  {
    id: "8",
    titulo: "Recuperación de préstamo estudiantil",
    descripcion: "Gestionar pago de préstamo estudiantil con profesional recién graduado",
    estado: "asignada" as const,
    prioridad: "baja" as const,
    fechaLimite: "2025-01-05",
    asignadoA: "Ana Torres",
    cliente: {
      id: "8",
      nombre: "SANCHEZ VERA ANDREA GABRIELA",
      identificacion: "1750279546",
      telefonos: "0921098765",
      email: "andrea.sanchez@email.com"
    },
    cartera: {
      id: "8",
      montoOriginal: "$15,000.00",
      saldoVencido: "$2,500.00",
      diasVencido: 30,
      producto: "PRÉSTAMO ESTUDIANTIL",
      fechaVencimiento: "2024-11-20"
    }
  }
]

// Empresas de ejemplo (mismo formato que en la página Empresas)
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

export default function TareasPage() {
  const router = useRouter()
  const [viewMode, setViewMode] = useState<"resumen" | "kanban">("resumen")
  const [tareas, setTareas] = useState(tareasKanbanData)

  const handleEstadoChange = (tareaId: string, nuevoEstado: string) => {
    setTareas(prev => prev.map(tarea => 
      tarea.id === tareaId ? { ...tarea, estado: nuevoEstado as any } : tarea
    ))
  }

  const handleTareaClick = (tarea: any) => {
    console.log("Tarea clickeada:", tarea)
    // Aquí podrías abrir un modal con más detalles
  }

  const handleGestionar = (tarea: any) => {
    router.push(`/gestion-tarea/${tarea.id}`)
  }

  const handleImportCSV = async (file: File, empresaId: string) => {
    console.log("Importando CSV:", file.name, "Empresa:", empresaId)
    // Simular procesamiento del archivo
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Aquí iría la lógica real para procesar el CSV
    // y crear las tareas automáticamente en estado "nueva"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tareas</h1>
          <p className="text-muted-foreground">
            Gestiona tus tareas y actividades de seguimiento
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ImportCsvModal
            onImport={handleImportCSV}
            empresas={empresasData}
            title="Importar Deudas desde CSV"
            description="Importa deudas desde un archivo CSV para crear automáticamente tareas en la columna NUEVAS"
          >
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Importar CSV
            </Button>
          </ImportCsvModal>
        </div>
      </div>

      {/* Toggle entre vistas */}
      <div className="flex items-center justify-between">
        <ToggleGroup
          type="single"
          value={viewMode}
          onValueChange={(value) => {
            if (value) setViewMode(value as "resumen" | "kanban")
          }}
        >
          <ToggleGroupItem value="resumen" aria-label="Vista de resumen">
            <Table className="h-4 w-4 mr-2" />
            Resumen
          </ToggleGroupItem>
          <ToggleGroupItem value="kanban" aria-label="Vista Kanban">
            <KanbanSquare className="h-4 w-4 mr-2" />
            Kanban
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Métricas de Tareas */}
      <TareasMetrics data={metricsData} />

      {/* Contenido según vista seleccionada */}
      {viewMode === "resumen" ? (
        <TareasBoard />
      ) : (
        <TareasKanban
          tareas={tareas}
          onEstadoChange={handleEstadoChange}
          onTareaClick={handleTareaClick}
          onGestionar={handleGestionar}
        />
      )}
    </div>
  )
}