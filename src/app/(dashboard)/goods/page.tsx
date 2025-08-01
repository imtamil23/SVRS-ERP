import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { ConsignmentWithId } from '@/lib/definitions';
import { format } from 'date-fns';

const mockConsignments: ConsignmentWithId[] = [
  { id: 'SVR17001', fromLocation: 'Dharmapuri', toLocation: 'Bengaluru', status: 'Delivered', createdAt: new Date('2023-10-28'), senderName: '', receiverName: '', senderAddress: '', receiverAddress: '', senderPhone: '', receiverPhone: '', description: '', quantity: 0, weight: 0, price: 0, deliveryCharge: 0 },
  { id: 'SVR17002', fromLocation: 'Salem', toLocation: 'Hosur', status: 'In Transit', createdAt: new Date('2023-10-29'), senderName: '', receiverName: '', senderAddress: '', receiverAddress: '', senderPhone: '', receiverPhone: '', description: '', quantity: 0, weight: 0, price: 0, deliveryCharge: 0 },
  { id: 'SVR17003', fromLocation: 'Erode', toLocation: 'Tirupur', status: 'Pending', createdAt: new Date('2023-10-30'), senderName: '', receiverName: '', senderAddress: '', receiverAddress: '', senderPhone: '', receiverPhone: '', description: '', quantity: 0, weight: 0, price: 0, deliveryCharge: 0 },
  { id: 'SVR17004', fromLocation: 'Bengaluru', toLocation: 'Dharmapuri', status: 'Cancelled', createdAt: new Date('2023-10-25'), senderName: '', receiverName: '', senderAddress: '', receiverAddress: '', senderPhone: '', receiverPhone: '', description: '', quantity: 0, weight: 0, price: 0, deliveryCharge: 0 },
];

export default function GoodsPage() {
  return (
    <Card className="shadow-md">
      <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle>Consignments</CardTitle>
          <CardDescription>Manage and create new goods entries.</CardDescription>
        </div>
        <Button asChild className="mt-4 md:mt-0">
          <Link href="/goods/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Consignment
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tracking ID</TableHead>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockConsignments.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.id}</TableCell>
                <TableCell>{item.fromLocation}</TableCell>
                <TableCell>{item.toLocation}</TableCell>
                <TableCell>{format(item.createdAt, 'PP')}</TableCell>
                <TableCell>
                  <Badge variant={
                    item.status === 'Delivered' ? 'default' :
                    item.status === 'In Transit' ? 'secondary' :
                    item.status === 'Cancelled' ? 'destructive' : 'outline'
                  } className={item.status === 'Delivered' ? 'bg-accent text-accent-foreground' : ''}>{item.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/invoice/${item.id}`}>View Invoice</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
