import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Deuda } from '@prisma/client'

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
        { deu_cliente_nombre: { contains: search, mode: 'insensitive' } },
        { deu_codigo: { contains: search, mode: 'insensitive' } },
        { deu_ctasocio: { contains: search, mode: 'insensitive' } },
        { deu_abogado: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (status && status !== 'all') {
      where.deu_status = status
    }

    const [cartera, total] = await Promise.all([
      db.deuda.findMany({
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
      db.deuda.count({ where })
    ])

    // Calculate summary statistics
    const summary = await db.deuda.groupBy({
      by: ['deu_status'],
      _count: {
        deu_status: true
      },
      _sum: {
        deu_monto: true,
        deu_totaldeuda: true,
        deu_mora: true
      },
      where: search ? where : {}
    })

    return NextResponse.json({
      deuda: cartera,
      summary,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching deuda:', error)
    return NextResponse.json(
      { error: 'Error al obtener deuda' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const deuda = await db.deuda.create({
      data: {
        deu_codigo: body.deu_codigo,
        deu_cliente: body.deu_cliente,
        deu_cliente_nombre: body.deu_cliente_nombre,
        deu_ctasocio: body.deu_ctasocio,
        deu_numsucursal: body.deu_numsucursal,
        deu_monto: parseFloat(body.deu_monto),
        deu_tasa: parseFloat(body.deu_tasa),
        deu_totaldeuda: parseFloat(body.deu_totaldeuda),
        deu_fc_desembolso: body.deu_fc_desembolso,
        deu_fc_vencimiento: body.deu_fc_vencimiento,
        deu_fc_ultimopago: body.deu_fc_ultimopago,
        deu_fc_corte: body.deu_fc_corte,
        deu_fc_carga: body.deu_fc_carga,
        deu_cap_vigente: parseFloat(body.deu_cap_vigente),
        deu_cap_vencido: parseFloat(body.deu_cap_vencido),
        deu_cap_legal: parseFloat(body.deu_cap_legal),
        deu_cap_castigado: parseFloat(body.deu_cap_castigado),
        deu_mora: parseFloat(body.deu_mora),
        deu_interes: parseFloat(body.deu_interes),
        deu_cap_cuotas: body.deu_cap_cuotas ? parseInt(body.deu_cap_cuotas) : null,
        deu_valor_cuota: body.deu_valor_cuota ? parseFloat(body.deu_valor_cuota) : null,
        deu_frecuencia: body.deu_frecuencia,
        deu_plazo: body.deu_plazo ? parseInt(body.deu_plazo) : null,
        deu_diasvencidos: body.deu_diasvencidos ? parseInt(body.deu_diasvencidos) : null,
        deu_status: body.deu_status,
        deu_condicion: body.deu_condicion,
        deu_producto: body.deu_producto,
        deu_tipo_prod: body.deu_tipo_prod,
        deu_garante: body.deu_garante,
        deu_garantia: body.deu_garantia,
        deu_abogado: body.deu_abogado,
        deu_usuario_apro: body.deu_usuario_apro,
        deu_observaciones: body.deu_observaciones,
        clienteId: body.clienteId
      },
      include: {
        cliente: true
      }
    })

    return NextResponse.json(deuda, { status: 201 })
  } catch (error) {
    console.error('Error creating deuda:', error)
    return NextResponse.json(
      { error: 'Error al crear registro de deuda' },
      { status: 500 }
    )
  }
}