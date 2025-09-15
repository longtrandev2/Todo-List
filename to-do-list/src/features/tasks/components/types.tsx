export type Status = "Backlog" | "Todo" | "In Progress" | "Done" | "Canceled";
export type Priority = "Low" | "Medium" | "High";


export type Task = {
    id: string;
    code: string;
    title: string;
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