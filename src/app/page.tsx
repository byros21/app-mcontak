'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { 
  DollarSign, 
  Download, 
  Users, 
  MessageSquare, 
  CreditCard,
  TrendingUp,
  User,
  Clock,
  Plus,
  Upload,
  Search,
  AlertTriangle,
  TrendingDown,
  Circle,
  CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'

ChartJS.register(ArcElement, Tooltip, Legend)

interface Metric {
  icon: React.ReactNode
  title: string
  value: string
  color: string
}

interface TopMember {
  avatar: string
  name: string
  activity: string
}

interface RecentActivity {
  icon: React.ReactNode
  title: string
  details: string
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<Metric[]>([
    { icon: <DollarSign className="h-4 w-4" />, title: 'Ingresos', value: '$9,587', color: "text-blue-600" },
    { icon: <Download className="h-4 w-4" />, title: 'Descargas', value: '1,843', color: "text-blue-600" },
    { icon: <Users className="h-4 w-4" />, title: 'Nuevos Usuarios', value: '975', color: "text-green-600" },
    { icon: <MessageSquare className="h-4 w-4" />, title: 'Comentarios', value: '300', color: "text-green-600" },
  ])

  const [topMembers, setTopMembers] = useState<TopMember[]>([
    {
      avatar: '/placeholder-male.png',
      name: 'PERUGACHI MORALES JUAN ELIAS',
      activity: '$250,00',
    },
    {
      avatar: '/placeholder-female.png',
      name: 'CERVANTES MOROCHO ROSA EMERITA',
      activity: '$125,00',
    },
    {
      avatar: '/placeholder-male.png',
      name: 'MASHABANDA LUMBI SEGUNDO PAUL',
      activity: '$397,50',
    },
    {
      avatar: '/placeholder-female.png',
      name: 'MEDINA MORAN LEONOR EUGENIA',
      activity: '$171,08',
    },
    {
      avatar: '/placeholder-male.png',
      name: 'LUMBI PATIN JONATHAN SAUL',
      activity: '$436,00',
    },
  ])

  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([
    { icon: <CreditCard className="h-4 w-4 text-green-600" />, title: 'Cobro Realizado', details: '$174,22' },
    { icon: <CreditCard className="h-4 w-4 text-green-600" />, title: 'Cobro Realizado', details: '$80,30' },
    { icon: <CreditCard className="h-4 w-4 text-green-600" />, title: 'Cobro Realizado', details: '$195,75' },
    { icon: <CreditCard className="h-4 w-4 text-green-600" />, title: 'Cobro Realizado', details: '$80,30' },
    { icon: <CreditCard className="h-4 w-4 text-green-600" />, title: 'Cobro Realizado', details: '$195,75' },
  ])

