# ฟังก์ชัน Merge ด้วย TypeScript

โปรเจคเป็นการพัฒนาและทดสอบฟังก์ชัน `merge` ด้วยภาษา **TypeScript**  
โดยฟังก์ชันจะรับอาเรย์จำนวนเต็ม 3 ชุดที่มีการเรียงลำดับมาแล้ว (2 ชุดเรียงจากน้อยไปมาก, 1 ชุดเรียงจากมากไปน้อย) เข้ามาทำการรวมกันให้เป็นอาเรย์เดียวที่เรียงลำดับจากน้อยไปมาก (Ascending) **โดยไม่ใช้ฟังก์ชัน `sort` ในการเรียงลำดับ**

---

## รายละเอียดฟังก์ชัน (Function Specification)

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- **Input**
  - `collection_1`: เรียงลำดับจากน้อยไปมาก (Ascending)
  - `collection_2`: เรียงลำดับจากน้อยไปมาก (Ascending)
  - `collection_3`: เรียงลำดับจากมากไปน้อย (Descending)
- **Output**
  - `Array` ผลลัพธ์ที่เรียงลำดับจากน้อยไปมาก

## โครงสร้างโปรเจกต์ (Project Structure)

```text
.
├── src/
│   └── merge.ts          # โค้ด implementation ของฟังก์ชัน merge
├── tests/
│   └── merge.test.ts     # ชุดทดสอบ (Unit Tests) ด้วยเฟรมเวิร์ก Jest
├── package.json          # ไฟล์ระบุ dependencies และสคริปต์ต่าง ๆ
├── tsconfig.json         # การตั้งค่า TypeScript Compiler
└── jest.config.js        # การตั้งค่า Jest สำหรับ Testing
```

## การติดตั้งและใช้งาน (Setup & Usage)

### ต้องมี `Node.js` และ `npm`

1. **ติดตั้ง Dependencies**  
   ```bash
   npm install
   ```

2. **การรัน Unit Test**  
   ```bash
   npm test
   ```

   หากต้องการ Build (Compile TypeScript เป็น JavaScript) ก่อนทดสอบ
   ```bash
   npm run build
   npm test
   ```

## ตัวอย่างการใช้งาน (Usage Examples)

ครอบคลุมทุกกรณีการทดสอบ:

```typescript
import { merge } from './src/merge';

// 1. กรณีทั่วไป (Basic Case)
const col1 = [1, 3, 5];
const col2 = [2, 4, 6];
const col3 = [9, 8, 7]; // Descending
console.log(merge(col1, col2, col3));
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]

// 2. กรณีมีค่าซ้ำและค่าศูนย์ (Duplicates & Zeros)
const dup1 = [0, 1, 1];
const dup2 = [0, 2];
const dup3 = [3, 2]; // Descending
console.log(merge(dup1, dup2, dup3));
// Output: [0, 0, 1, 1, 2, 2, 3]

// 3. กรณีตัวเลขติดลบ (Negative Numbers)
const neg1 = [-10, -5];
const neg2 = [-8, 0];
const neg3 = [5, -4]; // Descending [-4 is greater than -5, wait. Sorted Descending: 5, -4]
console.log(merge(neg1, neg2, neg3));
// Output: [-10, -8, -5, -4, 0, 5]

// 4. กรณีความยาวไม่เท่ากันและอาร์เรย์ว่าง (Different Lengths & Empty)
const notEqual1 = [1, 5];
const notEqual2 = []; // Empty
const notEqual3 = [10, 3]; // Descending
console.log(merge(notEqual1, notEqual2, notEqual3));
// Output: [1, 3, 5, 10]

// 5. กรณีตัวเลขขนาดใหญ่ (Large Numbers)
const large1 = [Number.MAX_SAFE_INTEGER - 2];
const large2 = [Number.MAX_SAFE_INTEGER - 1];
const large3 = [Number.MAX_SAFE_INTEGER];
console.log(merge(large1, large2, large3));
// Output: [9007199254740989, 9007199254740990, 9007199254740991]
```
