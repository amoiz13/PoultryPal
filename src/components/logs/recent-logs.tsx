import { logs } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

export function RecentLogs({ flockId }: { flockId: string }) {
  const recentLogs = logs
    .filter(log => log.flockId === flockId)
    .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime())
    .slice(0, 10);
    
  const typeVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    feed: "secondary",
    water: "default",
    mortality: "destructive",
    equipment: "outline",
  };

  return (
    <ScrollArea className="h-[450px]">
        <Table>
        <TableHeader>
            <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Quantity</TableHead>
            <TableHead>Notes</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {recentLogs.length > 0 ? recentLogs.map(log => (
            <TableRow key={log.id}>
                <TableCell className="font-medium">{format(parseISO(log.date), "MMM d")}</TableCell>
                <TableCell>
                <Badge variant={typeVariantMap[log.type]}>{log.type}</Badge>
                </TableCell>
                <TableCell className="text-right">{log.quantity}</TableCell>
                <TableCell className="truncate max-w-[150px]">{log.notes || "-"}</TableCell>
            </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No recent logs found.
                    </TableCell>
                </TableRow>
            )}
        </TableBody>
        </Table>
    </ScrollArea>
  );
}
