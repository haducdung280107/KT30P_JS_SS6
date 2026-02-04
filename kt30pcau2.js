let digits = [100, 200, 300, 400];
let sum = 0;
for (const i of digits) {
    console.log(i);
}
for (let i in digits) {
    console.log(i)
}
for (let i = 0; i < digits.length; i = i + 2) {
    sum += digits[i];
    console.log("tổng các phần tử tính tổng mảng",sum);
}