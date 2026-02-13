export interface Contact {
  contactId: number;
  name: string;
  surname: string;
  email: string;
  numClients: number;
  createdAt: string; // can change to Date if parsed
  updatedAt: string; // can change to Date if parsed
  fullName: string;
}
