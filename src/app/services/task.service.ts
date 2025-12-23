import { Injectable } from '@angular/core'
import { BehaviorSubject, map } from 'rxjs'
import { TaskStatusEnum } from '../enums/task-status.enum'
import { IComment } from '../interfaces/comment.interface'
import type { ITaskFormControls } from '../interfaces/task-form-controls.interface'
import type { ITask } from '../interfaces/task.interface'
import type { TaskStatus } from '../types/task-status'
import { generateUniqueIdWithTimestamp } from '../utils/generate-unique-id-with-timestamp'

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Tarefas em A fazer
  private todoTasks$ = new BehaviorSubject<ITask[]>([])
  readonly todoTasks = this.todoTasks$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)))

  // Tarefas em Progresso
  private inProgressTasks$ = new BehaviorSubject<ITask[]>([])
  readonly inProgressTasks = this.inProgressTasks$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)))

  // Tarefas Concluídas
  private doneTasks$ = new BehaviorSubject<ITask[]>([])
  readonly doneTasks = this.doneTasks$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)))

  addTask(TaskInfos: ITaskFormControls) {
    const newTask: ITask = {
      ...TaskInfos,
      status: TaskStatusEnum.TODO,
      id: generateUniqueIdWithTimestamp(),
      comments: [],
    }

    const currentList = this.todoTasks$.value

    this.todoTasks$.next([...currentList, newTask])
  }

  updateTaskStatus(
    taskId: string,
    taskCurrentStatus: TaskStatus,
    taskNextStatus: TaskStatus,
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus)
    const nextTaskList = this.getTaskListByStatus(taskNextStatus)
    const currentTask = currentTaskList.value.find((task) => task.id === taskId)

    if (currentTask) {
      // Atualizando o status da tarefa
      currentTask.status = taskNextStatus

      // Removendo a tarefa da lista atual
      const updatedCurrentTaskList = currentTaskList.value.filter(
        (task) => task.id !== taskId,
      )
      currentTaskList.next([...updatedCurrentTaskList])

      // Adicionando a tarefa na nova lista
      nextTaskList.next([...nextTaskList.value, { ...currentTask }])
    }
  }

  updateTaskNameAndDescription(
    taskId: string,
    taskCurrentStatus: TaskStatus,
    newTaskName: string,
    newTaskDescription: string,
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus)
    const currentTaskIndex = currentTaskList.value.findIndex(
      (task) => task.id === taskId,
    )

    if (currentTaskIndex > -1) {
      const updatedTaskList = [...currentTaskList.value]

      updatedTaskList[currentTaskIndex] = {
        ...updatedTaskList[currentTaskIndex],
        name: newTaskName,
        description: newTaskDescription,
      }
      currentTaskList.next(updatedTaskList)
    }
  }

  updateTaskComments(
    taskId: string,
    taskCurrentStatus: TaskStatus,
    newTaskComments: IComment[],
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus)
    const currentTaskIndex = currentTaskList.value.findIndex(
      (task) => task.id === taskId,
    )

    if (currentTaskIndex > -1) {
      const updatedTaskList = [...currentTaskList.value]

      updatedTaskList[currentTaskIndex] = {
        ...updatedTaskList[currentTaskIndex],
        comments: [...newTaskComments],
      }
      currentTaskList.next(updatedTaskList)
    }
  }

  removeTask(taskId: string, taskCurrentStatus: TaskStatus) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus)
    const newTaskList = currentTaskList.value.filter(
      (task) => task.id !== taskId,
    )
    currentTaskList.next(newTaskList)
  }

  private getTaskListByStatus(taskStatus: TaskStatus) {
    const taskListObj = {
      [TaskStatusEnum.TODO]: this.todoTasks$,
      [TaskStatusEnum.IN_PROGRESS]: this.inProgressTasks$,
      [TaskStatusEnum.DONE]: this.doneTasks$,
    }

    return taskListObj[taskStatus]
  }
}
