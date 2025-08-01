
"use server";

import { z } from "zod";
import { trackGoods } from "@/ai/flows/track-goods-chatbot";
import { ConsignmentSchema } from "./definitions";

// Chatbot action
const trackSchema = z.object({
  trackingNumber: z.string().min(1, "Tracking number cannot be empty."),
});

type TrackState = {
  message: string;
  error?: boolean;
};

export async function trackGoodsAction(
  prevState: TrackState,
  formData: FormData
): Promise<TrackState> {
  const validatedFields = trackSchema.safeParse({
    trackingNumber: formData.get("trackingNumber"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid tracking number provided.",
      error: true,
    };
  }

  try {
    const result = await trackGoods({
      trackingNumber: validatedFields.data.trackingNumber,
    });
    return { message: result.status };
  } catch (error) {
    console.error(error);
    return {
      message: "Could not retrieve tracking information. Please try again later.",
      error: true,
    };
  }
}

// Consignment creation action
type ConsignmentState = {
    errors?: z.ZodIssue[];
    message?: string | null;
    success: boolean;
    consignmentId?: string;
};

export async function createConsignmentAction(
  prevState: ConsignmentState,
  formData: FormData
): Promise<ConsignmentState> {
  const validatedFields = ConsignmentSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: "Validation failed. Please check the fields.",
      success: false,
    };
  }
  
  // In a real app, you would save this to a database
  // and get a real ID.
  const consignmentId = `SVR${Date.now()}`;
  console.log("Creating consignment:", { id: consignmentId, ...validatedFields.data });

  return {
    message: "Consignment created successfully!",
    success: true,
    consignmentId,
  };
}
