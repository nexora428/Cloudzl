"use client";

import React, { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  type NodeProps,
} from "@xyflow/react";
import { X, Server, Shield, Database, Cpu, Globe, Clapperboard } from "lucide-react";
import { useApp } from "./AppProvider";
import { ARCH_EDGES, ARCH_NODES, type ArchNodeData } from "@/lib/architecture-data";
import { APP_CONFIG } from "@/lib/config";

function ArchNode({ data }: NodeProps) {
  const nodeData = data as ArchNodeData;
  const Icon =
    nodeData.category === "edge"
      ? Globe
      : nodeData.category === "auth"
      ? Shield
      : nodeData.category === "db"
      ? Database
      : nodeData.category === "media"
      ? Clapperboard
      : nodeData.category === "compute"
      ? Cpu
      : Server;

  const isActive = nodeData.status === "active";

  return (
    <div
      className="min-w-[205px] rounded-xl border px-3 py-2.5 text-left"
      style={{
        background: "var(--card)",
        borderColor: isActive ? "var(--accent-border)" : "var(--border)",
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: "#3b82f6", width: 7, height: 7, border: "none" }} />
      <div className="flex items-start gap-2.5">
        <div
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
          style={{
            background: isActive ? "var(--accent-soft)" : "var(--surface-elevated)",
            color: isActive ? "var(--accent-bright)" : "var(--text-muted)",
          }}
        >
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[12px] font-semibold" style={{ color: "var(--text)" }}>
            {nodeData.label}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px]" style={{ color: "var(--text-muted)" }}>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full shrink-0"
              style={{ background: isActive ? "var(--ok)" : "var(--warn)" }}
            />
            <span className="truncate">{nodeData.sublabel}</span>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} style={{ background: "#3b82f6", width: 7, height: 7, border: "none" }} />
    </div>
  );
}

export function ArchitectureModal() {
  const { archOpen, closeArch, theme } = useApp();
  const nodeTypes = useMemo(() => ({ archNode: ArchNode }), []);

  if (!archOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex flex-col"
      style={{ background: "var(--bg)" }}
      role="dialog"
      aria-modal="true"
      aria-label="Peta Arsitektur ZLCOUD"
    >
      <div
        className="flex h-14 shrink-0 items-center justify-between border-b px-4 md:px-6"
        style={{ background: "var(--rail)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: "var(--ok)" }} />
          <div className="min-w-0">
            <div className="truncate text-[14px] font-semibold">
              {APP_CONFIG.appName} Enterprise Architecture
            </div>
            <div className="truncate font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
              Live Connection Map • 21 Active Nodes (Hijau: Aktif Lokal • Kuning: Di-skip)
            </div>
          </div>
        </div>

        <button
          type="button"
          id="close-arch-modal-btn"
          onClick={closeArch}
          className="thyo-btn thyo-btn-secondary !py-1.5 !px-3 text-[13px]"
        >
          <X className="h-4 w-4" />
          Tutup
        </button>
      </div>

      <div className="flex-1 w-full h-full">
        <ReactFlow
          nodes={ARCH_NODES}
          edges={ARCH_EDGES}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.3}
          maxZoom={1.8}
        >
          <Background color={theme === "dark" ? "#252c38" : "#dce1e8"} gap={24} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
