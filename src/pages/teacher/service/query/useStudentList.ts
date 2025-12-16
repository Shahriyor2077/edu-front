import { request } from "../../../../config/request";
import { useQuery } from "@tanstack/react-query";

interface StudentT {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  groupId: string;
  group: {
    id: string;
    name: string;
  };
}

interface ResponseT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: StudentT[];
}

export const useTeacherStudents = () => {
  return useQuery({
    queryKey: ["teacher_students"],
    queryFn: () =>
      request.get<ResponseT>("/student/my-students").then((res) => res.data),
  });
};
