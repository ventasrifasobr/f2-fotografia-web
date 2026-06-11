# F2 Fotografía Web

Proyecto base para la página de F2 Fotografía.

La web está pensada para ser blanca, elegante, minimalista y con páginas separadas:

```text
Inicio
Galerías
Planes de boda
Sobre F2
Contacto
```

También incluye el panel de Sanity para que puedas subir galerías, cambiar planes y editar textos sin mover código.

---

## Qué incluye

- Next.js con App Router
- Tailwind CSS
- Sanity Studio integrado en `/studio`
- Páginas separadas
- Botones directos a WhatsApp
- Galerías
- Videos dinámicas desde Sanity
- Planes de boda sin precios visibles
- Contenido de muestra con fotos iniciales

---

## Estructura importante

```text
app/
├── page.tsx                 Inicio
├── galerias/page.tsx        Página de galerías
├── galerias/[slug]/page.tsx Detalle de cada galería
├── planes/page.tsx          Planes de boda
├── sobre-f2/page.tsx        Sobre F2
├── contacto/page.tsx        Contacto
└── studio/[[...tool]]       Panel Sanity

sanity/schemaTypes/
├── gallery.ts               Galerías
├── weddingPlan.ts           Planes de boda
└── siteSettings.ts          Configuración general
```

---

## Para correrlo en tu computadora

1. Instala Node.js.
2. Abre la carpeta del proyecto en terminal.
3. Instala dependencias:

```bash
npm install
```

4. Corre el proyecto:

```bash
npm run dev
```

5. Abre:

```text
http://localhost:3000
```

Mientras no conectes Sanity, la web carga contenido de muestra.

---

## Para activar Sanity

1. Crea un proyecto en Sanity.
2. Crea o usa el dataset `production`.
3. Copia `.env.local.example` y renómbralo a `.env.local`.
4. Llena estos datos:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Vuelve a correr:

```bash
npm run dev
```

6. Abre el panel:

```text
http://localhost:3000/studio
```

---

## Panel Sanity

El panel trae solo lo necesario:

```text
Galerías
Planes de boda
Configuración general
```

### Galerías

En la web se muestra solo:

```text
Nombre de los novios
Ciudad
```

Pero en el panel puedes guardar:

```text
Nombre de los novios
Ciudad
Lugar de la boda
Fecha
Foto de portada
Fotos de la galería
Publicar / ocultar
Destacar en inicio
Orden
```

### Planes de boda

Los planes no muestran precios.

Campos:

```text
Nombre del plan
Descripción corta
Lista de lo que incluye
Imagen opcional
Orden
Activo / inactivo
Notas internas / precio base
```

El campo de notas internas no se muestra en la web.

### Configuración general

Aquí puedes cambiar:

```text
Logo
Frase principal
Foto principal de inicio
Texto de bienvenida
WhatsApp
Instagram
Ciudades
Texto de Sobre F2
Foto de Sobre F2
```

---

## Datos ya cargados en el proyecto

```text
Frase principal:
Historias reales contadas con luz, emoción y detalle.

WhatsApp:
644 248 4484

Instagram:
@fotografia_f2

Zonas:
Hermosillo, Nogales, Obregón, Navojoa y Los Mochis

Galerías de muestra:
Ana y Jose — Álamos, Sonora
Marisol y Roberto — Hermosillo, Sonora

Planes:
Bronze Wedding
Gold Wedding
Platino Wedding
```

---

## Publicar en Vercel

Cuando ya esté en GitHub:

1. Entra a Vercel.
2. Importa el repositorio.
3. Agrega las variables de entorno de Sanity.
4. Publica.
5. Después conectas tu dominio cuando lo compres.

Vercel te dará una liga provisional mientras compras el dominio.
