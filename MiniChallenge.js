// hello-library.js

// ------------------------------
// 1. ข้อมูลพื้นฐาน
// ------------------------------
const libraryName = "KKU Library (Khon Kaen University)";

const books = [
  "Clean Code",
  "Node.js in Action",
  "Database System Concepts",
  "The Pragmatic Programmer",
];

// ------------------------------
// 2. แสดงข้อมูลทั่วไป
// ------------------------------
console.log("สวัสดีจาก", libraryName);
console.log("วันนี้มีหนังสือในระบบ", books.length, "เล่ม");
console.log("--- รายการหนังสือทั้งหมด ---");

books.forEach((book, index) => {
  console.log(index + 1 + ". " + book);
});

// ------------------------------
// Mini Challenge 1
// ฟังก์ชันแสดงสถานะของห้องสมุด
// ------------------------------
function printLibraryStatus(books) {
  if (books.length === 0) {
    console.log("ยังไม่มีหนังสือในระบบ");
  } else {
    console.log("มีหนังสือทั้งหมด", books.length, "เล่ม");

    if (books.length > 3) {
      console.log("หนังสือเยอะมาก! เลือกอ่านได้เลย");
    }
  }
}

printLibraryStatus(books);

// ------------------------------
// Mini Challenge 2
// ฟังก์ชันเช็คว่ามีหนังสือหรือไม่
// ------------------------------
function hasBook(books, title) {
  return books.includes(title);
}

// ทดลองใช้งาน
console.log("มีหนังสือ Clean Code ไหม:", hasBook(books, "Clean Code"));
console.log("มีหนังสือ Java 101 ไหม:", hasBook(books, "Java 101"));

// ------------------------------
// Mini Challenge 3
// เช็คว่าหอสมุดเปิดอยู่ไหม
// ------------------------------
const openHour = 8;   // หอสมุดเปิด 08:00
const closeHour = 18; // หอสมุดปิด 18:00

const currentHour = new Date().getHours();

if (currentHour >= openHour && currentHour < closeHour) {
  console.log("ตอนนี้หอสมุดเปิดอยู่ 📚");
} else {
  console.log("ตอนนี้หอสมุดปิดแล้ว ⛔");
}