import { useParams, useNavigate } from "react-router-dom";
import { useStudentDetail } from "../service/query/useStudentDetail";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Calendar, Users2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { StudentEditForm } from "../components/student-edit-form";

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useStudentDetail(id as string);
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner />
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <p className="text-lg text-muted-foreground">O'quvchi topilmadi</p>
        <Button onClick={() => navigate(-1)}>Orqaga</Button>
      </div>
    );
  }

  const student = data.data;

  return (
    <>
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>O'quvchini tahrirlash</DialogTitle>
            <DialogDescription>Ma'lumotlarni yangilang</DialogDescription>
          </DialogHeader>
          <StudentEditForm
            studentId={student.id}
            defaultValues={{ name: student.name, email: student.email }}
            closeModal={() => setIsEditOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">{student.name}</h1>
              <p className="text-muted-foreground">{student.email}</p>
            </div>
          </div>
          <Button onClick={() => setIsEditOpen(true)}>Tahrirlash</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Email</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{student.email}</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Guruh</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2">
              <Users2 className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{student.group?.name || "Guruhsiz"}</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Qo'shilgan sana</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">
                {new Date(student.createdAt).toLocaleDateString("uz-UZ")}
              </span>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <span
              className={`px-3 py-1 rounded text-sm font-medium ${student.isActive
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
                }`}
            >
              {student.isActive ? "Faol" : "Nofaol"}
            </span>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default StudentDetail;
