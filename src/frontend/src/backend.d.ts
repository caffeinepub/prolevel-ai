import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface AnalysisResult {
    benchmarkScore: bigint;
    weakSpots: Array<WeakSpot>;
    energyScore: bigint;
    recoveryTimeEstimate: bigint;
}
export interface VideoRecord {
    id: VideoID;
    status: VideoStatus;
    title: string;
    owner: UserID;
    blob: ExternalBlob;
    sportType: string;
    uploadTimestamp: Time;
    analysis?: AnalysisResult;
}
export type Time = bigint;
export type VideoID = string;
export interface WeakSpot {
    bodyPart: string;
    riskScore: bigint;
}
export interface Profile {
    performanceHistory: Array<AnalysisResult>;
    name: string;
    sport: string;
}
export type UserID = Principal;
export enum VideoStatus {
    pending = "pending",
    analyzing = "analyzing",
    complete = "complete"
}
export interface backendInterface {
    getAllProfiles(): Promise<Array<Profile>>;
    getAnalysis(videoId: VideoID): Promise<AnalysisResult | null>;
    getProfile(): Promise<Profile>;
    getUserVideos(): Promise<Array<VideoRecord>>;
    registerProfile(name: string, sport: string): Promise<void>;
    submitVideo(title: string, sportType: string, blob: ExternalBlob): Promise<VideoID>;
    updateAnalysis(videoId: VideoID, analysis: AnalysisResult): Promise<void>;
}
