import { useMutation } from "@tanstack/react-query";
import { request } from "@/config/request";

interface CreateStudentDto {
    name: string;
    email: string;
    password: string;
    groupId: string;
}

export const useAddStudentToGroup = () => {
    return useMutation({
        mutationFn: (data: CreateStudentDto) =>
            request.post("/student", data).then((res) => res.data),
    });
};
