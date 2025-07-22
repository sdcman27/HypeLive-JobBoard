export interface ICoWorkerResponse {
  id: string,
  userId: string;
  avatar: string;
  name: string;
  category: string;
  status: string;
}
export interface IDashboardCountsResponse {
  avatar: string;
  fullName: string;
  category: string;
  averagePay: number;
  totalHires: number;
  totalSpent: number;
  numberJobsApplied: number;
  numberOfJobInterviews: number;
  numberOfOpenJobs: number;
  inviteCode: number | null
}
export interface IAddCoWorkerResponse {
  id: string;
  employerId: string;
  coWorkerUserId: string;
  category: string;
  status: string; // You can narrow this down to "pending" | "approved" if needed
  createdAt: string; // ISO string format
  updatedAt: string; // ISO string format
}
export interface ICoworkerUpdate extends IAddCoWorkerResponse {
  name: string;
  userId: string;
  avatar: string;
  status: string; // adjust as per your system
}