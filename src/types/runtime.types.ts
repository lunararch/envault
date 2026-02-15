export type RuntimeManager = 
    | "nvm" 
    | "fnm" 
    | "volta" 
    | "system" 
    | "pyenv" 
    | "venv"
    | "unknown";
    
export interface NodeRuntime {
    type: "node";
    version: string;
    manager: RuntimeManager;
    globalPackages?: string[];
}

export interface PythonRuntime {
    type: "python";
    version: string;
    manager: RuntimeManager;
    venvPath?: string;
}

export type RuntimeState = {
    node?: NodeRuntime;
    python?: PythonRuntime;
}