import React from "react";
import { useTeachersListPagination } from "../service/query/useTeachersList";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "../components/table";
import { Spinner } from "@/components/ui/spinner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useToggle } from "@/hooks/useToggle";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TeacherForm } from "../components/teacher-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { TeacherFormWrapper } from "../components/teacher-form-wrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeleteTeacher } from "../service/mutation/useDeleteTeacher";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type Payment = {
  count: number;
  name: string;
  id?: string;
  specification: string;
  isActive: "Active" | "Blocked";
  groups: number;
  username: string;
};

export const Teachers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isLoading, isFetching } = useTeachersListPagination(
    searchParams.get("page") || "1"
  );
  const { close, isOpen, open } = useToggle();
  const buttons = Array(data?.totalPages || 1).fill(null);

  const { close: close2, isOpen: isOpen2, open: open2 } = useToggle();
  const [editId, setEditID] = React.useState("");

  const navigate = useNavigate();
  const client = useQueryClient();

  const teachers: Payment[] = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      groups: item.groups?.length || 0,
      id: item.id,
      count: index + 1,
      isActive: item.isActive ? "Active" : "Blocked",
      name: item.name,
      specification: item.specification || "",
      username: item.username,
    }));
  }, [data]);

  const columns: ColumnDef<Payment>[] = [
    {
      accessorKey: "count",
      header: "Count",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "specification",
      header: "Specification",
    },
    {
      accessorKey: "username",
      header: "Username",
    },
    {
      accessorKey: "groups",
      header: "Groups",
    },
    {
      accessorKey: "isActive",
      header: "Status",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const teacher = row.original;

        const editTeacher = () => {
          if (teacher.id) {
            setEditID(teacher.id);
            open2();
          }
        };

        const { mutate: deleteTeacher, isPending: isDeleting } =
          useDeleteTeacher(teacher.id || "");

        const handleDelete = () => {
          if (teacher.id) {
            deleteTeacher(undefined, {
              onSuccess: () => {
                toast.success("Teacher deleted successfully", {
                  position: "bottom-right",
                });
                client.invalidateQueries({ queryKey: ["teacher_list"] });
              },
              onError: (error: any) => {
                toast.error(
                  error?.response?.data?.message || "Failed to delete teacher",
                  {
                    position: "bottom-right",
                  }
                );
              },
            });
          }
        };

        return (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-8 w-8 p-0"
                  disabled={isDeleting}
                >
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={editTeacher}>Edit</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate(`/app/admin/teacher/${teacher.id}`)}
                >
                  View details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleDelete}
                  className="text-red-600 focus:text-red-600"
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        );
      },
    },
  ];

  const closeEditModal = () => {
    setEditID("");
    close2();
  };

  return (
    <div>
      {isLoading || isFetching ? (
        <Spinner />
      ) : (
        <>
          <Dialog onOpenChange={closeEditModal} open={isOpen2}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Teacher Edit</DialogTitle>
                <DialogDescription>
                  <TeacherFormWrapper
                    closeEditModal={closeEditModal}
                    id={editId}
                  />
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog onOpenChange={close} open={isOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Teacher Create</DialogTitle>
                <DialogDescription>
                  <TeacherForm closeModal={close} />
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Button onClick={open} className="mb-5">
            Create
          </Button>

          <TeacherTable columns={columns} data={teachers} />
          {isFetching || isLoading ? (
            <Skeleton className="h-[30px] w-[300px]" />
          ) : (
            <div className="flex justify-end gap-3 mt-5">
              {buttons.map((_, index) => (
                <Button
                  onClick={() => {
                    setSearchParams({ page: `${index + 1}` });
                  }}
                  variant={
                    index + 1 === data?.currentPage ? "default" : "outline"
                  }
                >
                  {index + 1}
                </Button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
