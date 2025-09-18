"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartLineProps {
  data: Array<{
    name: string
    [key: string]: any
  }>
  title: string
  dataKeys: Array<{
    key: string
    name: string
    color: string
  }>
}

export function ChartLine({ data, title, dataKeys }: ChartLineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            {dataKeys.map((dataKey) => (
              <Line 
                key={dataKey.key} 
                type="monotone" 
                dataKey={dataKey.key} 
                stroke={dataKey.color} 
                name={dataKey.name}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}