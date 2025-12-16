import { useMutation } from "@tanstack/react-query";
import { request } from "../../../../config/request";

export const useDeleteStudent=(id: string)=>{
    return useMutation({
        mutationFn: ()=>
            request.delete(`student/for-teacher/${id}`).then((res)=>res.data)
    })
}