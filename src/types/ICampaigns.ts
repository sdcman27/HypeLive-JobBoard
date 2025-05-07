export interface IHire {
    userId: string;
    username: string;
    avatar: string;
    firstName: string | null;
    lastName: string | null;
    bio: string;
    jobName: string;
    phone: string;
    hiredDate: string; // ISO date string (e.g., "2025-04-14")
    category: string;
    spotify: string | null;
    twitter: string | null;
    instagram: string | null;
    followers: number;
  }
  export interface IHiredTalentDetailsResponse {
   
      id: string;
      username: string;
      avatar: string;
      firstName: string;
      lastName: string;
      dob: string | null;
      followers: number;
      instagram: string | null;
      twitter: string | null;
      linkedIn: string | null;
      spotify: string | null;
      bio: string;
      category: string;
      location: string;
      talentHubPost: string | null;
      contractsWithThisRecruiter: number;
      notesFromLatestCall: string;

  }
  export interface IJobResponse {
    id: string;
    recruiterId: string;
    title: string;
    summary: string;
    description: string | null;
    type: string; // "job"
    jobDuration: string;
    budgetType: string;
    minHourlyRate: string;  // Note: API returns these as strings
    maxHourlyRate: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
  }