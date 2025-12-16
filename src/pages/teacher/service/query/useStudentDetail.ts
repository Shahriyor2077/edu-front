import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";

export const useStudentDetail = (id: string) => {
  return useQuery({
    queryKey: ["teacher_student", id],
    queryFn: () =>
      request.get(`/student/for-teacher/${id}`).then((res) => res.data),
    enabled: !!id,
  });
};
