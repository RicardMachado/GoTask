import { SlicePipe } from '@angular/common'
import { Component, Input, inject } from '@angular/core'
import { ModalControllerService } from '../../../../core/services/modal-controller.service'
import { TaskService } from '../../../../core/services/task.service'
import type { ITask } from '../../../../domain/tasks/interfaces/task.interface'

@Component({
  selector: 'app-task-card',
  imports: [SlicePipe],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  @Input({ required: true }) task!: ITask

  private readonly _taskService = inject(TaskService)
  private readonly _modalControllerService = inject(ModalControllerService)

  openEditTaskModal() {
    const dialogRef = this._modalControllerService.openEditTaskModal({
      name: this.task.name,
      description: this.task.description,
    })

    dialogRef.closed.subscribe((taskForm) => {
      if (taskForm)
        this._taskService.updateTaskNameAndDescription(
          this.task.id,
          this.task.status,
          taskForm.name,
          taskForm.description,
        )
    })
  }

  openTaskCommentsModal() {
    const dialogRef = this._modalControllerService.openTaskCommentsModal(
      this.task,
    )

    dialogRef.closed.subscribe((taskCommentsChanged) => {
      if (taskCommentsChanged) {
        this._taskService.updateTaskComments(
          this.task.id,
          this.task.status,
          this.task.comments,
        )
      }
    })
  }

  onDeleteTask() {
    this._taskService.removeTask(this.task.id, this.task.status)
  }
}
