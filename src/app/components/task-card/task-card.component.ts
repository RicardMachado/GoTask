import { Component, inject } from '@angular/core'
import { ModalControllerService } from '../../services/modal-controller.service'

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  private readonly _modalControllerService = inject(ModalControllerService)

  openEditTaskModal() {
    const dialogRef = this._modalControllerService.openEditTaskModal({
      name: 'Sample Task',
      description: 'This is a sample task description.',
    })

    dialogRef.closed.subscribe((taskForm) => {
      console.log('Tarefa Editada ==>', taskForm)
    })
  }
}
