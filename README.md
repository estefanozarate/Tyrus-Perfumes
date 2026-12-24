# Tyrus Essence

![tyrus](assets/spotlight.png)

Tienda en React, TypeScript, Vite, Tailwind CSS, Framer Motion y Lucide.

```bash
npm install
npm run dev      # desarrollo, http://localhost:5173
npm run build    # genera dist/, listo para subir a cualquier hosting estático
```

Requiere Node 22.12 o superior.

## Qué editar

| Quiero cambiar | Archivo |
| --- | --- |
| Instagram, TikTok, WhatsApp, boletín, precios de decants | `src/config.ts` |
| Perfumes, precios, notas, familias, género | `src/data/perfumes.ts` |
| Colores y tipografías | `src/index.css`, bloque `@theme` |
| Textos de "Nosotros" | `src/components/Filosofia.tsx` |

**WhatsApp:** el número está en `whatsapp` y el mensaje del botón flotante en `whatsappSaludo`. El carrito abre el mismo chat con el pedido ya escrito.
Si dejas `whatsapp` vacío, el botón flotante desaparece y el pedido se copia para pegarlo en Instagram.

**Boletín:** pon en `boletinUrl` una dirección que reciba un POST con `{ email }`.

**Foto nueva:** guarda un `.webp` con fondo transparente en `public/perfumes` y escribe su nombre en `foto`, con `tipoFoto: 'frasco'`.

**Precio de pack:** se aplica cada 3 decants del mismo tamaño, aunque sean de perfumes distintos (`totalDecants` en `src/lib/precios.ts`).
