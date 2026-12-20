"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
import { projectSchema, type ProjectInterface } from "../_schemas/projects.schema";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useRouter } from 'next/navigation'


export default function ProjectForm() {
    const [techInput, setTechInput] = useState("");
    const [imageInput, setImageInput] = useState("");
    const router = useRouter()
    const form = useForm<ProjectInterface>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            slug: "",
            project_name: "",
            category: "",
            languages: [],
            images: [],
            demo: "",
            tech: [],
        },
    });

    const onSubmit = async (data: ProjectInterface) => {
        console.log(data)
        try {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                form.setError("root", {
                    message: result.message || "Failed to create project",
                });
                return;
            }

            form.reset();
            setTechInput("");
            setImageInput("");
            router.refresh()
        } catch {
            form.setError("root", {
                message: "Something went wrong",
            });
        }
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
            >
                {/* Basic Fields */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {(
                        [
                            ["project_name", "Project Name"],
                            ["slug", "Slug"],
                            ["category", "Category"],
                            ["demo", "Demo URL"],
                        ] as const
                    ).map(([name, label]) => (
                        <FormField
                            key={name}
                            control={form.control}
                            name={name}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{label}</FormLabel>

                                    <FormControl>
                                        <Input
                                            placeholder={label}
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    ))}
                </div>

                <Separator />

                {/* Languages */}

                <FormField
                    control={form.control}
                    name="languages"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Languages</FormLabel>

                            <div className="flex gap-6">
                                {(["ar", "en"] as const).map((lang) => (
                                    <label
                                        key={lang}
                                        className="flex items-center gap-2 cursor-pointer"
                                    >
                                        <Checkbox
                                            checked={field.value.includes(lang)}
                                            onCheckedChange={(checked) => {
                                                field.onChange(
                                                    checked === true
                                                        ? [...field.value, lang]
                                                        : field.value.filter(
                                                            (item) => item !== lang
                                                        )
                                                );
                                            }}
                                        />

                                        {lang === "ar" ? "Arabic" : "English"}
                                    </label>
                                ))}
                            </div>

                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Technologies */}

                <FormField
                    control={form.control}
                    name="tech"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Technologies</FormLabel>

                            <div className="flex gap-2">
                                <Input
                                    placeholder="e.g. Next.js"
                                    value={techInput}
                                    onChange={(e) =>
                                        setTechInput(e.target.value)
                                    }
                                />

                                <Button
                                    type="button"
                                    onClick={() => {
                                        const value = techInput.trim();

                                        if (
                                            !value ||
                                            field.value.includes(value)
                                        ) return;

                                        field.onChange([
                                            ...field.value,
                                            value,
                                        ]);

                                        setTechInput("");
                                    }}
                                >
                                    <Plus className="size-4" />
                                    Add
                                </Button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {field.value.map((item) => (
                                    <Badge
                                        key={item}
                                        variant="secondary"
                                        className="gap-2 py-2"
                                    >
                                        {item}

                                        <button
                                            type="button"
                                            aria-label={`Remove ${item}`}
                                            onClick={() =>
                                                field.onChange(
                                                    field.value.filter(
                                                        (tech) => tech !== item
                                                    )
                                                )
                                            }
                                        >
                                            <X className="size-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>

                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Images */}

                <FormField
                    control={form.control}
                    name="images"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Project Images</FormLabel>

                            <div className="flex gap-2">
                                <Input
                                    placeholder="Enter image URL"
                                    value={imageInput}
                                    onChange={(e) =>
                                        setImageInput(e.target.value)
                                    }
                                />

                                <Button
                                    type="button"
                                    onClick={() => {
                                        const value = imageInput.trim();

                                        if (
                                            !value ||
                                            field.value.includes(value)
                                        ) return;

                                        field.onChange([
                                            ...field.value,
                                            value,
                                        ]);

                                        setImageInput("");
                                    }}
                                >
                                    <Plus className="size-4" />
                                    Add
                                </Button>
                            </div>

                            <div className="flex flex-col gap-2">
                                {field.value.map((image) => (
                                    <div
                                        key={image}
                                        className="flex items-center justify-between gap-3 rounded-md border p-3"
                                    >
                                        <span className="truncate text-sm">
                                            {image}
                                        </span>

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Remove image"
                                            onClick={() =>
                                                field.onChange(
                                                    field.value.filter(
                                                        (item) => item !== image
                                                    )
                                                )
                                            }
                                        >
                                            <X className="size-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>

                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* API Error */}

                {form.formState.errors.root && (
                    <p className="text-sm text-destructive">
                        {form.formState.errors.root.message}
                    </p>
                )}

                <Separator />

                {/* Submit */}

                <div className="w-full flex justify-end gap-3">
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={form.formState.isSubmitting}
                    >
                        {form.formState.isSubmitting
                            ? "Creating..."
                            : "Create Project"}
                    </Button>
                </div>
            </form>
        </Form>

    );
}