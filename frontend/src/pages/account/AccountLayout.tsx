import { Box, Container, Tab, Tabs, Typography } from '@mui/material'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

const TABS = [
  { to: '/conta/apolices', label: 'Minhas apólices' },
  { to: '/conta/sinistros', label: 'Sinistros' },
  { to: '/conta/suporte', label: 'Suporte' },
  { to: '/conta/avaliar', label: 'Avaliar' },
]

export function AccountLayout() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const current = TABS.findIndex((t) => pathname.startsWith(t.to))
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          bgcolor: '#39244f',
          color: 'white',
          borderRadius: 5,
          px: { xs: 3, md: 5 },
          py: { xs: 4, md: 5 },
          mb: 4,
          backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(243,106,165,.34), transparent 40%)',
        }}
      >
        <Typography sx={{ color: '#f7bad5', fontWeight: 800, fontSize: '.8rem', letterSpacing: '.1em' }}>
          ÁREA DO CLIENTE
        </Typography>
        <Typography variant="h3" sx={{ mt: 1 }}>
          Olá, {user?.name.split(' ')[0]}!
        </Typography>
        <Typography sx={{ color: '#eadbea', mt: 1 }}>Sua proteção, pagamentos e atendimento em um só lugar.</Typography>
      </Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs
          value={current === -1 ? false : current}
          variant="scrollable"
          allowScrollButtonsMobile
          aria-label="Área do cliente"
        >
          {TABS.map((t) => (
            <Tab key={t.to} label={t.label} component={RouterLink} to={t.to} />
          ))}
        </Tabs>
      </Box>
      <Outlet />
    </Container>
  )
}
