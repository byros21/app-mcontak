import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cliente = await db.cliente.findUnique({
      where: { id: params.id },
      include: {
        carteras: true
      }
    })

    if (!cliente) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(cliente)
  } catch (error) {
    console.error('Error fetching cliente:', error)
    return NextResponse.json(
      { error: 'Error al obtener cliente' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const cliente = await db.cliente.update({
      where: { id: params.id },
      data: {
        cli_numid: body.cli_numid,
        cli_ctasocio: body.cli_ctasocio,
        cli_nombres: body.cli_nombres,
        cli_fh_nacimiento: body.cli_fh_nacimiento,
        cli_genero: body.cli_genero,
        cli_tipoiden: body.cli_tipoiden,
        cli_ecivil: body.cli_ecivil,
        cli_telefonos: body.cli_telefonos,
        cli_direccion: body.cli_direccion,
        cli_referencia: body.cli_referencia,
        cli_provincia: body.cli_provincia,
        cli_canton: body.cli_canton,
        cli_parroquia: body.cli_parroquia,
        cli_calificacioninterna: body.cli_calificacioninterna,
        cli_calificacionexterna: body.cli_calificacionexterna,
        cli_calificacionzima: body.cli_calificacionzima,
        cli_observaciones: body.cli_observaciones
      },
      include: {
        carteras: true
      }
    })

    return NextResponse.json(cliente)
  } catch (error) {
    console.error('Error updating cliente:', error)
    return NextResponse.json(
      { error: 'Error al actualizar cliente' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.cliente.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Cliente eliminado correctamente' })
  } catch (error) {
    console.error('Error deleting cliente:', error)
    return NextResponse.json(
      { error: 'Error al eliminar cliente' },
      { status: 500 }
    )
  }
}