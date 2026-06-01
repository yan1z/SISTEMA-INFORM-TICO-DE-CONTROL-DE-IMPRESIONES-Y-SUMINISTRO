# Frontend - Sistema Informático de Control de Impresiones y Suministros

Aplicación web construida con React, Vite, TailwindCSS, React Router DOM, Axios, Recharts, React Hook Form y Yup.

## Instalación

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

En PowerShell:

```powershell
Copy-Item .env.example .env
```

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_API_URL` | URL base del backend REST |

## Scripts

| Script | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run preview` | Vista previa del build |

## Estructura

```text
src/
  assets/
  components/
  context/
  hooks/
  layouts/
  pages/
  routes/
  services/
  styles/
  utils/
```

## Módulos incluidos

- Login y manejo de sesión JWT
- Dashboard con métricas y gráficas
- Impresoras
- Suministros y movimientos
- Mantenimientos
- Registros diarios
- Reportes operativos

## Integración esperada

El frontend consume los endpoints del backend existente bajo `/api` y usa las rutas preparadas por rol:

- `administrador` -> `/admin`
- `supervisor` -> `/supervision`
- `operario` -> `/operaciones`
- `tecnico` -> `/mantenimiento`
