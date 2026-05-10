"use client";
import { useEffect, useRef, useCallback, useState } from "react";

export type WSMessage = {
  type: string;
  payload: any;
};

type UseRealtimeOptions = {
  /** Called for every incoming message */
  onMessage?: (msg: WSMessage) => void;
  /** Auto-reconnect on disconnect (default: true) */
  reconnect?: boolean;
};

/**
 * React hook for connecting to FindMyPath WebSocket.
 * Handles auth, reconnection, and message parsing.
 *
 * Usage:
 * ```tsx
 * const { connected, lastMessage, send } = useRealtime({
 *   onMessage: (msg) => {
 *     if (msg.type === "PROGRESS_UPDATE") updateProgress(msg.payload);
 *   },
 * });
 * ```
 */
export function useRealtime(options: UseRealtimeOptions = {}) {
  const { onMessage, reconnect = true } = options;
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<ReturnType<typeof setTimeout>>();
  const [connected, setConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WSMessage | null>(null);
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  const connect = useCallback(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    const wsHost = apiUrl.replace(/^https?:\/\//, "");
    const ws = new WebSocket(`${protocol}//${wsHost}/ws?token=${token}`);

    ws.onopen = () => {
      setConnected(true);
      console.log("[WS] Connected");
    };

    ws.onmessage = (event) => {
      try {
        const msg: WSMessage = JSON.parse(event.data);
        setLastMessage(msg);
        onMessageRef.current?.(msg);
      } catch {
        // ignore malformed
      }
    };

    ws.onclose = (event) => {
      setConnected(false);
      wsRef.current = null;
      console.log(`[WS] Disconnected (code=${event.code})`);

      // Auto-reconnect (unless auth failure)
      if (reconnect && event.code !== 4001) {
        reconnectTimer.current = setTimeout(() => connect(), 3000);
      }
    };

    ws.onerror = () => {
      ws.close();
    };

    wsRef.current = ws;
  }, [reconnect]);

  const send = useCallback((msg: WSMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(msg));
    }
  }, []);

  const disconnect = useCallback(() => {
    clearTimeout(reconnectTimer.current);
    wsRef.current?.close();
    wsRef.current = null;
  }, []);

  useEffect(() => {
    connect();
    return () => disconnect();
  }, [connect, disconnect]);

  return { connected, lastMessage, send, disconnect, reconnect: connect };
}
