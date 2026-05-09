"use client"

import { Cpu, HardDrive, Pencil, RefreshCw, Users, Wifi } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { Router } from "@/app/mikrotik/page"

interface RouterCardProps {
  router: Router
  onEdit: (router: Router) => void
  onTestConnection: (routerId: string) => void
  onMonitorPPP: (router: Router) => void
  isTesting: boolean
}

export function RouterCard({
  router,
  onEdit,
  onTestConnection,
  onMonitorPPP,
  isTesting,
}: RouterCardProps) {
  const isConnected = router.status === "connected"

  return (
    <Card className="relative overflow-hidden">
      {/* Status indicator line at top */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          isConnected ? "bg-success" : "bg-destructive"
        }`}
      />

      <CardContent className="pt-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                isConnected ? "bg-success/10" : "bg-destructive/10"
              }`}
            >
              <Wifi
                className={`h-5 w-5 ${
                  isConnected ? "text-success" : "text-destructive"
                }`}
              />
            </div>
            <div>
              <h3 className="font-semibold text-sm">{router.name}</h3>
              <p className="text-xs text-muted-foreground font-mono">
                {router.ipAddress}
              </p>
            </div>
          </div>
          <button
            onClick={() => onEdit(router)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors"
          >
            <Pencil className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span
            className={`inline-flex h-2 w-2 rounded-full ${
              isConnected ? "bg-success animate-pulse" : "bg-destructive"
            }`}
          />
          <span
            className={`text-xs font-medium ${
              isConnected ? "text-success" : "text-destructive"
            }`}
          >
            {isConnected ? "Terhubung" : "Offline"}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
            <Users className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">PPP Active</p>
              <p className="text-sm font-semibold">{router.pppActive}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
            <RefreshCw className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Uptime</p>
              <p className="text-sm font-semibold truncate">{router.uptime}</p>
            </div>
          </div>
        </div>

        {/* CPU & Memory */}
        <div className="space-y-3 mb-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">CPU Load</span>
              </div>
              <span className="text-xs font-medium">{router.cpuLoad}%</span>
            </div>
            <Progress
              value={router.cpuLoad}
              className={`h-1.5 ${
                router.cpuLoad > 80
                  ? "[&>div]:bg-destructive"
                  : router.cpuLoad > 50
                  ? "[&>div]:bg-warning"
                  : "[&>div]:bg-success"
              }`}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Memory</span>
              </div>
              <span className="text-xs font-medium">{router.memoryUsage}%</span>
            </div>
            <Progress
              value={router.memoryUsage}
              className={`h-1.5 ${
                router.memoryUsage > 80
                  ? "[&>div]:bg-destructive"
                  : router.memoryUsage > 50
                  ? "[&>div]:bg-warning"
                  : "[&>div]:bg-success"
              }`}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onTestConnection(router.id)}
            disabled={isTesting}
          >
            {isTesting ? (
              <>
                <RefreshCw className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                Testing...
              </>
            ) : (
              "Test Koneksi"
            )}
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onMonitorPPP(router)}
            disabled={!isConnected}
          >
            Select
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
