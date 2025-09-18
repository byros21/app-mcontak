"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ImportCsvModal } from "./import-csv-modal"
import { Upload, FileText, Users, CreditCard, CheckSquare } from "lucide-react"

interface ImportActionButtonProps {
  onImportClientes?: (file: File) => Promise<void>
  onImportCartera?: (file: File) => Promise<void>
  onImportTareas?: (file: File) => Promise<void>
}

export function ImportActionButton({
  onImportClientes,
  onImportCartera,
  onImportTareas
}: ImportActionButtonProps) {
  const [importType, setImportType] = useState<'clientes' | 'cartera' | 'tareas' | null>(null)

  const handleImportClientes = async (file: File) => {
    if (onImportClientes) {
      await onImportClientes(file)
    }
  }

  const handleImportCartera = async (file: File) => {
    if (onImportCartera) {
      await onImportCartera(file)
    }
  }

  const handleImportTareas = async (file: File) => {
    if (onImportTareas) {
      await onImportTareas(file)
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {onImportClientes && (
            <DropdownMenuItem onClick={() => setImportType('clientes')}>
              <Users className="h-4 w-4 mr-2" />
              Importar Clientes
            </DropdownMenuItem>
          )}
          {onImportCartera && (
            <DropdownMenuItem onClick={() => setImportType('cartera')}>
              <CreditCard className="h-4 w-4 mr-2" />
              Importar Cartera
            </DropdownMenuItem>
          )}
          {onImportTareas && (
            <DropdownMenuItem onClick={() => setImportType('tareas')}>
              <CheckSquare className="h-4 w-4 mr-2" />
              Importar Tareas
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Modal para importar clientes */}
      {importType === 'clientes' && onImportClientes && (
        <ImportCsvModal
          onImport={handleImportClientes}
          title="Importar Clientes"
          description="Importa clientes desde un archivo CSV"
          acceptedFormats={[".csv"]}
          maxSizeMB={4}
        >
          <div />
        </ImportCsvModal>
      )}

      {/* Modal para importar cartera */}
      {importType === 'cartera' && onImportCartera && (
        <ImportCsvModal
          onImport={handleImportCartera}
          title="Importar Cartera"
          description="Importa registros de cartera desde un archivo CSV"
          acceptedFormats={[".csv"]}
          maxSizeMB={4}
        >
          <div />
        </ImportCsvModal>
      )}

      {/* Modal para importar tareas */}
      {importType === 'tareas' && onImportTareas && (
        <ImportCsvModal
          onImport={handleImportTareas}
          title="Importar Tareas"
          description="Importa tareas desde un archivo CSV"
          acceptedFormats={[".csv"]}
          maxSizeMB={4}
        >
          <div />
        </ImportCsvModal>
      )}
    </>
  )
}