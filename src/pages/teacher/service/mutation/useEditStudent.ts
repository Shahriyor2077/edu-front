import { request } from "@/config/request";
import { useMutation } from "@tanstack/react-query";

interface UpdateStudentDto {
  name?: string;
  email?: string;
}

export const useEditStudent = (id: string) => {
  return useMutation({
    mutationFn: (data: UpdateStudentDto) =>
      request.patch(`/student/for-teacher/${id}`, data).then((res) => res.data),
  });
};
