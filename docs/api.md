# API — Yoga Zen

## Supabase (Backend como Servicio)

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `signUp` | `supabase.auth.signUp()` | Registrar usuario |
| `signIn` | `supabase.auth.signInWithPassword()` | Iniciar sesión |
| `signOut` | `supabase.auth.signOut()` | Cerrar sesión |
| `getUser` | `supabase.auth.getUser()` | Obtener usuario actual |

### Tablas (Base de Datos)

#### `users`
| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | ID de usuario |
| email | text | Email único |
| name | text | Nombre completo |
| role | text | 'user' \| 'admin' |
| created_at | timestamp | Fecha de registro |

#### `yoga_classes`
| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | ID de clase |
| name | text | Nombre (ej: Hatha Yoga) |
| description | text | Descripción |
| duration_minutes | int | Duración en minutos |
| max_capacity | int | Cupo máximo |
| price | decimal | Precio por clase |
| level | text | Nivel (principiante/intermedio/avanzado/todos) |
| active | boolean | Si está activa |

#### `schedules`
| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | ID del horario |
| class_id | uuid FK → yoga_classes | Clase asociada |
| day_of_week | int | 0=Domingo, 6=Sábado |
| start_time | time | Hora de inicio |
| end_time | time | Hora de fin |
| instructor | text | Nombre del instructor |

#### `bookings`
| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | ID de reserva |
| user_id | uuid FK → users | Usuario que reserva |
| schedule_id | uuid FK → schedules | Horario reservado |
| booking_date | date | Fecha de la reserva |
| status | text | confirmed/cancelled/completed |

## Servicios Externos

### WhatsApp
- `getWhatsAppLink(message?)` → Genera enlace `wa.me` con mensaje predefinido

### Stripe (Pendiente)
- Integración con Stripe Checkout para pagos de reservas y planes

## Variables de Entorno

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_STRIPE_PUBLISHABLE_KEY=
```
