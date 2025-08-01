
'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Barcode, Printer, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function InvoicePage() {
  const params = useParams();
  const trackingId = params.id as string;
  const [currentDate, setCurrentDate] = useState<string | null>(null);

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  const handlePrint = () => {
    window.print();
  };
  
  // Mock data - in a real app, this would be fetched based on the ID
  const invoice = {
    sender: { name: 'ABC Corp', address: '123 Industrial Rd, Salem', phone: '9876543210' },
    receiver: { name: 'XYZ Ltd', address: '456 Commerce Ave, Bengaluru', phone: '8765432109' },
    items: [
      { description: 'Electronic Components', qty: 5, weight: 15, price: 5000 },
    ],
    deliveryCharge: 350,
  };

  const total = invoice.items.reduce((sum, item) => sum + item.price, 0) + invoice.deliveryCharge;

  return (
    <div>
        <div className="flex justify-end mb-4 print:hidden">
            <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Print Invoice
            </Button>
        </div>

        <Card className="w-full max-w-4xl mx-auto shadow-lg print:shadow-none print:border-none">
            <CardHeader className="bg-muted/50 print:bg-transparent">
                <div className="flex justify-between items-center">
                    <div>
                        <Image src="/logo.svg" alt="SVR Logo" width={60} height={60} />
                        <h1 className="text-2xl font-bold font-headline text-primary mt-2">SREE VENKATESWARAA REGULAR SERVICE</h1>
                        <p className="text-muted-foreground flex items-center gap-2"><MapPin size={14} /> Head Office, Dharmapuri, Tamilnadu</p>
                        <p className="text-muted-foreground flex items-center gap-2"><Phone size={14} /> +91 12345 67890</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-3xl font-bold font-headline">INVOICE</h2>
                        <p className="text-muted-foreground"># {trackingId}</p>
                        {currentDate && <p>Date: {currentDate}</p>}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-8 mb-6">
                    <div>
                        <h3 className="font-semibold mb-2">From:</h3>
                        <p className="font-bold">{invoice.sender.name}</p>
                        <p>{invoice.sender.address}</p>
                        <p>Ph: {invoice.sender.phone}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">To:</h3>
                        <p className="font-bold">{invoice.receiver.name}</p>
                        <p>{invoice.receiver.address}</p>
                        <p>Ph: {invoice.receiver.phone}</p>
                    </div>
                </div>

                <Separator className="my-4"/>

                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-2">Description</th>
                            <th className="text-center py-2">Qty</th>
                            <th className="text-center py-2">Weight (kg)</th>
                            <th className="text-right py-2">Amount (₹)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items.map((item, i) => (
                             <tr key={i} className="border-b">
                                <td className="py-2">{item.description}</td>
                                <td className="text-center py-2">{item.qty}</td>
                                <td className="text-center py-2">{item.weight}</td>
                                <td className="text-right py-2">{item.price.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                
                <div className="flex justify-end mt-4">
                    <div className="w-full max-w-xs space-y-2">
                        <div className="flex justify-between"><span>Subtotal</span><span>₹{invoice.items.reduce((s, i) => s + i.price, 0).toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Delivery</span><span>₹{invoice.deliveryCharge.toFixed(2)}</span></div>
                        <Separator/>
                        <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/50 print:bg-transparent p-6">
                 <div className="w-full text-center">
                    <p className="text-xs text-muted-foreground">Scan to track your consignment</p>
                    <div className="flex justify-center">
                        <Barcode className="h-20 w-auto" />
                    </div>
                    <p className="font-mono tracking-widest">{trackingId}</p>
                </div>
            </CardFooter>
        </Card>
    </div>
  );
}
