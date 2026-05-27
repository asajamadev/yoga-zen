# Arquitectura — Yoga Zen

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19 + TypeScript |
| Build | Vite 8 |
| Estilos | Tailwind CSS 4 (tema zen personalizado) |
| Enrutamiento | React Router v6 |
| Estado | Zustand |
| Formularios | React Hook Form + Zod |
| Backend | Supabase (auth, DB, storage) |
| Pagos | Stripe |
| Testing | Vitest + Testing Library + Playwright |
| Despliegue | Vercel |

## Estructura de Directorios

```
src/
├── components/
│   ├── ui/          # Componentes atómicos reutilizables
│   ├── layout/      # Header, Footer, Layout wrapper
│   └── sections/    # Bloques de landing page (Hero, Benefits, etc.)
├── pages/           # Páginas completas (una por ruta)
├── hooks/           # Custom hooks (useAuth, useClasses, useBookings)
├── services/        # Clientes externos (Supabase, Stripe, WhatsApp)
├── types/           # Definiciones TypeScript
├── utils/           # Utilidades (cn, formatters)
└── lib/             # Constantes y configuración
```

## Flujo de Datos

```
Usuario → React Router → Page → Componentes UI
                                  ↓
                           React Hook Form + Zod (validación)
                                  ↓
                           Services (Supabase/Stripe)
                                  ↓
                           Supabase DB / Stripe API
```

## Rutas

| Ruta | Página | Protegida |
|------|--------|-----------|
| `/` | Home | No |
| `/clases` | Classes | No |
| `/precios` | Pricing | No |
| `/nosotros` | About | No |
| `/contacto` | Contact | No |
| `/reservar` | Booking | Sí |
| `/login` | Login | No |
| `/registro` | Register | No |
| `/perfil` | Profile | Sí |
| `/admin` | Admin | Sí (admin) |

## Paleta de Colores (Tailwind)

- `zen-*` — Tonos verdes oliva (marca principal)
- `earth-*` — Tonos tierra (texto y fondos)
- `sage-*` — Tonos salvia (acentos secundarios)
- `clay-*` — Tonos arcilla (acentos cálidos)
