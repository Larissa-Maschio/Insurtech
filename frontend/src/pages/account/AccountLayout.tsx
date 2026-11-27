import LogoutIcon from '@mui/icons-material/Logout'
import { Box, Button, Container, Tab, Tabs, Typography } from '@mui/material'
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

const TABS = [
  { to: '/conta/apolices', label: 'Minhas apólices' },
  { to: '/conta/sinistros', label: 'Sinistros' },
  { to: '/conta/suporte', label: 'Suporte' },
  { to: '/conta/avaliar', label: 'Avaliar' },
]

export function AccountLayout() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const current = TABS.findIndex((t) => pathname.startsWith(t.to))

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          bgcolor: '#39244f',
          color: 'white',
          borderRadius: '28px',
          px: { xs: 3, md: 5 },
          py: { xs: 4, md: 5 },
          mb: 4,
          backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(243,106,165,.34), transparent 40%)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Typography sx={{ color: '#f7bad5', fontWeight: 800, fontSize: '.8rem', letterSpacing: '.1em' }}>
            ÁREA DO CLIENTE
          </Typography>
          <Button
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{
              color: '#fff',
              border: '1px solid rgba(255,255,255,.6)',
              '&:hover': { bgcolor: 'rgba(255,255,255,.12)' },
            }}
          >
            Sair da conta
          </Button>
        </Box>
        <Typography variant="h3" sx={{ mt: 1 }}>
          Olá, {user?.name.split(' ')[0]}!
        </Typography>
        <Typography sx={{ color: '#eadbea', mt: 1 }}>Sua proteção, pagamentos e atendimento em um só lugar.</Typography>
      </Box>
      <Box
        component="nav"
        aria-label="Área do cliente"
        sx={{ display: { xs: 'grid', sm: 'none' }, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1, mb: 4 }}
      >
        {TABS.map((t) => (
          <Button
            key={t.to}
            component={RouterLink}
            to={t.to}
            variant={pathname.startsWith(t.to) ? 'contained' : 'outlined'}
            sx={{ minWidth: 0, borderRadius: '12px', px: 1.5, fontSize: '.8rem' }}
          >
            {t.label}
          </Button>
        ))}
      </Box>
      <Box sx={{ display: { xs: 'none', sm: 'block' }, borderBottom: 1, borderColor: 'divider', mb: 4 }}>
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
