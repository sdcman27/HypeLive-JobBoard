
export interface Igift {
    name: string,
    description: string,
    cost: string,
    animationFileType?: string
  }
  export interface IGiftResponse {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    animationUrl: string;
    cost: string;  // Keeping it as string since it's quoted in JSON, change to number if needed
    type: string;
    createdAt: string;  // ISO date string, convert to Date if needed
    updatedAt: string;  // ISO date string, convert to Date if needed
    isDeleted: boolean;
    imageUploadUrl: string;
    animationUploadUrl: string;
}
