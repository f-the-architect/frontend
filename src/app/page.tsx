import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import EventStream from '@/components/EventStream';

const services = [
  { name: 'Orchestrator', status: 'active', port: 8000 },
  { name: 'Trend Hunter', status: 'active', port: 8001 },
  { name: 'HR Agent', status: 'active', port: 8002 },
  { name: 'Gateway', status: 'active', port: 8003 },
];

export default function Home() {
  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Agentory
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        AI Agent Orchestration Platform
      </Typography>

      <Typography variant="h6" fontWeight={600} mb={2}>
        Services
      </Typography>
      <Box display="flex" flexDirection="column" gap={2} mb={4}>
        {services.map((svc) => (
          <Box
            key={svc.name}
            sx={{
              p: 2,
              bgcolor: 'background.paper',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="subtitle1" fontWeight={600}>
              {svc.name}
            </Typography>
            <Box display="flex" gap={1} alignItems="center">
              <Typography variant="caption" color="text.secondary">
                :{svc.port}
              </Typography>
              <Chip
                label={svc.status}
                size="small"
                color={svc.status === 'active' ? 'success' : 'default'}
              />
            </Box>
          </Box>
        ))}
      </Box>

      <Divider sx={{ mb: 4 }} />

      <EventStream />
    </Box>
  );
}
