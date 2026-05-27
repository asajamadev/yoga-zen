# Despliegue — Yoga Zen

## Requisitos

- Node.js 20+
- Cuenta en [Vercel](https://vercel.com) (gratuita)
- Proyecto en [Supabase](https://supabase.com)
- Cuenta en [Stripe](https://stripe.com) (para pagos)

## Variables de Entorno

Copiar `.env.example` a `.env` y completar los valores:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
```

Estas mismas variables deben configurarse en el dashboard de Vercel:
**Project → Settings → Environment Variables**

## Opción 1: Deploy desde GitHub (recomendado)

1. Subir el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tuusuario/yoga-zen.git
   git push -u origin main
   ```

2. En Vercel, hacer clic en **Add New → Project**
3. Importar el repositorio `yoga-zen`
4. Vercel detecta automáticamente Vite y usa `vercel.json`
5. Agregar las **Environment Variables** necesarias
6. Hacer clic en **Deploy**

## Opción 2: Deploy con CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

## Configuración de Vercel (automática via `vercel.json`)

El proyecto incluye `vercel.json` con:

- **Framework:** Vite
- **Rewrites:** todas las rutas redirigen a `index.html` (soporte SPA para React Router)
- **Build output:** `dist/`

## Post-Deploy

1. Configurar dominio personalizado en **Vercel → Project → Domains**
2. Verificar que las rutas funcionan (especialmente `/clases`, `/reservar`, etc.)
3. Configurar **Supabase**:
   - Ir a Supabase → Authentication → Settings → Site URL → poner la URL de Vercel
   - Agregar la URL de Vercel en las redirect URLs permitidas
4. Habilitar HTTPS (automático con Vercel)
5. Probar flujo completo: registro, login, reserva

## Base de Datos (Supabase)

Ejecutar estas migraciones SQL en el editor SQL de Supabase:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE yoga_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INT NOT NULL,
  max_capacity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  level TEXT NOT NULL,
  active BOOLEAN DEFAULT true
);

CREATE TABLE schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES yoga_classes(id),
  day_of_week INT NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  instructor TEXT NOT NULL
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  schedule_id UUID REFERENCES schedules(id),
  booking_date DATE NOT NULL,
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT now()
);
```

## Scripts Disponibles

```bash
npm run dev      # Desarrollo local
npm run build    # Build producción
npm run lint     # Linting
npm run test     # Tests unitarios
npm run preview  # Vista previa del build local
```
