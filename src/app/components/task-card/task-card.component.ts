import { Component, Input, inject } from '@angular/core'
import type { ITask } from '../../interfaces/task.interface'
import { ModalControllerService } from '../../services/modal-controller.service'
import { TaskService } from '../../services/task.service'

@Component({
  selector: 'app-task-card',
  imports: [],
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
    this.task.comments = [
      { id: '1', content: 'First comment' },
      { id: '2', content: 'Second comment' },
      { id: '3', content: 'Third comment' },
    ]
    this._modalControllerService.openTaskCommentsModal(this.task)
  }
}
