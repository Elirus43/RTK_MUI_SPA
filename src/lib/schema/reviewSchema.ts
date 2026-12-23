import {z} from "zod";

export const ReviewSchema = z.object({
    _id: z
        .string()
        .optional(),

    movie: z
        .string()
        .min(3, "Title must be at least 3 characters")
        .max(40, "Title cannot exceed 20 characters"),

    rating: z.number()
        .min(1, "Rating must be at least 3 characters")
        .max(5, "Rating cannot be exceed 5 characters"),

    review: z.string()
        .min(4, "Review must be at least 4 characters")
        .max(30, "Review cannot be exceed 30 characters"),


});
export type ReviewFormData = z.infer<typeof ReviewSchema>;