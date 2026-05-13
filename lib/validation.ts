import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại"),
  company: z.string().optional(),
  message: z.string().min(10, "Vui lòng mô tả nhu cầu"),
});

export type LeadInput = z.infer<typeof leadSchema>;
