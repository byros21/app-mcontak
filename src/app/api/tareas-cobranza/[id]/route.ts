import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const tarea = await db.tareaCobranza.update({
      where: { id: params.id },
      data: {
        tar_estado: body.tar_estado,
        tar_prioridad: body.tar_prioridad,
        tar_fecha_vencimiento: body.tar_fecha_vencimiento ? new Date(body.tar_fecha_vencimiento) : null,
        tar_fecha_asignacion: body.gestorId && !body.tar_fecha_asignacion ? new Date() : body.tar_fecha_asignacion,
        tar_fecha_completada: body.tar_estado === 'FINALIZADAS' ? new Date() : null,
        tar_tipo_contacto: body.tar_tipo_contacto,
        tar_resultado_contacto: body.tar_resultado_contacto,
        tar_observaciones: body.tar_observaciones,
        tar_acuerdos_pago: body.tar_acuerdos_pago,
        tar_proximo_contacto: body.tar_proximo_contacto,
        tar_monto_acordado: body.tar_monto_acordado,
        tar_fecha_acuerdo: body.tar_fecha_acuerdo,
        gestorId: body.gestorId
      },
      include: {
        gestor: true,
        deuda: {
          include: {
            cliente: true
          }
        }
      }
    })

    return NextResponse.json(tarea)
  } catch (error) {
    console.error('Error updating tarea:', error)
    return NextResponse.json(
      { error: 'Error al actualizar tarea' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.tareaCobranza.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Tarea eliminada correctamente' })
  } catch (error) {
    console.error('Error deleting tarea:', error)
    return NextResponse.json(
      { error: 'Error al eliminar tarea' },
      { status: 500 }
    )
  }
}