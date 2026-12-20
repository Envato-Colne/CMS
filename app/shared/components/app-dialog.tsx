import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTrigger,
} from "@/components/ui/dialog"
import { ElementType, ReactNode } from "react"

interface DialogProps {
    dialogHeader: ReactNode;
    dialogBody: ReactNode;
    OpenButton: ElementType;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AppDialog({ dialogHeader, dialogBody, OpenButton, open, onOpenChange }: DialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange} >
            <DialogTrigger render={<OpenButton />} />
            <DialogContent>
                <DialogHeader>
                    {dialogHeader}
                </DialogHeader>
                <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                    {dialogBody}
                </div>
            </DialogContent>
        </Dialog>
    )
}
