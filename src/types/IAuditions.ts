export interface IAuditionsList {
    id: string;
    fullName:string;
    roomName: string;
    recruiterId: string;
    talentUserId: string;
    jobId: string;
    scheduledAt: string;
    status: string; // update as per your actual status options
    hired: boolean;
    notes: string;
    createdAt: string;
    updatedAt: string;
    talentUsername: string;
    talentAvatar: string;
    campaignName: string;
    talentCategory: string;
    phoneNumber : string
  }
  export interface IAudition {
    audition: {
      id: string;
      auditionDate:string |null;
      roomName: string;
      recruiterId: string;
      talentUserId: string;
      jobId: string;
      scheduledAt: string | null;
      status: 'pending' | 'approved' | 'rejected' | string;
      hired: boolean;
      categoryName:string;
      notes: string;
      createdAt: string;
      updatedAt: string;
      talentUsername: string;
      talentAvatar: string;
      campaignName: string;
      spotify: string | null;
      instagram: string | null;
      linkedin: string | null;
      twitter: string | null;
      fullName: string | null;
      recordingKey:string | null
      videoUrl: string | null;
      thumbnail: string | null;
    };
    token: string;
  }
  