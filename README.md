# Sauce Demo — E2E Automation

ทดสอบ end-to-end ของเว็บ [Sauce Demo](https://www.saucedemo.com/) ด้วย **Playwright + TypeScript** ใช้ pattern แบบ **Page Object Model (POM)**

## 🎯 Test Scenario

Login → เพิ่มสินค้า 3 ชิ้น → ตรวจตะกร้า → Checkout → ตรวจราคา → ยืนยันคำสั่งซื้อ → Logout

## 🚀 วิธีรัน Test

```bash
# ติดตั้ง
npm install
npx playwright install --with-deps chromium

# รัน test
npm test              # รันแบบ headless (ไม่เห็น browser)
npm run test:headed   # รันแบบเห็น browser
npm run test:ui       # เปิด UI mode (แนะนำตอน dev)
npm run report        # ดู HTML report
```

## 📁 โครงสร้างโปรเจค

```
src/
├── pages/   # Page Object Model (BasePage + 6 หน้า)
├── tests/   # ไฟล์ test spec
└── data/    # Users, ข้อมูลลูกค้า, สินค้า
```

## 🧱 หลักการออกแบบ

- **POM** — แยก selector ออกจาก test logic
- **BasePage** — รวม method ที่ใช้ร่วมกัน (`goto`, `expectUrl`)
- **แยก test data** — เปลี่ยน user/สินค้า โดยไม่แตะ test
- **ตรวจราคา** — เช็คว่า `subtotal = ผลรวมราคาสินค้า` และ `total = subtotal + tax`
- **`test.step()`** — ทำให้ HTML report อ่านง่าย เห็นทีละ step

## 📋 ข้อสมมติฐาน (Assumptions)

- ใช้ test account: `standard_user` / `secret_sauce`
- เลือกสินค้า 3 ชิ้นที่ราคาไม่เท่ากัน เพื่อให้ verify ราคาได้มีความหมาย
- ข้อมูลลูกค้าตอน checkout เป็น dummy data (Sauce Demo ไม่ validate)
- รันบน Chromium เป็นหลัก