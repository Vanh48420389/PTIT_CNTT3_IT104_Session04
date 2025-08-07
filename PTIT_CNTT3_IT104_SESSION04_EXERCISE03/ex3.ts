

interface Student {
    name: string;
    age: number;
    email: string;
}
let studentsArray: Student = {
    name: "Nguyen Van A",
    age: 20,
    email: "nguyenvana@gmail.com"

}

console.log(`Tên tôi là ${studentsArray.name}, tôi ${studentsArray.age} tuổi và email của tôi là ${studentsArray.email}.`);