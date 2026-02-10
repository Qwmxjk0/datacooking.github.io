# datacooking.github.io

เว็บไซต์หลักของ `datacooking.net` บน GitHub Pages (Static Single Page)

## Current Status
- โครงเว็บเป็นหน้าเดียว (`index.html`) และใช้ anchor/hash navigation
- เมนูบนสุด: `Home`, `Services`, `Products`, `What We Do`, `How We Work`, `Contact`
- แสดงเนื้อหาแบบทีละโซนตามเมนูที่เลือก (tab-like single page)
- ธีมปัจจุบัน: `GitHub x Cyberpunk` (dark + neon overlay)
- โซน Home ใช้ `tech infographic icon cluster` แบบลอย (floating) ทางฝั่งซ้าย
- เพิ่มบริการ `AI Solution` แล้วในโซน Services

## Project Structure
```text
.
├── index.html
├── css/
│   └── main.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       └── home-sample.jpg
├── AGENTS.md
└── README.md
```

## Runtime Behavior
- `js/main.js` ทำหน้าที่:
  - ควบคุม hash navigation และ active menu
  - ซ่อน/แสดง section ตามเมนูที่เลือก
  - fallback ไป `#home` ถ้า hash ไม่ถูกต้อง
  - จัดการข้อความตอบกลับของฟอร์มติดต่อแบบ client-side
- ฟอร์ม Contact ยังเป็น static flow (ยังไม่ส่งอีเมลจริงจากเว็บ)

## Content/UX Direction (Now)
- เมนูเป็น English
- เนื้อหาเป็นไทยเพื่อสื่อสารกับลูกค้าไทยโดยตรง
- โฟกัสการขายบริการ:
  - Web Application
  - Software Development
  - Mobile App
  - AI Solution
  - Data Pipeline / ETL
  - Database Solutions

## Local Preview
- ใช้ VS Code Live Server หรือ static server ใดก็ได้
- ไม่มี build step

## GitHub Pages Notes
- รองรับการ deploy แบบ static 100%
- ใช้ path แบบ relative
- ห้ามใส่ secrets/API keys ฝั่ง client

## Known Gaps / Next
- Product links ยังเป็น placeholder (`#`)
- Contact form ยังไม่ผูก provider ส่งอีเมลจริง (เช่น Formspree / backend endpoint)
- ควรเปลี่ยนไอคอน Home จาก text glyph เป็น SVG ชุดเดียวกันเพื่อความเนียนขึ้น
