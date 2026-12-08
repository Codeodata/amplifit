-- Alumnos de ejemplo (solo para ver): 2 de "3 días" y 2 de "pase libre".
-- Todos usan id/email con prefijo demo- para poder quitarlos fácil.
--
-- Para AGREGAR:  docker exec -i gym-fitness-db psql -U postgres -d gym_fitness < scripts/demo-view-students.sql
-- Para QUITAR:   ver scripts/demo-view-cleanup.sql

INSERT INTO "user" (id, name, email, gender, membership_type, approved, active, role, email_verified, created_at, updated_at) VALUES
  ('demo-martina', 'Martina Gómez',     'martina@demo.view', 'chica', '3dias',      true, true, 'client', false, now(), now()),
  ('demo-mateo',   'Mateo Ruiz',        'mateo@demo.view',   'chico', '3dias',      true, true, 'client', false, now(), now()),
  ('demo-lucia',   'Lucía Fernández',   'lucia@demo.view',   'chica', 'pase_libre', true, true, 'client', false, now(), now()),
  ('demo-thiago',  'Thiago López',      'thiago@demo.view',  'chico', 'pase_libre', true, true, 'client', false, now(), now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO client_day_block (id, client_id, day_of_week, plan_day_id, order_index, created_at) VALUES
  -- Martina · Mujeres · 3 días (Lun / Mié / Vie)
  (gen_random_uuid(), 'demo-martina', 1, '7332dd67-2393-4b5c-a18e-e4c015fdb105', 0, now()),
  (gen_random_uuid(), 'demo-martina', 3, '3e003422-776a-45b6-910b-22825d92d8f5', 0, now()),
  (gen_random_uuid(), 'demo-martina', 5, '9359bd60-4e39-46c1-94ec-2d784a1018a7', 0, now()),
  -- Mateo · Hombres · 3 días (Lun / Mié / Vie)
  (gen_random_uuid(), 'demo-mateo', 1, '1ef2f77b-e83f-4e92-b773-ca4703be7aff', 0, now()),
  (gen_random_uuid(), 'demo-mateo', 3, '2b338b6d-ebd9-466a-9ff4-c77d8d761695', 0, now()),
  (gen_random_uuid(), 'demo-mateo', 5, 'f456e41b-dc6a-40c4-beb0-520af8e60077', 0, now()),
  -- Lucía · Mujeres · 5 días / pase libre (Lun a Vie)
  (gen_random_uuid(), 'demo-lucia', 1, '4e4845a7-b0e7-457e-93c4-cb048ff07f31', 0, now()),
  (gen_random_uuid(), 'demo-lucia', 2, '9a80d6a9-3958-4c24-b477-ce2039c91f5f', 0, now()),
  (gen_random_uuid(), 'demo-lucia', 3, '09815c3e-a47c-41c5-8db8-1b56ee5c45c0', 0, now()),
  (gen_random_uuid(), 'demo-lucia', 4, '2b38f5e7-3282-4be0-bd2d-be1ea206bd31', 0, now()),
  (gen_random_uuid(), 'demo-lucia', 5, 'f3d73e29-71ea-4f31-ae46-dd92f7ccf9fd', 0, now()),
  -- Thiago · Hombres · 5 días / pase libre (Lun a Vie)
  (gen_random_uuid(), 'demo-thiago', 1, 'af14a7ef-ae46-4cbf-b661-ec8229f5457b', 0, now()),
  (gen_random_uuid(), 'demo-thiago', 2, '90c33431-dfc7-4cab-80ef-a7bfc2cd8863', 0, now()),
  (gen_random_uuid(), 'demo-thiago', 3, 'f79ae197-2db0-4f5e-938d-ee3958696988', 0, now()),
  (gen_random_uuid(), 'demo-thiago', 4, '02cd0d7d-cd72-4ad3-b431-0131991d495a', 0, now()),
  (gen_random_uuid(), 'demo-thiago', 5, 'c2e88d43-d3c9-4247-ab19-e93a594d7792', 0, now());
