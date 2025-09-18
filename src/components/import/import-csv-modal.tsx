"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileText, CheckCircle, AlertCircle, X, Building } from "lucide-react"

interface Empresa {
  id: string
  nombre: string
  codigoRuc: string
}

interface ImportCsvModalProps {
  onImport: (file: File, empresaId: string) => Promise<void>
  empresas: Empresa[]
  title?: string
  description?: string
  acceptedFormats?: string[]
  maxSizeMB?: number
  children: React.ReactNode
}

export function ImportCsvModal({
  onImport,
  empresas,
  title = "Importar desde CSV",
  description = "Selecciona un archivo CSV para importar datos de deudas",
  acceptedFormats = [".csv"],
  maxSizeMB = 4,
  children
}: ImportCsvModalProps) {
  const [open, setOpen] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [selectedEmpresa, setSelectedEmpresa] = useState<string>("")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState("")

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      // Validar formato
      const fileExtension = '.' + selectedFile.name.split('.').pop()?.toLowerCase()
      if (!acceptedFormats.includes(fileExtension)) {
        setErrorMessage(`Formato no válido. Formatos aceptados: ${acceptedFormats.join(', ')}`)
        setUploadStatus('error')
        return
      }

      // Validar tamaño
      if (selectedFile.size > maxSizeMB * 1024 * 1024) {
        setErrorMessage(`El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB`)
        setUploadStatus('error')
        return
      }

      setFile(selectedFile)
      setUploadStatus('idle')
      setErrorMessage("")
    }
  }

  const handleUpload = async () => {
    if (!file || !selectedEmpresa) return

    setIsUploading(true)
    setUploadProgress(0)
    setUploadStatus('idle')
    setErrorMessage("")

    try {
      // Simular progreso
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      await onImport(file, selectedEmpresa)
      
      clearInterval(progressInterval)
      setUploadProgress(100)
      setUploadStatus('success')
      
      // Cerrar modal después de 2 segundos
      setTimeout(() => {
        setOpen(false)
        resetForm()
      }, 2000)
      
    } catch (error) {
      setUploadStatus('error')
      setErrorMessage(error instanceof Error ? error.message : "Error al importar el archivo")
    } finally {
      setIsUploading(false)
    }
  }

  const resetForm = () => {
    setFile(null)
    setSelectedEmpresa("")
    setUploadProgress(0)
    setUploadStatus('idle')
    setErrorMessage("")
    setIsUploading(false)
  }

  const handleClose = () => {
    if (!isUploading) {
      setOpen(false)
      resetForm()
    }
  }

  const isUploadDisabled = !file || !selectedEmpresa || isUploading

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {/* Selección de Empresa */}
          <div className="space-y-2">
            <Label htmlFor="empresa">Empresa *</Label>
            <Select value={selectedEmpresa} onValueChange={setSelectedEmpresa}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una empresa" />
              </SelectTrigger>
              <SelectContent>
                {empresas.map((empresa) => (
                  <SelectItem key={empresa.id} value={empresa.id}>
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4" />
                      <span>{empresa.nombre}</span>
                      <span className="text-muted-foreground text-sm">({empresa.codigoRuc})</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Carga de Archivo */}
          {!file && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <Label htmlFor="file-upload" className="cursor-pointer">
                <span className="text-sm text-gray-600">
                  Haz clic para seleccionar un archivo o arrástralo aquí
                </span>
                <Input
                  id="file-upload"
                  type="file"
                  accept={acceptedFormats.join(',')}
                  onChange={handleFileChange}
                  className="hidden"
                />
              </Label>
              <p className="text-xs text-gray-500 mt-2">
                Formatos aceptados: {acceptedFormats.join(', ')} (Máx. {maxSizeMB}MB)
              </p>
            </div>
          )}

          {file && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFile(null)}
                  disabled={isUploading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Procesando archivo...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="w-full" />
                </div>
              )}

              {uploadStatus === 'success' && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Archivo importado exitosamente. Las deudas han sido agregadas a la columna "NUEVAS".
                  </AlertDescription>
                </Alert>
              )}

              {uploadStatus === 'error' && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {errorMessage}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={isUploading}>
            {uploadStatus === 'success' ? 'Cerrar' : 'Cancelar'}
          </Button>
          {file && uploadStatus !== 'success' && (
            <Button onClick={handleUpload} disabled={isUploadDisabled}>
              {isUploading ? 'Importando...' : 'Importar Deudas'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}