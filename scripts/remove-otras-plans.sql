-- Quita las plantillas "Otras" (sin tipo de plan asignado) del listado del profe.
-- "Otras" = plan.frequency NULL o distinto de 2dias/3dias/pase_libre.
-- Local (25-oct seed): Fuerza PPL, Volumen Upper/Lower, Iniciación Full Body,
-- Hipertrofia 5 días, Funcional + Cardio. Las 6 reales (Mujeres/Hombres × 2/3/5)
-- tienen frequency y NO se tocan.
-- plan_day → plan y plan_exercise → plan_day borran en CASCADE; plan_assignment
-- es NO ACTION, así que limpiamos primero cualquier asignación a esas plantillas.
-- Correr en el SQL editor de Supabase (PROD).

BEGIN;

DELETE FROM plan_assignment
WHERE plan_id IN (
  SELECT id FROM plan
  WHERE frequency IS NULL OR frequency NOT IN ('2dias', '3dias', 'pase_libre')
);

DELETE FROM plan
WHERE frequency IS NULL OR frequency NOT IN ('2dias', '3dias', 'pase_libre')
RETURNING name;

COMMIT;
