import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid2 as Grid,
  Rating,
  Stack,
  Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CheckIcon from '@mui/icons-material/CheckCircle'
import CloseIcon from '@mui/icons-material/RemoveCircleOutline'
import SearchIcon from '@mui/icons-material/Search'
import AssignmentIcon from '@mui/icons-material/AssignmentTurnedIn'
import SupportIcon from '@mui/icons-material/HealthAndSafety'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone'
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { api } from '../api/client'
import type { Faq, Paginated, PlansResponse, PublicFeedback } from '../api/types'
import { ErrorState, Loading, usePageTitle } from '../components/feedback'
import { formatDate, formatPercent } from '../lib/format'

const STEPS = [
  { icon: <SearchIcon />, title: 'Cote', text: 'Informe o IMEI e veja na hora o preço de cada plano.' },
  {
    icon: <AssignmentIcon />,
    title: 'Contrate',
    text: 'Crie sua conta e pague com Pix ou cartão. A apólice sai na hora.',
  },
  { icon: <SupportIcon />, title: 'Use', text: 'Aconteceu algo? Acione pelo site e acompanhe cada etapa.' },
  {
    icon: <AutorenewIcon />,
    title: 'Renove',
    text: 'A assinatura é mensal e se renova sozinha. Cancele quando quiser.',
  },
]

