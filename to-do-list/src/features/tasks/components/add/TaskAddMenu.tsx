import { Button } from "@/components/ui/button";
import {
  DialogHeader, Dialog, DialogTrigger, DialogContent,
  DialogTitle, DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import React, { useEffect, useState } from "react";
import { type Priority, type Status, type Task } from "../types";

type TaskAddProps = {
  draftTask: Task | null;
  // đổi chữ ký để tránh race:
  onAddTask: (task: Task) => void;
  onSaveDraftTask: (task: Task) => void;
};

export const TaskAdd = ({ draftTask, onAddTask, onSaveDraftTask }: TaskAddProps) => {
  const [open, setOpen] = useState(false);
  const [openDate, setOpenDate] = useState(false)
  const [isSaved, setIsSaved] = useState(false);

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>("Todo");
  const [priority, setPriority] = useState<Priority | null>(null); // <-- fix kiểu

  const initTask = (): Task => ({
    id: draftTask?.id ?? "", // id rỗng cho draft (server/cha sẽ cấp khi Add)
    title: title.trim(),
    description: description.trim(),
    // ISO local-safe: YYYY-MM-DD (tránh shift múi giờ so với toISOString)
    date: date ? new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10) : "",
    priority: (priority ?? "Low") as Priority, // nếu muốn bắt buộc chọn thì bỏ default này
    status,
  });

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setDate(undefined);
    setPriority(null);
    setStatus("Todo");
    setIsSaved(false);
  };

  // Khi nhận draft từ cha -> fill vào form
  useEffect(() => {
    if (draftTask) {
      setTitle(draftTask.title ?? "");
      setDescription(draftTask.description ?? "");
      setDate(draftTask.date ? new Date(draftTask.date) : undefined);
      setPriority(draftTask.priority ?? null);
      setStatus(draftTask.status ?? "Todo");
    } else {
      if (!open) clearForm();
    }
  }, [draftTask]);

  const isValidForm =
    title.trim() !== "" &&
    description.trim() !== "" &&
    !!date &&
    priority !== null;

  const handleSaveDraft = () => {
    const t = initTask();
    onSaveDraftTask(t);
    setIsSaved(true);
  };

  const handleAdd = () => {
    const t = initTask();
    onAddTask(t);
    setOpen(false);
    clearForm();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          if (!isSaved && !draftTask) clearForm();
        } else {
        }
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Add Task</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Task information</DialogTitle>
          <DialogDescription>Enter the task information you want to add</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="titleTaskAdd">Title</Label>
            <Input
              id="titleTaskAdd"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="taskDescriptionAdd">Description</Label>
            <Textarea
              id="taskDescriptionAdd"
              placeholder="Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2">
              {/* Date */}
              <Popover open={openDate} onOpenChange={setOpenDate}>
                <PopoverTrigger asChild>
                  <Button variant="outline" id="date" className="justify-between font-normal">
                    <i className="bi bi-calendar" />
                    {date ? date.toLocaleDateString() : "Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    captionLayout="dropdown"
                    onSelect={(d) => {
                      setDate(d ?? undefined);
                      setOpenDate(false);
                    }}
                  />
                </PopoverContent>
              </Popover>

              {/* Priority */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="font-normal">
                    <i className="bi bi-flag" />
                    {priority ?? "Priority"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" side="bottom" align="start">
                  <DropdownMenuRadioGroup
                    value={(priority ?? "") as string}
                    onValueChange={(value) => setPriority(value as Priority)}
                  >
                    <DropdownMenuRadioItem value="Low">Low</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Medium">Medium</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="High">High</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" onClick={handleSaveDraft}>
                Save Draft
              </Button>
              <Button disabled={!isValidForm} onClick={handleAdd}>
                Add
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
