export type Todo = {
    id: number;
    isDone: boolean;
    content: string;
    number: number
}

export type TodoUpdate = Partial<Omit<Todo, "id">>