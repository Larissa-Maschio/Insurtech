import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import LoginIcon from '@mui/icons-material/Login'
import MenuIcon from '@mui/icons-material/Menu'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import { useState } from 'react'
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { HealthBadge } from './HealthBadge'

const NAV_LINKS = [
  { to: '/#como-funciona', label: 'Como funciona' },
  { to: '/#planos', label: 'Planos e coberturas' },
  { to: '/#duvidas', label: 'Dúvidas' },
]

export function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255,249,252,.96)',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid #f0dce8',
          boxShadow: '0 8px 28px rgba(57,36,79,.04)',
        }}
      >
        <Box sx={{ bgcolor: 'secondary.main', color: '#fff', display: { xs: 'none', lg: 'block' } }}>
          <Container
            maxWidth="lg"
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 34 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <CheckCircleOutlineIcon sx={{ fontSize: 16, color: '#f7bad5' }} aria-hidden />
              <Typography sx={{ fontSize: '.78rem', fontWeight: 700 }}>
                Seguro de celular para acompanhar sua rotina
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: '.78rem', color: '#eadbea' }}>
              Planos mensais · contratação online · sem fidelidade
            </Typography>
          </Container>
        </Box>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 2, minHeight: { xs: 72, lg: 88 } }}>
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                color: 'secondary.main',
                textDecoration: 'none',
                flexShrink: 0,
                mr: 'auto',
              }}
            >
              <Box
                component="img"
                src="/insurtech-logo.svg"
                alt="Insurtech"
                sx={{ display: 'block', width: { xs: 154, sm: 183, lg: 196 }, height: 'auto' }}
              />
            </Box>
            <Box
              component="nav"
              aria-label="Navegação principal"
              sx={{ display: { xs: 'none', lg: 'flex' }, gap: 0.5, alignItems: 'center' }}
            >
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.to}
                  component={RouterLink}
                  to={link.to}
                  color="secondary"
                  sx={{
                    px: 1.5,
                    fontSize: '.86rem',
                    fontWeight: 700,
                    bgcolor:
                      location.pathname === '/' && location.hash === link.to.slice(1) ? '#ffe4ef' : 'transparent',
                    '&:hover': { bgcolor: '#ffe4ef' },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
            <Box
              sx={{
                display: { xs: 'none', lg: 'flex' },
                alignItems: 'center',
                gap: 1,
                pl: 2,
                borderLeft: '1px solid #f0dce8',
              }}
            >
              {user?.role === 'ADMIN' && (
                <Button
                  component={RouterLink}
                  to="/admin/sinistros"
                  color="secondary"
                  sx={{ fontSize: '.86rem', px: 1 }}
                >
                  Atendimento
                </Button>
              )}
              {user ? (
                <Button
                  component={RouterLink}
                  to="/conta/apolices"
                  color="secondary"
                  startIcon={<PersonOutlineIcon />}
                  sx={{ fontSize: '.86rem', px: 1 }}
                >
                  Minha conta
                </Button>
              ) : (
                <Button
                  component={RouterLink}
                  to="/entrar"
                  color="secondary"
                  startIcon={<LoginIcon />}
                  sx={{ fontSize: '.86rem', px: 1 }}
                >
                  Entrar
                </Button>
              )}
              <Button
                component={RouterLink}
                to="/cotacao"
                variant="contained"
                sx={{ whiteSpace: 'nowrap', px: 2.5, boxShadow: '0 8px 18px rgba(217,47,121,.2)' }}
              >
                Faça sua cotação
              </Button>
            </Box>
            <Button
              component={RouterLink}
              to="/cotacao"
              variant="contained"
              sx={{ display: { xs: 'none', sm: 'inline-flex', lg: 'none' }, whiteSpace: 'nowrap' }}
            >
              Cotar agora
            </Button>
            <IconButton
              sx={{
                display: { lg: 'none' },
                bgcolor: '#ffe4ef',
                color: 'secondary.main',
                borderRadius: 2.5,
                '&:hover': { bgcolor: '#ffd4e7' },
              }}
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(340px, 88vw)', bgcolor: '#fff9fc', p: 2 } } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
          <Box component="img" src="/insurtech-logo.svg" alt="Insurtech" sx={{ width: 176, height: 'auto' }} />
          <IconButton
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            sx={{ bgcolor: '#ffe4ef', color: 'secondary.main' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Typography sx={{ color: 'text.secondary', mt: 2, mb: 2 }}>
          Proteção para o seu celular, do seu jeito.
        </Typography>
        <Button
          component={RouterLink}
          to="/cotacao"
          variant="contained"
          fullWidth
          onClick={() => setOpen(false)}
          sx={{ mb: 3 }}
        >
          Faça sua cotação
        </Button>
        <Typography
          sx={{ color: 'primary.main', fontWeight: 800, fontSize: '.75rem', letterSpacing: '.1em', px: 2, mb: 1 }}
        >
          EXPLORE
        </Typography>
        <List
          onClick={() => setOpen(false)}
          sx={{ '& .MuiListItemButton-root': { borderRadius: 2, mb: 0.5, py: 1.25 } }}
        >
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.to}
              component={RouterLink}
              to={link.to}
              selected={location.pathname === '/' && location.hash === link.to.slice(1)}
            >
              <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 700 }} />
            </ListItemButton>
          ))}
          <Divider sx={{ my: 2 }} />
          {user?.role === 'ADMIN' && (
            <ListItemButton component={RouterLink} to="/admin/sinistros">
              <ListItemText primary="Atendimento" primaryTypographyProps={{ fontWeight: 700 }} />
            </ListItemButton>
          )}
          {user ? (
            <>
              <ListItemButton component={RouterLink} to="/conta/apolices">
                <ListItemText primary="Minha conta" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
              <ListItemButton onClick={handleLogout}>
                <ListItemText primary="Sair" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </>
          ) : (
            <ListItemButton component={RouterLink} to="/entrar">
              <ListItemText primary="Entrar" primaryTypographyProps={{ fontWeight: 700 }} />
            </ListItemButton>
          )}
        </List>
        <Box sx={{ mt: 'auto', px: 2, pb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Projeto acadêmico · pagamentos em teste
          </Typography>
        </Box>
      </Drawer>

      <Box component="main" id="conteudo" tabIndex={-1} sx={{ flexGrow: 1, outline: 'none' }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ bgcolor: '#2e1c3e', color: '#fff', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'space-between' }}>
            <Box>
              <Box
                component="img"
                src="/insurtech-logo-light.svg"
                alt="Insurtech"
                sx={{ display: 'block', width: 205, height: 'auto', mb: 1.5 }}
              />
              <Typography variant="body2" sx={{ color: '#dfcfe1', maxWidth: 360 }}>
                Projeto acadêmico. Pagamentos em ambiente de testes: nenhuma cobrança real é feita.
              </Typography>
            </Box>
            <Box component="nav" aria-label="Rodapé" sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Link component={RouterLink} to="/termos" color="inherit">
                Termos de uso
              </Link>
              <Link component={RouterLink} to="/privacidade" color="inherit">
                Privacidade
              </Link>
              <Link component={RouterLink} to="/conta/suporte/novo" color="inherit">
                Contato
              </Link>
              <Link href="/api/docs" color="inherit">
                API
              </Link>
            </Box>
          </Box>
          <Divider sx={{ my: 4, borderColor: '#634d70' }} />
          <Box
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Typography variant="body2" sx={{ color: '#dfcfe1' }}>
              © {new Date().getFullYear()} Insurtech
            </Typography>
            <HealthBadge />
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
