DROP DATABASE IF EXISTS StudentManagementDB;
CREATE DATABASE StudentManagementDB;
USE StudentManagementDB;

CREATE TABLE Students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    date_of_birth DATE
);

CREATE TABLE Courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    credits INT NOT NULL
);

CREATE TABLE Enrollments (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    course_id INT,
    enrollment_date DATE,
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Courses(course_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

INSERT INTO Students (first_name, last_name, email, date_of_birth) VALUES
('John', 'Smith', 'john.smith@email.com', '2002-05-10'),
('Emma', 'Johnson', 'emma.johnson@email.com', '2001-08-15'),
('Michael', 'Brown', 'michael.brown@email.com', '2003-02-20');


