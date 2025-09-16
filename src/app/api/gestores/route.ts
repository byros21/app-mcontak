import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const search = searchParams.get('search') || ''
    const activo = searchParams.get('activo') || ''

    const skip = (page - 1) * limit

    let where: any = {}

    if (search) {
      where.OR = [
        { ges_nombre: { contains: search, mode: 'insensitive' } },
        { ges_codigo: { contains: search, mode: 'insensitive' } },
        { ges_email: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (activo !== '') {
      where.ges_activo = activo === 'true'
    }

    const [gestores, total] = await Promise.all([
      db.gestor.findMany({
        where,
        skip,
        take: limit,
        orderBy: { ges_nombre: 'asc' },
        include: {
          tareas: {
            select: {
              id: true,
              tar_estado: true,
              tar_prioridad: true
            }
          }
        }
      }),
      db.gestor.count({ where })
    ])

    // Add task counts to each gestor
    const gestoresWithCounts = gestores.map(gestor => ({
      ...gestor,
      tareasCount: gestor.tareas.length,
      tareasPorEstado: {
        NUEVAS: gestor.tareas.filter(t => t.tar_estado === 'NUEVAS').length,
        ASIGNADAS: gestor.tareas.filter(t => t.tar_estado === 'ASIGNADAS').length,
        PROCESO: gestor.tareas.filter(t => t.tar_estado === 'PROCESO').length,
        SUSPENDIDAS: gestor.tareas.filter(t => t.tar_estado === 'SUSPENDIDAS').length,
        NOTIFICAR: gestor.tareas.filter(t => t.tar_estado === 'NOTIFICAR').length,
        FINALIZADAS: gestor.tareas.filter(t => t.tar_estado === 'FINALIZADAS').length
      }
    }))

    return NextResponse.json({
      gestores: gestoresWithCounts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching gestores:', error)
    return NextResponse.json(
      { error: 'Error al obtener gestores' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const gestor = await db.gestor.create({
      data: {
        ges_codigo: body.ges_codigo,
        ges_nombre: body.ges_nombre,
        ges_telefono: body.ges_telefono,
        ges_email: body.ges_email,
        ges_departamento: body.ges_departamento,
        ges_activo: body.ges_activo ?? true
      },
      include: {
        tareas: true
      }
    })

    return NextResponse.json(gestor, { status: 201 })
  } catch (error) {
    console.error('Error creating gestor:', error)
    return NextResponse.json(
      { error: 'Error al crear gestor' },
      { status: 500 }
    )
  }
}