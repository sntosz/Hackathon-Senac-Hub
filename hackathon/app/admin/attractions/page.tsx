"use client"

import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, Ticket, QrCode, Copy, Check } from "lucide-react"
import { AdminLayout } from "@/components/ui/admin/admin-layout"
import { getAttractions, getEstablishments, saveAttraction, updateAttraction, deleteAttraction } from "@/lib/storage"
import type { Attraction, Establishment } from "@/lib/types"
import { categoryLabels, establishmentTypeLabels } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function AttractionsPage() {
  const [attractions, setAttractions] = useState<Attraction[]>([])
  const [establishments, setEstablishments] = useState<Establishment[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false)
  const [selectedQr, setSelectedQr] = useState<{ name: string; code: string } | null>(null)
  const [copiedQr, setCopiedQr] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "animal" as Attraction["category"],
    habitat: "",
    curiosities: "",
    establishmentId: "",
  })

  useEffect(() => {
    setAttractions(getAttractions())
    setEstablishments(getEstablishments())
  }, [])

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "animal",
      habitat: "",
      curiosities: "",
      establishmentId: establishments[0]?.id || "",
    })
    setEditingId(null)
  }

  const openCreateDialog = () => {
    resetForm()
    setFormData((prev) => ({ ...prev, establishmentId: establishments[0]?.id || "" }))
    setIsDialogOpen(true)
  }

  const openEditDialog = (attraction: Attraction) => {
    setFormData({
      name: attraction.name,
      description: attraction.description,
      category: attraction.category,
      habitat: attraction.habitat || "",
      curiosities: attraction.curiosities || "",
      establishmentId: attraction.establishmentId,
    })
    setEditingId(attraction.id)
    setIsDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!formData.name || !formData.description || !formData.establishmentId) return

    if (editingId) {
      updateAttraction(editingId, formData)
    } else {
      saveAttraction(formData)
    }

    setAttractions(getAttractions())
    setIsDialogOpen(false)
    resetForm()
  }

  const handleDelete = () => {
    if (deletingId) {
      deleteAttraction(deletingId)
      setAttractions(getAttractions())
      setIsDeleteDialogOpen(false)
      setDeletingId(null)
    }
  }

  const confirmDelete = (id: string) => {
    setDeletingId(id)
    setIsDeleteDialogOpen(true)
  }

  const showQrCode = (attraction: Attraction) => {
    setSelectedQr({ name: attraction.name, code: attraction.qrCode })
    setIsQrDialogOpen(true)
    setCopiedQr(false)
  }

  const copyQrCode = async () => {
    if (selectedQr) {
      await navigator.clipboard.writeText(selectedQr.code)
      setCopiedQr(true)
      setTimeout(() => setCopiedQr(false), 2000)
    }
  }

  const getEstablishmentName = (id: string) => {
    return establishments.find((e) => e.id === id)?.name || "Desconhecido"
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Atrações</h2>
            <p className="text-muted-foreground mt-1">Cadastre animais, obras de arte e pontos turísticos</p>
          </div>
          <Button onClick={openCreateDialog} size="lg" disabled={establishments.length === 0}>
            <Plus className="w-5 h-5 mr-2" />
            Nova Atração
          </Button>
        </div>

        {establishments.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Ticket className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">Cadastre um estabelecimento primeiro</h3>
              <p className="text-muted-foreground mb-4">
                Você precisa ter pelo menos um estabelecimento para cadastrar atrações
              </p>
              <Button asChild>
                <a href="/admin/establishments">Ir para Estabelecimentos</a>
              </Button>
            </CardContent>
          </Card>
        ) : attractions.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Ticket className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nenhuma atração cadastrada</h3>
              <p className="text-muted-foreground mb-4">Comece cadastrando sua primeira atração turística</p>
              <Button onClick={openCreateDialog}>
                <Plus className="w-4 h-4 mr-2" />
                Cadastrar Atração
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {attractions.map((attraction) => (
              <Card key={attraction.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg leading-tight">{attraction.name}</CardTitle>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded whitespace-nowrap">
                      {categoryLabels[attraction.category]}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{getEstablishmentName(attraction.establishmentId)}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-3">{attraction.description}</p>
                  {attraction.habitat && (
                    <p className="text-xs text-muted-foreground">
                      <strong>Habitat:</strong> {attraction.habitat}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button variant="secondary" size="sm" onClick={() => showQrCode(attraction)}>
                      <QrCode className="w-4 h-4 mr-1" />
                      QR Code
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => openEditDialog(attraction)}>
                      <Pencil className="w-4 h-4 mr-1" />
                      Editar
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => confirmDelete(attraction.id)}>
                      <Trash2 className="w-4 h-4 mr-1" />
                      Excluir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Create/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Atração" : "Nova Atração"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="establishmentId">Estabelecimento *</Label>
                <Select
                  value={formData.establishmentId}
                  onValueChange={(value) => setFormData({ ...formData, establishmentId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    {establishments.map((est) => (
                      <SelectItem key={est.id} value={est.id}>
                        {est.name} ({establishmentTypeLabels[est.type]})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Nome da Atração *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Leão Africano"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value as Attraction["category"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">
                  Descrição Acessível *
                  <span className="text-xs text-muted-foreground ml-2">(será lida em voz alta)</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva detalhadamente para pessoas com deficiência visual. Ex: O leão africano é um grande felino de pelagem dourada..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="habitat">Habitat</Label>
                <Input
                  id="habitat"
                  value={formData.habitat}
                  onChange={(e) => setFormData({ ...formData, habitat: e.target.value })}
                  placeholder="Ex: Savanas da África Subsaariana"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="curiosities">Curiosidades</Label>
                <Textarea
                  id="curiosities"
                  value={formData.curiosities}
                  onChange={(e) => setFormData({ ...formData, curiosities: e.target.value })}
                  placeholder="Ex: O rugido do leão pode ser ouvido a 8 km de distância..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.description || !formData.establishmentId}
              >
                {editingId ? "Salvar" : "Cadastrar"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* QR Code Dialog */}
        <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>QR Code - {selectedQr?.name}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center py-6 space-y-4">
              <div className="w-48 h-48 bg-white p-4 rounded-lg flex items-center justify-center">
                {/* QR Code visual representation */}
                <div className="w-full h-full border-4 border-black rounded flex items-center justify-center">
                  <QrCode className="w-24 h-24 text-black" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Código único:</p>
                <code className="text-lg font-mono bg-secondary px-4 py-2 rounded">{selectedQr?.code}</code>
              </div>
              <Button onClick={copyQrCode} variant="outline">
                {copiedQr ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copiar Código
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center max-w-xs">
                Use este código para gerar o QR Code físico que será colado na atração. Os visitantes vão escanear e
                ouvir a descrição.
              </p>
            </div>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
              <AlertDialogDescription>
                Esta ação não pode ser desfeita. A atração e seu QR Code serão permanentemente removidos.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                Excluir
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  )
}
