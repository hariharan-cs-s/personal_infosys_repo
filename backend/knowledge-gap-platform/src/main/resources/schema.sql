CREATE DATABASE IF NOT EXISTS knowledge_gap_platform;
USE knowledge_gap_platform;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS competency;
DROP TABLE IF EXISTS employee_skill;
DROP TABLE IF EXISTS knowledge_gap;
DROP TABLE IF EXISTS employee;
DROP TABLE IF EXISTS department;
DROP TABLE IF EXISTS role;
DROP TABLE IF EXISTS skill;

CREATE TABLE role (
  id BIGINT NOT NULL AUTO_INCREMENT,
  description VARCHAR(255) DEFAULT NULL,
  role_name VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO role (id, description, role_name) VALUES
(1,'Regular Employee','EMPLOYEE'),
(2,'Human Resources','HR'),
(3,'Team Manager','MANAGER'),
(4,'Auto-created role for signup','ADMIN');

CREATE TABLE skill (
  id BIGINT NOT NULL AUTO_INCREMENT,
  category VARCHAR(255) DEFAULT NULL,
  description VARCHAR(255) DEFAULT NULL,
  skill_name VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO skill (id, category, description, skill_name) VALUES
(1,'Backend Development','Backend Development','Core Java Programming'),
(3,'Backend Development','Spring Boot Framework','Spring Boot Development'),
(4,'Database','Database Query Language','SQL Database'),
(5,'Version Control','Git Version Control','Git / Version Control'),
(6,'Frontend Development','React JS','React Development'),
(7,'Frontend Development','JavaScript Programming','JavaScript Programming'),
(8,'Frontend Development','HTML5','HTML5'),
(9,'Frontend Development','CSS3','CSS3'),
(10,'Programming','Python Programming','Python Programming'),
(11,'Analytics','Power BI Dashboard','Power BI Reporting'),
(12,'Analytics','Microsoft Excel','Microsoft Excel'),
(15,'Database','SQL Query Language','SQL Queries');

CREATE TABLE department (
  id BIGINT NOT NULL AUTO_INCREMENT,
  department_name VARCHAR(255) DEFAULT NULL,
  description VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO department (id, department_name, description) VALUES
(1,'Engineering','Software Development and Engineering Department'),
(2,'IT','Information Technology Department'),
(3,'HR','Human Resources Department');

CREATE TABLE employee (
  id BIGINT NOT NULL AUTO_INCREMENT,
  designation VARCHAR(255) DEFAULT NULL,
  email VARCHAR(255) DEFAULT NULL,
  employee_id VARCHAR(255) DEFAULT NULL,
  first_name VARCHAR(255) DEFAULT NULL,
  last_name VARCHAR(255) DEFAULT NULL,
  password VARCHAR(255) DEFAULT NULL,
  department_id BIGINT DEFAULT NULL,
  role_id BIGINT DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_employee_department (department_id),
  KEY idx_employee_role (role_id),
  CONSTRAINT fk_employee_role FOREIGN KEY (role_id) REFERENCES role (id),
  CONSTRAINT fk_employee_department FOREIGN KEY (department_id) REFERENCES department (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO employee
(id, designation, email, employee_id, first_name, last_name, password, department_id, role_id) VALUES
(2,'Software Engineer','krishna@gmail.com','EMP001','Krishna','Priya','$2a$10$ZwRZ8yj1wnLkd1L5HmudEezqJwDKkVrG/25rxMJmTelXN93QuZD5W',1,1),
(3,'Java Developer','rahul.sharma@example.com','EMP004','Rahul','Sharma','$2a$10$c1Y2kCiX.6Y3YfuBZHcj8uGxSLhqVlZgcOqhy/PApEh88ED4/TjVe',1,1),
(7,'Developer','sowmya@gmail.com','E104','Sowmya','Devi','$2a$10$yMBk1g3EDXvA6poMYVt.Hud7MaIWPoS8kCpYYbhiCv1KtmS.LEXWu',1,1),
(31,'Admin','joe@gmail.com','Emp009','Joe','Baiden','$2a$10$PrObUhwcl7AOst/2uQ1hZuhxeNLkasd5EVzXtG2sdsnnkFYSVViGa',NULL,4),
(32,'Data Analyst','tarun@gmail.com','Emp786','Tarun','Kumar','$2a$10$db3FCdT1ELPpNcEyrjU6fOFiC2VxQJy6FZEGT7vypus51lLPAsvDK',NULL,1),
(33,'HR Executive','vys@gmail.com','E005','Vyshnavi','sharma','$2a$10$gqLE/i19KOZTva9WGZumCrppQbRcmo8FL3uFo40zjwk3uBp83cy',NULL,2),
(34,'Developer','gap.tester@example.com','E999','Gap','Tester','$2a$10$6bvWaGtmYaDKknCSD1x2DeXTNBr1k.HBGqVaPXYhdhyzL0PT.sIp.',NULL,1),
(35,'Java Developer','jyothi@gmail.com','Emp002','Lakshmi','Jyothi','$2a$10$iD/PvgAzCOWz/WCOYqsX4.YtRjmGBDX99OqyLYUlDV/1Kh.UO4vxe',NULL,1);

CREATE TABLE competency (
  id BIGINT NOT NULL AUTO_INCREMENT,
  required_level INT DEFAULT NULL,
  role_id BIGINT DEFAULT NULL,
  skill_id BIGINT DEFAULT NULL,
  description VARCHAR(255) DEFAULT NULL,
  designation VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_competency_role (role_id),
  KEY idx_competency_skill (skill_id),
  CONSTRAINT fk_competency_role FOREIGN KEY (role_id) REFERENCES role (id),
  CONSTRAINT fk_competency_skill FOREIGN KEY (skill_id) REFERENCES skill (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO competency
(id, required_level, role_id, skill_id, description, designation) VALUES
(1,5,NULL,1,'Core Java','Software Engineer'),
(2,4,NULL,3,'Spring Boot Development','Software Engineer'),
(3,4,NULL,4,'Database Management','Software Engineer'),
(4,3,NULL,5,'Version Control using Git','Software Engineer'),
(5,5,NULL,6,'React Development','Frontend Developer'),
(6,5,NULL,7,'JavaScript Programming','Frontend Developer'),
(7,5,NULL,10,'Python Programming','Data Analyst'),
(8,5,NULL,4,'SQL Queries','Data Analyst'),
(9,4,NULL,11,'Power BI Reporting','Data Analyst'),
(10,4,NULL,8,'HTML5','Frontend Developer'),
(11,4,NULL,9,'CSS3','Frontend Developer'),
(12,3,NULL,12,'Microsoft Excel','Data Analyst'),
(13,5,NULL,1,'Core Java Programming','Java Developer'),
(14,5,NULL,3,'Spring Boot Development','Java Developer'),
(15,4,NULL,4,'SQL Database','Java Developer'),
(16,3,NULL,1,'','Java Developer');

CREATE TABLE employee_skill (
  id BIGINT NOT NULL AUTO_INCREMENT,
  current_level INT DEFAULT NULL,
  employee_id BIGINT DEFAULT NULL,
  skill_id BIGINT DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_employee_skill_employee (employee_id),
  KEY idx_employee_skill_skill (skill_id),
  CONSTRAINT fk_employee_skill_skill FOREIGN KEY (skill_id) REFERENCES skill (id),
  CONSTRAINT fk_employee_skill_employee FOREIGN KEY (employee_id) REFERENCES employee (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO employee_skill
(id, current_level, employee_id, skill_id) VALUES
(2,3,2,1),
(3,2,2,3),
(4,4,2,4),
(5,2,2,5),
(6,4,3,1),
(7,3,3,3),
(8,3,3,4),
(9,2,3,5),
(10,3,32,10),
(11,4,32,4),
(12,2,32,11),
(13,5,32,12),
(14,3,2,10);

CREATE TABLE knowledge_gap (
  id BIGINT NOT NULL AUTO_INCREMENT,
  current_level INT DEFAULT NULL,
  gap INT DEFAULT NULL,
  required_level INT DEFAULT NULL,
  employee_id BIGINT DEFAULT NULL,
  skill_id BIGINT DEFAULT NULL,
  generated_date DATETIME(6) DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_knowledge_gap_employee (employee_id),
  KEY idx_knowledge_gap_skill (skill_id),
  CONSTRAINT fk_knowledge_gap_skill FOREIGN KEY (skill_id) REFERENCES skill (id),
  CONSTRAINT fk_knowledge_gap_employee FOREIGN KEY (employee_id) REFERENCES employee (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO knowledge_gap
(id, current_level, gap, required_level, employee_id, skill_id, generated_date) VALUES
(14,3,2,5,2,1,NULL),
(15,2,2,4,2,3,NULL),
(16,2,1,3,2,5,NULL),
(17,3,2,5,32,10,NULL),
(18,4,1,5,32,4,NULL),
(19,2,2,4,32,11,NULL);

SET FOREIGN_KEY_CHECKS = 1;
