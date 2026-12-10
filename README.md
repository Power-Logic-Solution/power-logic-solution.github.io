# Seguimiento de órdenes — Power Logic Solutions

Página web para registrar proyectos y llevar cada orden hasta el cobro:

- **Retención I.T. 3% + RC-IVA 13%:** escribe lo que vamos a recibir y se calcula el monto bruto y las retenciones (o al revés).
- **Con factura:** cotización por conceptos con IVA, descuento y retenciones.
- Fechas de cotización, facturación y pago; folio de factura, comprobante y OC.
- Adjuntos: cotización, factura PDF/XML y orden de compra.
- Estados de seguimiento, totales y **planilla de retenciones** (copiar a Excel o descargar CSV).

Página publicada: https://dayler23.github.io/powerlogic-proyectos/

## Guardar datos compartidos (que cualquiera pueda entrar y guardar)

Mientras `config.js` esté vacío, cada navegador guarda sus propios datos.
Para que todos vean y guarden los mismos proyectos se usa **Supabase** (gratis):

1. Crea una cuenta en https://supabase.com y un proyecto nuevo (elige una contraseña cualquiera y la región más cercana).
2. En el proyecto ve a **SQL Editor → New query**, pega esto y pulsa **Run**:

```sql
create table if not exists proyectos (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table proyectos enable row level security;
create policy "acceso publico" on proyectos for all using (true) with check (true);
alter publication supabase_realtime add table proyectos;

insert into storage.buckets (id, name, public) values ('archivos', 'archivos', true)
  on conflict (id) do nothing;
create policy "archivos lectura" on storage.objects for select using (bucket_id = 'archivos');
create policy "archivos subir" on storage.objects for insert with check (bucket_id = 'archivos');
```

3. Ve a **Project Settings → API** (o **API Keys**) y copia:
   - **Project URL** (algo como `https://abcd1234.supabase.co`)
   - la clave **anon** o **publishable** (es pública por diseño; nunca uses la `service_role` / `secret`).
4. Pon esos dos valores en `config.js` y súbelo.

> Con esta configuración **cualquier persona que tenga el enlace puede ver y modificar los datos**.
> No compartas el enlace fuera de la empresa.
