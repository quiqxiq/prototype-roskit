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

const recentBills = [
  {
    id: "INV-001",
    customer: "Ahmad Fauzi",
    amount: 250000,
    dueDate: "15 Jan 2024",
    status: "pending",
  },
  {
    id: "INV-002",
    customer: "Siti Nurhaliza",
    amount: 350000,
    dueDate: "15 Jan 2024",
    status: "paid",
  },
  {
    id: "INV-003",
    customer: "Budi Santoso",
    amount: 250000,
    dueDate: "18 Jan 2024",
    status: "overdue",
  },
  {
    id: "INV-004",
    customer: "Dewi Lestari",
    amount: 500000,
    dueDate: "20 Jan 2024",
    status: "pending",
  },
  {
    id: "INV-005",
    customer: "Eko Prasetyo",
    amount: 250000,
    dueDate: "22 Jan 2024",
    status: "paid",
  },
]

const statusStyles = {
  pending: "bg-warning/10 text-warning hover:bg-warning/20",
  paid: "bg-success/10 text-success hover:bg-success/20",
  overdue: "bg-destructive/10 text-destructive hover:bg-destructive/20",
}

const statusLabels = {
  pending: "Menunggu",
  paid: "Lunas",
  overdue: "Terlambat",
}

export function RecentBillsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Tagihan Terbaru
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No. Invoice</TableHead>
              <TableHead>Pelanggan</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
              <TableHead>Jatuh Tempo</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentBills.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.id}</TableCell>
                <TableCell>{bill.customer}</TableCell>
                <TableCell className="text-right">
                  Rp {bill.amount.toLocaleString("id-ID")}
                </TableCell>
                <TableCell>{bill.dueDate}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={statusStyles[bill.status as keyof typeof statusStyles]}
                  >
                    {statusLabels[bill.status as keyof typeof statusLabels]}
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
