import React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "../components/table";
import { Spinner } from "@/components/ui/spinner";

import { Button } from "@/components/ui/button";

import { useToggle } from "@/hooks/useToggle";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Link, useNavigate } from "react-router-dom";
import { useGroupsList } from "../service/query/useGroupsList";
import { GroupForm } from "../components/group-form";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteGroup } from "../service/mutation/useDeleteGroup";
import { toast } from "sonner";

type Groups = {
  count: number;
  studentCount: number;
  name: string;
  id?: string;
  isActive: "Active" | "Blocked";
  startTime: string;
  endTime: string;
  teacherId?: string;
  durationInMonths: string;
  teacherName: string;
  teacherAvatarUrl: string;
};

export const Groups = () => {
  const { data, isLoading } = useGroupsList();
  const { close, isOpen, open } = useToggle();
  const client = useQueryClient();
  const navigate = useNavigate();

  const columns: ColumnDef<Groups>[] = [
    {
      accessorKey: "count",
      header: "Count",
    },
    {
      accessorKey: "studentCount",
      header: "Student Count",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "startTime",
      header: "Start Time",
    },
    {
      accessorKey: "endTime",
      header: "End Time",
    },
    {
      accessorKey: "durationInMonths",
      header: "Duration In Months",
    },
    {
      accessorKey: "teacherName",
      header: "Teacher Name",
    },
    {
      accessorKey: "teacherAvatarUrl",
      header: "T Image",
      cell: ({ row }) => {
        const url = row.original;

        return (
          <>
            {url.teacherId ? (
              <Link
                className="block border-2 border-transparent hover:border-blue-500 transition w-[30px] h-[30px] rounded-full overflow-hidden"
                to={`/app/admin/teacher/${url.teacherId}`}
              >
                <img
                  className="w-full h-full object-cover"
                  src={url.teacherAvatarUrl}
                  alt="img"
                />
              </Link>
            ) : (
              ""
            )}
          </>
        );
      },
    },
    {
      accessorKey: "isActive",
      header: "Status",
    },
    {
      header: "Actions",
      cell: ({ row }) => {
        const group = row.original;
        const { mutate: deleteGroup, isPending: isDeleting } = useDeleteGroup(group.id || "");

        const handleDelete = () => {
          if (group.id) {
            deleteGroup(undefined, {
              onSuccess: () => {
                toast.success("Group deleted successfully", {
                  position: "bottom-right",
                });
                client.invalidateQueries({ queryKey: ["groups"] });
              },
              onError: (error: any) => {
                toast.error(error?.response?.data?.message || "Failed to delete group", {
                  position: "bottom-right",
                });
              },
            });
          }
        };

        const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);

        return (
          <>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/app/admin/group/${group.id}`)}
              >
                View
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowDeleteDialog(true)}
              >
                Delete
              </Button>
            </div>

            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Are you sure?</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. This will permanently delete the group
                    <span className="font-semibold"> "{group.name}"</span>.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowDeleteDialog(false)}
                    disabled={isDeleting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        );
      },
    },
  ];

  const groups: Groups[] = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      count: index + 1,
      id: item.id,
      studentCount: item.students?.length || 0,
      isActive: item.isActive ? "Active" : "Blocked",
      name: item.name || "",
      teacherName: item?.teacher?.name || "No teacher",
      teacherAvatarUrl: item?.teacher?.avatarUrl ? `http://localhost:3000${item.teacher.avatarUrl}` : "",
      teacherId: item?.teacher?.id || "",
      startTime: item?.startTime || "N/A",
      endTime: item?.endTime || "N/A",
      durationInMonths: `${item?.durationInMonths || 0}`,
    }));
  }, [data]);

  const closeModal = () => {
    close();
  };

  return (
    <div>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <Dialog onOpenChange={closeModal} open={isOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Teacher Create</DialogTitle>
                <DialogDescription>
                  <GroupForm closeModal={closeModal} />
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Button onClick={open} className="mb-5">
            Create
          </Button>
          <TeacherTable columns={columns} data={groups} />
        </>
      )}
    </div>
  );
};
