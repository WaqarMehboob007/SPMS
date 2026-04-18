"use client";

import React, { useState, useMemo } from "react";
import { useTasks } from "@/hooks/useTasks";
import { useProjects } from "@/hooks/useProjects";
import {
      Card,
      CardContent,
      CardDescription,
      CardHeader,
      CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
      Plus,
      Filter,
      Search,
      CheckCircle2,
      Clock,
      AlertCircle,
      ListTodo,
} from "lucide-react";
import {
      Select,
      SelectContent,
      SelectItem,
      SelectTrigger,
      SelectValue,
} from "@/components/ui/select";
import TaskTable from "@/components/tasks/TaskTable";
import TaskFormModal from "@/components/tasks/TaskFormModal";
import { Loader2 } from "lucide-react";

export default function TasksPage() {
      const { tasks, loading, createTask, updateTask, deleteTask } = useTasks();
      const { projects } = useProjects();
      const [showFormModal, setShowFormModal] = useState(false);
      const [filterStatus, setFilterStatus] = useState<string | null>(null);
      const [filterProject, setFilterProject] = useState<string | null>(null);
      const [searchQuery, setSearchQuery] = useState("");

      let filteredTasks = tasks;

      // Apply status filter
      if (filterStatus) {
            filteredTasks = filteredTasks.filter(
                  (t) => t.status === filterStatus,
            );
      }

      // Apply project filter
      if (filterProject) {
            filteredTasks = filteredTasks.filter(
                  (t) => t.projectId === filterProject,
            );
      }

      // Apply search across all fields
      if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filteredTasks = filteredTasks.filter(
                  (t) =>
                        t.title.toLowerCase().includes(query) ||
                        t.description.toLowerCase().includes(query) ||
                        t.assignedTo.name.toLowerCase().includes(query) ||
                        t.priority.toLowerCase().includes(query),
            );
      }

      const handleCreateTask = (data: any) => {
            createTask(data);
            setShowFormModal(false);
      };

      const taskStats = useMemo(() => {
            const now = new Date();
            const overdueCount = tasks.filter(
                  (t) =>
                        t.dueDate &&
                        new Date(t.dueDate) < now &&
                        t.status !== "done",
            ).length;
            const pendingCount = tasks.filter(
                  (t) => t.status === "todo",
            ).length;
            const inProgressCount = tasks.filter(
                  (t) => t.status === "in-progress",
            ).length;
            const completedCount = tasks.filter(
                  (t) => t.status === "done",
            ).length;

            return {
                  total: tasks.length,
                  pending: pendingCount,
                  inProgress: inProgressCount,
                  completed: completedCount,
                  overdue: overdueCount,
            };
      }, [tasks]);

      if (loading) {
            return (
                  <div className="p-6 flex items-center justify-center min-h-screen">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
            );
      }

      return (
            <div className="p-6 pt-0 ">
                  {/* Page Header */}
                  <div className="sticky top-0 z-50 flex items-center  justify-between ">
                        <div>
                              <h1 className="text-3xl font-bold text-foreground">
                                    Tasks
                              </h1>
                              <p className="text-sm text-neutral-400 my-2 hidden md:block lg:block ">
                                    Manage project tasks and assignments
                              </p>
                        </div>
                        <div className="flex gap-2 min-w-1/2 justify-end">
                              {/* <div className="hidden lg:block md:blcok w-full">
                                    <div className="flex w-3/4  ">
                                          <Search className="m-2" />
                                          <Input
                                                className="flexw-full sm:max-w-sm"
                                                placeholder="Search by title, description, assignee, priority..."
                                                value={searchQuery}
                                                onChange={(e) =>
                                                      setSearchQuery(
                                                            e.target.value,
                                                      )
                                                }
                                          />
                                    </div>
                              </div> */}

                              <Button onClick={() => setShowFormModal(true)}>
                                    <Plus className="w-4 h-4 md:mr-2" />
                                    <p className="hidden md:block lg:block">
                                          New Task
                                    </p>
                              </Button>
                        </div>
                  </div>

                  {/* Mini Dashboard Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <Card>
                              <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                          Total Tasks
                                    </CardTitle>
                                    <ListTodo className="w-4 h-4 text-chart-1" />
                              </CardHeader>
                              <CardContent>
                                    <div className="text-2xl font-bold">
                                          {taskStats.total}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                          All tasks
                                    </p>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                          Pending
                                    </CardTitle>
                                    <Clock className="w-4 h-4 text-chart-4" />
                              </CardHeader>
                              <CardContent>
                                    <div className="text-2xl font-bold">
                                          {taskStats.pending}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                          Not started
                                    </p>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                          In Progress
                                    </CardTitle>
                                    <Clock className="w-4 h-4 text-chart-3" />
                              </CardHeader>
                              <CardContent>
                                    <div className="text-2xl font-bold">
                                          {taskStats.inProgress}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                          Being worked on
                                    </p>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                          Completed
                                    </CardTitle>
                                    <CheckCircle2 className="w-4 h-4 text-chart-2" />
                              </CardHeader>
                              <CardContent>
                                    <div className="text-2xl font-bold">
                                          {taskStats.completed}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                          Finished
                                    </p>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                          Overdue
                                    </CardTitle>
                                    <AlertCircle className="w-4 h-4 text-destructive" />
                              </CardHeader>
                              <CardContent>
                                    <div className="text-2xl font-bold">
                                          {taskStats.overdue}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                          Past deadline
                                    </p>
                              </CardContent>
                        </Card>
                  </div>

                  {/* Search Bar Will be displayed only in Small Screens */}
                  <Card className="flex justify-between md:hidden lg:hidden">
                        <CardHeader>
                              <CardTitle className="flex items-center gap-2">
                                    <Search className="w-4 h-4" />
                                    Search Tasks
                              </CardTitle>
                        </CardHeader>
                        <CardContent>
                              <Input
                                    placeholder="Search by title, description, assignee, priority..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                          setSearchQuery(e.target.value)
                                    }
                              />
                        </CardContent>
                  </Card>

                  {/* Tasks Table */}
                  <Card className="h-[calc(100vh-400px)] flex flex-col mt-3">
                        <CardHeader className="p-0">
                              <CardContent className="flex space-y-4">
                                    {/* Status Filter */}

                                          <div className="flex gap-x-2 justify-between w-full item-center     ">
                                                <div className="flex w-full ">
                                                      <div className="hidden lg:block md:blcok  w-full">
                                                            <div className="flex w-3/4  ">
                                                                  <Search className="m-2" />
                                                                  <Input
                                                                        className="flexw-full sm:max-w-sm"
                                                                        placeholder="Search by title, description, assignee, priority..."
                                                                        value={searchQuery}
                                                                        onChange={(e) =>
                                                                              setSearchQuery(
                                                                                    e.target.value,
                                                                              )
                                                                        }
                                                                  />
                                                            </div>
                                                      </div>
                                                      <div>
                                                            <Select
                                                                  value={
                                                                        filterProject ||
                                                                        "all"
                                                                  }
                                                                  onValueChange={(
                                                                        val,
                                                                  ) =>
                                                                        setFilterProject(
                                                                              val ===
                                                                                    "all"
                                                                                    ? null
                                                                                    : val,
                                                                        )
                                                                  }
                                                            >
                                                                  <SelectTrigger>
                                                                        <SelectValue placeholder="All Projects" />
                                                                  </SelectTrigger>
                                                                  <SelectContent>
                                                                        <SelectItem value="all">
                                                                              All
                                                                              Projects
                                                                        </SelectItem>
                                                                        {projects.map(
                                                                              (
                                                                                    project,
                                                                              ) => (
                                                                                    <SelectItem
                                                                                          key={
                                                                                                project.id
                                                                                          }
                                                                                          value={
                                                                                                project.id
                                                                                          }
                                                                                    >
                                                                                          {
                                                                                                project.name
                                                                                          }
                                                                                    </SelectItem>
                                                                              ),
                                                                        )}
                                                                  </SelectContent>
                                                            </Select>
                                                      </div>
                                                </div>
                                                <div className="flex gap-x-2 justify-between">
                                                      <Filter className="w-4 h-4 m-2 " />
                                                      <div className= "flex gap-2">
                                                            <Button
                                                                  variant={
                                                                        filterStatus ===
                                                                        null
                                                                              ? "default"
                                                                              : "outline"
                                                                  }
                                                                  onClick={() =>
                                                                        setFilterStatus(
                                                                              null,
                                                                        )
                                                                  }
                                                            >
                                                                  All ({tasks.length})
                                                            </Button>
                                                            <Button
                                                                  variant={
                                                                        filterStatus ===
                                                                        "todo"
                                                                              ? "default"
                                                                              : "outline"
                                                                  }
                                                                  onClick={() =>
                                                                        setFilterStatus(
                                                                              "todo",
                                                                        )
                                                                  }
                                                            >
                                                                  To Do (
                                                                  {
                                                                        tasks.filter(
                                                                              (t) =>
                                                                                    t.status ===
                                                                                    "todo",
                                                                        ).length
                                                                  }
                                                                  )
                                                            </Button>
                                                            <Button
                                                                  variant={
                                                                        filterStatus ===
                                                                        "in-progress"
                                                                              ? "default"
                                                                              : "outline"
                                                                  }
                                                                  onClick={() =>
                                                                        setFilterStatus(
                                                                              "in-progress",
                                                                        )
                                                                  }
                                                            >
                                                                  In Progress (
                                                                  {
                                                                        tasks.filter(
                                                                              (t) =>
                                                                                    t.status ===
                                                                                    "in-progress",
                                                                        ).length
                                                                  }
                                                                  )
                                                            </Button>
                                                            <Button
                                                                  variant={
                                                                        filterStatus ===
                                                                        "done"
                                                                              ? "default"
                                                                              : "outline"
                                                                  }
                                                                  onClick={() =>
                                                                        setFilterStatus(
                                                                              "done",
                                                                        )
                                                                  }
                                                            >
                                                                  Done (
                                                                  {
                                                                        tasks.filter(
                                                                              (t) =>
                                                                                    t.status ===
                                                                                    "done",
                                                                        ).length
                                                                  }
                                                                  )
                                                            </Button>
                                                      </div>
                                                </div>
                                                {/* Project Filter */}
                                          </div>
                              </CardContent>
                        </CardHeader>
                        {/* <CardContent className="flex-1 overflow-y-auto [scrollbar-gutter:stable]"> */}
                        <CardContent className="flex-1 overflow-y-auto p-0">
                              {filteredTasks.length > 0 ? (
                                    <TaskTable
                                          tasks={filteredTasks}
                                          onUpdateTask={updateTask}
                                          onDeleteTask={deleteTask}
                                    />
                              ) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                          <p>
                                                No tasks found. Create one to
                                                get started.
                                          </p>
                                    </div>
                              )}
                        </CardContent>
                  </Card>

                  {/* Task Form Modal */}
                  <TaskFormModal
                        open={showFormModal}
                        onOpenChange={setShowFormModal}
                        onSubmit={handleCreateTask}
                  />
            </div>
      );
}
