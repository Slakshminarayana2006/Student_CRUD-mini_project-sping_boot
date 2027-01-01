package in.strikes.CrudOperations.Controller;


import in.strikes.CrudOperations.Entity.Student;
import in.strikes.CrudOperations.Error.Error;
import in.strikes.CrudOperations.Services.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "https://frontend-psi-one-a6tkaob97o.vercel.app")
@RestController
@RequestMapping("/api/student")
public class StudentController {

    private StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        if(student == null) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new Error("student not found", false));
        }

        Student createdStudent = studentService.createStudentService(student);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdStudent);
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<Student>> getAllStudent() {

        List<Student> fetchedStudents = studentService.getAllStudentService();

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(fetchedStudents);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {

        if(id == null) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new Error("Id not found", false));
        }

        Student fetchedStudent = studentService.getStudentByIdService(id);

        if (fetchedStudent == null) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new Error("Student not found", false));
        }

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(fetchedStudent);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateStudentById(@PathVariable Long id, @RequestBody Student studenRes) {

        if(id == null) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new Error("Id not found", false));
        }

        Student editedStudent = studentService.updateStudentByIdService(id, studenRes);
        if (editedStudent == null) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new Error("Student not found", false));
        }

        return ResponseEntity
                .status(200)
                .body(editedStudent);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletedStudentById(@PathVariable Long id) {

        if(id == null) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new Error("Id not found", false));
        }

        String message = studentService.deletedStudentByIdService(id);

        if (message.equals("No Student Existed")) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new Error(message, false));
        }
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(message);
    }

    @GetMapping("/get-by-name")
    public ResponseEntity<?> getStudentByName(@RequestParam String name) {
        List<Student> students = studentService.getStudentByNameService(name);

        return ResponseEntity.ok(students);
    }
}
