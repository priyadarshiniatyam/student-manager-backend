package com.student.backend.service;

import java.util.List;
import com.student.backend.model.Student;

public interface StudentService {

    Student saveStudent(Student student);
    List<Student> getAllStudents();
    Student updateStudent(Long id, Student student);
    void deleteStudent(Long id);
}