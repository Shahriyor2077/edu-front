import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { useCreateGrade } from "../service/mutation/useCreateGrade";
import { useUpdateGrade } from "../service/mutation/useUpdateGrade";
import type { StudentGrade } from "../service/query/useGroupGrades";

interface GradeFormProps {
    studentId: string;
    groupId: string;
    closeModal: () => void;
    editData?: StudentGrade;
}

interface FormData {
    grade: number;
    description: string;
    date: string;
}

export const GradeForm = ({
    studentId,
    groupId,
    closeModal,
    editData,
}: GradeFormProps) => {
    const createGrade = useCreateGrade();
    const updateGrade = useUpdateGrade();

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            grade: editData?.grade || 5,
            description: editData?.description || "",
            date:
                editData?.date?.split("T")[0] ||
                new Date().toISOString().split("T")[0],
        },
    });

    const onSubmit = (data: FormData) => {
        if (editData) {
            updateGrade.mutate(
                { id: editData.id, data },
                { onSuccess: () => closeModal() }
            );
        } else {
            createGrade.mutate(
                { ...data, studentId, groupId },
                { onSuccess: () => closeModal() }
            );
        }
    };

    const isLoading = createGrade.isPending || updateGrade.isPending;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="grade">Baho</Label>
                <Controller
                    name="grade"
                    control={control}
                    rules={{ required: "Baho tanlang" }}
                    render={({ field }) => (
                        <Select
                            value={String(field.value)}
                            onValueChange={(val) => field.onChange(Number(val))}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Baho tanlang" />
                            </SelectTrigger>
                            <SelectContent>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <SelectItem key={num} value={String(num)}>
                                        {num}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                />
                {errors.grade && (
                    <p className="text-sm text-red-500">{errors.grade.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Izoh</Label>
                <Input
                    id="description"
                    placeholder="Izoh yozing..."
                    {...register("description")}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="date">Sana</Label>
                <Input id="date" type="date" {...register("date")} />
            </div>

            <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={closeModal}>
                    Bekor qilish
                </Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Saqlanmoqda..." : editData ? "Yangilash" : "Saqlash"}
                </Button>
            </div>
        </form>
    );
};
