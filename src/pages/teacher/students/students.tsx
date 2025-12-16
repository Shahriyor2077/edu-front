import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Spinner } from "@/components/ui/spinner";
import { useTeacherStudents } from "../service/query/useStudentList";
import { TeacherTable } from "@/pages/admin/components/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { StudentEditForm } from "../components/student-edit-form";
import { useDeleteStudent } from "../service/mutation/useDeleteStudent";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

type StudentRow = {
  count: number;
  id: string;
  name: string;
  email: string;
  groupName: string;
  isActive: "Active" | "Blocked";
  createdAt: string;
};

const Students = () => {
  const { data, isLoading } = useTeacherStudents();
  const client = useQueryClient();

  const [editStudent, setEditStudent] = useState<StudentRow | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [deleteStudent, setDeleteStudent] = useState<StudentRow | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const navigate = useNavigate();

  const columns: ColumnDef<StudentRow>[] = [
    { accessorKey: "count", header: "#" },
    { accessorKey: "name", header: "Ism" },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <span className="text-muted-foreground">{row.original.email}</span>
      ),
    },
    {
      accessorKey: "groupName",
      header: "Guruh",
      cell: ({ row }) => (
        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
          {row.original.groupName}
        </span>
      ),
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.isActive;
        return (
          <span
            className={`px-2 py-1 rounded text-xs font-medium ${status === "Active"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
              }`}
          >
            {status === "Active" ? "Faol" : "Nofaol"}
          </span>
        );
      },
    },
    { accessorKey: "createdAt", header: "Qo'shilgan sana" },
    {
      id: "actions",
      header: "Amallar",
      cell: ({ row }) => {
        const student = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Menyu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  setEditStudent(student);
                  setIsEditOpen(true);
                }}
              >
                <Pencil className="w-4 h-4 mr-2" />
                Tahrirlash
              </DropdownMenuItem>
              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => navigate(`/app/teacher/students/${student.id}`)}
              >
                <Eye className="w-4 h-4 mr-2" />
                Ko'rish
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  setDeleteStudent(student);
                  setIsDeleteOpen(true);
                }}
                className="text-red-600 focus:text-red-600"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                O'chirish
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const students: StudentRow[] = useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      count: index + 1,
      id: item.id,
      name: item.name || "",
      email: item.email || "",
      groupName: item.group?.name || "Guruhsiz",
      isActive: item.isActive ? "Active" : "Blocked",
      createdAt: item.createdAt
        ? new Date(item.createdAt).toLocaleDateString("uz-UZ")
        : "",
    }));
  }, [data]);


  const { mutate: deleteStudentMutate, isPending: isDeleting } = useDeleteStudent(
    deleteStudent?.id || ""
  );

  const handleDelete = () => {
    if (!deleteStudent) return;
    deleteStudentMutate(undefined, {
      onSuccess: () => {
        toast.success("O'quvchi muvaffaqiyatli o'chirildi", {
          position: "bottom-right",
        });
        client.invalidateQueries({ queryKey: ["teacher_students"] });
        setIsDeleteOpen(false);
        setDeleteStudent(null);
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message || "O'chirishda xatolik yuz berdi",
          { position: "bottom-right" }
        );
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>O'quvchini tahrirlash</DialogTitle>
            <DialogDescription>
              O'quvchi ma'lumotlarini yangilang
            </DialogDescription>
          </DialogHeader>
          {editStudent && (
            <StudentEditForm
              studentId={editStudent.id}
              defaultValues={{
                name: editStudent.name,
                email: editStudent.email,
              }}
              closeModal={() => {
                setIsEditOpen(false);
                setEditStudent(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>O'chirishni tasdiqlang</DialogTitle>
            <DialogDescription>
              Haqiqatan ham{" "}
              <span className="font-semibold">"{deleteStudent?.name}"</span> ni
              o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteOpen(false);
                setDeleteStudent(null);
              }}
              disabled={isDeleting}
            >
              Bekor qilish
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "O'chirilmoqda..." : "O'chirish"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex items-center gap-3">
        <Users className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Mening studentlarim</h1>
          <p className="text-muted-foreground">
            Sizning guruhlaringizdagi barcha o'quvchilar
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>O'quvchilar ro'yxati</CardTitle>
          <CardDescription>Jami {students.length} ta o'quvchi</CardDescription>
        </CardHeader>
        <CardContent>
          <TeacherTable columns={columns} data={students} />
        </CardContent>
      </Card>
    </div>
  );
};

export default Students;
























