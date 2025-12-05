# Frontend (Vue 3 + Vite)

SPA con Vue 3 lista para conectarse a un backend Express y desplegarse en AWS (S3 + CloudFront o EC2 con Nginx).

## Requisitos
- Node.js 20+
- npm 9+

## Instalación
```bash
cd frontend
npm install
```

## Ejecutar en local
```bash
npm run dev
# http://localhost:5173
```

## Variables de entorno
Copia el ejemplo y ajusta la URL del backend:
```bash
cp .env.example .env
# Edita VITE_API_URL
```
- `VITE_API_URL`: URL base del backend (ej. `https://api.mi-dominio.com/api`).

## Construir para producción
```bash
npm run build
# genera dist/
```

## Despliegue en AWS S3 + CloudFront
1) Genera el build: `npm run build`.
2) Sube el contenido de `dist/` a tu bucket S3 de hosting estático:
```bash
aws s3 sync dist/ s3://TU_BUCKET --delete
```
3) Si usas CloudFront, invalida caché (opcional):
```bash
aws cloudfront create-invalidation --distribution-id DISTRIBUTION_ID --paths "/*"
```

### Despliegue en EC2 (opcional)
- Copia `dist/` al servidor (ej. `/var/www/frontend`).
- Configura Nginx para servir archivos estáticos apuntando a esa carpeta.

## CI/CD con GitHub Actions
Workflow: `.github/workflows/deploy-frontend.yml` (dispara en push a `main`).
Variables/secretos requeridos en GitHub:
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`
- `S3_BUCKET` (nombre del bucket de destino)
- Opcional `CLOUDFRONT_DISTRIBUTION_ID` para invalidación.

## Conexión con el backend
- Define `VITE_API_URL` apuntando al backend (por ejemplo `https://mi-api.com/api`).
- La página "Test API" usa `/api/status` para verificar conectividad.
