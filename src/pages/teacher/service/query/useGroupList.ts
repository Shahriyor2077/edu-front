import { request } from "../../../../config/request";
import { useQuery } from "@tanstack/react-query";

interface GroupT {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  durationInMonths: number;
  students: {
    id: string;
    name: string;
    email: string;
  }[];
}

interface ResponseT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: GroupT[];
}

export const useTeacherGroups = () => {
  return useQuery({
    queryKey: ["teacher_groups"],
    queryFn: () =>
      request.get<ResponseT>("/group/my-groups").then((res) => res.data),
  });
};

export const useTeacherGroupDetail = (id: string) => {
  return useQuery({
    queryKey: ["teacher_group", id],
    queryFn: () =>
      request
        .get<{ data: GroupT }>(`/group/my-groups/${id}`)
        .then((res) => res.data),
    enabled: !!id,
  });
};
