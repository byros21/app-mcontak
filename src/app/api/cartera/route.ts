import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Cartera } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '18')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''

    const skip = (page - 1) * limit

    let where: any = {}

    if (search) {
      where.OR = [
        { car_cliente_nombre: { contains: search, mode: 'insensitive' } },
        { car_codigo: { contains: search, mode: 'insensitive' } },
        { car_ctasocio: { contains: search, mode: 'insensitive' } },
        { car_ejecutivo: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (status && status !== 'all') {
      where.car_status = status
    }

    const [cartera, total] = await Promise.all([
      db.cartera.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          cliente: {
            select: {
              cli_nombres: true,
              cli_numid: true,
              cli_telefonos: true,
              cli_direccion: true,
              cli_provincia: true,
              cli_canton: true
            }
          }
        }
      }),
      db.cartera.count({ where })
    ])

    // Calculate summary statistics
    const summary = await db.cartera.groupBy({
      by: ['car_status'],
      _count: {
        car_status: true
      },
      _sum: {
        car_monto: true,
        car_totaldeuda: true,
        car_mora: true
      },
      where: search ? where : {}
    })

    return NextResponse.json({
      cartera,
      summary,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching cartera:', error)
    return NextResponse.json(
      { error: 'Error al obtener cartera' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const cartera = await db.cartera.create({
      data: {
        car_codigo: body.car_codigo,
        car_cliente: body.car_cliente,
        car_cliente_nombre: body.car_cliente_nombre,
        car_ctasocio: body.car_ctasocio,
        car_numsucursal: body.car_numsucursal,
        car_monto: parseFloat(body.car_monto),
        car_tasa: parseFloat(body.car_tasa),
        car_totaldeuda: parseFloat(body.car_totaldeuda),
        car_fc_desembolso: body.car_fc_desembolso,
        car_fc_vencimiento: body.car_fc_vencimiento,
        car_fc_ultimopago: body.car_fc_ultimopago,
        car_fc_corte: body.car_fc_corte,
        car_fc_carga: body.car_fc_carga,
        car_cap_vigente: parseFloat(body.car_cap_vigente),
        car_cap_vencido: parseFloat(body.car_cap_vencido),
        car_cap_legal: parseFloat(body.car_cap_legal),
        car_cap_castigado: parseFloat(body.car_cap_castigado),
        car_mora: parseFloat(body.car_mora),
        car_interes: parseFloat(body.car_interes),
        car_cap_cuotas: body.car_cap_cuotas ? parseInt(body.car_cap_cuotas) : null,
        car_valor_cuota: body.car_valor_cuota ? parseFloat(body.car_valor_cuota) : null,
        car_frecuencia: body.car_frecuencia,
        car_plazo: body.car_plazo ? parseInt(body.car_plazo) : null,
        car_diasvencidos: body.car_diasvencidos ? parseInt(body.car_diasvencidos) : null,
        car_status: body.car_status,
        car_condicion: body.car_condicion,
        car_primero: body.car_primero,
        car_ejecutivo: body.car_ejecutivo,
        car_cejecutivo: body.car_cejecutivo,
        car_gestor: body.car_gestor,
        car_producto: body.car_producto,
        car_tipo_prod: body.car_tipo_prod,
        car_garante: body.car_garante,
        car_garantia: body.car_garantia,
        car_abogado: body.car_abogado,
        car_usuario_apro: body.car_usuario_apro,
        car_observaciones: body.car_observaciones,
        clienteId: body.clienteId
      },
      include: {
        cliente: true
      }
    })

    return NextResponse.json(cartera, { status: 201 })
  } catch (error) {
    console.error('Error creating cartera:', error)
    return NextResponse.json(
      { error: 'Error al crear registro de cartera' },
      { status: 500 }
    )
  }
}