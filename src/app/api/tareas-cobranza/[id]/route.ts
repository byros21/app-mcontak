import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { tar_estado, gestorId, tar_fecha_completada, ...updateData } = body

    // Build update object dynamically
    const updateObject: any = { ...updateData }
    
    if (tar_estado) {
      updateObject.tar_estado = tar_estado
      
      // If marking as completed, set completion date
      if (tar_estado === 'FINALIZADAS' && !tar_fecha_completada) {
        updateObject.tar_fecha_completada = new Date()
      }
      
      // If moving out of completed status, clear completion date
      if (tar_estado !== 'FINALIZADAS') {
        updateObject.tar_fecha_completada = null
      }
    }
    
    if (gestorId !== undefined) {
      updateObject.gestorId = gestorId
      
      // If assigning a gestor, set assignment date
      if (gestorId && !body.tar_fecha_asignacion) {
        updateObject.tar_fecha_asignacion = new Date()
      }
    }

    if (tar_fecha_completada) {
      updateObject.tar_fecha_completada = new Date(tar_fecha_completada)
    }

    const tarea = await db.tareaCobranza.update({
      where: { id: params.id },
      data: updateObject,
      include: {
        gestor: {
          select: {
            id: true,
            ges_nombre: true,
            ges_codigo: true
          }
        },
        deuda: {
          include: {
            cliente: {
              select: {
                cli_nombres: true,
                cli_numid: true,
                cli_telefonos: true
              }
            }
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