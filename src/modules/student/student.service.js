const students = [
  { id: 1, name: 'Alice Johnson', email: 'alice.johnson@example.com', grade: 'A' },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com', grade: 'B+' },
  { id: 3, name: 'Charlie Brown', email: 'charlie.brown@example.com', grade: 'A-' },
  { id: 4, name: 'Sakshi', email: 'charlie.brown@example.com', grade: 'A-' },
];

export const getAllStudents = () => students;

export const getStudentById = (id) => students.find((student) => student.id === id) ?? null;
