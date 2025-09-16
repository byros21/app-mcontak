import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const type = formData.get('type') as string // 'deudas' para el nuevo flujo

    if (!file) {
      return NextResponse.json(
        { error: 'No se proporcionó ningún archivo' },
        { status: 400 }
      )
    }

    if (!type || type !== 'deudas') {
      return NextResponse.json(
        { error: 'Tipo de importación no válido. Use "deudas" para importar clientes y deudas.' },
        { status: 400 }
      )
    }

    // Check file size (max 4MB)
    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'El archivo excede el tamaño máximo de 4MB' },
        { status: 400 }
      )
    }

    // Check file type
    if (!file.name.toLowerCase().endsWith('.csv')) {
      return NextResponse.json(
        { error: 'El archivo debe estar en formato CSV' },
        { status: 400 }
      )
    }

    // Read file content
    const text = await file.text()
    const lines = text.split('\n').filter(line => line.trim())
    
    if (lines.length < 2) {
      return NextResponse.json(
        { error: 'El archivo CSV debe contener al menos una fila de datos' },
        { status: 400 }
      )
    }

    // Parse CSV
    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''))
    const rows = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim().replace(/"/g, ''))
      const row: any = {}
      headers.forEach((header, index) => {
        row[header] = values[index] || ''
      })
      return row
    })

    const result = await importDeudasCSV(rows)

    return NextResponse.json({
      message: 'Importación completada',
      totalRows: rows.length,
      ...result
    })

  } catch (error) {
    console.error('Error en importación:', error)
    return NextResponse.json(
      { error: 'Error al procesar la importación' },
      { status: 500 }
    )
  }
}

