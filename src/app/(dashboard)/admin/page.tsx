
'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { locations as initialLocations } from '@/lib/definitions';
import { Edit, Trash, PlusCircle } from 'lucide-react';
import { useState } from 'react';

const fares = [
  { from: 'Dharmapuri', to: 'Bengaluru', fare: 500 },
  { from: 'Dharmapuri', to: 'Salem', fare: 200 },
  { from: 'Hosur', to: 'Bengaluru', fare: 150 },
  { from: 'Erode', to: 'Tirupur', fare: 100 },
];

export default function AdminPage() {
  const [places, setPlaces] = useState([...initialLocations]);
  const [newPlace, setNewPlace] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddPlace = () => {
    if (newPlace.trim() && !places.includes(newPlace.trim())) {
      setPlaces([...places, newPlace.trim()].sort());
      setNewPlace('');
      setIsDialogOpen(false);
    }
  };

  const handleDeletePlace = (placeToDelete: string) => {
    setPlaces(places.filter(place => place !== placeToDelete));
  };

  return (
    <Tabs defaultValue="places">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="places">Manage Places</TabsTrigger>
        <TabsTrigger value="fares">Manage Fares</TabsTrigger>
      </TabsList>
      <TabsContent value="places">
        <div className="mt-4 flex justify-end">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setIsDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Place
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Place</DialogTitle>
                <DialogDescription>
                  Add a new service location to the list.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Place Name</Label>
                  <Input
                    id="name"
                    value={newPlace}
                    onChange={(e) => setNewPlace(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., Coimbatore"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddPlace}>Add Place</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>Place Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {places.map((place) => (
              <TableRow key={place}>
                <TableCell className="font-medium">{place}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeletePlace(place)}><Trash className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>
      <TabsContent value="fares">
        <div className="mt-4 flex justify-end">
          <Button disabled>
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Fare (Coming Soon)
          </Button>
        </div>
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Fare (₹)</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fares.map((fare, i) => (
              <TableRow key={i}>
                <TableCell>{fare.from}</TableCell>
                <TableCell>{fare.to}</TableCell>
                <TableCell className="font-medium">{fare.fare.toFixed(2)}</TableCell>
                 <TableCell className="text-right space-x-2">
                  <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>
    </Tabs>
  );
}
