import { AppError } from './app.error';
import { ErrorCode } from './error-codes';

export class DomainError extends AppError {
  constructor(message: string, status = 400) {
    super(ErrorCode.VALIDATION_ERROR, message, status);
  }
}
