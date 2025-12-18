import type { TaskStatusEnum } from '../enums/task-status.enum'

export type TaskStatus =
  | TaskStatusEnum.TODO
  | TaskStatusEnum.IN_PROGRESS
  | TaskStatusEnum.DONE
