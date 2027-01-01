package in.strikes.CrudOperations.Services;

import in.strikes.CrudOperations.Entity.Student;
import in.strikes.CrudOperations.Repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudentService(Student studentReq) {

        Student response = studentRepository.save(studentReq);
        return response;
    }

    public List<Student> getAllStudentService() {
        List<Student> allStudents = studentRepository.findAll();

        return allStudents;
    }

    public Student getStudentByIdService(Long id) {
        Optional<Student> student = studentRepository.findById(id);
        if(student.isPresent()) {
            return student.get();
        }
        return null;
    }

    public Student updateStudentByIdService(Long id, Student studentRes) {

        Optional<Student> existStudent = studentRepository.findById(id);
        if(existStudent.isEmpty()) {
            return null;
        }

        Student oldStudent = existStudent.get();
        oldStudent.setAge(studentRes.getAge());
        oldStudent.setName(studentRes.getName());
        oldStudent.setEmail(studentRes.getEmail());
        oldStudent.setRollNo(studentRes.getRollNo());

        Student newStd = studentRepository.save(oldStudent);
        return newStd;
    }
    public String deletedStudentByIdService(Long id) {
        Optional<Student> existStudent = studentRepository.findById(id);
        if(existStudent.isEmpty()) {
            return "No Student Existed";
        }
        studentRepository.deleteById(id);
        return "student deleted";

    }
    public List<Student> getStudentByNameService(String name) {
        List<Student> fetchStudent = studentRepository.findByNameContainingIgnoreCase(name);


        return fetchStudent;
    }
}
