'use client';
import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

interface AgentEvent {
  event: string;
  source: string;
  timestamp: string;
  trace_id: string;
  payload: Record<string, unknown>;
}

const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL ?? 'http://localhost:8003';

export default function EventStream() {
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const es = new EventSource(`${GATEWAY_URL}/events/stream`);
    es.onopen = () => setConnected(true);
    es.onmessage = (e: MessageEvent) => {
      try {
        const evt = JSON.parse(e.data as string) as AgentEvent;
        setEvents((prev) => [evt, ...prev].slice(0, 50));
      } catch {
        // malformed event — skip
      }
    };
    es.onerror = () => setConnected(false);
    return () => es.close();
  }, []);

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <Typography variant="h6" fontWeight={600}>
          Live Events
        </Typography>
        <Chip
          label={connected ? 'connected' : 'disconnected'}
          size="small"
          color={connected ? 'success' : 'error'}
        />
      </Box>

      {events.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          Waiting for events…
        </Typography>
      ) : (
        <Box display="flex" flexDirection="column" gap={1}>
          {events.map((evt) => (
            <Box
              key={evt.trace_id}
              sx={{
                p: 1.5,
                bgcolor: 'background.paper',
                borderRadius: 1,
                fontFamily: 'monospace',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography
                  component="span"
                  variant="caption"
                  color="primary.main"
                  fontWeight={700}
                >
                  {evt.source}
                </Typography>
                <Typography component="span" variant="caption" color="text.secondary">
                  {' / '}
                </Typography>
                <Typography component="span" variant="caption">
                  {evt.event}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.disabled">
                {new Date(evt.timestamp).toLocaleTimeString()}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
