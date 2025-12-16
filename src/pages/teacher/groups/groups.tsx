import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useTeacherGroups } from "../service/query/useGroupList";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { TeacherTable } from "@/pages/admin/components/table";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users2 } from "lucide-react";

type GroupRow = {
  count: number;
  id: string;
  name: string;
  studentCount: number;
  startTime: string;
  endTime: string;
  durationInMonths: number;
};

const Groups = () => {
  const { data, isLoading } = useTeacherGroups();
  const navigate = useNavigate();

  const columns: ColumnDef<GroupRow>[] = [
    { accessorKey: "count", header: "#" },
    { accessorKey: "name", header: "Guruh nomi" },
    {
      accessorKey: "studentCount",
      header: "O'quvchilar",
      cell: ({ row }) => (
        <span className="font-medium">{row.original.studentCount} ta</span>
      ),
    },
    { accessorKey: "startTime", header: "Boshlanish" },
    { accessorKey: "endTime", header: "Tugash" },
    {
      accessorKey: "durationInMonths",
      header: "Davomiyligi",
      cell: ({ row }) => (
        <span>{row.original.durationInMonths} oy</span>
      ),
    },
    {
      header: "Amallar",
      cell: ({ row }) => {
        const group = row.original;
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/app/teacher/group/${group.id}`)}
          >
            Ko'rish
          </Button>
        );
      },
    },
  ];

  const groups: GroupRow[] = useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      count: index + 1,
      id: item.id,
      name: item.name || "",
      studentCount: item.students?.length || 0,
      startTime: item.startTime || "N/A",
      endTime: item.endTime || "N/A",
      durationInMonths: item.durationInMonths || 0,
    }));
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Users2 className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Mening guruhlarim</h1>
          <p className="text-muted-foreground">
            Sizga biriktirilgan barcha guruhlar
          </p>
        </div>
      </div>
      <CardHeader>
        <CardTitle>Guruhlar ro'yxati</CardTitle>
        <CardDescription>Jami {groups.length} ta guruh</CardDescription>
      </CardHeader>
      <CardContent>
        <TeacherTable columns={columns} data={groups} />
      </CardContent>
    </div>
  );
};

export default Groups;
