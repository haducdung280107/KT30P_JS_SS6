let Students = "Quý, Nam, Lan, Hùng, Nam";
let StudentsArray = Students.split(", ");
console.log("Mảng sau khi chuyển chuỗi sang mảng là");
console.log(StudentsArray);
let Reverse = StudentsArray.reverse();
console.log("Mảng sau khi đảo ngược là");
console.log(Reverse);
if (StudentsArray.indexOf("Lan") === -1) {
    console.log("Tên Lan không tồn tại trong mảng");
} else {
    console.log("Tên Lan tồn tại trong mảng");
}
let Search = StudentsArray.indexOf("Nam");
console.log(`vị trí (index) đầu tiên của tên "Nam" trong mảng sau khi đảo ngược: ${Search}`);
