import { useParams, useNavigate } from "react-router-dom";
import { useTeacherGroupDetail } from "../service/query/useGroupList";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Clock, Calendar, Star, Trash2, Pencil } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToggle } from "@/hooks/useToggle";
import { useState } from "react";
import { useGroupGrades, type StudentGrade } from "../service/query/useGroupGrades";
import { useDeleteGrade } from "../service/mutation/useDeleteGrade";
import { GradeForm } from "../components/grade-form";

const GroupDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useTeacherGroupDetail(id as string);
  const { data: gradesData } = useGroupGrades(id as string);
  const deleteGrade = useDeleteGrade();
  const { close, isOpen, open } = useToggle();
  const { close: closeGrade, isOpen: isGradeOpen, open: openGrade } = useToggle();
  const [selectedStudent, setSelectedStudent] = useState<{ id: string; name: string } | null>(null);
  const [editGrade, setEditGrade] = useState<StudentGrade | undefined>(undefined);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-lg text-muted-foreground">Guruh topilmadi</p>
        <Button onClick={() => navigate(-1)}>Orqaga</Button>
      </div>
    );
  }

  const group = data.data;

  const handleOpenGradeForm = (studentId: string, studentName: string, grade?: StudentGrade) => {
    setSelectedStudent({ id: studentId, name: studentName });
    setEditGrade(grade);
    openGrade();
  };

  const handleCloseGradeForm = () => {
    closeGrade();
    setEditGrade(undefined);
    setSelectedStudent(null);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={close}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>O'quvchilar ro'yxati</DialogTitle>
            <DialogDescription>
              {group.name} guruhidagi barcha o'quvchilar
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {!group.students || group.students.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Bu guruhda hali o'quvchilar yo'q
              </p>
            ) : (
              group.students.map((student, index) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-6">
                      {index + 1}.
                    </span>
                    <div>
                      <h4 className="font-medium">{student.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {student.email}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isGradeOpen} onOpenChange={handleCloseGradeForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editGrade ? "Bahoni tahrirlash" : "Baho qo'shish"}
            </DialogTitle>
            <DialogDescription>
              {selectedStudent?.name} uchun baho va izoh
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <GradeForm
              studentId={selectedStudent.id}
              groupId={id as string}
              closeModal={handleCloseGradeForm}
              editData={editGrade}
            />
          )}
        </DialogContent>
      </Dialog>

      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">{group.name}</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Boshlanish vaqti</p>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">{group.startTime || "N/A"}</div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Tugash vaqti</p>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">{group.endTime || "N/A"}</div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Davomiyligi</p>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">{group.durationInMonths} oy</div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              O'quvchilar ({group.students?.length || 0})
            </h2>
            <Button size="sm" onClick={open}>
              Barchasini ko'rish
            </Button>
          </div>

          {!group.students || group.students.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Bu guruhda hali o'quvchilar yo'q
            </p>
          ) : (
            <div className="space-y-4">
              {group.students.map((student) => {
                const studentGrades =
                  gradesData?.data?.filter((g) => g.studentId === student.id) || [];

                return (
                  <div
                    key={student.id}
                    className="p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {student.email}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleOpenGradeForm(student.id, student.name)}
                      >
                        <Star className="h-4 w-4 mr-1" />
                        Baho qo'shish
                      </Button>
                    </div>

                    {studentGrades.length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-2">Baholar:</p>
                        <div className="flex flex-wrap gap-2">
                          {studentGrades.map((grade) => (
                            <div
                              key={grade.id}
                              className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-lg text-sm group"
                            >
                              <span className="font-bold text-primary text-lg">
                                {grade.grade}
                              </span>
                              {grade.description && (
                                <span className="text-muted-foreground max-w-[150px] truncate">
                                  {grade.description}
                                </span>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {new Date(grade.date).toLocaleDateString("uz-UZ")}
                              </span>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={() =>
                                    handleOpenGradeForm(student.id, student.name, grade)
                                  }
                                  className="p-1 hover:bg-primary/20 rounded"
                                >
                                  <Pencil className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => deleteGrade.mutate(grade.id)}
                                  className="p-1 hover:bg-red-500/20 rounded text-red-500"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default GroupDetail;
