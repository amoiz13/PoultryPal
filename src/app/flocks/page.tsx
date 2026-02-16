import { AppLayout } from "@/components/app-layout";
import { flocks } from "@/lib/data";
import { DataTable } from "@/components/flocks/data-table";
import { columns } from "@/components/flocks/columns";
import { CreateFlockDialog } from "@/components/flocks/create-flock-dialog";

export default function FlocksPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Flock Management</h1>
                <p className="text-muted-foreground">View, create, and archive your flocks.</p>
            </div>
          <CreateFlockDialog />
        </div>
        <DataTable columns={columns} data={flocks} />
      </div>
    </AppLayout>
  );
}
