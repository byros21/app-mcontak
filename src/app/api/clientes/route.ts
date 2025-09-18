import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Cliente } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '18')
    const search = searchParams.get('search') || ''
    const filter = searchParams.get('filter') || ''

    const skip = (page - 1) * limit

    let where: any = {}

    if (search) {
      if (filter) {
        where[filter] = {
          contains: search,
          mode: 'insensitive'
        }
      } else {
        where.OR = [
          { cli_nombres: { contains: search, mode: 'insensitive' } },
          { cli_numid: { contains: search, mode: 'insensitive' } },
          { cli_ctasocio: { contains: search, mode: 'insensitive' } },
          { cli_direccion: { contains: search, mode: 'insensitive' } }
        ]
      }
    }

    const [clientes, total] = await Promise.all([
      db.cliente.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          empresa: {
            select: {
              id: true,
              emp_codigo: true,
              emp_nombre: true,
              emp_ruc: true
            }
          },
          deudas: {
            select: {
              deu_monto: true,
              deu_totaldeuda: true,
              deu_diasvencidos: true,
              deu_status: true
            }
          }
        }
      }),
      db.cliente.count({ where })
    ])

    return NextResponse.json({
      clientes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching clientes:', error)
    return NextResponse.json(
      { error: 'Error al obtener clientes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const cliente = await db.cliente.create({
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
        empresa: true,
        deudas: true
      }
    })

    return NextResponse.json(cliente, { status: 201 })
  } catch (error) {
    console.error('Error creating cliente:', error)
    return NextResponse.json(
      { error: 'Error al crear cliente' },
      { status: 500 }
    )
  }
}