USE bd_estudiantes;

INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES
('20260001', 'Ana Lucía', 'Torres Ramírez', 'ana.torres@utxyz.edu.pe', 'Ingeniería de Sistemas'),
('20260002', 'Luis Fernando', 'Quispe Mendoza', 'luis.quispe@utxyz.edu.pe', 'Ingeniería Industrial'),
('20260003', 'María José', 'Vargas Flores', 'maria.vargas@utxyz.edu.pe', 'Administración de Empresas'),
('20260004', 'Diego Alonso', 'Rojas Castillo', 'diego.rojas@utxyz.edu.pe', 'Ingeniería Civil'),
('20260005', 'Valeria', 'Huamán Salazar', 'valeria.huaman@utxyz.edu.pe', 'Contabilidad')
ON DUPLICATE KEY UPDATE codigo = codigo;
