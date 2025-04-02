export interface Gift {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    animationUrl: string;
    cost: string;
    type: string | null;
    createdAt: string;
    updatedAt: string;
    isDeleted: boolean;
  }
  export type GiftsResponse = Gift[];