async function importDeudasCSV(rows: any[]) {
  let clientesCreados = 0
  let deudasCreadas = 0
  let tareasCreadas = 0
  let errores = 0
  const errorDetails: string[] = []

  // Map para trackear clientes únicos por identificación
  const clientesMap = new Map<string, any>()
  
  // Primera pasada: extraer clientes únicos
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    
    try {
      // Buscar identificación del cliente (puede venir en diferentes campos)
      const clienteId = row.cli_numid || row.identificacion || row.car_cliente || row.deu_cliente
      const clienteNombre = row.cli_nombres || row.cliente || row.car_cliente_nombre || row.deu_cliente_nombre
      
      if (!clienteId || !clienteNombre) {
        errores++
        errorDetails.push(`Fila ${i + 2}: Campos de cliente requeridos faltantes`)
        continue
      }

      // Si no hemos visto este cliente, agregarlo al mapa
      if (!clientesMap.has(clienteId)) {
        clientesMap.set(clienteId, {
          cli_numid: clienteId,
          cli_nombres: clienteNombre,
          cli_ctasocio: row.cli_ctasocio || row.car_ctasocio || row.deu_ctasocio || null,
          cli_fh_nacimiento: row.cli_fh_nacimiento || null,
          cli_genero: row.cli_genero || null,
          cli_tipoiden: row.cli_tipoiden || row.car_tipoiden || row.deu_tipoiden || null,
          cli_ecivil: row.cli_ecivil || null,
          cli_telefonos: row.cli_telefonos || null,
          cli_direccion: row.cli_direccion || null,
          cli_referencia: row.cli_referencia || null,
          cli_provincia: row.cli_provincia || null,
          cli_canton: row.cli_canton || null,
          cli_parroquia: row.cli_parroquia || null,
          deudas: [] // Array para almacenar las deudas de este cliente
        })
      }

      // Agregar esta deuda al cliente
      const deudaCodigo = row.car_codigo || row.deu_codigo || `DEUDA_${Date.now()}_${i}`
      
      clientesMap.get(clienteId).deudas.push({
        deu_codigo: deudaCodigo,
        deu_cliente: clienteId,
        deu_cliente_nombre: clienteNombre,
        deu_ctasocio: row.cli_ctasocio || row.car_ctasocio || row.deu_ctasocio || null,
        deu_numsucursal: row.car_numsucursal || row.deu_numsucursal || null,
        deu_monto: parseFloat(row.car_monto || row.deu_monto || 0),
        deu_tasa: parseFloat(row.car_tasa || row.deu_tasa || 0),
        deu_totaldeuda: parseFloat(row.car_totaldeuda || row.deu_totaldeuda || 0),
        deu_fc_desembolso: row.car_fc_desembolso || row.deu_fc_desembolso || null,
        deu_fc_vencimiento: row.car_fc_vencimiento || row.deu_fc_vencimiento || null,
        deu_fc_ultimopago: row.car_fc_ultimopago || row.deu_fc_ultimopago || null,
        deu_fc_corte: row.car_fc_corte || row.deu_fc_corte || null,
        deu_fc_carga: new Date().toISOString(),
        deu_cap_vigente: parseFloat(row.car_cap_vigente || row.deu_cap_vigente || 0),
        deu_cap_vencido: parseFloat(row.car_cap_vencido || row.deu_cap_vencido || 0),
        deu_cap_legal: parseFloat(row.car_cap_legal || row.deu_cap_legal || 0),
        deu_cap_castigado: parseFloat(row.car_cap_castigado || row.deu_cap_castigado || 0),
        deu_mora: parseFloat(row.car_mora || row.deu_mora || 0),
        deu_interes: parseFloat(row.car_interes || row.deu_interes || 0),
        deu_cap_cuotas: row.car_cap_cuotas || row.deu_cap_cuotas ? parseInt(row.car_cap_cuotas || row.deu_cap_cuotas) : null,
        deu_valor_cuota: row.car_valor_cuota || row.deu_valor_cuota ? parseFloat(row.car_valor_cuota || row.deu_valor_cuota) : null,
        deu_frecuencia: row.car_frecuencia || row.deu_frecuencia || null,
        deu_plazo: row.car_plazo || row.deu_plazo ? parseInt(row.car_plazo || row.deu_plazo) : null,
        deu_diasvencidos: row.car_diasvencidos || row.deu_diasvencidos ? parseInt(row.car_diasvencidos || row.deu_diasvencidos) : null,
        deu_status: row.car_status || row.deu_status || null,
        deu_condicion: row.car_condicion || row.deu_condicion || null,
        deu_producto: row.car_producto || row.deu_producto || null,
        deu_tipo_prod: row.car_tipo_prod || row.deu_tipo_prod || null,
        deu_garante: row.car_garante || row.deu_garante || null,
        deu_garantia: row.car_garantia || row.deu_garantia || null,
        deu_abogado: row.car_abogado || row.deu_abogado || null,
        deu_usuario_apro: row.car_usuario_apro || row.deu_usuario_apro || null,
        deu_observaciones: row.car_observaciones || row.deu_observaciones || null
      })

    } catch (error) {
      errores++
      errorDetails.push(`Fila ${i + 2}: Error al procesar - ${error}`)
    }
  }

  // Segunda pasada: crear clientes, deudas y tareas en la base de datos
  for (const [clienteId, clienteData] of clientesMap) {
    try {
      // Verificar si el cliente ya existe
      let cliente = await db.cliente.findUnique({
        where: { cli_numid: clienteId }
      })

      if (!cliente) {
        // Crear cliente
        cliente = await db.cliente.create({
          data: {
            cli_numid: clienteData.cli_numid,
            cli_ctasocio: clienteData.cli_ctasocio,
            cli_nombres: clienteData.cli_nombres,
            cli_fh_nacimiento: clienteData.cli_fh_nacimiento,
            cli_genero: clienteData.cli_genero,
            cli_tipoiden: clienteData.cli_tipoiden,
            cli_ecivil: clienteData.cli_ecivil,
            cli_telefonos: clienteData.cli_telefonos,
            cli_direccion: clienteData.cli_direccion,
            cli_referencia: clienteData.cli_referencia,
            cli_provincia: clienteData.cli_provincia,
            cli_canton: clienteData.cli_canton,
            cli_parroquia: clienteData.cli_parroquia,
            cli_calificacioninterna: clienteData.cli_calificacioninterna,
            cli_calificacionexterna: clienteData.cli_calificacionexterna,
            cli_calificacionzima: clienteData.cli_calificacionzima,
            cli_observaciones: clienteData.cli_observaciones
          }
        })
        clientesCreados++
      }

      // Crear deudas y tareas para este cliente
      for (const deudaData of clienteData.deudas) {
        try {
          // Verificar si la deuda ya existe
          const deudaExistente = await db.deuda.findUnique({
            where: { deu_codigo: deudaData.deu_codigo }
          })

          if (deudaExistente) {
            errores++
            errorDetails.push(`Deuda con código ${deudaData.deu_codigo} ya existe`)
            continue
          }

          // Crear deuda
          const deuda = await db.deuda.create({
            data: {
              ...deudaData,
              clienteId: cliente.id
            }
          })
          deudasCreadas++

          // Crear tarea de cobranza automáticamente en estado "NUEVAS"
          await db.tareaCobranza.create({
            data: {
              tar_titulo: `Cobro de deuda - ${deuda.deu_cliente_nombre}`,
              tar_descripcion: `Gestionar cobro de deuda por ${formatCurrency(deuda.deu_monto)} - ${deuda.deu_codigo}`,
              tar_estado: 'NUEVAS',
              tar_prioridad: deuda.deu_diasvencidos && deuda.deu_diasvencidos > 30 ? 'ALTA' : 'MEDIA',
              tar_fecha_vencimiento: deuda.deu_fc_vencimiento ? new Date(deuda.deu_fc_vencimiento) : null,
              deudaId: deuda.id
            }
          })
          tareasCreadas++

        } catch (error) {
          errores++
          errorDetails.push(`Error al crear deuda para cliente ${clienteId}: ${error}`)
        }
      }

    } catch (error) {
      errores++
      errorDetails.push(`Error al procesar cliente ${clienteId}: ${error}`)
    }
  }

  return {
    clientesCreados,
    deudasCreadas,
    tareasCreadas,
    errores,
    errorDetails,
    success: clientesCreados + deudasCreadas + tareasCreadas
  }
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}