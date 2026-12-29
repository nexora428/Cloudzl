import type { Edge, Node } from "@xyflow/react";

export interface ArchNodeData extends Record<string, unknown> {
  label: string;
  sublabel: string;
  category: "edge" | "app" | "auth" | "db" | "media" | "compute";
  status?: "active" | "skipped";
}

export const ARCH_NODES: Node<ArchNodeData>[] = [
  {
    id: "users",
    type: "archNode",
    position: { x: 40, y: 280 },
    data: { label: "Global Users (Mobile/PC)", sublabel: "Web & Android App", category: "edge", status: "active" },
  },
  {
    id: "cloudflare",
    type: "archNode",
    position: { x: 290, y: 280 },
    data: { label: "Cloudflare WAF & Edge CDN", sublabel: "TLS & DDoS Protection", category: "edge", status: "skipped" },
  },
  {
    id: "lb",
    type: "archNode",
    position: { x: 540, y: 280 },
    data: { label: "Railway TCP Load Balancer", sublabel: "Public Ingress", category: "edge", status: "skipped" },
  },
  {
    id: "nextjs",
    type: "archNode",
    position: { x: 790, y: 180 },
    data: { label: "Next.js SSR Engine", sublabel: "App Router UI (Siap)", category: "app", status: "active" },
  },
  {
    id: "gateway",
    type: "archNode",
    position: { x: 790, y: 380 },
    data: { label: "Internal API Gateway", sublabel: "Route Handlers", category: "app", status: "active" },
  },
  {
    id: "analytics",
    type: "archNode",
    position: { x: 1060, y: 40 },
    data: { label: "Analytics & Garbage Collector", sublabel: "GA4 / Cleanup Cron", category: "app", status: "skipped" },
  },
  {
    id: "firebase",
    type: "archNode",
    position: { x: 1060, y: 130 },
    data: { label: "Firebase Authentication", sublabel: "Email & Token Auth", category: "auth", status: "skipped" },
  },
  {
    id: "oauth",
    type: "archNode",
    position: { x: 1060, y: 220 },
    data: { label: "OAuth (Google / GitHub)", sublabel: "SSO Providers", category: "auth", status: "skipped" },
  },
  {
    id: "mongo",
    type: "archNode",
    position: { x: 1340, y: 90 },
    data: { label: "MongoDB Atlas (User Data)", sublabel: "Profiles & Sessions", category: "db", status: "skipped" },
  },
  {
    id: "supabase-pg",
    type: "archNode",
    position: { x: 1340, y: 180 },
    data: { label: "Supabase PostgreSQL", sublabel: "Audit & Billing Logs", category: "db", status: "skipped" },
  },
  {
    id: "compiler",
    type: "archNode",
    position: { x: 1060, y: 310 },
    data: { label: "Static Hosting Compiler", sublabel: "Turbopack Build", category: "app", status: "active" },
  },
  {
    id: "s3",
    type: "archNode",
    position: { x: 1340, y: 270 },
    data: { label: "Supabase S3 Object Storage", sublabel: "APK & Artifacts", category: "db", status: "skipped" },
  },
  {
    id: "vercel",
    type: "archNode",
    position: { x: 1340, y: 360 },
    data: { label: "Vercel Edge Network", sublabel: "Optional Hosting", category: "edge", status: "skipped" },
  },
  {
    id: "dl-service",
    type: "archNode",
    position: { x: 1060, y: 420 },
    data: { label: "Downloader Microservice", sublabel: "YT / IG / TikTok API", category: "media", status: "skipped" },
  },
  {
    id: "ffmpeg",
    type: "archNode",
    position: { x: 1340, y: 450 },
    data: { label: "FFmpeg / ytdl Worker", sublabel: "Media Transcoding", category: "media", status: "skipped" },
  },
  {
    id: "redis",
    type: "archNode",
    position: { x: 1060, y: 520 },
    data: { label: "Redis Cache Cluster", sublabel: "Rate Limit & Queue", category: "db", status: "skipped" },
  },
  {
    id: "rdp-svc",
    type: "archNode",
    position: { x: 1060, y: 620 },
    data: { label: "RDP Provisioning Service", sublabel: "ZLPanel Orchestrator", category: "compute", status: "skipped" },
  },
  {
    id: "node01",
    type: "archNode",
    position: { x: 1340, y: 570 },
    data: { label: "Railway VPS Node 01 (Ubuntu)", sublabel: "Runner Pool A", category: "compute", status: "skipped" },
  },
  {
    id: "win01",
    type: "archNode",
    position: { x: 1620, y: 570 },
    data: { label: "Virtual Windows Server 2025", sublabel: "RDP 120Hz Instance", category: "compute", status: "skipped" },
  },
  {
    id: "node02",
    type: "archNode",
    position: { x: 1340, y: 670 },
    data: { label: "Railway VPS Node 02 (Ubuntu)", sublabel: "Runner Pool B", category: "compute", status: "skipped" },
  },
  {
    id: "win02",
    type: "archNode",
    position: { x: 1620, y: 670 },
    data: { label: "Virtual Windows Server 2025", sublabel: "RDP 120Hz Instance", category: "compute", status: "skipped" },
  },
];

const edgeStyle = { stroke: "#3b82f6", strokeWidth: 1.5 };

export const ARCH_EDGES: Edge[] = [
  { id: "e-users-cf", source: "users", target: "cloudflare", animated: true, style: edgeStyle },
  { id: "e-cf-lb", source: "cloudflare", target: "lb", animated: true, style: edgeStyle },
  { id: "e-lb-next", source: "lb", target: "nextjs", animated: true, style: edgeStyle },
  { id: "e-lb-gw", source: "lb", target: "gateway", animated: true, style: edgeStyle },
  { id: "e-next-analytics", source: "nextjs", target: "analytics", animated: true, style: edgeStyle },
  { id: "e-next-firebase", source: "nextjs", target: "firebase", animated: true, style: edgeStyle },
  { id: "e-next-oauth", source: "nextjs", target: "oauth", animated: true, style: edgeStyle },
  { id: "e-next-compiler", source: "nextjs", target: "compiler", animated: true, style: edgeStyle },
  { id: "e-firebase-mongo", source: "firebase", target: "mongo", animated: true, style: edgeStyle },
  { id: "e-oauth-mongo", source: "oauth", target: "mongo", animated: true, style: edgeStyle },
  { id: "e-firebase-pg", source: "firebase", target: "supabase-pg", animated: true, style: edgeStyle },
  { id: "e-compiler-s3", source: "compiler", target: "s3", animated: true, style: edgeStyle },
  { id: "e-compiler-vercel", source: "compiler", target: "vercel", animated: true, style: edgeStyle },
  { id: "e-gw-dl", source: "gateway", target: "dl-service", animated: true, style: edgeStyle },
  { id: "e-dl-ffmpeg", source: "dl-service", target: "ffmpeg", animated: true, style: edgeStyle },
  { id: "e-gw-redis", source: "gateway", target: "redis", animated: true, style: edgeStyle },
  { id: "e-gw-rdp", source: "gateway", target: "rdp-svc", animated: true, style: edgeStyle },
  { id: "e-rdp-n1", source: "rdp-svc", target: "node01", animated: true, style: edgeStyle },
  { id: "e-rdp-n2", source: "rdp-svc", target: "node02", animated: true, style: edgeStyle },
  { id: "e-n1-w1", source: "node01", target: "win01", animated: true, style: edgeStyle },
  { id: "e-n2-w2", source: "node02", target: "win02", animated: true, style: edgeStyle },
];
