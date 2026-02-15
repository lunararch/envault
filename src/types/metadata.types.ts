export type OperatingSystem = 
    | "linux"
    | "macos"
    | "windows";

export interface SnapshotMetadata {
    createdAt: string; //ISO string
    updatedAt: string; //ISO string
    od: OperatingSystem;
    envaultVersion: string;
    machineHostname?: string;
}