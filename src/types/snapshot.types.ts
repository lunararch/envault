import type { SnapshotMetadata } from "./metadata.types.js";
import type { RuntimeState } from "./runtime.types.js";
import type { ServiceState, PortState } from "./service.types.js";

type PackageManager = "npm" | "yarn" | "pnpm" | "bun";

export interface ProjectInfo {
    name: string;
    path: string;
    packageManager?: PackageManager;
}

export interface GitState {
    branch: string;
    commit: string;
    isDirty: boolean;
    remote?: string;
}

export interface EnvaultSnapshot {
    schemaVersion: string;
    id: string;
    name: string;

    metadata: SnapshotMetadata;
    project: ProjectInfo;

    runtimes: RuntimeState;
    services: ServiceState[];
    ports: PortState[];

    git: GitState | null;
}