export function LandingPage() {
  usePageTitle('Seguro de celular contra roubo, furto e quebra')
  const location = useLocation()
  const plans = useQuery({ queryKey: ['plans'], queryFn: async () => (await api.get<PlansResponse>('/plans')).data })
  const faqs = useQuery({ queryKey: ['faqs'], queryFn: async () => (await api.get<Faq[]>('/faqs')).data })
  const feedbacks = useQuery({
    queryKey: ['feedbacks', 'public'],
    queryFn: async () =>
      (await api.get<Paginated<PublicFeedback> & { averageRating: number | null }>('/feedbacks?pageSize=6')).data,
  })

  // Links do menu para âncoras (#planos, #duvidas)
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [location.hash, plans.isSuccess])

  return (
    <>
      {/* Seção inicial */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background:
            'radial-gradient(circle at 88% 12%, #ffd4e7 0, transparent 34%), linear-gradient(135deg, #fff2f8 0%, #fff9fc 58%, #f9e8f4 100%)',
          py: { xs: 8, md: 13 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 6, md: 2 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }} sx={{ position: 'relative', zIndex: 1 }}>
              <Chip
                label="SEGURO DE CELULAR, DO SEU JEITO"
                sx={{ bgcolor: '#ffe1ee', color: 'primary.dark', mb: 3, letterSpacing: '.08em', fontSize: '.72rem' }}
              />
              <Typography variant="h1" sx={{ maxWidth: 680 }}>
                Seu celular vive com você.{' '}
                <Box component="span" sx={{ color: 'primary.main' }}>
                  A proteção também.
                </Box>
              </Typography>
              <Typography
                sx={{ mt: 3, fontSize: { xs: '1.08rem', md: '1.2rem' }, color: 'text.secondary', maxWidth: 540 }}
              >
                Proteção para roubo, furto e acidentes em planos mensais. Faça sua cotação pelo IMEI e cuide de tudo
                online.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { sm: 'center' } }}>
                <Button component={RouterLink} to="/cotacao" variant="contained" size="large">
                  Faça sua cotação
                </Button>
                <Button href="#planos" size="large" sx={{ color: 'secondary.main' }}>
                  Ver planos e coberturas
                </Button>
              </Stack>
              <Typography variant="body2" sx={{ mt: 3, color: 'text.secondary' }}>
                Cotação gratuita · Contratação em ambiente de testes
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Box
                aria-hidden
                sx={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 520,
                  height: { xs: 370, sm: 480 },
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    width: '92%',
                    aspectRatio: '1',
                    borderRadius: '45% 55% 57% 43%',
                    bgcolor: '#f6a9ca',
                    transform: 'rotate(-18deg)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    width: '72%',
                    aspectRatio: '1',
                    borderRadius: '50%',
                    border: '2px dashed rgba(255,255,255,.72)',
                    transform: 'rotate(22deg)',
                  }}
                />
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 215, sm: 265 },
                    height: { xs: 330, sm: 410 },
                    border: '9px solid #30203d',
                    borderRadius: '38px',
                    bgcolor: '#fff',
                    boxShadow: '22px 30px 0 rgba(102,43,83,.12), 0 28px 70px rgba(79,35,70,.2)',
                    transform: 'rotate(9deg)',
                    overflow: 'hidden',
                    p: 2.5,
                  }}
                >
                  <Box
                    sx={{ width: 75, height: 15, borderRadius: 8, bgcolor: '#30203d', mx: 'auto', mt: -2.5, mb: 5 }}
                  />
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '22px',
                      bgcolor: '#ffe1ee',
                      display: 'grid',
                      placeItems: 'center',
                      color: 'primary.main',
                      mb: 2,
                    }}
                  >
                    <PhoneIphoneIcon sx={{ fontSize: 34 }} />
                  </Box>
                  <Typography sx={{ fontSize: '.72rem', color: 'text.secondary', fontWeight: 700 }}>
                    MEU SEGURO
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.4rem', lineHeight: 1.2, mt: 0.5 }}>
                    Seu dia a dia, mais tranquilo.
                  </Typography>
                  <Box sx={{ height: 7, width: '75%', borderRadius: 9, bgcolor: '#f4e5ee', mt: 3 }} />
                  <Box sx={{ height: 7, width: '55%', borderRadius: 9, bgcolor: '#f4e5ee', mt: 1 }} />
                  <Box
                    sx={{
                      mt: 4,
                      p: 1.5,
                      borderRadius: 3,
                      bgcolor: '#fff3f8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <VerifiedUserIcon color="primary" />
                    <Typography sx={{ fontWeight: 800, fontSize: '.78rem' }}>Proteção na palma da mão</Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 0, sm: -4 },
                    bottom: { xs: 24, sm: 45 },
                    p: { xs: 1.5, sm: 2 },
                    bgcolor: 'white',
                    borderRadius: 4,
                    boxShadow: '0 20px 50px rgba(57,36,79,.17)',
                    transform: 'rotate(-7deg)',
                  }}
                >
                  <Typography sx={{ fontSize: '.75rem', fontWeight: 800, color: 'primary.main' }}>
                    ✓ SEM FIDELIDADE
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: { xs: '.8rem', sm: '1rem' } }}>
                    Cancele quando quiser
                  </Typography>
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    right: { xs: -3, sm: -12 },
                    top: { xs: 20, sm: 30 },
                    bgcolor: '#39244f',
                    color: 'white',
                    px: 2,
                    py: 1.5,
                    borderRadius: 4,
                    transform: 'rotate(7deg)',
                    boxShadow: '0 16px 30px rgba(57,36,79,.22)',
                  }}
                >
                  <Typography sx={{ fontWeight: 800, fontSize: { xs: '.8rem', sm: '1rem' } }}>Tudo online ✦</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Como funciona */}
      <Container maxWidth="lg" sx={{ py: { xs: 9, md: 13 } }} component="section" aria-labelledby="como-funciona">
        <Typography
          sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '.1em', fontSize: '.8rem', textAlign: 'center' }}
        >
          SIMPLES DE VERDADE
        </Typography>
        <Typography variant="h2" id="como-funciona" textAlign="center" sx={{ mt: 1 }}>
          Como funciona
        </Typography>
        <Typography textAlign="center" color="text.secondary" sx={{ mt: 1.5, maxWidth: 560, mx: 'auto' }}>
          Da cotação ao atendimento, você resolve cada etapa pelo site.
        </Typography>
        <Grid container spacing={2.5} sx={{ mt: 5 }}>
          {STEPS.map((s) => (
            <Grid key={s.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                sx={{
                  height: '100%',
                  bgcolor: '#fff',
                  transition: 'transform .2s, box-shadow .2s',
                  '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 22px 45px rgba(57,36,79,.1)' },
                }}
              >
                <CardContent sx={{ p: 3.5 }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      bgcolor: '#ffe4ef',
                      width: 56,
                      height: 56,
                      borderRadius: '18px',
                      display: 'grid',
                      placeItems: 'center',
                      mb: 3,
                    }}
                    aria-hidden
                  >
                    {s.icon}
                  </Box>
                  <Typography variant="h5" component="h3">
                    {s.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {s.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Planos e coberturas (da API) */}
      <Box
        sx={{ bgcolor: '#fcebf3', py: { xs: 9, md: 13 } }}
        component="section"
        id="planos"
        aria-labelledby="titulo-planos"
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
              color: 'primary.main',
              fontWeight: 800,
              letterSpacing: '.1em',
              fontSize: '.8rem',
              textAlign: 'center',
            }}
          >
            ESCOLHA SUA PROTEÇÃO
          </Typography>
          <Typography variant="h2" id="titulo-planos" textAlign="center">
            Planos e coberturas
          </Typography>
          <Typography textAlign="center" color="text.secondary" sx={{ mt: 1 }}>
            O preço depende do valor do seu aparelho. Faça a cotação para ver o valor exato.
          </Typography>
          {plans.isLoading && <Loading />}
          {plans.isError && <ErrorState error={plans.error} onRetry={() => plans.refetch()} />}
          {plans.data && (
            <Grid container spacing={3} sx={{ mt: 5 }}>
              {plans.data.plans.map((p) => (
                <Grid key={p.id} size={{ xs: 12, md: 4 }}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderColor: p.code === 'INTERMEDIARIO' ? 'primary.main' : undefined,
                      borderWidth: p.code === 'INTERMEDIARIO' ? 2 : 1,
                      transform: p.code === 'INTERMEDIARIO' ? { md: 'translateY(-12px)' } : undefined,
                      boxShadow: p.code === 'INTERMEDIARIO' ? '0 24px 50px rgba(217,47,121,.16)' : undefined,
                    }}
                  >
                    <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 1,
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Typography variant="h4" component="h3" sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                          {p.name}
                        </Typography>
                        {p.code === 'INTERMEDIARIO' && <Chip label="Mais escolhido" color="primary" size="small" />}
                      </Box>
                      <Typography color="text.secondary" sx={{ mt: 1, minHeight: 48 }}>
                        {p.description}
                      </Typography>
                      <Typography sx={{ mt: 2, fontWeight: 600 }}>
                        {formatPercent(p.monthlyRateBps)} do valor do aparelho por mês
                      </Typography>
                      <Box component="ul" sx={{ listStyle: 'none', p: 0, mt: 2, flexGrow: 1 }}>
                        {plans.data.coverages.map((c) => {
                          const pc = p.coverages.find((x) => x.code === c.code)
                          return (
                            <Box
                              component="li"
                              key={c.code}
                              sx={{ display: 'flex', gap: 1, py: 0.75, color: pc ? 'text.primary' : 'text.disabled' }}
                            >
                              {pc ? (
                                <CheckIcon color="success" fontSize="small" aria-label="Incluído" />
                              ) : (
                                <CloseIcon fontSize="small" aria-label="Não incluído" />
                              )}
                              <Box>
                                <Typography>{c.name}</Typography>
                                {pc && (
                                  <Typography variant="body2" color="text.secondary">
                                    Franquia de {formatPercent(pc.deductibleBps)} · carência de {c.gracePeriodDays} dias
                                  </Typography>
                                )}
                              </Box>
                            </Box>
                          )
                        })}
                      </Box>
                      <Button
                        component={RouterLink}
                        to="/cotacao"
                        variant={p.code === 'INTERMEDIARIO' ? 'contained' : 'outlined'}
                        fullWidth
                        sx={{ mt: 2 }}
                      >
                        Cotar o plano {p.name}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Avaliações */}
      <Container maxWidth="lg" sx={{ py: { xs: 9, md: 12 } }} component="section" aria-labelledby="titulo-avaliacoes">
        <Typography variant="h2" id="titulo-avaliacoes" textAlign="center">
          O que dizem nossos clientes
        </Typography>
        {feedbacks.data?.averageRating && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mt: 1 }}>
            <Rating
              value={feedbacks.data.averageRating}
              precision={0.1}
              readOnly
              aria-label={`Nota média ${feedbacks.data.averageRating}`}
            />
            <Typography color="text.secondary">
              {feedbacks.data.averageRating} de 5 · {feedbacks.data.meta.total} avaliações
            </Typography>
          </Box>
        )}
        {feedbacks.isLoading && <Loading />}
        {feedbacks.data && feedbacks.data.data.length === 0 && (
          <Typography textAlign="center" color="text.secondary" sx={{ mt: 3 }}>
            Ainda não há avaliações publicadas.
          </Typography>
        )}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {feedbacks.data?.data.map((f) => (
            <Grid key={f.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Rating value={f.rating} readOnly size="small" aria-label={`${f.rating} estrelas`} />
                  {f.comment && <Typography sx={{ mt: 1 }}>“{f.comment}”</Typography>}
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    {f.author} · {formatDate(f.createdAt)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center" sx={{ mt: 3 }}>
          <Button component={RouterLink} to="/conta/avaliar">
            Já é cliente? Deixe sua avaliação
          </Button>
        </Box>
      </Container>

      {/* Dúvidas frequentes */}
      <Box
        sx={{ bgcolor: '#fff', py: { xs: 9, md: 12 } }}
        component="section"
        id="duvidas"
        aria-labelledby="titulo-faq"
      >
        <Container maxWidth="md">
          <Typography variant="h2" id="titulo-faq" textAlign="center" sx={{ mb: 3 }}>
            Dúvidas frequentes
          </Typography>
          {faqs.isLoading && <Loading />}
          {faqs.isError && <ErrorState error={faqs.error} onRetry={() => faqs.refetch()} />}
          {faqs.data?.map((f) => (
            <Accordion key={f.id} disableGutters variant="outlined">
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 600 }}>{f.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary">{f.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
          <Box textAlign="center" sx={{ mt: 4 }}>
            <Typography color="text.secondary">Não encontrou o que procurava?</Typography>
            <Button component={RouterLink} to="/conta/suporte/novo" sx={{ mt: 1 }}>
              Fale com o atendimento
            </Button>
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: '#39244f', color: 'white', py: { xs: 9, md: 11 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h2">Pronto para cuidar do seu celular?</Typography>
          <Typography sx={{ mt: 2, color: '#eadbea', fontSize: '1.1rem' }}>
            Descubra os planos disponíveis para o seu aparelho em poucos passos.
          </Typography>
          <Button
            component={RouterLink}
            to="/cotacao"
            variant="contained"
            size="large"
            sx={{ mt: 4, bgcolor: '#fff', color: 'secondary.main', '&:hover': { bgcolor: '#ffe4ef' } }}
          >
            Faça sua cotação
          </Button>
        </Container>
      </Box>
    </>
  )
}
