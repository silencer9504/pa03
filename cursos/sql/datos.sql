USE bd_cursos;

INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES
('SIS101', 'Programación I', 4, 'Aurelio Lévano'),
('MAT201', 'Cálculo Diferencial', 4, 'Nélida Araníbar'),
('SIS202', 'Base de Datos', 4, 'Teófilo Chumpitaz'),
('ADM101', 'Fundamentos de Administración', 3, 'Zulema Ccahuana'),
('COM101', 'Comunicación Académica', 3, 'Eloísa Sullca')
ON DUPLICATE KEY UPDATE codigo = codigo;
