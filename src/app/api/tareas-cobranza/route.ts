import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const search = searchParams.get('search') || ''
    const estado = searchParams.get('estado') || ''
    const gestorId = searchParams.get('gestorId') || ''
    const prioridad = searchParams.get('prioridad') || ''

    const skip = (page - 1) * limit

    let where: any = {}

    if (search) {
      where.OR = [
        { tar_titulo: { contains: search, mode: 'insensitive' } },
        { tar_descripcion: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (estado) {
      where.tar_estado = estado
    }

    if (gestorId) {
      where.gestorId = gestorId
    }

    if (prioridad) {
      where.tar_prioridad = prioridad
    }

    const [tareas, total] = await Promise.all([
      db.tareaCobranza.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { tar_prioridad: 'desc' },
          { tar_fecha_creacion: 'desc' }
        ],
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
                  id: true,
                  cli_nombres: true,
                  cli_numid: true,
                  cli_telefonos: true
                }
              }
            }
          }
        }
      }),
      db.tareaCobranza.count({ where })
    ])

    return NextResponse.json({
      tareas,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching tareas:', error)
    return NextResponse.json(
      { error: 'Error al obtener tareas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const tareaCobranza = await db.tareaCobranza.create({
      data: {
        tar_titulo: body.tar_titulo,
        tar_descripcion: body.tar_descripcion,
        tar_estado: body.tar_estado || 'NUEVAS',
        tar_prioridad: body.tar_prioridad || 'MEDIA',
        tar_fecha_creacion: new Date(),
        tar_fecha_asignacion: body.tar_fecha_asignacion ? new Date(body.tar_fecha_asignacion) : null,
        tar_fecha_vencimiento: body.tar_fecha_vencimiento ? new Date(body.tar_fecha_vencimiento) : null,
        tar_fecha_completada: body.tar_fecha_completada ? new Date(body.tar_fecha_completada) : null,
        tar_tipo_contacto: body.tar_tipo_contacto,
        tar_resultado_contacto: body.tar_resultado_contacto,
        tar_observaciones: body.tar_observaciones,
        tar_acuerdos_pago: body.tar_acuerdos_pago,
        tar_proximo_contacto: body.tar_proximo_contacto,
        tar_monto_acordado: body.tar_monto_acordado ? parseFloat(body.tar_monto_acordado) : null,
        tar_fecha_acuerdo: body.tar_fecha_acuerdo,
        deudaId: body.deudaId,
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

    return NextResponse.json(tareaCobranza, { status: 201 })
  } catch (error) {
    console.error('Error creating tareaCobranza:', error)
    return NextResponse.json(
      { error: 'Error al crear tarea de cobranza' },
      { status: 500 }
    )
  }
}