import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const topMembers = [
  {
    id: 1,
    name: "PERUGACHI MORALES JUAN ELIAS",
    activity: "$250,00",
    avatar: "/placeholder-avatar.jpg",
    initials: "PM"
  },
  {
    id: 2,
    name: "CERVANTES MOROCHO ROSA EMERITA",
    activity: "$125,00",
    avatar: "/placeholder-avatar.jpg",
    initials: "CM"
  },
  {
    id: 3,
    name: "MASHABANDA LUMBI SEGUNDO PAUL",
    activity: "$397,50",
    avatar: "/placeholder-avatar.jpg",
    initials: "ML"
  },
  {
    id: 4,
    name: "MEDINA MORAN LEONOR EUGENIA",
    activity: "$171,08",
    avatar: "/placeholder-avatar.jpg",
    initials: "MM"
  },
  {
    id: 5,
    name: "LUMBI PATIN JONATHAN SAUL",
    activity: "$436,00",
    avatar: "/placeholder-avatar.jpg",
    initials: "LP"
  }
]

export function TopMembers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mejores Clientes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topMembers.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {member.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Cliente activo
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">
                  {member.activity}
                </p>
                <p className="text-xs text-muted-foreground">
                  Último pago
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}