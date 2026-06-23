export interface Resume {
  id: number;
  file_name: string;
  file_size_formatted: string;
  mime_type: string;
  uploaded_at: string;
}

export interface ResumeUploadResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    file_name: string;
    file_size: string;
    mime_type: string;
  };
}
