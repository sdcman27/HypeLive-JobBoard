export interface IReport {
    id?: string;
    reporterId?: string;
    entityId?: string;
    entityType?: string;
    reason?: string;
    status?: string;
    createdAt?: string;
    postOwnerId?: string | null;
    commentOwnerId?: string | null;
    liveOwnerId?: string | null;
    profileOwnerId?: string | null;
    reportedUsername?: string;
    reportedUserId?: string;
    reporterUsername?:string;
    reportType?:string
}
export interface ReportResponse extends IReport {   
    total?: number;
    page?: number;
    limit?: number;
  }