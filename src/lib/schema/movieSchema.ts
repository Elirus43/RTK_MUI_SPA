import {z} from "zod";

export const MovieSchema = z.object({
    _id: z
        .string()
        .optional(),

    title: z
        .string()
        .min(3, "Title must be at least 3 characters")
        .max(40, "Title cannot exceed 20 characters"),

    director: z.object({
        _id: z.string().optional(),
        name: z.string().min(3, "Name must be at least 3 characters")
            .max(20, "Name cannot exceed 20 characters"),
    }),

    year: z.coerce.number<number>({
        error: "Year must be a number",
    }),

    genre: z.array(
        z.object({
            value: z.string()
                .min(3, "Genre must be at least 3 characters")
        })
    )


});
export type MovieFormData = z.infer<typeof MovieSchema>;