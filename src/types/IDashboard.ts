export interface IPost {
  postId: string;
  userId: string;
  url: string;
  thumbnail: string;
  postCreatedAt: string;
  category: string;
  username: string;
  avatar: string;
}

export interface ICategoryPostsResponse {
  category: string;
  posts: IPost[];
}

export interface IAnalyticsEntry {
  date: string;
  completed: string;
  open: string;
}

export interface IAnalyticsResponse {
  week: IAnalyticsEntry[];
  month: IAnalyticsEntry[];
  year: IAnalyticsEntry[]
}