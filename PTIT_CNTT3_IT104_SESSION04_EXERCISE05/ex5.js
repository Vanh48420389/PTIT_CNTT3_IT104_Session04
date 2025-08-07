var printEmployeeDetails = function (employee) {
    console.log("Nhan vien: ".concat(employee.name, "( ").concat(employee.age, " tuoi), Ma nhan vien : ").concat(employee.employeeId, ", Phong: ").concat(employee.position));
};
printEmployeeDetails({
    name: "John",
    age: 30,
    employeeId: "12345",
    position: "Manager"
});
