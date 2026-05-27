# Seguridad — Yoga Zen

## Políticas de Seguridad

### Autenticación y Autorización
- Todo acceso a rutas protegidas requiere sesión activa vía Supabase Auth
- Roles: `user` (usuario regular) y `admin` (administrador)
- Las rutas `/reservar` y `/perfil` requieren autenticación
- La ruta `/admin` requiere rol `admin`

### Protección de Datos
- No se almacenan contraseñas en texto plano (manejado por Supabase Auth)
- Las claves de API (Supabase, Stripe) usan variables de entorno VITE_
- Los tokens de sesión se manejan via Supabase (HTTP-only cookies o localStorage con refresh)

### Validación de Inputs
- Todos los formularios validan con Zod en cliente
- Validación adicional en servidor via Supabase RLS (Row Level Security)
- Protección contra XSS: React escapa output por defecto

### Dependencias
- `npm audit` ejecutado regularmente para detectar vulnerabilidades
- Dependencias actualizadas a versiones recientes

### Recomendaciones
1. Configurar RLS en todas las tablas de Supabase
2. No compartir variables de entorno en el repositorio
3. Usar HTTPS en producción
4. Implementar rate limiting en formularios
5. Configurar CORS en Supabase para solo permitir el dominio de producción

## Checklist de Seguridad (Pre-Despliegue)

- [ ] Variables de entorno configuradas
- [ ] RLS habilitado en Supabase
- [ ] npm audit sin vulnerabilidades críticas
- [ ] Rutas protegidas verificadas
- [ ] Formularios con validación completa
- [ ] Sin secretos en el código fuente
- [ ] HTTPS habilitado
