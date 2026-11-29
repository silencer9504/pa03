USE bd_estudiantes;

INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES
('20260001', 'Itzel Nayeli', 'Ccahuana Yupanqui', 'itzel.ccahuana@utxyz.edu.pe', 'Ingeniería de Sistemas'),
('20260002', 'Elian Amaru', 'Chumpitaz Ugarte', 'elian.chumpitaz@utxyz.edu.pe', 'Ingeniería Industrial'),
('20260003', 'Zaira Aylén', 'Sullca Araníbar', 'zaira.sullca@utxyz.edu.pe', 'Administración de Empresas'),
('20260004', 'Darek Inti', 'Asto Lévano', 'darek.asto@utxyz.edu.pe', 'Ingeniería Civil'),
('20260005', 'Iria Suyay', 'Huamancaja Berrocal', 'iria.huamancaja@utxyz.edu.pe', 'Contabilidad')
ON DUPLICATE KEY UPDATE codigo = codigo;
