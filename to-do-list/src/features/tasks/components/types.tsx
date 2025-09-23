export type Status = "Backlog" | "Todo" | "In Progress" | "Done" | "Canceled" |null;
export type Priority = "Low" | "Medium" | "High" | null;


export type Task = {
    id: string;
    date: string;
    title: string;
    description: string;
    status: Status;
    priority: Priority;
}

export type Filters = {
    q: string;
    status?: Status;
    priority?: Priority
}

export const STATUS_VALUES = [
    "Backlog",
    "Todo",
    "In Progress",
    "Done",
    "Canceled"
]

export const PRIORITY_VALUES = [
    "Low",
    "Medium",
    "High"
]