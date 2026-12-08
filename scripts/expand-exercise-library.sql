-- Ampliación de la biblioteca (free-exercise-db-api). Idempotente. Correr en Supabase SQL editor.
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Flexiones de brazos', 'Empuje clásico con el peso del cuerpo; pecho, hombros y tríceps.', 'chest'::muscle_group, NULL, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/push-ups.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Flexiones de brazos');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Flexiones inclinadas', 'Flexiones con las manos elevadas; versión más accesible.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/incline-push-ups.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/incline-push-ups.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Flexiones inclinadas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press inclinado con barra', 'Press en banco inclinado; enfatiza la parte alta del pecho.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/barbell-incline-bench-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/barbell-incline-bench-press.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press inclinado con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press declinado con barra', 'Press en banco declinado; trabaja la parte baja del pecho.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-decline-bench-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-decline-bench-press.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press declinado con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Pec deck (contractora)', 'Aperturas en máquina; aislamiento del pectoral.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-pec-deck-fly.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-pec-deck-fly.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Pec deck (contractora)');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Cruce de poleas de pie', 'Aperturas en poleas; tensión constante sobre el pecho.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-fly-crossover-fly.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-fly-crossover-fly.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Cruce de poleas de pie');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press de pecho en máquina', 'Press horizontal en máquina; seguro para empezar.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-lying-chest-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-lying-chest-press.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press de pecho en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Aperturas inclinadas', 'Aperturas en banco inclinado con mancuernas.', 'chest'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-fly.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-fly.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Aperturas inclinadas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo con mancuernas', 'Remo inclinado con mancuernas; dorsal y espalda media.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-bent-over-row.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-bent-over-row.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo inclinado con mancuernas', 'Remo apoyado en banco inclinado; aísla la espalda.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-row.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-row.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo inclinado con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Jalón agarre cerrado', 'Jalón al pecho con agarre cerrado; foco en dorsales.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/cable-close-grip-front-lat-pulldown.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/cable-close-grip-front-lat-pulldown.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Jalón agarre cerrado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Pullover en polea', 'Jalón con brazos extendidos; aísla el dorsal ancho.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-straight-arm-pulldown.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-straight-arm-pulldown.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Pullover en polea');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo en T (T-bar)', 'Remo en barra T; mucho grosor en la espalda media.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-t-bar-row.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-t-bar-row.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo en T (T-bar)');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo en polea agarre ancho', 'Remo sentado en polea con agarre ancho.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-seated-row-wide-grip.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-seated-row-wide-grip.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo en polea agarre ancho');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Dominadas supinas', 'Dominadas con agarre supino cerrado; dorsal y bíceps.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/close-grip-chin-up.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/close-grip-chin-up.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Dominadas supinas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Encogimientos con barra', 'Encogimientos de hombros; desarrollan los trapecios.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-shrug.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-shrug.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Encogimientos con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Encogimientos con mancuernas', 'Encogimientos con mancuernas; trapecios.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-shrug.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-shrug.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Encogimientos con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Hiperextensiones lumbares', 'Extensiones en banco a 45°; zona lumbar y glúteos.', 'back'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/45-degree-hyperextension.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/45-degree-hyperextension.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Hiperextensiones lumbares');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press de hombros con mancuernas sentado', 'Press de hombros sentado; deltoides completo.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-bench-seated-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-bench-seated-press.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press de hombros con mancuernas sentado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press de hombros en Smith', 'Press de hombros guiado en multipower.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/smith-seated-shoulder-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/smith-seated-shoulder-press.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press de hombros en Smith');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo al mentón con mancuernas', 'Remo vertical; deltoides lateral y trapecio.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-upright-row.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-upright-row.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo al mentón con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevaciones laterales en polea', 'Elevaciones laterales en polea; tensión constante.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/cable-lateral-raise.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/cable-lateral-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevaciones laterales en polea');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevaciones laterales sentado', 'Elevaciones laterales sentado; aíslan el deltoide lateral.', 'shoulders'::muscle_group, NULL, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-lateral-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevaciones laterales sentado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Pájaros en máquina', 'Aperturas posteriores en máquina; deltoide posterior.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-seated-reverse-fly.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-seated-reverse-fly.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Pájaros en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevaciones frontales con barra', 'Elevaciones frontales con barra; deltoide anterior.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-front-raise.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-front-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevaciones frontales con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Remo posterior con mancuernas', 'Remo alto para deltoides posteriores.', 'shoulders'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-rear-delt-row.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-rear-delt-row.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Remo posterior con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl de bíceps con mancuernas', 'Curl básico de bíceps con mancuernas.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-biceps-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-biceps-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl de bíceps con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl con barra Z', 'Curl con barra Z; más cómodo para las muñecas.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/ez-barbell-biceps-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/ez-barbell-biceps-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl con barra Z');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl inclinado con mancuernas', 'Curl en banco inclinado; estira el bíceps.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl inclinado con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl predicador en máquina', 'Curl predicador; aísla el bíceps.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-preacher-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-preacher-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl predicador en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl en polea a una mano', 'Curl unilateral en polea; tensión continua.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl en polea a una mano');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Fondos en banco', 'Fondos de tríceps apoyado en banco.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/bench-dips.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/bench-dips.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Fondos en banco');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Extensión de tríceps sobre la cabeza en polea', 'Extensión por encima de la cabeza; cabeza larga del tríceps.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-rope-high-pulley-overhead-triceps-extension.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-rope-high-pulley-overhead-triceps-extension.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Extensión de tríceps sobre la cabeza en polea');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Extensión de tríceps con mancuerna', 'Extensión unilateral sobre la cabeza.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-one-arm-triceps-extension.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-one-arm-triceps-extension.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Extensión de tríceps con mancuerna');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Press cerrado para tríceps', 'Press de banca con agarre cerrado; foco en tríceps.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/barbell-close-grip-bench-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/barbell-close-grip-bench-press.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Press cerrado para tríceps');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Patada de tríceps', 'Patada de tríceps con mancuerna.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-kickback.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-kickback.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Patada de tríceps');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl martillo inclinado', 'Curl martillo en banco inclinado; braquial y antebrazo.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-incline-hammer-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-incline-hammer-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl martillo inclinado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Extensión de tríceps en polea con soga', 'Empuje de tríceps en polea con soga.', 'arms'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-pushdown-rope-attachment.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-pushdown-rope-attachment.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Extensión de tríceps en polea con soga');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Sentadilla frontal con barra', 'Sentadilla con la barra adelante; mucho cuádriceps.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/barbell-front-chest-squat.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/barbell-front-chest-squat.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Sentadilla frontal con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Sentadilla sumo con mancuerna', 'Sentadilla con piernas abiertas; glúteos y aductores.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-bar-grip-sumo-squat.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-bar-grip-sumo-squat.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Sentadilla sumo con mancuerna');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Sentadilla con mancuernas', 'Sentadilla sosteniendo mancuernas.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-squat.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-squat.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Sentadilla con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Zancadas con barra', 'Zancadas con barra; cuádriceps y glúteos.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-lunge.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-lunge.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Zancadas con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Sentadilla a una pierna', 'Sentadilla unilateral; fuerza y equilibrio.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-single-leg-squat.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-single-leg-squat.mp4', 'advanced'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Sentadilla a una pierna');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Peso muerto con mancuernas', 'Peso muerto con mancuernas; cadena posterior.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-deadlift.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-deadlift.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Peso muerto con mancuernas');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Hack squat en máquina', 'Sentadilla guiada en máquina hack; cuádriceps.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/sled-hack-squat.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/sled-hack-squat.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Hack squat en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Curl femoral sentado', 'Curl de isquios sentado en máquina.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-leg-curl.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-leg-curl.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Curl femoral sentado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevación de talones de pie', 'Elevación de talones de pie; gemelos.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-standing-calf-raise.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-standing-calf-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevación de talones de pie');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevación de talones sentado', 'Elevación de talones sentado; sóleo.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-calf-raise.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-calf-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevación de talones sentado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Abductores en máquina', 'Apertura de piernas en máquina; glúteo medio.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-seated-hip-abduction.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-seated-hip-abduction.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Abductores en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Aductores en máquina', 'Cierre de piernas en máquina; aductores.', 'legs'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-hip-adduction.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-hip-adduction.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Aductores en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Abdominales sit-up', 'Abdominal completo desde el piso.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sit-up.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sit-up.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Abdominales sit-up');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Crunch invertido', 'Llevás las rodillas al pecho; abdomen bajo.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/reverse-crunch-female.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/reverse-crunch-female.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Crunch invertido');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elevación de piernas en el piso', 'Elevación de piernas acostado; abdomen bajo.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lying-floor-leg-raise.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lying-floor-leg-raise.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elevación de piernas en el piso');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Plancha lateral', 'Isometría de costado; oblicuos y estabilidad.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/side-bridge-side-plank.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/side-bridge-side-plank.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Plancha lateral');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Inclinación lateral con mancuerna', 'Flexión lateral con mancuerna; oblicuos.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-side-bend.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-side-bend.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Inclinación lateral con mancuerna');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Crunch en polea arrodillado', 'Crunch en polea de rodillas; con carga.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-kneeling-crunch.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-kneeling-crunch.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Crunch en polea arrodillado');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'V-ups', 'Subís tronco y piernas a la vez formando una V.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/v-up.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/v-up.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'V-ups');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Crunch bicicleta', 'Crunch con giro tipo bicicleta; oblicuos.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/45-degree-bycicle-twisting-crunch-1.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/45-degree-bycicle-twisting-crunch-1.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Crunch bicicleta');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Crunch en máquina', 'Crunch sentado en máquina; con carga.', 'core'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/lever-seated-crunch-1.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/lever-seated-crunch-1.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Crunch en máquina');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Trote / Running', 'Carrera continua; resistencia cardiovascular.', 'cardio'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/running.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/running.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Trote / Running');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Bicicleta fija', 'Pedaleo en bici fija; bajo impacto.', 'cardio'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stationary-bike.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stationary-bike.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Bicicleta fija');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Elíptico', 'Cardio de bajo impacto en elíptico.', 'cardio'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/elliptical.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/elliptical.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Elíptico');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Saltos de tijera', 'Jumping jacks; entrada en calor y cardio.', 'cardio'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jumping-jack.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jumping-jack.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Saltos de tijera');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Burpees', 'Flexión + salto; acondicionamiento de cuerpo entero.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/burpee.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/burpee.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Burpees');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Cargada y press con barra', 'Movimiento explosivo del piso al press; todo el cuerpo.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-clean-and-press.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-clean-and-press.mp4', 'advanced'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Cargada y press con barra');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Sogas de batida', 'Ondas con sogas; potencia y resistencia.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/battling-ropes.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/battling-ropes.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Sogas de batida');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Step-up con salto', 'Subida explosiva al cajón; piernas y cardio.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jump-step-up.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jump-step-up.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Step-up con salto');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Peso muerto con pesa rusa', 'Peso muerto con kettlebell; cadena posterior.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/kettlebell-deadlift.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/kettlebell-deadlift.mp4', 'beginner'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Peso muerto con pesa rusa');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Flexión rotacional', 'Flexión con giro del tronco; pecho y core.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/rotate-push-up-female.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/rotate-push-up-female.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Flexión rotacional');
INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
SELECT 'Landmine 180', 'Giro de la barra en landmine; core y hombros.', 'full_body'::muscle_group, 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/landmine-180.jpg', 'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/landmine-180.mp4', 'intermediate'
WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = 'Landmine 180');