  const pieData = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: '# of Votes',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
        ],
        borderWidth: 1,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">MContak Dashboard</h1>
            <p className="text-gray-600 mt-2">Gestión de Cobranza y Clientes</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <TrendingUp className="h-3 w-3 mr-1" />
              Activo
            </Badge>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <div className={metric.color}>
                  {metric.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="clients">Clientes</TabsTrigger>
            <TabsTrigger value="portfolio">Cartera</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Distribución de Género</CardTitle>
                  <CardDescription>Análisis demográfico de clientes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center">
                    <Pie data={pieData} />
                  </div>
                </CardContent>
              </Card>

              {/* Top Members */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Miembros</CardTitle>
                  <CardDescription>Clientes con mayor actividad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {topMembers.map((member, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {member.name}
                          </p>
                          <p className="text-sm text-gray-500">{member.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Actividades Recientes</CardTitle>
                <CardDescription>Últimas operaciones de cobranza</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      {activity.icon}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-gray-500">{activity.details}</p>
                      </div>
                      <Clock className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Gestión de Clientes</h2>
                  <p className="text-gray-600">Administra la información de tus clientes</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Importar CSV
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Cliente
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,247</div>
                    <p className="text-xs text-muted-foreground">
                      +12% desde el mes pasado
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Activos</CardTitle>
                    <User className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">892</div>
                    <p className="text-xs text-muted-foreground">
                      71.5% del total
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Nuevos</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">45</div>
                    <p className="text-xs text-muted-foreground">
                      +8% desde la semana pasada
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Acciones Rápidas</CardTitle>
                  <CardDescription>
                    Accede a las funciones más utilizadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-20 flex-col">
                      <Users className="h-6 w-6 mb-2" />
                      <span>Ver Todos</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Search className="h-6 w-6 mb-2" />
                      <span>Buscar</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Download className="h-6 w-6 mb-2" />
                      <span>Exportar</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Upload className="h-6 w-6 mb-2" />
                      <span>Importar</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="portfolio">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Gestión de Cartera</h2>
                  <p className="text-gray-600">Control de préstamos y deudas</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Importar CSV
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Préstamo
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Préstamos</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$2,847,250</div>
                    <p className="text-xs text-muted-foreground">
                      1,847 registros
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Deuda Vigente</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">$1,247,890</div>
                    <p className="text-xs text-muted-foreground">
                      43.8% del total
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Deuda Vencida</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">$892,450</div>
                    <p className="text-xs text-muted-foreground">
                      31.3% del total
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Deuda Legal</CardTitle>
                    <TrendingDown className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">$706,910</div>
                    <p className="text-xs text-muted-foreground">
                      24.8% del total
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Estado de la Cartera</CardTitle>
                  <CardDescription>
                    Distribución de préstamos por estado
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">847</div>
                      <div className="text-sm text-green-700">Vigentes</div>
                      <div className="text-xs text-green-600">45.8%</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">624</div>
                      <div className="text-sm text-yellow-700">Vencidos</div>
                      <div className="text-xs text-yellow-600">33.8%</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">289</div>
                      <div className="text-sm text-red-700">Legales</div>
                      <div className="text-xs text-red-600">15.6%</div>
                    </div>
                    <div className="text-center p-4 bg-red-100 rounded-lg">
                      <div className="text-2xl font-bold text-red-800">87</div>
                      <div className="text-sm text-red-900">Castigados</div>
                      <div className="text-xs text-red-700">4.7%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Acciones Rápidas</CardTitle>
                  <CardDescription>
                    Accede a las funciones más utilizadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-20 flex-col">
                      <CreditCard className="h-6 w-6 mb-2" />
                      <span>Ver Todos</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Search className="h-6 w-6 mb-2" />
                      <span>Buscar</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Download className="h-6 w-6 mb-2" />
                      <span>Exportar</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Upload className="h-6 w-6 mb-2" />
                      <span>Importar</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tasks">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Sistema de Tareas</h2>
                  <p className="text-gray-600">Asignación y seguimiento de actividades</p>
                </div>
                <div className="flex space-x-2">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nueva Tarea
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">156</div>
                    <p className="text-xs text-muted-foreground">
                      Actividades registradas
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">89</div>
                    <p className="text-xs text-muted-foreground">
                      Por realizar
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
                    <Circle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">42</div>
                    <p className="text-xs text-muted-foreground">
                      En ejecución
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completadas</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">25</div>
                    <p className="text-xs text-muted-foreground">
                      Finalizadas
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Distribución por Prioridad</CardTitle>
                  <CardDescription>
                    Tareas organizadas por nivel de prioridad
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">45</div>
                      <div className="text-sm text-red-700">Alta Prioridad</div>
                      <div className="text-xs text-red-600">28.8%</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">78</div>
                      <div className="text-sm text-yellow-700">Media Prioridad</div>
                      <div className="text-xs text-yellow-600">50.0%</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">33</div>
                      <div className="text-sm text-green-700">Baja Prioridad</div>
                      <div className="text-xs text-green-600">21.2%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Acciones Rápidas</CardTitle>
                  <CardDescription>
                    Accede a las funciones más utilizadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-20 flex-col">
                      <Clock className="h-6 w-6 mb-2" />
                      <span>Ver Todas</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Search className="h-6 w-6 mb-2" />
                      <span>Buscar</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <Plus className="h-6 w-6 mb-2" />
                      <span>Crear Tarea</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <User className="h-6 w-6 mb-2" />
                      <span>Asignar</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}