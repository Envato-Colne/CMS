import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
} from "@/components/ui/sidebar"

import Link from "next/link"

export function AppSidebar() {
    return (
        <Sidebar  >
            <SidebarHeader />
            <SidebarContent className="px-3" >
                <SidebarGroup />
                <Link href="/projects" className="bg-primary px-4 py-2 rounded-md hover:bg-primary-hover  transition-all text-white duration-100 ease-in-out " >
                    <span>Projects</span>
                </Link>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}