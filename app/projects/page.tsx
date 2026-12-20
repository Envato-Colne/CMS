import { AppTable } from "../shared/components/app-table"
import { ProjectInterface } from "./_types/projects.type";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import ProjectFormDialog from "./_components/project-form-dialog";

const titles: (keyof ProjectInterface)[] = ["slug", "project_name", "category", "demo"]


async function Projects() {
    const projects = await prisma.project.findMany();

    return <AppTable
        data={projects.map((project) => ({
            ...project,
            createdAt: project.createdAt.toLocaleDateString(),
            updatedAt: project.updatedAt.toLocaleDateString(),
        }))}
        headers={titles}
    />;
}

export default async function Page() {

    return <div className="w-full" >
        <ProjectFormDialog />
        <Suspense fallback={<p>Loading...</p>} >
            <Projects />
        </Suspense>
    </div>
}
