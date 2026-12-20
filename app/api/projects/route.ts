import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/app/projects/_schemas/projects.schema";
import { revalidatePath } from "next/cache";

export async function GET() {
    const projects = await prisma.project.findMany()
    return NextResponse.json(
        { data: projects },
        { status: 200 }
    );
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const result = projectSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { errors: result.error.issues },
                { status: 400 }
            );
        }

        const existingProject = await prisma.project.findUnique({
            where: { slug: result.data.slug },
        });

        if (existingProject) {
            return NextResponse.json(
                { message: "Slug already exists" },
                { status: 409 }
            );
        }

        const project = await prisma.project.create({
            data: result.data,
        });
        revalidatePath("/projects");

        return NextResponse.json(
            {
                message: "Project created successfully",
                data: project,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}