"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, Unplug, ArrowDownUp, ArrowUp, ArrowDown } from "lucide-react"
import type { Router } from "@/app/mikrotik/page"

interface PPPSession {
  id: string
  name: string
  ipAddress: string
  macAddress: string
  uptime: string
  txRate: string
  rxRate: string
  service: string
}

interface PPPMonitorModalProps {
  isOpen: boolean
  onClose: () => void
  router: Router | null
}

// Generate random PPP sessions for demo
const generatePPPSessions = (count: number): PPPSession[] => {
  const services = ["pppoe", "pptp", "l2tp"]
  const sessions: PPPSession[] = []

  for (let i = 0; i < count; i++) {
    const hours = Math.floor(Math.random() * 48)
    const minutes = Math.floor(Math.random() * 60)
    const txMbps = (Math.random() * 10).toFixed(2)
    const rxMbps = (Math.random() * 50).toFixed(2)

    sessions.push({
      id: `ppp-${i + 1}`,
      name: `pppoe-user${String(i + 1).padStart(3, "0")}`,
      ipAddress: `10.10.${Math.floor(i / 254)}.${(i % 254) + 1}`,
      macAddress: `${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}`,
      uptime: `${hours}h ${minutes}m`,
      txRate: `${txMbps} Mbps`,
      rxRate: `${rxMbps} Mbps`,
      service: services[Math.floor(Math.random() * services.length)],
    })
  }

  return sessions
}

export function PPPMonitorModal({ isOpen, onClose, router }: PPPMonitorModalProps) {
  const [sessions, setSessions] = useState<PPPSession[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  useEffect(() => {
    if (isOpen && router) {
      loadSessions()
    }
  }, [isOpen, router])

  const loadSessions = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    setSessions(generatePPPSessions(router?.pppActive || 0))
    setLastUpdate(new Date())
    setIsLoading(false)
  }

  const handleDisconnect = async (sessionId: string) => {
    // Simulate disconnect
    setSessions(sessions.filter((s) => s.id !== sessionId))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[900px] max-h-[85vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>PPP Active Sessions</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {router?.name} ({router?.ipAddress})
              </p>
            </div>
            <div className="flex items-center gap-2">
              {lastUpdate && (
                <span className="text-xs text-muted-foreground">
                  Update: {lastUpdate.toLocaleTimeString("id-ID")}
                </span>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={loadSessions}
                disabled={isLoading}
              >
                <RefreshCw
                  className={`mr-1.5 h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex items-center gap-4 py-3 border-b">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-normal">
              Total: {sessions.length} sesi aktif
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ArrowUp className="h-3.5 w-3.5 text-success" />
              <span>TX Total</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ArrowDown className="h-3.5 w-3.5 text-primary" />
              <span>RX Total</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto min-h-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PPP Name</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>MAC Address</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    <ArrowDownUp className="h-3.5 w-3.5" />
                    TX/RX Rate
                  </div>
                </TableHead>
                <TableHead>Service</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Memuat data...</p>
                  </TableCell>
                </TableRow>
              ) : sessions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <p className="text-sm text-muted-foreground">
                      Tidak ada sesi PPP aktif
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium font-mono text-sm">
                      {session.name}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {session.ipAddress}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {session.macAddress}
                    </TableCell>
                    <TableCell>{session.uptime}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 text-xs">
                        <span className="text-success">
                          <ArrowUp className="h-3 w-3 inline mr-1" />
                          {session.txRate}
                        </span>
                        <span className="text-primary">
                          <ArrowDown className="h-3 w-3 inline mr-1" />
                          {session.rxRate}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {session.service}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDisconnect(session.id)}
                      >
                        <Unplug className="h-3.5 w-3.5 mr-1" />
                        Disconnect
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex justify-end pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
