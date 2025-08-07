interface Person {
    name: string;
    age: number;
}   
interface Employee{
    employeeId: string;
    position: string;
}

type EmployeeDetails = Person & Employee;


const printEmployeeDetails = (employee: EmployeeDetails) => {
    console.log(`Nhan vien: ${employee.name}( ${employee.age} tuoi), Ma nhan vien : ${employee.employeeId}, Phong: ${employee.position}`);
}
printEmployeeDetails({
    name: "John",
    age: 30,
    employeeId: "12345",
    position: "Manager"
});