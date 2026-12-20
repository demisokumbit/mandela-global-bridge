import { z } from "zod";

const fee = z.number().finite().min(0);
export const paymentSettingsSchema = z.object({
  whatsappNumber: z.string().refine((value) => /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
  floatingSupport: z.boolean(),
  bankName: z.string(), accountName: z.string(), accountNumber: z.string(),
  iban: z.string(), mobileMoney: z.string(),
  remitName: z.string(), remitCountry: z.string(), remitCity: z.string(), remitPhone: z.string(),
  sarPerAed: z.number().finite().positive(), kwdPerAed: z.number().finite().positive(),
  flightServiceFee: fee, visaServiceFee: fee, cargoServiceFee: fee,
  urgentFlightFee: fee, expressVisaFee: fee, cargoTaxPercent: fee.max(100),
  twoFactor: z.boolean(), secondCode: z.string(), splitPayments: z.boolean(),
});

export type PaymentSettings = z.infer<typeof paymentSettingsSchema>;