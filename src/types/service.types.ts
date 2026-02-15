export type ServiceStatus = "running" | "stopped" | "unknown";

export interface ServiceState {
    name: string;
    command?: string;
    pid?: number;
    port?: number;
    status: ServiceStatus;
}

export type Protocol = "tcp" | "udp";

export interface PortState {
    port: number;
    protocol: Protocol;
    pid?: number;
    processName?: string;
}