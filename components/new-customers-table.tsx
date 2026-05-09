import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const newCustomers = [
  {
    id: "C-001",
    name: "Rina Marlina",
    package: "10 Mbps",
    joinDate: "12 Jan 2024",
    status: "active",
  },
  {
    id: "C-002",
    name: "Joko Widodo",
    package: "20 Mbps",
    joinDate: "11 Jan 2024",
    status: "active",
  },
  {
    id: "C-003",
    name: "Maya Sari",
    package: "10 Mbps",
    joinDate: "10 Jan 2024",
    status: "active",
  },
  {
    id: "C-004",
    name: "Agus Setiawan",
    package: "50 Mbps",
    joinDate: "9 Jan 2024",
    status: "pending",
  },
  {
    id: "C-005",
    name: "Putri Handayani",
    package: "20 Mbps",
    joinDate: "8 Jan 2024",
    status: "active",
  },
]

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function NewCustomersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Pelanggan Baru
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pelanggan</TableHead>
              <TableHead>Paket</TableHead>
              <TableHead>Tanggal Daftar</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {newCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {getInitials(customer.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{customer.package}</Badge>
                </TableCell>
                <TableCell>{customer.joinDate}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={
                      customer.status === "active"
                        ? "bg-success/10 text-success hover:bg-success/20"
                        : "bg-warning/10 text-warning hover:bg-warning/20"
                    }
                  >
                    {customer.status === "active" ? "Aktif" : "Pending"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
