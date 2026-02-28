// hello-library.js

// --- 1. การประกาศตัวแปรและเก็บข้อมูล ---

// ใช้ const เพื่อสร้าง "กล่อง" เก็บข้อมูลที่ค่าจะไม่เปลี่ยน
// libraryName คือชื่อกล่อง ในที่นี้เก็บข้อความ (String)
const libraryName = "KKU Library (Khon Kaen University)";

// books คือกล่องที่เก็บ "รายการ" ของข้อมูล (Array)
// ในที่นี้คือรายการชื่อหนังสือ
const books = [
  "Clean Code",
  "Node.js in Action",
  "Database System Concepts",
  "The Pragmatic Programmer",
];

// --- 2. การแสดงผลลัพธ์ออกทางหน้าจอ ---

// console.log() คือคำสั่ง "พิมพ์" ข้อความออกไปที่ Terminal
// เราสามารถส่งข้อมูลไปได้หลายชิ้น โดยคั่นด้วยลูกน้ำ (,)
console.log("สวัสดีจาก", libraryName);

// .length คือการ "นับจำนวน" ไอเท็มใน Array
// books.length จะได้ผลลัพธ์เป็น 4
console.log("วันนี้มีหนังสือในระบบ", books.length, "เล่ม");
console.log("--- รายการหนังสือทั้งหมด ---");

// --- 3. การวนลูปเพื่อแสดงผลทุกรายการ ---

// .forEach() คือคำสั่ง "ทำซ้ำกับทุกไอเท็ม" ใน Array
// มันจะหยิบหนังสือมาทีละเล่ม (book) พร้อมกับลำดับของมัน (index)
books.forEach((book, index) => {
  // index เริ่มจาก 0 เราจึง +1 เพื่อให้คนอ่านเข้าใจง่าย (เริ่มนับจาก 1)
  // จากนั้นนำมาต่อกัน (Concatenate) เพื่อสร้างข้อความที่สมบูรณ์
  console.log(index + 1 + ". " + book);
});