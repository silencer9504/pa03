CREATE DATABASE IF NOT EXISTS bd_cursos CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE bd_cursos;

CREATE TABLE IF NOT EXISTS cursos (
  id INT NOT NULL AUTO_INCREMENT,
  codigo VARCHAR(20) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  creditos SMALLINT NOT NULL,
  docente VARCHAR(150) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uq_cursos_codigo UNIQUE (codigo),
  CONSTRAINT ck_codigo CHECK (CHAR_LENGTH(TRIM(codigo)) > 0),
  CONSTRAINT ck_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) > 0),
  CONSTRAINT ck_creditos CHECK (creditos > 0),
  CONSTRAINT ck_docente CHECK (CHAR_LENGTH(TRIM(docente)) > 0)
) ENGINE=InnoDB;

DROP PROCEDURE IF EXISTS registrar_curso;
DROP PROCEDURE IF EXISTS actualizar_curso;
DROP PROCEDURE IF EXISTS eliminar_curso;

DELIMITER $$
CREATE PROCEDURE registrar_curso(IN p_codigo VARCHAR(20), IN p_nombre VARCHAR(120), IN p_creditos SMALLINT, IN p_docente VARCHAR(150))
BEGIN
  INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES (p_codigo, p_nombre, p_creditos, p_docente);
  SELECT * FROM cursos WHERE id = LAST_INSERT_ID();
END$$

CREATE PROCEDURE actualizar_curso(IN p_id INT, IN p_codigo VARCHAR(20), IN p_nombre VARCHAR(120), IN p_creditos SMALLINT, IN p_docente VARCHAR(150))
BEGIN
  UPDATE cursos SET codigo = p_codigo, nombre = p_nombre, creditos = p_creditos, docente = p_docente WHERE id = p_id;
  SELECT * FROM cursos WHERE id = p_id;
END$$

CREATE PROCEDURE eliminar_curso(IN p_id INT)
BEGIN
  DELETE FROM cursos WHERE id = p_id;
  SELECT ROW_COUNT() AS eliminados;
END$$
DELIMITER ;
