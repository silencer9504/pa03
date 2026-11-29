USE bd_cursos;

INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES
('SIS101', 'Programación I', 4, 'Carlos Mendoza'),
('MAT201', 'Cálculo Diferencial', 4, 'Patricia Gutiérrez'),
('SIS202', 'Base de Datos', 4, 'Jorge Salinas'),
('ADM101', 'Fundamentos de Administración', 3, 'Rosa Paredes'),
('COM101', 'Comunicación Académica', 3, 'Elena Vásquez')
ON DUPLICATE KEY UPDATE codigo = codigo;
