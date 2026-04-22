# Project Summary

## สิ่งที่แก้ไขไปแล้ว

โปรเจ็กต์นี้ถูกปรับให้เป็นหน้า Portfolio แบบหน้าเดียวตาม req โดยใช้ `MyPage` เป็นหน้าหลัก และมีส่วน `About`, `Capabilities` และ `Experience` อยู่ในหน้าเดียว พร้อมเมนูด้านบนที่กดแล้วเลื่อนไปยัง section ที่เกี่ยวข้องได้

มีการเพิ่มและใช้งานสิ่งต่อไปนี้แล้ว

- ใช้ฟอนต์ `Prompt` สำหรับข้อความทั่วไป
- ใช้ฟอนต์ `Bebas Neue` สำหรับหัวข้อภาษาอังกฤษขนาดใหญ่
- เพิ่มแพ็กเกจ `react-icons` และใช้ไอคอนในปุ่มและ social links
- ใช้รูปภาพ 2 รูปที่ต่างกันจาก `src/assets/012.png` และ `src/assets/011.png`
- ปรับ layout และ style ให้ใกล้กับภาพตัวอย่างมากขึ้น
- แก้ script รัน dev server จาก port ที่ไม่เหมาะสมให้เป็น `5173`

## ไฟล์สำคัญที่ใช้แก้ต่อ

### 1. ข้อมูลส่วนตัวและข้อความทั้งหมด

ไฟล์: [src/data/profile.js](/Users/dechabi/reactprojectsau/react-profile-app/src/data/profile.js)

ให้แก้ที่ไฟล์นี้เมื่อคุณต้องการเปลี่ยน

- ชื่อที่แสดงบนหน้า
- ข้อความแนะนำตัว
- ข้อความใน About
- รายการความสามารถ
- รายการประสบการณ์
- ลิงก์ LinkedIn / GitHub
- อีเมลสำหรับปุ่ม `Contact Me`
- ลิงก์ไฟล์ Resume
- รูปภาพ 2 รูป

ถ้าจะเปลี่ยนเป็นรูปของตัวเอง ให้เอารูปใหม่ไปไว้ใน `src/assets/` แล้วแก้ import ด้านบนของไฟล์ `src/data/profile.js`

### 2. โครงสร้างหน้าแรก

ไฟล์: [src/view/MyPage.jsx](/Users/dechabi/reactprojectsau/react-profile-app/src/view/MyPage.jsx)

ไฟล์นี้ควบคุม

- navbar
- hero section
- footer
- การเรียกใช้ section ต่างๆ

ถ้าจะเพิ่ม section ใหม่ เช่น `Projects` หรือ `Contact` ให้เพิ่มที่ไฟล์นี้ได้เลย

หมายเหตุ:

- [src/view/Home.jsx](/Users/dechabi/reactprojectsau/react-profile-app/src/view/Home.jsx) ถูกเก็บไว้เป็นตัวส่งต่อไป `MyPage` เพื่อให้โครงสร้างเดิมในโปรเจ็กต์ยังใช้งานต่อได้

### 3. แต่ละ section ของหน้า

ไฟล์:

- [src/view/About.jsx](/Users/dechabi/reactprojectsau/react-profile-app/src/view/About.jsx)
- [src/view/Capabilities.jsx](/Users/dechabi/reactprojectsau/react-profile-app/src/view/Capabilities.jsx)
- [src/view/Experience.jsx](/Users/dechabi/reactprojectsau/react-profile-app/src/view/Experience.jsx)

ใช้แก้โครงสร้างเฉพาะ section นั้นๆ เช่น จะเพิ่มปุ่ม ปรับตำแหน่ง หรือเปลี่ยนรูปแบบการแสดงผล

### 4. งานตกแต่งหน้าเว็บ

ไฟล์:

- [src/App.css](/Users/dechabi/reactprojectsau/react-profile-app/src/App.css)
- [src/index.css](/Users/dechabi/reactprojectsau/react-profile-app/src/index.css)

ใช้แก้

- สี
- spacing
- responsive layout
- font class
- ปุ่ม
- card / image / pill styles

## วิธีรันโปรเจ็กต์

1. ติดตั้ง dependency

```bash
npm install
```

2. รันโหมดพัฒนา

```bash
npm run dev
```

3. เปิดเบราว์เซอร์ที่

```text
http://localhost:5173
```

4. ถ้าต้องการ build production

```bash
npm run build
```

5. ถ้าต้องการ preview ไฟล์ build

```bash
npm run preview
```

## ถ้าจะทำต่อเอง แนะนำลำดับนี้

1. ไปที่ `src/data/profile.js` แล้วเปลี่ยนข้อมูลส่วนตัวให้เป็นของจริงก่อน
2. เปลี่ยนลิงก์ `mailto`, `LinkedIn`, `GitHub`, และ `resumeHref`
3. เปลี่ยนรูปใน `src/assets/` ให้เป็นรูปของตัวเอง 2 รูป
4. ถ้าต้องการปรับหน้าตาเพิ่ม ให้แก้ `src/App.css`
5. ถ้าต้องการเพิ่ม section ใหม่ ให้ทำ component ใหม่ใน `src/view/` แล้ว import เข้า `src/view/MyPage.jsx`
