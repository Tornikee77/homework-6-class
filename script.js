class Person {
  name = null;
  age = null;
  gender = null;

  constructor(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }

  introduce() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old`;
  }
}

class Student extends Person {
  grade = null;
  subjects = [];

  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
    this.subjects = [];
  }

  study(subject) {
    if (!this.subjects.includes(subject)) {
      this.subjects.push(subject);
    }
  }

  getInfo() {
    return `Student: ${this.name}, Grade: ${this.grade}`;
  }
}

class Teacher extends Person {
  subject = null;
  salary = 0;

  constructor(name, age, gender, subject, salary) {
    super(name, age, gender);
    this.subject = subject;
    this.salary = salary;
  }

  teach() {
    if (this.gender === "female") {
      return `Ms ${this.name} teaching ${this.subject}`;
    } else {
      return `Mr ${this.name} teaching ${this.subject}`;
    }
  }

  getInfo() {
    return `Teacher: ${this.name}, Subject: ${this.subject}, Salary: ${this.salary}`;
  }
}

class Classroom {
  teacher = null;
  students = [];

  constructor(teacher) {
    this.teacher = teacher;
    this.students = [];
  }

  addStudent(student) {
    this.students.push(student);
  }

  listMembers() {
    console.log(this.teacher.getInfo());
    this.students.forEach((s) => console.log(s.getInfo()));
  }

  findStudent(name) {
    return this.students.find((s) => s.name === name) || null;
  }
}

const teacher1 = new Teacher(
  "Mindia",
  25,
  "male",
  "Web-development",
  10000000000
);
const teacher2 = new Teacher(
  "Mariami",
  25,
  "female",
  "Web-development",
  10000000000
);

const firstStudent = new Student("თორნიკე", 20, "12th");
firstStudent.study("Back-end development");

const secondStudent = new Student("საბა", 20, "12th");
secondStudent.study("Frontend development");

const classroom = new Classroom(teacher1);
classroom.addStudent(firstStudent);
classroom.addStudent(secondStudent);

classroom.listMembers();
console.log(firstStudent.introduce());
console.log(secondStudent.introduce());
console.log(teacher1.teach());
console.log(teacher2.teach());
