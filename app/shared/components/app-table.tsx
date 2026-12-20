import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ReactNode } from "react"

export function AppTable<T extends Record<keyof T, ReactNode>>({ data, headers }: { data: T[], headers: Extract<keyof T, string>[] }) {
    return (
        <div className="pr-6" >
            <div className="w-full min-w-0 h-96 overflow-auto border border-border rounded-2xl">
                <Table className="w-full">
                    <TableHeader  >
                        <TableRow className="hover:bg-transparent border-border" >
                            {headers.map(title => (
                                <TableHead
                                    className="capitalize whitespace-nowrap"
                                    key={title}
                                >
                                    {title.split("_").join(" ")}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {data.map((project: T, index) => (
                            <TableRow
                                className="hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
                                key={index}
                            >
                                {headers.map(header => (
                                    <TableCell key={header}>
                                        <div
                                            className="max-w-[120px] sm:max-w-[180px] lg:max-w-[250px] truncate"
                                            title={String(project[header] ?? "")}
                                        >
                                            {project[header]}
                                        </div>
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
