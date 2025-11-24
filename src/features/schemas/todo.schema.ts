import { z } from "zod";

const isPriority = (v: string) => ["low", "medium", "high"].includes(v);
const isStatus = (v: string) => ["todo", "doing", "done"].includes(v);

export const todoSchema = z.object({
  title: z.string().min(1, "Informe o título"),
  description: z.string().optional().default(""),
  priority: z.string().refine(isPriority, "Selecione a prioridade"),
  status: z.string().refine(isStatus, "Selecione o status"),
  dueDate: z.string().min(1, "Informe a data"),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }, { required_error: "Selecione a localização" }),
});

export type TodoInput = z.infer<typeof todoSchema>;
