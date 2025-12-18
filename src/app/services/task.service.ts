import { Injectable } from '@angular/core'
import { BehaviorSubject, map } from 'rxjs'
import { TaskStatusEnum } from '../enums/task-status.enum'
import type { ITaskFormControls } from '../interfaces/task-form-controls.interface'
import type { ITask } from '../interfaces/task.interface'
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
}
