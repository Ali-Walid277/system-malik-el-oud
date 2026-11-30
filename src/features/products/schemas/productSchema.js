import { z } from "zod";

const productSchema = z.object({
  name: z.string().trim().min(1, "اسم المنتج مطلوب"),

  code: z.string().trim().min(1, "كود المنتج مطلوب"),

  category: z.string(),
  brand: z.string(),

  sellingPrice: z
    .string()
    .min(1, "سعر البيع مطلوب")
    .refine((value) => Number(value) > 0, {
      message: "سعر البيع يجب أن يكون أكبر من صفر",
    }),

  purchasePrice: z
    .string()
    .min(1, "سعر الشراء مطلوب")
    .refine((value) => Number(value) >= 0, {
      message: "سعر الشراء لا يمكن أن يكون سالبًا",
    }),

  quantity: z
    .string()
    .min(1, "الكمية مطلوبة")
    .refine((value) => Number(value) >= 0, {
      message: "الكمية لا يمكن أن تكون سالبة",
    }),

  minStock: z
    .string()
    .min(1, "الحد الأدنى للمخزون مطلوب")
    .refine((value) => Number(value) >= 0, {
      message: "الحد الأدنى لا يمكن أن يكون سالبًا",
    }),
});

export default productSchema;
