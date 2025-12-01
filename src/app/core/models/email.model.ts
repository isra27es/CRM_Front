export interface Email {
  id: string;
  usuarioId: string;
  usuarioName: string;
  to: string;
  subject: string;
  body: string;
  status: EmailStatus;
  errorMessage?: string;
  sentAt?: Date;
  createdAt: Date;
}

export type EmailStatus = 'Pending' | 'Sent' | 'Failed';

export interface SendEmailDto {
  to: string;
  subject: string;
  body: string;
  usuarioId?: string;
}

export interface SendEmailToUserDto {
  usuarioId: string;
  subject: string;
  body: string;
}

export interface PaginatedEmailResponse {
  data: Email[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface EmailStats {
  totalEmails: number;
  sentEmails: number;
  failedEmails: number;
  pendingEmails: number;
}

export interface EmailApiResponse<T> {
  message: string;
  data: T;
}
