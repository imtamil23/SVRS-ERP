
'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { createConsignmentAction } from '@/lib/actions';
import { ConsignmentSchema, locations } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { FileText, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
      Generate Invoice
    </Button>
  );
}

export default function NewGoodsPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [state, formAction] = useFormState(createConsignmentAction, { success: false, message: null, errors: undefined });
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof ConsignmentSchema>>({
    resolver: zodResolver(ConsignmentSchema),
    defaultValues: {
      senderName: '',
      senderPhone: '',
      receiverName: '',
      receiverPhone: '',
      fromLocation: undefined,
      toLocation: undefined,
      description: '',
      quantity: 1,
      weight: 0.1,
      price: 0,
      deliveryCharge: 0,
    },
    // This is important to clear errors when the user corrects the input
    shouldUnregister: false,
  });
  
  useEffect(() => {
    form.trigger();
  }, [])

  useEffect(() => {
    if (state.success && state.consignmentId) {
      toast({
        title: "Success!",
        description: state.message,
      });
      router.push(`/invoice/${state.consignmentId}`);
    } else if (!state.success && state.message) {
      // Clear previous errors
      form.clearErrors();
      // Set new errors from the server action state
      if (state.errors) {
        state.errors.forEach(error => {
          form.setError(error.path[0] as keyof z.infer<typeof ConsignmentSchema>, {
            type: 'manual',
            message: error.message
          });
        });
      } else {
        // Only show a toast if there are no field-specific errors
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, router, toast, form]);

  return (
    <Form {...form}>
      <form
        ref={formRef} 
        action={formAction}
        className="space-y-8"
        // Use the form's handleSubmit which will trigger client-side validation first
        onSubmit={form.handleSubmit(() => {
          // Manually trigger the server action with form data
          formAction(new FormData(formRef.current!));
        })}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader><CardTitle>Sender & Receiver Details</CardTitle></CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <FormField control={form.control} name="senderName" render={({ field }) => (<FormItem><FormLabel>Sender Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="senderPhone" render={({ field }) => (<FormItem><FormLabel>Sender Phone</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <div className="space-y-4">
                  <FormField control={form.control} name="receiverName" render={({ field }) => (<FormItem><FormLabel>Receiver Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="receiverPhone" render={({ field }) => (<FormItem><FormLabel>Receiver Phone</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Consignment Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <FormField control={form.control} name="description" render={({ field }) => (<FormItem><FormLabel>Goods Description</FormLabel><FormControl><Textarea placeholder="e.g., 2 boxes of electronics" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="quantity" render={({ field }) => (<FormItem><FormLabel>Quantity</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="weight" render={({ field }) => (<FormItem><FormLabel>Total Weight (kg)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader><CardTitle>Route & Charges</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="fromLocation"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>From</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="grid grid-cols-2 gap-2"
                        >
                          {locations.map((l) => (
                            <FormItem key={l} className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <RadioGroupItem value={l} id={`from_${l}`} />
                              </FormControl>
                              <FormLabel htmlFor={`from_${l}`} className="font-normal">{l}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="toLocation"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>To</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="grid grid-cols-2 gap-2"
                        >
                          {locations.map((l) => (
                            <FormItem key={l} className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <RadioGroupItem value={l} id={`to_${l}`} />
                              </FormControl>
                              <FormLabel htmlFor={`to_${l}`} className="font-normal">{l}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Separator />
                <FormField control={form.control} name="price" render={({ field }) => (<FormItem><FormLabel>Goods Price (₹)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="deliveryCharge" render={({ field }) => (<FormItem><FormLabel>Delivery Charge (₹)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <Separator />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total (₹)</span>
                  <span>{(Number(form.watch('price')) + Number(form.watch('deliveryCharge'))).toFixed(2)}</span>
                </div>
                <SubmitButton />
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </Form>
  );
}
