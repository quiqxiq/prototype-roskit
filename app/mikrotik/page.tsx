"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { RouterCard } from "@/components/router-card"
import { RouterModal } from "@/components/router-modal"
import { PPPMonitorModal } from "@/components/ppp-monitor-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface Router {
  id: string
  name: string
  ipAddress: string
  status: "connected" | "offline"
  pppActive: number
  uptime: string
  cpuLoad: number
  memoryUsage: number
  apiPort: number
  username: string
}

const initialRouters: Router[] = [
  {
    id: "RT-001",
    name: "MikroTik RB750Gr3 - Utama",
    ipAddress: "192.168.1.1",
    status: "connected",
    pppActive: 87,
    uptime: "45d 12h 34m",
    cpuLoad: 23,
    memoryUsage: 45,
    apiPort: 8728,
    username: "admin",
  },
  {
    id: "RT-002",
    name: "MikroTik hAP ac² - Blok A",
    ipAddress: "192.168.1.2",
    status: "connected",
    pppActive: 52,
    uptime: "30d 8h 15m",
    cpuLoad: 18,
    memoryUsage: 38,
    apiPort: 8728,
    username: "admin",
  },
  {
    id: "RT-003",
    name: "MikroTik RB951Ui - Blok B",
    ipAddress: "192.168.1.3",
    status: "offline",
    pppActive: 0,
    uptime: "-",
    cpuLoad: 0,
    memoryUsage: 0,
    apiPort: 8728,
    username: "admin",
  },
  {
    id: "RT-004",
    name: "MikroTik CCR1009 - Core",
    ipAddress: "192.168.1.254",
    status: "connected",
    pppActive: 95,
    uptime: "120d 5h 22m",
    cpuLoad: 35,
    memoryUsage: 62,
    apiPort: 8728,
    username: "admin",
  },
  {
    id: "RT-005",
    name: "MikroTik hEX S - Blok C",
    ipAddress: "192.168.1.4",
    status: "connected",
    pppActive: 41,
    uptime: "22d 14h 8m",
    cpuLoad: 15,
    memoryUsage: 32,
    apiPort: 8728,
    username: "admin",
  },
  {
    id: "RT-006",
    name: "MikroTik RB3011 - Blok D",
    ipAddress: "192.168.1.5",
    status: "connected",
    pppActive: 63,
    uptime: "58d 2h 45m",
    cpuLoad: 28,
    memoryUsage: 51,
    apiPort: 8728,
    username: "admin",
  },
]

export default function MikroTikPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [routers, setRouters] = useState<Router[]>(initialRouters)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRouter, setEditingRouter] = useState<Router | null>(null)
  const [pppMonitorRouter, setPppMonitorRouter] = useState<Router | null>(null)
  const [testingConnection, setTestingConnection] = useState<string | null>(null)

  const handleAddRouter = () => {
    setEditingRouter(null)
    setIsModalOpen(true)
  }

  const handleEditRouter = (router: Router) => {
    setEditingRouter(router)
    setIsModalOpen(true)
  }

  const handleSaveRouter = (routerData: Partial<Router>) => {
    if (editingRouter) {
      setRouters(routers.map((r) =>
        r.id === editingRouter.id ? { ...r, ...routerData } : r
      ))
    } else {
      const newRouter: Router = {
        id: `RT-${String(routers.length + 1).padStart(3, "0")}`,
        name: routerData.name || "",
        ipAddress: routerData.ipAddress || "",
        status: "offline",
        pppActive: 0,
        uptime: "-",
        cpuLoad: 0,
        memoryUsage: 0,
        apiPort: routerData.apiPort || 8728,
        username: routerData.username || "admin",
      }
      setRouters([...routers, newRouter])
    }
    setIsModalOpen(false)
  }

  const handleTestConnection = async (routerId: string) => {
    setTestingConnection(routerId)
    // Simulate connection test
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setTestingConnection(null)
  }

  const handleMonitorPPP = (router: Router) => {
    setPppMonitorRouter(router)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          title="MikroTik Router"
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "MikroTik Router" },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 lg:p-6">
          {/* Top Actions */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Total {routers.length} router terdaftar, {routers.filter((r) => r.status === "connected").length} terhubung
              </p>
            </div>
            <Button onClick={handleAddRouter}>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Router
            </Button>
          </div>

          {/* Router Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {routers.map((router) => (
              <RouterCard
                key={router.id}
                router={router}
                onEdit={handleEditRouter}
                onTestConnection={handleTestConnection}
                onMonitorPPP={handleMonitorPPP}
                isTesting={testingConnection === router.id}
              />
            ))}
          </div>
        </main>
      </div>

      {/* Add/Edit Router Modal */}
      <RouterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveRouter}
        router={editingRouter}
      />

      {/* PPP Monitor Modal */}
      <PPPMonitorModal
        isOpen={!!pppMonitorRouter}
        onClose={() => setPppMonitorRouter(null)}
        router={pppMonitorRouter}
      />
    </div>
  )
}
