"use client"

import { useState } from "react"
import { RefreshCw, Router, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface RouterItem {
  id: string
  name: string
  ip: string
  isOnline: boolean
}

const routers: RouterItem[] = [
  { id: "RTR001", name: "Router Utama - Gedung A", ip: "192.168.1.1", isOnline: true },
  { id: "RTR002", name: "Router Perumahan Blok B", ip: "192.168.2.1", isOnline: true },
  { id: "RTR003", name: "Router Kost Mahasiswa", ip: "192.168.3.1", isOnline: true },
  { id: "RTR004", name: "Router Backup", ip: "192.168.4.1", isOnline: false },
  { id: "RTR005", name: "Router Area Komersial", ip: "192.168.5.1", isOnline: true },
]

interface SyncRouterModalProps {
  isOpen: boolean
  onClose: () => void
}

type SyncStatus = "idle" | "syncing" | "success" | "error"

export function SyncRouterModal({ isOpen, onClose }: SyncRouterModalProps) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>(
    routers.filter((r) => r.isOnline).map((r) => r.id)
  )
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle")
  const [syncResults, setSyncResults] = useState<{ routerId: string; success: boolean }[]>([])

  const handleToggleRouter = (routerId: string) => {
    setSelectedRouters((prev) =>
      prev.includes(routerId)
        ? prev.filter((id) => id !== routerId)
        : [...prev, routerId]
    )
  }

  const handleSelectAll = () => {
    const onlineRouterIds = routers.filter((r) => r.isOnline).map((r) => r.id)
    if (selectedRouters.length === onlineRouterIds.length) {
      setSelectedRouters([])
    } else {
      setSelectedRouters(onlineRouterIds)
    }
  }

  const handleSync = async () => {
    setSyncStatus("syncing")
    setSyncResults([])

    // Simulate sync process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulate results (random success/failure for demo)
    const results = selectedRouters.map((routerId) => ({
      routerId,
      success: Math.random() > 0.1, // 90% success rate
    }))

    setSyncResults(results)
    const allSuccess = results.every((r) => r.success)
    setSyncStatus(allSuccess ? "success" : "error")
  }

  const handleClose = () => {
    setSyncStatus("idle")
    setSyncResults([])
    setSelectedRouters(routers.filter((r) => r.isOnline).map((r) => r.id))
    onClose()
  }

  const onlineRouters = routers.filter((r) => r.isOnline)

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Sinkronisasi Profil ke MikroTik
          </DialogTitle>
          <DialogDescription>
            Pilih router yang akan disinkronisasi dengan profil bandwidth terbaru
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {syncStatus === "idle" && (
            <>
              {/* Select All */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="select-all"
                    checked={selectedRouters.length === onlineRouters.length}
                    onCheckedChange={handleSelectAll}
                  />
                  <Label htmlFor="select-all" className="font-medium">
                    Pilih Semua Router Online
                  </Label>
                </div>
                <span className="text-sm text-muted-foreground">
                  {selectedRouters.length} dari {onlineRouters.length} dipilih
                </span>
              </div>

              {/* Router List */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {routers.map((router) => (
                  <div
                    key={router.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                      router.isOnline
                        ? "hover:bg-muted/50 cursor-pointer"
                        : "opacity-50 cursor-not-allowed bg-muted/30"
                    } ${
                      selectedRouters.includes(router.id) && router.isOnline
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    onClick={() => router.isOnline && handleToggleRouter(router.id)}
                  >
                    <Checkbox
                      id={router.id}
                      checked={selectedRouters.includes(router.id)}
                      disabled={!router.isOnline}
                      onCheckedChange={() => handleToggleRouter(router.id)}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Router className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{router.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground font-mono">
                        {router.ip}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          router.isOnline ? "bg-success" : "bg-destructive"
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          router.isOnline ? "text-success" : "text-destructive"
                        }`}
                      >
                        {router.isOnline ? "Online" : "Offline"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {syncStatus === "syncing" && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
              <p className="text-lg font-medium">Menyinkronkan profil...</p>
              <p className="text-sm text-muted-foreground">
                Mengirim konfigurasi ke {selectedRouters.length} router
              </p>
            </div>
          )}

          {(syncStatus === "success" || syncStatus === "error") && (
            <div className="space-y-4">
              <Alert variant={syncStatus === "success" ? "default" : "destructive"}>
                {syncStatus === "success" ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <AlertCircle className="h-4 w-4" />
                )}
                <AlertDescription>
                  {syncStatus === "success"
                    ? "Semua profil berhasil disinkronkan ke router yang dipilih."
                    : "Beberapa router gagal disinkronkan. Silakan coba lagi."}
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <p className="text-sm font-medium">Hasil Sinkronisasi:</p>
                {syncResults.map((result) => {
                  const router = routers.find((r) => r.id === result.routerId)
                  return (
                    <div
                      key={result.routerId}
                      className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-2">
                        <Router className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{router?.name}</span>
                      </div>
                      {result.success ? (
                        <span className="flex items-center gap-1 text-sm text-success">
                          <CheckCircle2 className="h-4 w-4" />
                          Berhasil
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          Gagal
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {syncStatus === "idle" && (
            <>
              <Button variant="outline" onClick={handleClose}>
                Batal
              </Button>
              <Button
                onClick={handleSync}
                disabled={selectedRouters.length === 0}
                className="gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Sinkronkan ({selectedRouters.length})
              </Button>
            </>
          )}

          {(syncStatus === "success" || syncStatus === "error") && (
            <>
              {syncStatus === "error" && (
                <Button variant="outline" onClick={handleSync}>
                  Coba Lagi
                </Button>
              )}
              <Button onClick={handleClose}>Selesai</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
