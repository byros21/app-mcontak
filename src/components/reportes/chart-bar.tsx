"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartBarProps {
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

export function ChartBar({ data, title, dataKeys }: ChartBarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            {dataKeys.map((dataKey) => (
              <Bar key={dataKey.key} dataKey={dataKey.key} fill={dataKey.color} name={dataKey.name} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}