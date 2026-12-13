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
```

## License

MIT
