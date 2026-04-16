"use client";

import { useState } from "react";
import Logo from "../components/Logo";

export function HealthCheck() {
   const [backendStatus, setBackendStatus] = useState("idle"); // idle | checking | not-running | misconfigured | healthy
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const checkBackend = async () => {
    setBackendStatus("checking");
    setResponseTime(null);

    const startTime = Date.now();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch("/api/health", {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const elapsed = Date.now() - startTime;

      if (response.ok) {
        setBackendStatus("healthy");
        setResponseTime(elapsed);
      } else if (response.status >= 500) {
        setBackendStatus("misconfigured");
      } else {
        setBackendStatus("not-running");
      }
    } catch (error) {
      clearTimeout(timeoutId);
      setBackendStatus("not-running");
    }
  };

  const copyCommands = () => {
    const commands = `cd backend
npm install
npm run dev`;
    navigator.clipboard.writeText(commands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusIcon = (status: string) => {
    if (status === "idle") return "🟡";
    if (status === "checking") return "⏳";
    if (status === "healthy") return "🟢";
    if (status === "misconfigured") return "🟠";
    return "🟡";
  };

  const getStatusText = (status: string) => {
    if (status === "idle") return "Awaiting check";
    if (status === "checking") return "Checking...";
     if (status === 'healthy') return `Connected (${responseTime}ms)`
    if (status === "misconfigured") return "Running — configuration incomplete";
    return "Not running";
  };

 return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0a0a] to-[#1a1a2e] text-white flex flex-col items-center justify-center px-4 py-8">
      {/* Logo */}
      <div className="mb-12">
        <Logo size="lg" showText={true} />
      </div>

      {/* Stack Status Card */}
      <div className="w-full max-w-md bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-6 text-center text-zinc-200">
          Stack Status
        </h2>

        {/* Frontend Status */}
        <div className="flex items-center justify-between mb-4 p-3 bg-zinc-800/50 rounded-lg">
          <span className="text-zinc-300">Frontend</span>
          <div className="flex items-center gap-2">
            <span>🟢</span>
            <span className="text-sm text-green-400">Running</span>
          </div>
        </div>

        {/* Backend Status */}
        <div className="flex items-center justify-between mb-6 p-3 bg-zinc-800/50 rounded-lg">
          <span className="text-zinc-300">Backend</span>
          <div className="flex items-center gap-2">
            <span>{getStatusIcon(backendStatus)}</span>
            <span className="text-sm text-zinc-400">
              {getStatusText(backendStatus)}
            </span>
          </div>
        </div>

        {/* Conditional Guidance */}
        {backendStatus === "not-running" && (
          <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm text-amber-200 mb-3">
              Start your backend server:
            </p>
            <div className="bg-zinc-950/50 rounded p-3 font-mono text-xs text-zinc-300 mb-3">
              <div>cd backend</div>
              <div>npm install</div>
              <div>npm run dev</div>
            </div>
            <button
              onClick={copyCommands}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {copied ? "✓ Copied!" : "📋 Copy commands"}
            </button>
            <p className="text-xs text-zinc-500 mt-3">
              Once running, click "Test again".
            </p>
          </div>
        )}

        {backendStatus === "misconfigured" && (
          <div className="mb-6 p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
            <p className="text-sm text-orange-200">
              Backend running — configuration incomplete
            </p>
            <p className="text-xs text-zinc-500 mt-2">
              Check your .env file and database connection.
            </p>
          </div>
        )}

        {backendStatus === "healthy" && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-sm text-green-200">✓ You're ready to build.</p>
          </div>
        )}

        {/* Test Button */}
        <button
          onClick={checkBackend}
          disabled={backendStatus === "checking"}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          {backendStatus === "checking"
            ? "Checking..."
            : backendStatus === "healthy"
              ? "Test Again"
              : "Test Backend Connection"}
        </button>
      </div>

      {/* One-liner instruction */}
      <p className="text-center text-zinc-500 text-sm max-w-md mb-12">
        Your full-stack app is generated. Start the backend to unlock full
        functionality.
      </p>

      {/* Stack Footer */}
      <div className="text-center">
        <div className="flex items-center gap-3 text-sm text-zinc-600 mb-2">
          <span>Next.js</span>
          <span>•</span>
          <span>NestJS</span>
          <span>•</span>
          <span>MySQL</span>
          <span>•</span>
          <span>Tailwind</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-700 mb-2 flex-wrap justify-center">
          <span className="px-2 py-0.5 bg-gray-300 text-md rounded">AWS S3</span>
          <span className="px-2 py-0.5 bg-gray-300 text-md rounded">Email</span>
          <span className="px-2 py-0.5 bg-gray-300 text-md rounded">Auth</span>
          <span className="px-2 py-0.5 bg-gray-300 text-md rounded">Docker</span>
          <span className="px-2 py-0.5 bg-gray-300 text-md rounded">CI/CD</span>
        </div>
        <p className="text-xs text-zinc-700">Generated by MERN Genie</p>
      </div>
    </div>
  );
}
