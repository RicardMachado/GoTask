import { Dialog } from '@angular/cdk/dialog'
import { Injectable, inject } from '@angular/core'
import { TaskCommentsModalComponent } from '../components/task-comments-modal/task-comments-modal.component'
import { TaskFormModalComponent } from '../components/task-form-modal/task-form-modal.component'
import type { ITaskFormControls } from '../interfaces/task-form-controls.interface'
import type { ITask } from '../interfaces/task.interface'

@Injectable({
  providedIn: 'root',
})
export class ModalControllerService {
  private readonly modalSizeOptions = {
    maxWidth: '620px',
    width: '95%',
  }

  private readonly _dialog = inject(Dialog)

  openNewTaskModal() {
    return this._dialog.open<ITaskFormControls>(TaskFormModalComponent, {
      ...this.modalSizeOptions,
      data: {
        disableClose: true,
        mode: 'create',
        formValues: { name: '', description: '' },
      },
    })
  }

  openEditTaskModal(formValues: ITaskFormControls) {
    return this._dialog.open<ITaskFormControls>(TaskFormModalComponent, {
      ...this.modalSizeOptions,
      data: {
        disableClose: true,
        mode: 'edit',
        formValues,
      },
    })
  }

  openTaskCommentsModal(task: ITask) {
    return this._dialog.open(TaskCommentsModalComponent, {
      ...this.modalSizeOptions,
      disableClose: true,
      data: task,
    })
  }
}
