# AI Data Everything

แพลตฟอร์มเรียนเข้าสู่สายงาน **Data Analytics**, **Data Science** และ **Data Engineering** ตั้งแต่ศูนย์ โดยใช้ AI (Claude, ChatGPT หรือตัวอื่น) เป็นติวเตอร์ส่วนตัว

เว็บเป็น HTML, CSS และ JavaScript ล้วน ไม่ต้อง build ไม่มี backend เปิดไฟล์ `index.html` หรือเผยแพร่บน GitHub Pages ได้ทันที

## มีอะไรบ้าง

| ส่วน | รายละเอียด |
|---|---|
| หาสายที่ใช่ | แบบสอบถาม 7 ข้อ แนะนำสายที่เข้ากับความชอบและพื้นฐาน |
| เส้นทาง 3 สาย | พื้นฐานร่วม 5 โมดูล และโมดูลเฉพาะสายอีกสายละ 6 โมดูล รวม 23 โมดูล |
| ในแต่ละโมดูล | เรื่องที่เรียน, ผลลัพธ์ที่ทำได้, Prompt ให้ AI สอน, แหล่งเรียนฟรี, โปรเจกต์ Portfolio, แบบทดสอบท้ายบท |
| คลัง Prompt | ตัวสร้าง Prompt ตามสาย โมดูล ระดับ และรูปแบบ (สอน ฝึก ตรวจงาน พี่เลี้ยง สัมภาษณ์) กดเปิดใน Claude หรือ ChatGPT ได้ทันที |
| สนามฝึก | SQL (sql.js) 10 โจทย์ ตรวจคำตอบอัตโนมัติ และ Python กับ pandas (Pyodide) รันในเบราว์เซอร์ |
| โปรเจกต์ | รวมโปรเจกต์ท้ายโมดูลทั้งหมดสำหรับทำ Portfolio |
| ความคืบหน้า | เก็บในเบราว์เซอร์ ส่งออกและนำเข้าเป็นไฟล์ JSON ได้ |

## เส้นทางการเรียน

ทุกสายเริ่มจากพื้นฐานร่วมชุดเดียวกัน เรียงตามนี้

1. เรียนกับ AI ให้เป็น
2. Spreadsheet และการอ่านข้อมูล
3. SQL พื้นฐาน
4. Python สำหรับงานข้อมูล
5. สถิติที่ใช้จริงในงาน

จากนั้นแยกไปตามสาย

- **Data Analytics** เรียน SQL ขั้นกลาง, Data Cleaning และ EDA, Visualization และ Storytelling, BI Dashboard, Business Metrics กับ A/B Testing แล้วปิดด้วย Portfolio
- **Data Science** เรียนคณิตศาสตร์สำหรับ ML, scikit-learn, Feature Engineering และการวัดผล, Deep Learning, LLM กับ GenAI แล้วปิดด้วย MLOps และ Portfolio
- **Data Engineering** เรียน Linux กับ Git, Data Modeling และ Warehouse, ELT ด้วย dbt, Orchestration กับ Docker, Cloud และ Big Data แล้วปิดด้วย Streaming, Data Quality และ Portfolio

## เปิดใช้งาน

```bash
# เปิดดูบนเครื่อง (สนามฝึกต้องต่ออินเทอร์เน็ตเพื่อโหลด sql.js และ Pyodide)
python -m http.server 8000
# แล้วเปิด http://localhost:8000
```

### เผยแพร่บน GitHub Pages

1. ใน repo เปิดเมนู **Settings** แล้วเลือก **Pages**
2. ช่อง Source เลือก **Deploy from a branch** เลือก branch `main` และโฟลเดอร์ root
3. รอ 1–2 นาที เว็บจะอยู่ที่ `https://thanedpol.github.io/ai-data-everything/`

## อัปเดตขึ้น GitHub จากเครื่อง (Windows)

วางไฟล์ทั้งหมดนี้ไว้ในโฟลเดอร์งานบนเครื่อง เช่น `D:\งานจริง\Thank Naqid\ai & data` แล้วเลือกวิธีใดวิธีหนึ่ง

