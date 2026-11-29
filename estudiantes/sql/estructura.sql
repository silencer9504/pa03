CREATE DATABASE IF NOT EXISTS bd_estudiantes CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE bd_estudiantes;

CREATE TABLE IF NOT EXISTS estudiantes (
  id INT NOT NULL AUTO_INCREMENT,
  codigo VARCHAR(20) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL,
  carrera VARCHAR(120) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uq_estudiantes_codigo UNIQUE (codigo),
  CONSTRAINT ck_codigo CHECK (CHAR_LENGTH(TRIM(codigo)) > 0),
  CONSTRAINT ck_nombres CHECK (CHAR_LENGTH(TRIM(nombres)) > 0),
  CONSTRAINT ck_apellidos CHECK (CHAR_LENGTH(TRIM(apellidos)) > 0),
  CONSTRAINT ck_correo CHECK (CHAR_LENGTH(TRIM(correo)) > 0),
  CONSTRAINT ck_carrera CHECK (CHAR_LENGTH(TRIM(carrera)) > 0),
  CONSTRAINT ck_correo_formato CHECK (correo LIKE '%_@_%._%')
) ENGINE=InnoDB;

DROP PROCEDURE IF EXISTS registrar_estudiante;
DROP PROCEDURE IF EXISTS actualizar_estudiante;
DROP PROCEDURE IF EXISTS eliminar_estudiante;

DELIMITER $$
CREATE PROCEDURE registrar_estudiante(IN p_codigo VARCHAR(20), IN p_nombres VARCHAR(100), IN p_apellidos VARCHAR(100), IN p_correo VARCHAR(150), IN p_carrera VARCHAR(120))
BEGIN
  INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES (p_codigo, p_nombres, p_apellidos, p_correo, p_carrera);
  SELECT * FROM estudiantes WHERE id = LAST_INSERT_ID();
END$$

CREATE PROCEDURE actualizar_estudiante(IN p_id INT, IN p_codigo VARCHAR(20), IN p_nombres VARCHAR(100), IN p_apellidos VARCHAR(100), IN p_correo VARCHAR(150), IN p_carrera VARCHAR(120))
BEGIN
  UPDATE estudiantes SET codigo = p_codigo, nombres = p_nombres, apellidos = p_apellidos, correo = p_correo, carrera = p_carrera WHERE id = p_id;
  SELECT * FROM estudiantes WHERE id = p_id;
END$$

CREATE PROCEDURE eliminar_estudiante(IN p_id INT)
BEGIN
  DELETE FROM estudiantes WHERE id = p_id;
  SELECT ROW_COUNT() AS eliminados;
END$$
DELIMITER ;
