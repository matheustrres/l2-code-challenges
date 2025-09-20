CREATE TABLE DEPARTMENT (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE TITLE (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE PROFESSOR (
    id INT PRIMARY KEY,
    department_id INT,
    title_id INT,
    FOREIGN KEY (department_id) REFERENCES DEPARTMENT(id),
    FOREIGN KEY (title_id) REFERENCES TITLE(id)
);

CREATE TABLE BUILDING (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE ROOM (
    id INT PRIMARY KEY,
    building_id INT,
    FOREIGN KEY (building_id) REFERENCES BUILDING(id)
);

CREATE TABLE SUBJECT (
    id INT PRIMARY KEY,
    subject_id VARCHAR(20) NOT NULL,
    code VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE SUBJECT_PREREQUISITE (
    id INT PRIMARY KEY,
    subject_id INT,
    prerequisite_id INT,
    FOREIGN KEY (subject_id) REFERENCES SUBJECT(id),
    FOREIGN KEY (prerequisite_id) REFERENCES SUBJECT(id)
);

CREATE TABLE CLASS (
    id INT PRIMARY KEY,
    subject_id INT,
    year INT NOT NULL,
    semester VARCHAR(20) NOT NULL,
    code VARCHAR(20) NOT NULL,
    FOREIGN KEY (subject_id) REFERENCES SUBJECT(id)
);

CREATE TABLE CLASS_SCHEDULE (
    id INT PRIMARY KEY,
    class_id INT,
    room_id INT,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    FOREIGN KEY (class_id) REFERENCES CLASS(id),
    FOREIGN KEY (room_id) REFERENCES ROOM(id)
);

CREATE TABLE PROFESSOR_SUBJECT (
    professor_id INT,
    subject_id INT,
    PRIMARY KEY (professor_id, subject_id),
    FOREIGN KEY (professor_id) REFERENCES PROFESSOR(id),
    FOREIGN KEY (subject_id) REFERENCES SUBJECT(id)
);

CREATE TABLE PROFESSOR_CLASS (
    professor_id INT,
    class_id INT,
    PRIMARY KEY (professor_id, class_id),
    FOREIGN KEY (professor_id) REFERENCES PROFESSOR(id),
    FOREIGN KEY (class_id) REFERENCES CLASS(id)
);

INSERT INTO DEPARTMENT (id, name) VALUES
(1, 'Mathematics'),
(2, 'Computer Science'),
(3, 'Physics'),
(4, 'Literature');

INSERT INTO TITLE (id, name) VALUES
(1, 'Professor'),
(2, 'Associate Professor'),
(3, 'Assistant Professor'),
(4, 'Lecturer');

INSERT INTO PROFESSOR (id, department_id, title_id) VALUES
(1, 1, 1), 
(2, 2, 2), 
(3, 3, 3), 
(4, 4, 4); 

INSERT INTO BUILDING (id, name) VALUES
(1, 'Main Building'),
(2, 'Science Building'),
(3, 'Arts Building');

INSERT INTO ROOM (id, building_id) VALUES
(1, 1), 
(2, 1), 
(3, 2), 
(4, 2), 
(5, 3); 

INSERT INTO SUBJECT (id, subject_id, code, name) VALUES
(1, 'MATH101', 'M101', 'Calculus I'),
(2, 'MATH102', 'M102', 'Calculus II'),
(3, 'CS101', 'C101', 'Introduction to Programming'),
(4, 'PHY101', 'P101', 'General Physics'),
(5, 'LIT101', 'L101', 'World Literature');

INSERT INTO SUBJECT_PREREQUISITE (id, subject_id, prerequisite_id) VALUES
(1, 2, 1); 

INSERT INTO CLASS (id, subject_id, year, semester, code) VALUES
(1, 1, 2024, 'Fall', 'MATH101-001'),
(2, 1, 2024, 'Fall', 'MATH101-002'),
(3, 2, 2024, 'Spring', 'MATH102-001'),
(4, 3, 2024, 'Fall', 'CS101-001'),
(5, 4, 2024, 'Fall', 'PHY101-001'),
(6, 5, 2024, 'Fall', 'LIT101-001');

INSERT INTO CLASS_SCHEDULE (id, class_id, room_id, day_of_week, start_time, end_time) VALUES
(1, 1, 1, 1, '08:00:00', '09:30:00'), 
(2, 1, 1, 3, '08:00:00', '09:30:00'), 
(3, 2, 2, 2, '10:00:00', '11:30:00'), 
(4, 2, 2, 4, '10:00:00', '11:30:00'), 
(5, 3, 1, 1, '14:00:00', '15:30:00'), 
(6, 4, 3, 2, '09:00:00', '10:30:00'),
(7, 5, 4, 3, '11:00:00', '12:30:00'), 
(8, 6, 5, 5, '15:00:00', '16:30:00'); 

INSERT INTO PROFESSOR_SUBJECT (professor_id, subject_id) VALUES
(1, 1), 
(1, 2), 
(2, 3), 
(3, 4), 
(4, 5); 

INSERT INTO PROFESSOR_CLASS (professor_id, class_id) VALUES
(1, 1), 
(1, 2), 
(1, 3), 
(2, 4), 
(3, 5), 
(4, 6); 