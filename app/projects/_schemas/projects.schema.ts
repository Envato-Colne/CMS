import { z } from "zod";


export const projectSchema = z.object({
    slug: z.string().min(1, "Slug is required"),
    project_name: z.string().min(1, "Project name is required"),
    category: z.string().min(1, "Category is required"),
    languages: z.array(z.enum(["ar", "en"])).min(1),
    images: z.array(z.string().min(1)).min(1),
    demo: z.url("Invalid URL"),
    tech: z.array(z.string().min(1)).min(1),
});

export type ProjectInterface = z.infer<typeof projectSchema>;

