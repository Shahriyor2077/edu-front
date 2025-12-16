import { request } from "@/config/request";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useDeleteGrade = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await request.delete(`/student/grade/${id}`);
            return response.data;
        },
        onSuccess: () => {
            toast.success("Baho muvaffaqiyatli o'chirildi");
            queryClient.invalidateQueries({ queryKey: ["grades"] });
        },
        onError: () => {
            toast.error("Baho o'chirishda xatolik yuz berdi");
        },
    });
};
