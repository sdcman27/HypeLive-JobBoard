

export interface IUser {
  id: string;                    // User ID
  username: string;              // Username of the user
  avatar: string | null;         // User avatar (nullable)
  coins: number;                 // Total coins
  following: number;             // Number of users followed
  followers: number;             // Number of followers
  coinsGifted: number;           // Coins gifted by the user
  giftLevel: number;             // User's gift level
  createdAt: string;             // Account creation date (ISO string)
  updatedAt: string;             // Last account update date (ISO string)
  bannedAt: string | null;       // Date when the user was banned (nullable)
  isBanned: boolean;             // Indicates if the user is banned
  firstName: string;             // User's first name
  lastName: string;              // User's last name
  isPrivate: boolean;            // Indicates if the account is private
  bio: string | null;            // User's bio (nullable)
  stripeAccountId: string | null; // Stripe account ID (nullable)
  stripeCustomerId: string | null; // Stripe customer ID (nullable)
  dob: string | null;            // User's date of birth (nullable, ISO string)
  instagram: string | null;      // Instagram handle (nullable)
  twitter: string | null;        // Twitter handle (nullable)
  linkedin: string | null;       // LinkedIn profile (nullable)
  posts: number;                 // Number of posts made by the user
  fcmToken: string | null;       // Firebase Cloud Messaging token (nullable)
  hideFollowers: boolean;        // Indicates if followers are hidden
  hideFollowing: boolean;        // Indicates if following is hidden
  isVerified: boolean;           // Indicates if the user is verified
  location: string | null;       // User's location (nullable)
  coinBalance: number;           // Current coin balance
  status: string | null;         // User status or message (nullable)
  lastActive: string | null;     // Last active date (nullable, ISO string)
  agencyId: string | null;       // Associated agency ID (nullable)
  isDeleted: boolean; 
  totalHoursStreamed: number;           // Indicates if the account is deleted
  isSuspended:boolean,

}

export interface IUserSearch extends IUser {
  isFollowing: boolean,
  followers_count: string,
  following_count: string,
  post_count: string
};


export interface IUserProfile {
  userId: string;
  username: string;
  avatar: string;
  firstName: string;
  lastName: string;
  followers: number;
  location: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  spotify: string;
  bio: string;
  category: string;
  gender: string;
  talentHubPost: string | null;
}
export interface IUserEditProfile {
  id: string;
  userId: string;
  phoneCountryCode: string;
  phoneNumber: string;
  category: string;
  gender: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
}
