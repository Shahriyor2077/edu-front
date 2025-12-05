import { useMutation } from "@tanstack/react-query";
import { request } from "../../../../config/request";

export const useDeleteTeacher = (teacherId: string) => {
  return useMutation({
    mutationFn: () =>
      request.delete(`/teacher/teacher/${teacherId}`).then((res) => res.data),
  });
};
