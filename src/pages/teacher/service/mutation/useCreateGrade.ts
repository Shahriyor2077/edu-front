import { request } from "@/config/request";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface CreateGradeDto {
    studentId: string;
    groupId: string;
    grade: number;
    description?: string;
    date?: string;
}

export const useCreateGrade = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: CreateGradeDto) => {
            const response = await request.post("/student/grade", data);
            return response.data;
        },
        onSuccess: () => {
            toast.success("Baho muvaffaqiyatli qo'shildi");
            queryClient.invalidateQueries({ queryKey: ["grades"] });
        },
        onError: () => {
            toast.error("Baho qo'shishda xatolik yuz berdi");
        },
    });
};
