import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";

export interface StudentGrade {
    id: string;
    studentId: string;
    groupId: string;
    grade: number;
    description: string | null;
    date: string;
    createdAt: string;
    updatedAt: string;
    student?: {
        id: string;
        name: string;
        email: string;
    };
}

export interface GradesResponse {
    statusCode: number;
    data: StudentGrade[];
}

export const useGroupGrades = (groupId: string) => {
    return useQuery<GradesResponse>({
        queryKey: ["grades", "group", groupId],
        queryFn: async () => {
            const response = await request.get(`/student/grade/group/${groupId}`);
            return response.data;
        },
        enabled: !!groupId,
    });
};
