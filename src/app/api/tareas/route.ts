import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Tarea } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const estado = searchParams.get('estado') || ''
    const prioridad = searchParams.get('prioridad') || ''
    const asesorId = searchParams.get('asesorId') || ''

    const skip = (page - 1) * limit

    let where: any = {}

    if (search) {
      where.OR = [
        { tar_titulo: { contains: search, mode: 'insensitive' } },
        { tar_descripcion: { contains: search, mode: 'insensitive' } },
        { tar_tipo: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (estado && estado !== 'all') {
      where.tar_estado = estado
    }

    if (prioridad && prioridad !== 'all') {
      where.tar_prioridad = prioridad
    }

    if (asesorId) {
      where.asesorId = asesorId
    }

    const [tareas, total] = await Promise.all([
      db.tarea.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { tar_prioridad: 'desc' },
          { tar_fecha_vencimiento: 'asc' },
          { createdAt: 'desc' }
        ],
        include: {
          asesor: {
            select: {
              ase_nombre: true,
              ase_codigo: true
            }
          },
          cartera: {
            select: {
              car_codigo: true,
              car_cliente_nombre: true,
              car_monto: true
            }
          }
        }
      }),
      db.tarea.count({ where })
    ])

    // Calculate summary statistics
    const summary = await db.tarea.groupBy({
      by: ['tar_estado'],
      _count: {
        tar_estado: true
      },
      where: search ? where : {}
    })

    const prioritySummary = await db.tarea.groupBy({
      by: ['tar_prioridad'],
      _count: {
        tar_prioridad: true
      },
      where: search ? where : {}
    })

    return NextResponse.json({
      tareas,
      summary,
      prioritySummary,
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
    
    const tarea = await db.tarea.create({
      data: {
        tar_titulo: body.tar_titulo,
        tar_descripcion: body.tar_descripcion,
        tar_estado: body.tar_estado || 'PENDIENTE',
        tar_prioridad: body.tar_prioridad || 'MEDIA',
        tar_fecha_vencimiento: body.tar_fecha_vencimiento ? new Date(body.tar_fecha_vencimiento) : null,
        tar_tipo: body.tar_tipo,
        tar_observaciones: body.tar_observaciones,
        carteraId: body.carteraId,
        asesorId: body.asesorId
      },
      include: {
        asesor: true,
        cartera: {
          include: {
            cliente: true
          }
        }
      }
    })

    return NextResponse.json(tarea, { status: 201 })
  } catch (error) {
    console.error('Error creating tarea:', error)
    return NextResponse.json(
      { error: 'Error al crear tarea' },
      { status: 500 }
    )
  }
}