import { useMutation } from "@tanstack/react-query";
import { request } from "@/config/request";

interface EditGroupT {
    name: string;
    startTime: string;
    endTime: string;
    durationInMonths: number;
    teacherId?: string;
}

export const useEditGroup = (groupId: string) => {
    return useMutation({
        mutationFn: (data: EditGroupT) =>
            request.patch(`/group/${groupId}`, data).then((res) => res.data),
    });
};
