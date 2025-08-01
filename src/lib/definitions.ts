import { z } from "zod";

export const locations = [
  "Dharmapuri",
  "Salem",
  "Hosur",
  "Bengaluru",
  "Erode",
  "Tirupur",
] as const;

export const ConsignmentSchema = z.object({
  senderName: z.string().min(2, "Sender name is required"),
  senderPhone: z.string().regex(/^\d{10}$/, "Invalid phone number"),
  receiverName: z.string().min(2, "Receiver name is required"),
  receiverPhone: z.string().regex(/^\d{10}$/, "Invalid phone number"),
  fromLocation: z.enum(locations, { required_error: "From location is required." }),
  toLocation: z.enum(locations, { required_error: "To location is required." }),
  description: z.string().min(1, "Description is required"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  weight: z.coerce.number().min(0.1, "Weight must be at least 0.1"),
  price: z.coerce.number().min(0, "Price cannot be negative"),
  deliveryCharge: z.coerce.number().min(0, "Delivery charge cannot be negative"),
});

export type Consignment = z.infer<typeof ConsignmentSchema>;

export type ConsignmentWithId = Consignment & {
  id: string;
  createdAt: Date;
  status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled';
  senderAddress: string,
  receiverAddress: string,
};
