'use client'

import { useState } from "react";
import { AppDialog } from "@/app/shared/components/app-dialog";
import ProjectForm from "./project-form";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ProjectFormDialog() {
    const [open, setOpen] = useState(false)
    function closeDialog() {
        setOpen(false)
    }
    function openDialog() {
        setOpen(true)
    }
    function handleToggle(value: boolean) {
        setOpen(value)
    }
    return <AppDialog
        open={open}
        dialogHeader={<h1 className="text-3xl" >Create a project</h1>}
        onOpenChange={handleToggle}
        dialogBody={<ProjectForm />}
        OpenButton={() => <Button className="flex mb-2 justify-center items-center gap-1 " onClick={openDialog} >Project <Plus /></Button>}
    />
}