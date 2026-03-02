export interface User {
  id: string;
  student_code: string;
  document_type: string;
  document_number: string;
  first_name: string;
  last_name: string;
  gender: string;
  birth_date: string;
  email: string;
  phone: string;
  city: string;
  program: string;
  semester: string;
  status: string;
  created_at: string;
  updated_at: string | null;
}