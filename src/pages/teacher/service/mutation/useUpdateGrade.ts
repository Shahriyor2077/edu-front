import { request } from "@/config/request";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface UpdateGradeDto {
    grade?: number;
    description?: string;
    date?: string;
}

export const useUpdateGrade = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: UpdateGradeDto }) => {
            const response = await request.patch(`/student/grade/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            toast.success("Baho muvaffaqiyatli yangilandi");
            queryClient.invalidateQueries({ queryKey: ["grades"] });
        },
        onError: () => {
            toast.error("Baho yangilashda xatolik yuz berdi");
        },
    });
};
