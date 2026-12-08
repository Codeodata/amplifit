-- Quita los alumnos de ejemplo creados por scripts/demo-view-students.sql
-- Uso: docker exec -i gym-fitness-db psql -U postgres -d gym_fitness < scripts/demo-view-cleanup.sql

DELETE FROM client_day_block WHERE client_id LIKE 'demo-%';
DELETE FROM "user" WHERE id LIKE 'demo-%';
