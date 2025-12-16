import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useEditStudent } from "../service/mutation/useEditStudent";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

const formSchema = z.object({
    name: z.string().min(1, "Ism bo'sh bo'lmasligi kerak"),
    email: z.string().min(1, "Email bo'sh bo'lmasligi kerak").email("Email noto'g'ri formatda"),
});

type FormValues = z.infer<typeof formSchema>;

interface StudentEditFormProps {
    studentId: string;
    defaultValues: {
        name: string;
        email: string;
    };
    closeModal: () => void;
}

export const StudentEditForm = ({
    studentId,
    defaultValues,
    closeModal,
}: StudentEditFormProps) => {
    const { mutate, isPending } = useEditStudent(studentId);
    const client = useQueryClient();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues,
    });

    const onSubmit = (data: FormValues) => {
        mutate(data, {
            onSuccess: () => {
                toast.success("O'quvchi muvaffaqiyatli yangilandi", {
                    position: "bottom-right",
                });
                client.invalidateQueries({ queryKey: ["teacher_students"] });
                closeModal();
            },
            onError: (error: any) => {
                toast.error(
                    error?.response?.data?.message || "Yangilashda xatolik yuz berdi",
                    { position: "bottom-right" }
                );
            },
        });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Ism</FormLabel>
                            <FormControl>
                                <Input placeholder="O'quvchi ismi" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="email@example.com" type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={closeModal}>
                        Bekor qilish
                    </Button>
                    <Button type="submit" disabled={isPending}>
                        {isPending ? <Spinner /> : "Saqlash"}
                    </Button>
                </div>
            </form>
        </Form>
    );
};
