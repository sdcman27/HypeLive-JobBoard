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