# Seguimiento de órdenes — Power Logic Solutions

Página web para registrar proyectos y llevar cada orden hasta el cobro:

- **Retención I.T. 3% + RC-IVA 13%:** escribe lo que vamos a recibir y se calcula el monto bruto y las retenciones (o al revés).
- **Con factura:** cotización por conceptos con IVA, descuento y retenciones.
- Fechas de cotización, facturación y pago; folio de factura, comprobante y OC.
- Adjuntos: cotización, factura PDF/XML y orden de compra.
- Estados de seguimiento, totales y **planilla de retenciones** (copiar a Excel o descargar CSV).

Páginas publicadas:
- Portafolio: https://power-logic-solution.github.io/ (archivos en la raíz: `index.html`, `contenido.js`, `fotos/`)
- Cotizaciones: https://power-logic-solution.github.io/cotizaciones/ (carpeta `cotizaciones/`)
- Mi Agenda (versión de prueba): https://power-logic-solution.github.io/agenda/ (carpeta `agenda/`; se genera con `npm run web` en el proyecto de la app, no se edita a mano)
- Mapa de objetivos: https://power-logic-solution.github.io/objetivos/ (carpeta `objetivos/`; cuadro mandala: 1 objetivo, 8 áreas y 8 pasos por área; los datos quedan en cada navegador)

## Guardar datos compartidos, con usuario y contraseña

Mientras `cotizaciones/config.js` esté vacío, cada navegador guarda sus propios datos.
Con **Supabase** (gratis) todos los usuarios autorizados ven y guardan los mismos proyectos y archivos,
y nadie sin cuenta puede verlos.

1. Crea una cuenta en https://supabase.com y un proyecto nuevo (región *South America (São Paulo)*).
2. **SQL Editor → New query**, pega esto y pulsa **Run**:

```sql
create table if not exists proyectos (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table proyectos enable row level security;
drop policy if exists "acceso publico" on proyectos;
drop policy if exists "solo usuarios" on proyectos;
create policy "solo usuarios" on proyectos for all to authenticated using (true) with check (true);
do $$ begin
  alter publication supabase_realtime add table proyectos;
exception when duplicate_object then null; end $$;

insert into storage.buckets (id, name, public) values ('archivos', 'archivos', false)
  on conflict (id) do update set public = false;
drop policy if exists "archivos lectura" on storage.objects;
drop policy if exists "archivos subir" on storage.objects;
drop policy if exists "archivos usuarios" on storage.objects;
create policy "archivos usuarios" on storage.objects for all to authenticated
  using (bucket_id = 'archivos') with check (bucket_id = 'archivos');
```

3. **Authentication → Sign In / Providers → Email**: desactiva **Allow new users to sign up**
   (así solo entran las cuentas que tú crees).
4. **Authentication → Users → Add user → Create new user**: escribe el correo y una contraseña
   de cada persona y marca **Auto Confirm User**.
5. **Authentication → URL Configuration**: en **Site URL** pon la dirección de la página
   (`https://power-logic-solution.github.io`) y agrégala también en **Redirect URLs**,
   junto con `https://power-logic-solution.github.io/cotizaciones/` (para "¿Olvidaste tu contraseña?").
6. **Project Settings → API**: copia **Project URL** y la clave **anon / publishable**
   (nunca la `service_role` / `secret`) y ponlas en `cotizaciones/config.js`.
