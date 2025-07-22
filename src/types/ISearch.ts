export interface UserData {
  userId: string;
  username: string;
  avatar: string;
  category: string;
  thumbnail?: string | null;
  url?: string | null;
  location?: string;
  dob?: string | null;
  followerCount: number;
  gender?: string | null;
  fullName?: string | null;
  age?: number | null;
  }
  
 export interface IUsersList {
    data: UserData[];
    totalCount: string;
  }
  
  export interface ITalentSearchProfile {
    userId: string;
    username: string;
    firstName: string;
    avatar: string;
    linkedin: string;
    spotify: string | null;
    twitter: string;
    instagram: string;
    followers: number;
    lastName: string;
    bio: string;
  contractCount: number | null,
  gender: string | "",
    category: string;
    thumbnail: string | null;
    videoUrl: string | null;
    url: string | null;
    location: string;
    dob: string; // ISO date string
    followerCount: number;
    latestCallId: number |null 
  }
  export type TalentCategory = 
  | "Musician (solo)"
  | "Musician (group)"
  | "Musician (Composer)"
  | "Musician (Song Writer)"
  | "Musician (DJ)"
  | "Musician (Producer)"
  | "Musician (Instrumentalist)"
  | "Musician (Singer)"
  | "Musician (Backup Singer)"
  | "Actors (Drama)"
  | "Actors (Comedian)"
  | "Actors(LGBTQ)"
  | "Actors (Horror)"
  | "Actors (Reality)"
  | "Actors (Science Fiction)"
  | "Actors (Action)"
  | "Actors (Fantasy)"
  | "Actors (Commercials)"
  | "Actors (Extras)"
  | "Actors (Background Talent)"
  | "Actors (Voice Over)"
  | "Actors (Documentary)"
  | "Actors (Broadway)"
  | "Actors (General)"
  | "Filmmaker";

export type TalentCategoryList = TalentCategory[];

export interface TalentHubSearchFilters {
  category?: string;
  age?: number | string;
  location?: string;
  gender?: string;
  followerCount?: number;
  search?: string;
  viewType?: 'grid' | 'list' | "";
  page?: number;
  limit?: number;
}