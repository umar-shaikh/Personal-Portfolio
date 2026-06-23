export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