| วิธี | ใช้เมื่อ | ทำอย่างไร |
|---|---|---|
| กดเองครั้งเดียว | อยากเลือกเองว่าจะส่งขึ้นเมื่อไร | ดับเบิลคลิก `push-to-github.bat` |
| อัตโนมัติ | อยากให้ขึ้นเองทุกครั้งที่แก้ไฟล์ | ดับเบิลคลิก `auto-sync.bat` แล้วย่อหน้าต่างทิ้งไว้ ปิดหน้าต่างเมื่อจะหยุด |

โหมดอัตโนมัติตรวจโฟลเดอร์ทุก 30 วินาที และจะส่งขึ้นหลังจากไฟล์หยุดเปลี่ยนแล้ว 1 นาที ไฟล์ที่ยังเซฟไม่เสร็จจึงไม่ถูกส่งขึ้นไปครึ่งทาง ถ้าแก้หลายไฟล์ติดกัน ทั้งหมดจะรวมเป็น commit เดียว

ทั้งสองวิธีทำเหมือนกัน คือ commit ทุกไฟล์ที่เปลี่ยนพร้อมชื่อไฟล์และเวลา, ดึงงานที่แก้จากที่อื่นลงมาก่อน แล้วค่อย push ทุกครั้งที่ทำงานจะบันทึกไว้ใน `sync.log` (ไฟล์นี้ไม่ขึ้น GitHub)

- ไฟล์ชั่วคราวของ Windows และ Office เช่น `~$งาน.xlsx`, `Thumbs.db` จะไม่ถูกส่งขึ้น (ดู `.gitignore`)
- ถ้าลบไฟล์ในโฟลเดอร์ ไฟล์นั้นจะหายจาก GitHub ด้วย แต่ยังกู้คืนได้จากประวัติ commit
- ให้โหมดอัตโนมัติเริ่มเองตอนเปิดเครื่อง: กด `Win + R` พิมพ์ `shell:startup` แล้วสร้าง shortcut ของ `auto-sync.bat` ไว้ในโฟลเดอร์ที่เปิดขึ้นมา
- ต้องมี [Git for Windows](https://git-scm.com/download/win) และเคย push จากเครื่องนี้สำเร็จแล้วอย่างน้อยหนึ่งครั้ง (เพื่อให้เครื่องจำการล็อกอิน GitHub)

## แก้ไขหรือเพิ่มเนื้อหา

เนื้อหาทั้งหมดอยู่ในไฟล์เดียวคือ [`assets/js/curriculum.js`](assets/js/curriculum.js)

- เพิ่มโมดูล ให้เพิ่ม object ใหม่ใน `modules` แล้วใส่ id ลงใน `modules` ของสายที่ต้องการ
- เพิ่ม Prompt ทั่วไป ให้เพิ่มใน `promptLibrary`
- โจทย์ SQL และตัวอย่าง Python อยู่ใน [`assets/js/dataset.js`](assets/js/dataset.js) โจทย์ใหม่ต้องมี `sol` (Query เฉลย) เพื่อใช้ตรวจคำตอบ

## โครงสร้างไฟล์

```
index.html                หน้าเว็บหลัก (SPA ใช้ hash routing)
assets/css/style.css      ระบบดีไซน์และ layout
assets/js/curriculum.js   หลักสูตร แบบทดสอบ และคลัง Prompt
assets/js/dataset.js      ข้อมูลร้านกาแฟสมมติ โจทย์ SQL และตัวอย่าง Python
assets/js/app.js          หน้าจอ การนำทาง สนามฝึก และการบันทึกความคืบหน้า
push-to-github.bat        กดส่งขึ้น GitHub ครั้งเดียว
auto-sync.bat             เฝ้าโฟลเดอร์และส่งขึ้น GitHub อัตโนมัติ
sync-to-github.ps1        สคริปต์ที่ทั้งสองไฟล์ด้านบนเรียกใช้
```

## License

MIT
