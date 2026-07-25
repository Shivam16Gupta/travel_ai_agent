export class ApiResponseDto<T> {
  success!: boolean;
  data!: T;
  meta?: Record<string, unknown>;
}
