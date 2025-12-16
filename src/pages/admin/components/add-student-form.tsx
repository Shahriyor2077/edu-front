import { Button } from "@/components/ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Spinner } from "@/components/ui/spinner";
import { useAddStudentToGroup } from "../service/mutation/useAddStudentToGroup";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
    name: z.string().min(2, "Ism kamida 2 ta belgi bo'lishi kerak"),
    email: z.string().email("Email noto'g'ri formatda"),
    password: z.string().min(6, "Parol kamida 6 ta belgi bo'lishi kerak"),
});

interface Props {
    groupId: string;
    closeModal: () => void;
}

export const AddStudentForm = ({ groupId, closeModal }: Props) => {
    const { mutate, isPending } = useAddStudentToGroup();
    const client = useQueryClient();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    });

    const onSubmit = (data: z.infer<typeof formSchema>) => {
        mutate(
            { ...data, groupId },
            {
                onSuccess: () => {
                    toast.success("Student muvaffaqiyatli qo'shildi", {
                        position: "bottom-right",
                    });
                    client.invalidateQueries({ queryKey: ["group", groupId] });
                    closeModal();
                },
                onError: (error: any) => {
                    toast.error(error?.response?.data?.message || "Xatolik yuz berdi", {
                        position: "bottom-right",
                    });
                },
            }
        );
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
                                <Input placeholder="John Doe" {...field} />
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
                                <Input type="email" placeholder="student@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Parol</FormLabel>
                            <FormControl>
                                <PasswordInput placeholder="******" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button className="w-full" type="submit" disabled={isPending}>
                    {isPending && <Spinner className=" mr-2" />}
                    Qo'shish
                </Button>
            </form>
        </Form>
    );
};
