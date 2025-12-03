"use client"

import { useEffect, useState } from "react"
import { Building2, Ticket, QrCode, TrendingUp } from "lucide-react"
import { AdminLayout } from "@/components/ui/admin/admin-layout"
import { getEstablishments, getAttractions } from "@/lib/storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    establishments: 0,
    attractions: 0,
  })

  useEffect(() => {
    setStats({
      establishments: getEstablishments().length,
      attractions: getAttractions().length,
    })
  }, [])

  const cards = [
    {
      title: "Estabelecimentos",
      value: stats.establishments,
      icon: Building2,
      href: "/admin/establishments",
      color: "text-blue-500",
    },
    {
      title: "Atrações",
      value: stats.attractions,
      icon: Ticket,
      href: "/admin/attractions",
      color: "text-green-500",
    },
    {
      title: "QR Codes Gerados",
      value: stats.attractions,
      icon: QrCode,
      href: "/admin/attractions",
      color: "text-purple-500",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Gerencie seus estabelecimentos e atrações turísticas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link key={card.title} href={card.href}>
                <Card className="hover:border-primary transition-colors cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
                    <Icon className={`w-5 h-5 ${card.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{card.value}</div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Primeiros Passos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold">Cadastre um Estabelecimento</h3>
                <p className="text-sm text-muted-foreground">
                  Adicione museus, zoológicos, aquários ou outros locais turísticos.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold">Adicione Atrações</h3>
                <p className="text-sm text-muted-foreground">
                  Cadastre animais, obras de arte, monumentos com descrições acessíveis.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold">Gere QR Codes</h3>
                <p className="text-sm text-muted-foreground">
                  Cada atração recebe um QR Code único para os visitantes escanearem.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
