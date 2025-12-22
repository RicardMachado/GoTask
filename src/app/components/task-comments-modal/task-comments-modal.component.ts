import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog'
import { Component, inject } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import type { ITask } from '../../interfaces/task.interface'

@Component({
  selector: 'app-task-comments-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './task-comments-modal.component.html',
  styleUrl: './task-comments-modal.component.css',
})
export class TaskCommentsModalComponent {
  commentControl = new FormControl('', [Validators.required])

  readonly _task = inject(DIALOG_DATA)
  readonly _dialogRef = inject(DialogRef)

  onAddComment() {
    console.log('Comentario ==>', this.commentControl.value)
  }

  closeModal(formValues: ITask | undefined = undefined) {
    this._dialogRef.close(formValues)
  }
}
