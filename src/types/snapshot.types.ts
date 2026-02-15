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


export interface SnapshotMetadata {
  createdAt: string; // ISO
  updatedAt: string; // ISO
  os: OperatingSystem;
  envaultVersion: string;
}

export interface ProjectInfo {
  name: string;
  path: string;
  packageManager?: "npm" | "yarn" | "pnpm" | "bun";
}

export interface ProjectInfo {
  name: string;
  path: string;
  packageManager?: "npm" | "yarn" | "pnpm" | "bun";
}

export interface RuntimeState {
  node?: NodeRuntime;
  python?: PythonRuntime;
}

export interface NodeRuntime {
  version: string;
  manager: "nvm" | "fnm" | "volta" | "system" | "unknown";
  globalPackages?: string[];
}

export interface PythonRuntime {
  version: string;
  venvPath?: string;
  manager: "pyenv" | "venv" | "system" | "unknown";
}

export interface GitState {
  branch: string;
  commit: string;
  isDirty: boolean;
  remote?: string;
}

export interface ServiceState {
  name: string;
  command?: string;
  pid?: number;
  port?: number;
  autoRestart?: boolean;
}

export interface PortState {
  port: number;
  protocol: "tcp" | "udp";
  pid?: number;
  processName?: string;
}

export type OperatingSystem =
  | "linux"
  | "macos"
  | "windows";
