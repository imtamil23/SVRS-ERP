'use server';

/**
 * @fileOverview This file defines the Genkit flow for the TrackGoodsChatbot feature.
 * It allows users to query the current location and status of their goods using a barcode or tracking number.
 * - trackGoods - A function that handles the chatbot interaction for tracking goods.
 * - TrackGoodsInput - The input type for the trackGoods function.
 * - TrackGoodsOutput - The return type for the trackGoods function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrackGoodsInputSchema = z.object({
  trackingNumber: z
    .string()
    .describe('The barcode or tracking number of the goods.'),
});
export type TrackGoodsInput = z.infer<typeof TrackGoodsInputSchema>;

const TrackGoodsOutputSchema = z.object({
  status: z.string().describe('The current status and location of the goods.'),
});
export type TrackGoodsOutput = z.infer<typeof TrackGoodsOutputSchema>;

// Define a tool to fetch the goods transition details
const getGoodsTransitionDetails = ai.defineTool(
  {
    name: 'getGoodsTransitionDetails',
    description:
      'Returns the current transition details of goods based on the tracking number.',
    inputSchema: z.object({
      trackingNumber: z.string().describe('The tracking number of the goods.'),
    }),
    outputSchema: z.object({
      currentLocation: z
        .string()
        .describe('The current location of the goods.'),
      status: z
        .string()
        .describe(
          'The current status of the goods (e.g., in transit, delivered).'
        ),
      vehicleDetails: z
        .string()
        .describe(
          'The vehicle details currently transporting the goods.'
        ),
    }),
  },
  async (input) => {
    // This is a placeholder implementation
    const trackingInfo = {
      currentLocation: 'Dharmapuri',
      status: 'In transit',
      vehicleDetails: 'TN27 1234',
    };
    return trackingInfo;
  }
);

const trackGoodsPrompt = ai.definePrompt({
  name: 'trackGoodsPrompt',
  input: {schema: TrackGoodsInputSchema},
  output: {schema: TrackGoodsOutputSchema},
  tools: [getGoodsTransitionDetails],
  prompt: `You are a chatbot for SREE VENKATESWARAA REGULAR SERVICE logistics company. A user will provide a tracking number, and you must use the getGoodsTransitionDetails tool to determine the current location and status of the goods. Respond to the user with the information you retrieved from the tool.

Tracking Number: {{{trackingNumber}}}`, 
});


const trackGoodsFlow = ai.defineFlow(
  {
    name: 'trackGoodsFlow',
    inputSchema: TrackGoodsInputSchema,
    outputSchema: TrackGoodsOutputSchema,
  },
  async input => {
    const {output} = await trackGoodsPrompt(input);
    return output!;
  }
);

export async function trackGoods(input: TrackGoodsInput): Promise<TrackGoodsOutput> {
  return trackGoodsFlow(input);
}
