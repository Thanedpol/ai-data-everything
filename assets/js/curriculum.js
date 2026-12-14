/* เนื้อหาหลักสูตรทั้งหมด แก้ไขที่ไฟล์นี้ไฟล์เดียว หน้าเว็บจะอัปเดตตาม */
window.CURRICULUM = {
  tracks: [
    {
      id: "da",
      name: "Data Analytics",
      th: "นักวิเคราะห์ข้อมูล",
      color: "#2563EB",
      pitch: "ตอบคำถามธุรกิจด้วยตัวเลข ทำ Dashboard ที่ผู้บริหารเปิดดูทุกเช้า และเล่าเรื่องจากข้อมูลให้คนตัดสินใจได้",
      daily: "เขียน SQL ดึงข้อมูล, ทำ Dashboard ใน Power BI หรือ Looker Studio, วิเคราะห์ว่ายอดขายตกเพราะอะไร, นำเสนอผลให้ทีมธุรกิจ",
      tools: ["SQL", "Excel / Google Sheets", "Python (pandas)", "Power BI / Looker Studio / Tableau"],
      months: "4–6 เดือน",
      modules: ["f1", "f2", "f3", "f4", "f5", "da1", "da2", "da3", "da4", "da5", "da6"]
    },
    {
      id: "ds",
      name: "Data Science",
      th: "นักวิทยาศาสตร์ข้อมูล",
      color: "#7C3AED",
      pitch: "สร้างโมเดลที่ทำนายอนาคต จัดกลุ่มลูกค้า แนะนำสินค้า และพาองค์กรใช้ Machine Learning กับ GenAI ได้จริง",
      daily: "สำรวจข้อมูล, สร้างและวัดผลโมเดล, ทดลองหลายแนวทางแล้วเลือกตัวที่ดีที่สุด, ทำงานกับทีม Engineer เพื่อนำโมเดลขึ้นระบบ",
      tools: ["Python", "scikit-learn", "PyTorch", "Jupyter", "LLM API"],
      months: "8–12 เดือน",
      modules: ["f1", "f2", "f3", "f4", "f5", "ds1", "ds2", "ds3", "ds4", "ds5", "ds6"]
    },
    {
      id: "de",
      name: "Data Engineering",
      th: "วิศวกรข้อมูล",
      color: "#0F766E",
      pitch: "วางท่อส่งข้อมูลจากทุกระบบมารวมกันอย่างถูกต้องและทันเวลา เป็นฐานให้ Analyst และ Data Scientist ทำงานได้",
      daily: "ออกแบบ Data Warehouse, เขียน Pipeline ด้วย SQL และ Python, ตั้งเวลาให้งานรันอัตโนมัติ, ดูแลคุณภาพข้อมูลและค่าใช้จ่าย Cloud",
      tools: ["SQL", "Python", "dbt", "Airflow", "Docker", "Spark", "BigQuery / Snowflake"],
      months: "8–12 เดือน",
      modules: ["f1", "f2", "f3", "f4", "f5", "de1", "de2", "de3", "de4", "de5", "de6"]
    }
  ],

  modules: {
    /* ---------- พื้นฐานร่วม ---------- */
    f1: {
      stage: "พื้นฐานร่วม", title: "เรียนกับ AI ให้เป็น", weeks: 1,
      summary: "ตั้ง AI เป็นติวเตอร์ส่วนตัว ถามให้ได้คำตอบที่ใช้เรียนต่อได้ และตรวจคำตอบเป็น ก่อนเริ่มเนื้อหา Data จริง",
      concepts: ["บทบาทติวเตอร์ (Role)", "ให้บริบท เช่น ระดับ เป้าหมาย เวลา", "Socratic method", "ขอตัวอย่างแล้วลองเอง", "ตรวจคำตอบ AI กับเอกสารทางการ", "จดบันทึกการเรียน"],
      outcomes: [
        "เขียน Prompt ที่บอกระดับความรู้ เป้าหมาย และรูปแบบคำตอบที่ต้องการได้",
        "ให้ AI ออกโจทย์และตรวจคำตอบโดยไม่เฉลยก่อน",
        "รู้ว่าเมื่อไรควรเชื่อ AI และเมื่อไรต้องเปิดเอกสารยืนยัน"
      ],
      prompts: [
        { t: "ตั้งติวเตอร์ประจำตัว", p: "ช่วยเป็นติวเตอร์สอน [หัวข้อ] ให้ผมหน่อย ตอนนี้ผมรู้ระดับ [ไม่รู้เลย / พอรู้บ้าง / ใช้งานได้] เป้าหมายคือ [สิ่งที่อยากทำได้] มีเวลาเรียนวันละ [นาที] นาที\n\nกติกา:\n1. สอนทีละเรื่องสั้น ๆ แล้วถามคำถาม 1 ข้อให้ผมตอบก่อนไปต่อ\n2. ถ้าผมตอบผิด อย่าเพิ่งเฉลย ให้ใบ้ก่อน\n3. ใช้ตัวอย่างจากธุรกิจในไทย\n4. จบแต่ละวันสรุปสิ่งที่เรียนเป็น 5 บรรทัด" },
        { t: "ให้อธิบายแบบหลายระดับ", p: "อธิบาย [แนวคิด] ให้ฟัง 3 ระดับ\n1. เด็ก ม.ปลาย ฟังรู้เรื่อง\n2. พนักงานบริษัทที่ไม่เคยเขียนโค้ด\n3. คนที่กำลังจะสมัครงานสาย Data\nแต่ละระดับมีตัวอย่างประกอบ 1 ตัวอย่าง" },
        { t: "ตรวจความเข้าใจ", p: "ผมเพิ่งเรียน [หัวข้อ] มา ผมเข้าใจว่า: [อธิบายด้วยคำพูดตัวเอง]\n\nช่วยชี้ว่าตรงไหนถูก ตรงไหนผิด หรือยังขาดอะไร แล้วถามคำถามต่อยอด 3 ข้อที่จะเช็กว่าผมเข้าใจจริง" }
      ],
      resources: [
        { t: "Prompt engineering overview (Claude Docs)", u: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", k: "เอกสาร" },
        { t: "Kaggle Learn: คอร์สสั้นฟรีทุกหัวข้อ Data", u: "https://www.kaggle.com/learn", k: "คอร์ส" }
      ],
      project: { t: "แผนเรียน 12 สัปดาห์ของตัวเอง", d: "ใช้ AI ช่วยวางแผนการเรียนตามสายที่เลือก โดยใส่เวลาที่มีจริงต่อสัปดาห์ แล้วปรับแผนให้สมจริง", out: "ตารางแผนเรียนรายสัปดาห์ 1 ไฟล์ พร้อมเป้าหมายวัดผลได้ทุกสัปดาห์" },
      quiz: [
        { q: "Prompt แบบไหนได้คำตอบที่เอาไปเรียนต่อได้ดีที่สุด", c: ["สอน SQL หน่อย", "สอน SQL ให้คนที่ใช้ Excel เป็น อยากดึงยอดขายรายเดือนได้ภายใน 2 สัปดาห์ สอนทีละขั้นแล้วถามคำถามเช็ก", "ขอ SQL ทั้งหมดที่ต้องรู้", "SQL คืออะไร"], a: 1, e: "Prompt ที่ดีบอกระดับ เป้าหมาย เวลา และรูปแบบการสอน AI จึงปรับคำตอบให้พอดีกับคุณ" },
        { q: "AI ตอบว่าฟังก์ชัน pandas ตัวหนึ่งมีพารามิเตอร์ที่คุณไม่เคยเห็น ควรทำอะไร", c: ["เชื่อเลยเพราะ AI รู้เยอะ", "เปิดเอกสารทางการของ pandas ตรวจ แล้วลองรันจริง", "ถาม AI ซ้ำจนกว่าจะตอบเหมือนเดิม", "ข้ามไป"], a: 1, e: "AI แต่งชื่อฟังก์ชันหรือพารามิเตอร์ขึ้นมาเองได้ ตรวจกับเอกสารทางการและรันจริงคือวิธีที่แน่นอนที่สุด" }
      ]
    },
    f2: {
      stage: "พื้นฐานร่วม", title: "Spreadsheet และการอ่านข้อมูล", weeks: 2,
      summary: "ใช้ Excel หรือ Google Sheets จัดการข้อมูลจริงได้คล่อง และอ่านตารางเป็น ก่อนก้าวไป SQL และ Python",
      concepts: ["ชนิดข้อมูล ตัวเลข ข้อความ วันที่", "Data ที่เป็นระเบียบ (Tidy data)", "SUMIFS / COUNTIFS", "XLOOKUP / VLOOKUP", "Pivot Table", "การทำความสะอาดข้อมูลเบื้องต้น", "กราฟพื้นฐาน"],
      outcomes: [
        "แปลงข้อมูลยุ่ง ๆ ให้อยู่ในรูปตารางที่ 1 แถว = 1 รายการ",
        "สรุปยอดขายตามเดือน ภาค และสินค้าด้วย Pivot Table",
        "เชื่อมสองตารางด้วย XLOOKUP"
      ],
      prompts: [
        { t: "ขอโจทย์ฝึก Pivot", p: "สร้างตารางข้อมูลยอดขายร้านค้าออนไลน์ในไทย 30 แถว (วันที่ ภาค จังหวัด สินค้า หมวด จำนวน ราคา) ในรูป CSV ให้ผมคัดลอกไปวางใน Google Sheets ได้ แล้วตั้งคำถาม 5 ข้อที่ต้องใช้ Pivot Table ตอบ เรียงจากง่ายไปยาก ยังไม่ต้องเฉลย" },
        { t: "แก้สูตรที่พัง", p: "สูตรนี้ใน Google Sheets ให้ผลผิด: [วางสูตร]\nข้อมูลอยู่ในคอลัมน์ [อธิบาย] ผลที่ต้องการคือ [อธิบาย]\nช่วยอธิบายว่าทำไมผิด แล้วให้สูตรที่ถูกพร้อมอธิบายทีละส่วน" }
      ],
      resources: [
        { t: "รายการฟังก์ชัน Google Sheets", u: "https://support.google.com/docs/table/25273", k: "เอกสาร" },
        { t: "Data Visualization (Kaggle Learn)", u: "https://www.kaggle.com/learn/data-visualization", k: "คอร์ส" },
        { t: "ข้อมูลเปิดภาครัฐ data.go.th", u: "https://data.go.th/", k: "ชุดข้อมูล" }
      ],
      project: { t: "สรุปข้อมูลเปิดของไทย 1 ชุด", d: "เลือกชุดข้อมูลจาก data.go.th ทำความสะอาดใน Google Sheets แล้วสรุปเป็น Pivot และกราฟ 3 ตัวที่ตอบคำถามเดียวกัน", out: "Google Sheet ที่แชร์ได้ 1 ไฟล์ และข้อสรุป 3 ข้อ" },
      quiz: [
        { q: "ตารางยอดขายที่มีคอลัมน์ ม.ค. ก.พ. มี.ค. เรียงไปทางขวา ควรจัดใหม่อย่างไรก่อนวิเคราะห์", c: ["เพิ่มคอลัมน์เดือนต่อไปทางขวา", "แปลงเป็นคอลัมน์ 'เดือน' และ 'ยอดขาย' ให้ 1 แถว = 1 เดือนของ 1 สินค้า", "ลบคอลัมน์ที่ไม่ใช้", "ไม่ต้องจัด"], a: 1, e: "ข้อมูลแบบ Tidy (long format) ทำ Pivot กรอง และส่งต่อไป SQL หรือ pandas ได้ง่ายกว่า" },
        { q: "ต้องการยอดขายรวมเฉพาะภาคเหนือและหมวดกาแฟ ใช้ฟังก์ชันใด", c: ["SUM", "SUMIF", "SUMIFS", "COUNTIFS"], a: 2, e: "SUMIFS รวมค่าตามเงื่อนไขหลายข้อพร้อมกัน" }
      ]
    },
    f3: {
      stage: "พื้นฐานร่วม", title: "SQL พื้นฐาน", weeks: 3,
      summary: "ภาษาที่ทุกสายต้องใช้ทุกวัน ดึง กรอง สรุป และเชื่อมตารางจากฐานข้อมูลได้เอง",
      concepts: ["SELECT / WHERE / ORDER BY", "GROUP BY + COUNT / SUM / AVG", "HAVING", "INNER / LEFT JOIN", "CASE WHEN", "NULL และการจัดการ", "Subquery"],
      outcomes: [
        "ตอบคำถามธุรกิจด้วย Query เดียว เช่น ยอดขายรายเดือนแยกช่องทาง",
        "เลือก JOIN ถูกชนิดและรู้ว่าแถวหายหรือซ้ำเพราะอะไร",
        "อ่าน Query ของคนอื่นแล้วอธิบายได้ว่าทำอะไร"
      ],
      prompts: [
        { t: "ฝึก SQL ทีละโจทย์", p: "ผมมีตาราง customers(id, name, province, segment), orders(id, customer_id, order_date, status, channel), order_items(order_id, product_id, qty), products(id, name, category, price)\n\nช่วยออกโจทย์ SQL ทีละข้อ เริ่มจากง่าย ผมจะส่งคำตอบกลับมา ให้ตรวจว่าถูกไหม ถ้าผิดให้ใบ้ก่อนเฉลย ผ่าน 3 ข้อติดแล้วค่อยเพิ่มความยาก" },
        { t: "อธิบาย Query ทีละบรรทัด", p: "อธิบาย Query นี้ทีละส่วนตามลำดับที่ฐานข้อมูลประมวลผลจริง (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY) แล้วบอกจุดที่อาจได้ผลผิด:\n\n[วาง SQL]" },
        { t: "เข้าใจ JOIN ด้วยตัวอย่าง", p: "สร้างตารางตัวอย่าง 2 ตารางเล็ก ๆ (4–5 แถว) แล้วแสดงผลของ INNER JOIN, LEFT JOIN และ FULL OUTER JOIN ให้เห็นความต่าง โดยมีแถวที่ไม่จับคู่อยู่ทั้งสองฝั่ง" }
      ],
      resources: [
        { t: "SQLBolt: ฝึก SQL ในเบราว์เซอร์", u: "https://sqlbolt.com/", k: "ฝึกมือ" },
        { t: "Mode SQL Tutorial", u: "https://mode.com/sql-tutorial/", k: "คอร์ส" },
        { t: "Intro to SQL (Kaggle Learn)", u: "https://www.kaggle.com/learn/intro-to-sql", k: "คอร์ส" }
      ],
      project: { t: "รายงานร้านกาแฟด้วย SQL ล้วน", d: "ใช้ฐานข้อมูลในหน้า สนามฝึก ตอบคำถาม 8 ข้อ เช่น ลูกค้าจังหวัดไหนซื้อมากสุด สินค้าไหนขายดีในแต่ละช่องทาง", out: "ไฟล์ .sql ที่มีคำถามเป็น comment และ Query คำตอบ" },
      quiz: [
        { q: "ต้องการลูกค้าทุกคน รวมคนที่ยังไม่เคยสั่งซื้อ พร้อมจำนวนออเดอร์ ใช้อะไร", c: ["INNER JOIN", "customers LEFT JOIN orders", "orders LEFT JOIN customers", "CROSS JOIN"], a: 1, e: "LEFT JOIN จากตาราง customers เก็บลูกค้าทุกคนไว้ คนที่ไม่มีออเดอร์จะได้ค่า NULL ฝั่ง orders" },
        { q: "กรองกลุ่มที่ยอดรวมเกิน 10,000 หลัง GROUP BY ใช้คำสั่งใด", c: ["WHERE", "HAVING", "FILTER", "LIMIT"], a: 1, e: "WHERE กรองแถวก่อนจัดกลุ่ม ส่วน HAVING กรองผลหลังจัดกลุ่มแล้ว" }
      ]
    },
    f4: {
      stage: "พื้นฐานร่วม", title: "Python สำหรับงานข้อมูล", weeks: 3,
      summary: "เขียน Python พอใช้งานได้จริง อ่านไฟล์ จัดการตารางด้วย pandas และให้ AI ช่วยเขียนโค้ดโดยที่คุณยังเข้าใจทุกบรรทัด",
      concepts: ["ตัวแปร, list, dict", "if / for / function", "Jupyter / Google Colab", "pandas: read_csv, filter, groupby, merge", "จัดการ NaN", "อ่าน Error message", "Virtual environment"],
      outcomes: [
        "อ่าน CSV แล้วสรุปข้อมูลด้วย pandas ได้แบบเดียวกับที่ทำใน SQL",
        "อ่าน Error แล้วแก้เองได้ก่อนถาม AI",
        "สั่ง AI เขียนโค้ด แล้วอธิบายโค้ดนั้นกลับได้ทุกบรรทัด"
      ],
      prompts: [
        { t: "แปล SQL เป็น pandas", p: "ผมเข้าใจ SQL แล้ว ช่วยแปล Query นี้เป็น pandas แบบเทียบทีละส่วนว่า SQL ส่วนไหนตรงกับโค้ด pandas บรรทัดไหน:\n\n[วาง SQL]" },
        { t: "ช่วยอ่าน Error", p: "โค้ดนี้ Error:\n[วางโค้ด]\n\nข้อความ Error:\n[วาง Error]\n\nอย่าเพิ่งให้โค้ดที่แก้แล้ว อธิบายก่อนว่า Error นี้บอกอะไร เกิดที่บรรทัดไหน แล้วใบ้ให้ผมแก้เอง" },
        { t: "รีวิวโค้ดแบบพี่เลี้ยง", p: "รีวิวโค้ด Python นี้แบบพี่เลี้ยงที่ทำงานสาย Data มา 5 ปี บอก 3 จุดที่ควรแก้มากที่สุดพร้อมเหตุผล และ 1 จุดที่ทำดีแล้ว:\n\n[วางโค้ด]" }
      ],
      resources: [
        { t: "Python Tutorial (เอกสารทางการ)", u: "https://docs.python.org/3/tutorial/", k: "เอกสาร" },
        { t: "Python (Kaggle Learn)", u: "https://www.kaggle.com/learn/python", k: "คอร์ส" },
        { t: "pandas: Getting started", u: "https://pandas.pydata.org/docs/getting_started/index.html", k: "เอกสาร" },
        { t: "Google Colab", u: "https://colab.research.google.com/", k: "เครื่องมือ" }
      ],
      project: { t: "ทำรายงานร้านกาแฟซ้ำด้วย pandas", d: "นำคำถามจากโปรเจกต์ SQL มาตอบใหม่ด้วย pandas ใน Colab แล้วเทียบผลให้ตรงกัน", out: "Notebook 1 ไฟล์ที่รันได้ตั้งแต่ต้นจนจบ" },
      quiz: [
        { q: "คำสั่ง pandas ใดเทียบได้กับ GROUP BY category + SUM(amount)", c: ["df.sort_values('category')", "df.groupby('category')['amount'].sum()", "df.merge(category)", "df.pivot('amount')"], a: 1, e: "groupby จัดกลุ่มตามคอลัมน์ แล้วเลือกคอลัมน์ที่จะรวมด้วย .sum()" },
        { q: "AI เขียนโค้ด 40 บรรทัดให้ รันผ่าน แต่คุณไม่เข้าใจครึ่งหนึ่ง ควรทำอะไร", c: ["ใช้ต่อเลย", "ให้ AI อธิบายทีละส่วน แล้วลองแก้ค่าเพื่อดูผล", "ลบทิ้งแล้วเขียนใหม่ทั้งหมด", "ให้ AI เขียนให้สั้นลงโดยไม่ต้องอธิบาย"], a: 1, e: "เป้าหมายคือคุณทำงานนี้ได้เอง การให้อธิบายแล้วทดลองแก้ช่วยให้เข้าใจเร็วที่สุด" }
      ]
    },
    f5: {
      stage: "พื้นฐานร่วม", title: "สถิติที่ใช้จริงในงาน", weeks: 2,
      summary: "สถิติเท่าที่ต้องใช้ตัดสินใจกับข้อมูล ไม่ต้องจำสูตร แต่ต้องรู้ว่าตัวเลขแต่ละตัวบอกอะไรและหลอกเราได้อย่างไร",
      concepts: ["Mean / Median / Mode", "การกระจาย SD และ Percentile", "Distribution และ Outlier", "Correlation ≠ Causation", "Sampling และ Bias", "ช่วงความเชื่อมั่น", "p-value แบบเข้าใจ"],
      outcomes: [
        "เลือกใช้ค่าเฉลี่ยหรือมัธยฐานได้ถูกกับข้อมูลรายได้หรือยอดซื้อ",
        "อธิบายให้คนไม่ใช่สาย Data ฟังได้ว่าทำไมความสัมพันธ์ไม่ใช่เหตุผล",
        "อ่านผล A/B test เบื้องต้นได้"
      ],
      prompts: [
        { t: "สถิติผ่านสถานการณ์จริง", p: "สอน [แนวคิดสถิติ] ผ่านสถานการณ์ในบริษัทไทย 1 เรื่อง เริ่มจากปัญหาที่หัวหน้าถาม แล้วค่อย ๆ พาไปถึงแนวคิด ห้ามเริ่มจากสูตร ท้ายสุดให้ตัวอย่างตัวเลขที่ผมคำนวณตามได้" },
        { t: "จับผิดข้อสรุป", p: "ช่วยสร้างข้อสรุปจากข้อมูลที่ฟังดูน่าเชื่อแต่ผิดหลักสถิติ 5 ข้อ (เช่น สับสน correlation กับ causation, survivorship bias) ให้ผมลองหาว่าผิดตรงไหน แล้วค่อยเฉลยทีละข้อเมื่อผมตอบ" }
      ],
      resources: [
        { t: "Statistics and probability (Khan Academy)", u: "https://www.khanacademy.org/math/statistics-probability", k: "คอร์ส" },
        { t: "StatQuest with Josh Starmer", u: "https://www.youtube.com/@statquest", k: "วิดีโอ" },
        { t: "Seeing Theory: สถิติแบบภาพเคลื่อนไหว", u: "https://seeing-theory.brown.edu/", k: "ฝึกมือ" }
      ],
      project: { t: "บทความสั้น: ตัวเลขนี้หลอกเราอย่างไร", d: "หาข่าวหรือโพสต์ไทยที่ใช้ตัวเลขสรุปผิดหรือชวนเข้าใจผิด 1 ชิ้น แล้วเขียนอธิบายด้วยหลักสถิติที่เรียน", out: "บทความ 1 หน้า พร้อมกราฟหรือการคำนวณประกอบ" },
      quiz: [
        { q: "รายได้ต่อเดือนของพนักงานบริษัทหนึ่งมีผู้บริหารไม่กี่คนรายได้สูงมาก ค่าใดบอกรายได้ของคนส่วนใหญ่ได้ดีกว่า", c: ["Mean", "Median", "Max", "SD"], a: 1, e: "Median ไม่ถูกดึงด้วยค่าสุดโต่ง จึงสะท้อนคนตรงกลางได้ดีกว่าเมื่อข้อมูลเบ้" },
        { q: "ร้านที่มีป้ายโฆษณามียอดขายสูงกว่า ข้อสรุปใดระวังที่สุด", c: ["ป้ายทำให้ยอดขายเพิ่ม", "ป้ายกับยอดขายสัมพันธ์กัน แต่อาจมีปัจจัยอื่น เช่น ทำเล ที่ทำให้ทั้งคู่สูง", "ควรติดป้ายทุกร้าน", "ป้ายไม่มีผล"], a: 1, e: "Correlation ไม่ได้บอกเหตุผล ต้องทดลองหรือควบคุมตัวแปรอื่นก่อนสรุปว่าป้ายเป็นสาเหตุ" }
      ]
    },

    /* ---------- Data Analytics ---------- */
    da1: {
      stage: "Data Analytics", title: "SQL ขั้นกลางสำหรับงานวิเคราะห์", weeks: 3,
      summary: "SQL ที่ Analyst ใช้ทุกวัน ได้แก่ CTE, Window function, Cohort และ Funnel",
      concepts: ["CTE (WITH)", "ROW_NUMBER / RANK", "LAG / LEAD", "Running total", "Date functions", "Cohort analysis", "Funnel analysis"],
      outcomes: [
        "คำนวณยอดขายสะสมและการเติบโตเทียบเดือนก่อนได้ใน Query เดียว",
        "หาลูกค้าที่ซื้อซ้ำภายใน 30 วัน",
        "ทำตาราง Cohort retention"
      ],
      prompts: [
        { t: "Window function ทีละขั้น", p: "สอน Window function ใน SQL ด้วยตาราง orders(order_id, customer_id, order_date, amount) เริ่มจาก ROW_NUMBER แล้วไป SUM() OVER, LAG ทุกครั้งให้ผมเห็นตารางก่อนและหลัง แล้วให้โจทย์ฝึก 1 ข้อ" },
        { t: "ออกแบบ Cohort", p: "ผมอยากทำ Cohort retention รายเดือนจากตาราง orders(customer_id, order_date) ช่วยพาคิดทีละขั้น: นิยาม cohort, คำนวณเดือนที่ผ่านไป, นับลูกค้า, ทำเป็นเปอร์เซ็นต์ ให้ผมเขียนแต่ละขั้นเองก่อน แล้วตรวจให้" }
      ],
      resources: [
        { t: "Window Functions (PostgreSQL Tutorial)", u: "https://www.postgresql.org/docs/current/tutorial-window.html", k: "เอกสาร" },
        { t: "Advanced SQL (Kaggle Learn)", u: "https://www.kaggle.com/learn/advanced-sql", k: "คอร์ส" }
      ],
      project: { t: "Retention ของร้านกาแฟ", d: "ใช้ฐานข้อมูลในสนามฝึกทำ Cohort retention และหาว่าลูกค้าจากช่องทางไหนกลับมาซื้อซ้ำมากที่สุด", out: "Query + ตาราง Cohort + ข้อสรุป 3 บรรทัด" },
      quiz: [
        { q: "ต้องการยอดขายของเดือนก่อนหน้ามาไว้แถวเดียวกันเพื่อคำนวณการเติบโต ใช้ฟังก์ชันใด", c: ["LEAD", "LAG", "RANK", "NTILE"], a: 1, e: "LAG ดึงค่าจากแถวก่อนหน้าตามลำดับที่กำหนดใน OVER(ORDER BY ...)" },
        { q: "หาออเดอร์แรกของลูกค้าแต่ละคน วิธีใดเหมาะ", c: ["ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) = 1", "MAX(order_date)", "ORDER BY order_date LIMIT 1", "DISTINCT customer_id"], a: 0, e: "PARTITION BY แยกลูกค้าแต่ละคน แล้วเรียงตามวันที่ แถวที่ได้เลข 1 คือออเดอร์แรก" }
      ]
    },
    da2: {
      stage: "Data Analytics", title: "Data Cleaning และ EDA ด้วย pandas", weeks: 3,
      summary: "ข้อมูลจริงสกปรกเสมอ เรียนวิธีตรวจ ทำความสะอาด และสำรวจข้อมูลจนรู้ว่าควรถามคำถามอะไรต่อ",
      concepts: ["ตรวจคุณภาพ เช่น ค่าว่าง แถวซ้ำ ชนิดผิด", "แปลงวันที่และข้อความไทย", "Outlier", "Groupby + agg หลายค่า", "pivot_table", "EDA checklist", "บันทึกสิ่งที่พบ"],
      outcomes: [
        "มี Checklist ตรวจข้อมูลใหม่ทุกชุดก่อนวิเคราะห์",
        "จัดการชื่อจังหวัดสะกดไม่ตรงกันและวันที่หลายรูปแบบได้",
        "เขียนข้อค้นพบจาก EDA เป็นข้อความที่ธุรกิจอ่านแล้วเข้าใจ"
      ],
      prompts: [
        { t: "สร้างข้อมูลสกปรกให้ฝึก", p: "สร้างโค้ด Python ที่สร้าง DataFrame ยอดขาย 200 แถวแบบสกปรกเหมือนของจริง: ชื่อจังหวัดสะกดไม่ตรงกัน (กทม., กรุงเทพฯ, Bangkok) วันที่หลายรูปแบบ แถวซ้ำ ค่าว่าง และ outlier ห้ามบอกว่าใส่ความสกปรกไว้ตรงไหน ให้ผมหาเอง แล้วค่อยมาเทียบคำตอบ" },
        { t: "ทำ EDA ด้วยกัน", p: "ผมมีข้อมูลคอลัมน์: [รายการคอลัมน์และชนิด] เป้าหมายธุรกิจคือ [เป้าหมาย]\nช่วยตั้งคำถาม EDA 10 ข้อที่ควรถามข้อมูลชุดนี้ เรียงตามลำดับที่ควรทำ ยังไม่ต้องเขียนโค้ด" }
      ],
      resources: [
        { t: "Pandas (Kaggle Learn)", u: "https://www.kaggle.com/learn/pandas", k: "คอร์ส" },
        { t: "Data Cleaning (Kaggle Learn)", u: "https://www.kaggle.com/learn/data-cleaning", k: "คอร์ส" },
        { t: "pandas User Guide", u: "https://pandas.pydata.org/docs/user_guide/index.html", k: "เอกสาร" }
      ],
      project: { t: "EDA ข้อมูลจริงจาก Kaggle", d: "เลือกชุดข้อมูลค้าปลีกหรือ e-commerce จาก Kaggle ทำความสะอาดและ EDA ครบ Checklist", out: "Notebook + ข้อค้นพบ 5 ข้อ เขียนให้ผู้จัดการอ่าน" },
      quiz: [
        { q: "พบว่า 30% ของแถวไม่มีค่าอายุลูกค้า ขั้นแรกควรทำอะไร", c: ["ลบแถวทิ้งทั้งหมด", "เติมค่าเฉลี่ย", "หาว่าทำไมหายและหายแบบสุ่มหรือไม่ ก่อนตัดสินใจวิธีจัดการ", "ลบคอลัมน์อายุ"], a: 2, e: "สาเหตุที่ข้อมูลหายบอกว่าควรจัดการแบบไหน ถ้าหายเฉพาะกลุ่มหนึ่ง การลบหรือเติมค่าเฉลี่ยทำให้ผลเอียง" },
        { q: "ยอดขายรายวันวันหนึ่งสูงกว่าปกติ 20 เท่า ควรทำอะไร", c: ["ลบทิ้งทันที", "ตรวจว่าเป็นข้อผิดพลาดหรือเหตุการณ์จริง เช่น โปรโมชันหรือลูกค้าองค์กร", "เปลี่ยนเป็นค่าเฉลี่ย", "ไม่ต้องสนใจ"], a: 1, e: "Outlier อาจเป็นข้อมูลสำคัญที่สุดก็ได้ ต้องรู้ที่มาก่อนตัดสินใจ" }
      ]
    },
    da3: {
      stage: "Data Analytics", title: "Visualization และ Data Storytelling", weeks: 2,
      summary: "เลือกกราฟให้ตรงคำถาม ตัดสิ่งรกออก และเล่าเรื่องจากข้อมูลจนคนฟังตัดสินใจได้",
      concepts: ["เลือกกราฟตามคำถาม", "ลดสิ่งรก (Declutter)", "สีเพื่อเน้น", "หัวกราฟที่เป็นข้อสรุป", "โครงเรื่องแบบ บริบท ปัญหา ข้อค้นพบ ข้อเสนอ", "matplotlib / seaborn / plotly"],
      outcomes: [
        "เขียนหัวกราฟให้เป็นข้อสรุป แทนการใส่แค่ชื่อแกน",
        "เปลี่ยนกราฟรก ๆ ให้เหลือแต่สิ่งที่ต้องเห็น",
        "นำเสนอผลวิเคราะห์ใน 5 นาทีได้"
      ],
      prompts: [
        { t: "วิจารณ์กราฟ", p: "ผมทำกราฟนี้เพื่อตอบคำถาม [คำถาม] ผู้ดูคือ [ใคร] กราฟเป็น [อธิบายชนิด แกน สี ข้อความ]\nช่วยวิจารณ์แบบนักออกแบบข้อมูล: กราฟชนิดนี้เหมาะไหม อะไรควรตัด ควรเน้นอะไร หัวกราฟควรเขียนว่าอะไร" },
        { t: "ซ้อมนำเสนอ", p: "รับบทผู้จัดการฝ่ายขายที่ยุ่งมากและสงสัยทุกตัวเลข ผมจะนำเสนอผลวิเคราะห์เรื่อง [หัวข้อ] ให้ถามคำถามยาก ๆ ทีละข้อ แล้วท้ายสุดให้คะแนนความชัดเจนพร้อมคำแนะนำ" }
      ],
      resources: [
        { t: "Storytelling with Data", u: "https://www.storytellingwithdata.com/", k: "บทความ" },
        { t: "seaborn tutorial", u: "https://seaborn.pydata.org/tutorial.html", k: "เอกสาร" },
        { t: "Plotly Python", u: "https://plotly.com/python/", k: "เอกสาร" }
      ],
      project: { t: "สไลด์ 5 หน้าจาก EDA เดิม", d: "เปลี่ยนข้อค้นพบจากโมดูลก่อนเป็นการนำเสนอ 5 หน้า แต่ละหน้ามีกราฟเดียวและหัวที่เป็นข้อสรุป", out: "สไลด์ 5 หน้า + บทพูด 5 นาที" },
      quiz: [
        { q: "เทียบยอดขาย 12 ภาคส่วนในเดือนเดียว กราฟใดอ่านง่ายที่สุด", c: ["Pie chart", "Bar chart แนวนอนเรียงจากมากไปน้อย", "Line chart", "3D bar chart"], a: 1, e: "Bar แนวนอนที่เรียงแล้วให้เทียบความยาวได้ทันทีและวางชื่อหมวดยาว ๆ ได้สบาย" },
        { q: "หัวกราฟแบบใดดีที่สุดสำหรับผู้บริหาร", c: ["ยอดขายรายเดือน", "Sales by month 2025", "ยอดขายภาคอีสานลดลง 3 เดือนติด ขณะที่ภาคอื่นโต", "กราฟที่ 1"], a: 2, e: "หัวกราฟที่เป็นข้อสรุปบอกผู้ดูทันทีว่าควรเห็นอะไร" }
      ]
    },
    da4: {
      stage: "Data Analytics", title: "BI Dashboard", weeks: 3,
      summary: "สร้าง Dashboard ที่คนเปิดดูจริง ด้วย Power BI, Looker Studio หรือ Tableau",
      concepts: ["ออกแบบ Dashboard จากคำถามผู้ใช้", "KPI และนิยามตัวชี้วัด", "Data model และความสัมพันธ์ตาราง", "Measure (DAX เบื้องต้น)", "Filter และ Drill-down", "Refresh และแหล่งข้อมูล"],
      outcomes: [
        "สัมภาษณ์ผู้ใช้แล้วสรุปเป็นคำถามที่ Dashboard ต้องตอบ",
        "สร้าง Dashboard 1 หน้าที่ตอบคำถามหลักได้ใน 10 วินาที",
        "เขียนนิยาม KPI ที่ทุกฝ่ายตีความตรงกัน"
      ],
      prompts: [
        { t: "ออกแบบก่อนลงมือ", p: "ผมจะทำ Dashboard ให้ [ตำแหน่งผู้ใช้] ที่ต้องตัดสินใจเรื่อง [เรื่อง] ทุก [ความถี่]\nช่วยสัมภาษณ์ผมแทนผู้ใช้ทีละคำถาม เพื่อหาว่า Dashboard ต้องตอบคำถามอะไร แล้วสรุปเป็น wireframe แบบข้อความว่าแต่ละส่วนวางอะไร" },
        { t: "ช่วยเขียน DAX", p: "ใน Power BI ผมมีตาราง [ชื่อตารางและคอลัมน์] อยากได้ Measure [อธิบาย เช่น ยอดขายเทียบช่วงเดียวกันปีก่อน]\nเขียน DAX ให้ แล้วอธิบายทีละฟังก์ชันว่าทำอะไร และบอกกรณีที่ผลอาจผิด" }
      ],
      resources: [
        { t: "Power BI training (Microsoft Learn)", u: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi", k: "คอร์ส" },
        { t: "Looker Studio Help", u: "https://support.google.com/looker-studio", k: "เอกสาร" },
        { t: "Tableau Public: ดูตัวอย่างและเผยแพร่ฟรี", u: "https://public.tableau.com/", k: "เครื่องมือ" }
      ],
      project: { t: "Sales Dashboard ที่แชร์ได้", d: "สร้าง Dashboard ยอดขายจากข้อมูลร้านกาแฟหรือ Kaggle มี KPI, แนวโน้ม, แยกตามช่องทางและภาค พร้อมหน้าอธิบายนิยามตัวเลข", out: "ลิงก์ Dashboard สาธารณะ (Looker Studio หรือ Tableau Public)" },
      quiz: [
        { q: "ขั้นแรกของการทำ Dashboard ที่ดีคืออะไร", c: ["เลือกสีและธีม", "ใส่กราฟให้มากที่สุด", "หาว่าผู้ใช้ต้องตัดสินใจอะไรและดูบ่อยแค่ไหน", "ต่อฐานข้อมูลทุกตาราง"], a: 2, e: "Dashboard มีไว้ช่วยตัดสินใจ ถ้าไม่รู้ว่าผู้ใช้ตัดสินใจอะไร กราฟที่สวยแค่ไหนก็ไม่มีคนเปิด" },
        { q: "ฝ่ายขายกับฝ่ายบัญชีรายงานยอดขายไม่ตรงกัน สาเหตุที่พบบ่อยที่สุดคือ", c: ["Dashboard เสีย", "นิยามต่างกัน เช่น นับรวมออเดอร์ที่ยกเลิกหรือไม่ นับวันสั่งหรือวันชำระ", "ข้อมูลช้า", "ใช้คนละโปรแกรม"], a: 1, e: "การเขียนนิยาม KPI ให้ชัดคือส่วนสำคัญของงาน BI" }
      ]
    },
    da5: {
      stage: "Data Analytics", title: "Business Metrics และ A/B Testing", weeks: 2,
      summary: "เข้าใจตัวเลขที่ธุรกิจใช้วัดผล และออกแบบการทดลองเพื่อพิสูจน์ว่าสิ่งที่เปลี่ยนได้ผลจริง",
      concepts: ["North Star metric", "Conversion, AOV, Retention, CLV", "Unit economics", "ออกแบบ A/B test", "Sample size", "Statistical vs practical significance", "Guardrail metric"],
      outcomes: [
        "แตกยอดขายเป็นจำนวนลูกค้า × ความถี่ × มูลค่าต่อครั้ง แล้วหาจุดที่เปลี่ยน",
        "ออกแบบ A/B test พร้อมสมมติฐานและขนาดตัวอย่าง",
        "สรุปผลทดลองให้ทีมตัดสินใจได้"
      ],
      prompts: [
        { t: "เคสสัมภาษณ์: ยอดตก", p: "รับบทผู้สัมภาษณ์งาน Data Analyst ให้เคส: ยอดขายแอปส่งอาหารลดลง 15% สัปดาห์นี้ ให้ผมถามคำถามกลับได้ คุณตอบตามสถานการณ์สมมติ แล้วท้ายสุดประเมินว่าผมแตกปัญหาเป็นระบบไหม" },
        { t: "ตรวจแผน A/B test", p: "ผมจะทดสอบ [สิ่งที่เปลี่ยน] โดยวัด [ตัวชี้วัด] ปัจจุบันค่า [ค่า] อยากเห็นผลต่าง [ค่า]\nช่วยตรวจแผน: สมมติฐานชัดไหม ต้องใช้ตัวอย่างเท่าไร ควรรันกี่วัน และควรมี guardrail metric อะไร" }
      ],
      resources: [
        { t: "Evan Miller: A/B testing tools", u: "https://www.evanmiller.org/ab-testing/", k: "เครื่องมือ" },
        { t: "Intro to Statistics with Python (Khan Academy)", u: "https://www.khanacademy.org/math/statistics-probability/significance-tests-one-sample", k: "คอร์ส" }
      ],
      project: { t: "Metric tree ของธุรกิจที่ชอบ", d: "เลือกธุรกิจ 1 แห่ง (เช่น ร้านกาแฟ แอปส่งอาหาร) วาด Metric tree และออกแบบ A/B test 1 เรื่องที่จะเพิ่ม North Star", out: "เอกสาร 2 หน้า มี Metric tree และแผนทดลอง" },
      quiz: [
        { q: "A/B test ได้ p-value = 0.03 แต่ conversion เพิ่มแค่ 0.05% ควรสรุปอย่างไร", c: ["ใช้ทันทีเพราะมีนัยสำคัญ", "มีนัยสำคัญทางสถิติ แต่ต้องดูว่าผลต่างขนาดนี้คุ้มค่าทางธุรกิจหรือไม่", "ไม่มีนัยสำคัญ", "ต้องรันใหม่"], a: 1, e: "นัยสำคัญทางสถิติบอกว่าผลไม่น่าเกิดจากความบังเอิญ แต่ไม่ได้บอกว่าคุ้มที่จะทำ" },
        { q: "ยอดขาย = ? ข้อใดแตกได้ถูกต้องและใช้หาสาเหตุได้", c: ["ลูกค้า + ราคา", "จำนวนลูกค้าที่ซื้อ × จำนวนครั้งต่อคน × มูลค่าต่อครั้ง", "กำไร − ต้นทุน", "ยอดขายเดือนนี้ − เดือนก่อน"], a: 1, e: "แตกเป็นตัวคูณทำให้หาได้ว่าส่วนไหนเปลี่ยน" }
      ]
    },
    da6: {
      stage: "Data Analytics", title: "Portfolio และเตรียมสัมภาษณ์ DA", weeks: 2,
      summary: "รวมงานเป็น Portfolio ที่ผู้สัมภาษณ์เปิดดูแล้วเห็นฝีมือ และซ้อมสัมภาษณ์กับ AI",
      concepts: ["โครง Portfolio 3 โปรเจกต์", "README ที่ดี", "GitHub และ Tableau Public", "Resume สาย Data", "SQL interview", "Case interview", "Behavioral (STAR)"],
      outcomes: [
        "มี Portfolio 3 ชิ้นที่ตอบโจทย์ธุรกิจต่างกัน",
        "Resume ที่ทุกบรรทัดมีผลลัพธ์เป็นตัวเลข",
        "ผ่านการซ้อมสัมภาษณ์กับ AI อย่างน้อย 5 รอบ"
      ],
      prompts: [
        { t: "Mock interview SQL", p: "สัมภาษณ์ผมตำแหน่ง Junior Data Analyst ด้วยโจทย์ SQL 3 ข้อ ยากขึ้นเรื่อย ๆ ให้ทีละข้อ รอคำตอบ ให้คะแนน 1–5 พร้อมเหตุผล แล้วค่อยไปข้อถัดไป" },
        { t: "ปรับ Resume", p: "ปรับ bullet ใน Resume นี้ให้เป็นแบบ ทำอะไร ด้วยอะไร ได้ผลอะไร (เป็นตัวเลข) ถ้าข้อไหนไม่มีตัวเลข ให้ถามผมว่าผลจริงคืออะไร ห้ามแต่งตัวเลขเอง:\n\n[วาง Resume]" }
      ],
      resources: [
        { t: "GitHub Docs: Quickstart", u: "https://docs.github.com/en/get-started/start-your-journey/hello-world", k: "เอกสาร" },
        { t: "Kaggle Datasets", u: "https://www.kaggle.com/datasets", k: "ชุดข้อมูล" }
      ],
      project: { t: "Portfolio site บน GitHub", d: "รวมโปรเจกต์ SQL, Dashboard และ EDA ไว้ในหน้าเดียว แต่ละชิ้นบอกคำถาม วิธี ผล และลิงก์", out: "ลิงก์ GitHub profile หรือ GitHub Pages" },
      quiz: [
        { q: "โปรเจกต์ Portfolio แบบใดดึงความสนใจผู้สัมภาษณ์ได้มากที่สุด", c: ["Titanic survival เหมือนทุกคน", "ข้อมูลจริงที่ตอบคำถามธุรกิจชัด พร้อมข้อเสนอแนะ", "โค้ดยาวที่สุด", "กราฟเยอะที่สุด"], a: 1, e: "ผู้สัมภาษณ์อยากเห็นว่าคุณคิดแบบธุรกิจและเอาข้อมูลไปสู่การตัดสินใจได้" },
        { q: "คำถาม เล่าถึงครั้งที่ข้อมูลขัดกับความเชื่อของหัวหน้า ใช้โครงตอบแบบใด", c: ["ตอบสั้นที่สุด", "STAR คือ สถานการณ์ งาน การกระทำ ผลลัพธ์", "ยกทฤษฎี", "เล่าตามเวลา"], a: 1, e: "STAR ทำให้คำตอบมีโครงและจบที่ผลลัพธ์" }
      ]
    },

    /* ---------- Data Science ---------- */
    ds1: {
      stage: "Data Science", title: "คณิตศาสตร์สำหรับ ML", weeks: 3,
      summary: "Linear algebra, แคลคูลัส และความน่าจะเป็นเท่าที่ต้องใช้เข้าใจว่าโมเดลทำงานอย่างไร",
      concepts: ["Vector และ Matrix", "Dot product", "Derivative และ Gradient", "Gradient descent", "Probability distribution", "Bayes' theorem", "NumPy"],
      outcomes: [
        "อธิบาย Gradient descent ด้วยภาพและโค้ด NumPy ไม่กี่บรรทัด",
        "คำนวณความน่าจะเป็นแบบมีเงื่อนไขในเคสจริงได้",
        "อ่านสมการในเอกสาร scikit-learn แล้วรู้ว่าหมายถึงอะไร"
      ],
      prompts: [
        { t: "คณิตผ่านโค้ด", p: "สอน [แนวคิดคณิต] โดยใช้โค้ด NumPy สั้น ๆ คู่กับคำอธิบาย ให้ผมรันแล้วเห็นผลทีละขั้น ลดสัญลักษณ์คณิตศาสตร์ให้น้อยที่สุด แต่ท้ายสุดค่อยโชว์สมการว่าตรงกับโค้ดส่วนไหน" },
        { t: "Gradient descent ด้วยมือ", p: "พาผมทำ Gradient descent ด้วยมือกับ Linear regression ข้อมูล 4 จุด คำนวณ 3 รอบแรกทีละขั้น ให้ผมคำนวณเองก่อนแล้วตรวจ" }
      ],
      resources: [
        { t: "Essence of Linear Algebra (3Blue1Brown)", u: "https://www.3blue1brown.com/topics/linear-algebra", k: "วิดีโอ" },
        { t: "Essence of Calculus (3Blue1Brown)", u: "https://www.3blue1brown.com/topics/calculus", k: "วิดีโอ" },
        { t: "NumPy: the absolute basics", u: "https://numpy.org/doc/stable/user/absolute_beginners.html", k: "เอกสาร" }
      ],
      project: { t: "Linear regression จากศูนย์", d: "เขียน Linear regression ด้วย NumPy ล้วนโดยใช้ Gradient descent แล้วเทียบผลกับ scikit-learn", out: "Notebook ที่มีกราฟ loss ลดลงตามรอบ" },
      quiz: [
        { q: "Gradient บอกอะไร", c: ["ค่าที่ดีที่สุดของโมเดล", "ทิศที่ loss เพิ่มเร็วที่สุด จึงเดินสวนทางเพื่อลด loss", "จำนวนรอบที่ต้องเทรน", "ความแม่นยำ"], a: 1, e: "Gradient descent เดินสวนทิศ Gradient เพื่อลด loss ทีละก้าว" },
        { q: "ตรวจโรคหายากที่พบ 1 ใน 1,000 ชุดตรวจแม่น 99% ผลเป็นบวก โอกาสป่วยจริงประมาณเท่าใด", c: ["99%", "50%", "ประมาณ 9%", "1%"], a: 2, e: "ตาม Bayes' theorem ผลบวกปลอมจากคนไม่ป่วยจำนวนมากทำให้โอกาสจริงต่ำกว่าที่คิด (ราว 9%)" }
      ]
    },
    ds2: {
      stage: "Data Science", title: "Machine Learning ด้วย scikit-learn", weeks: 4,
      summary: "สร้างโมเดล Regression, Classification และ Clustering ตั้งแต่เตรียมข้อมูลจนวัดผล",
      concepts: ["Supervised vs Unsupervised", "Train / Validation / Test", "Linear & Logistic regression", "Decision tree, Random forest", "Gradient boosting", "K-means", "Pipeline ใน scikit-learn"],
      outcomes: [
        "สร้าง Pipeline ที่เตรียมข้อมูลและเทรนโมเดลในขั้นเดียว",
        "เลือกโมเดลให้เหมาะกับปัญหาและอธิบายเหตุผลได้",
        "รู้จักและป้องกัน Data leakage"
      ],
      prompts: [
        { t: "เลือกโมเดลด้วยเหตุผล", p: "ปัญหาของผม: [อธิบายปัญหา] ข้อมูลมี [จำนวนแถว] แถว คอลัมน์คือ [รายการ] เป้าหมายคือทำนาย [target]\nช่วยพาคิด: นี่เป็นปัญหาแบบไหน ควรเริ่มจาก baseline อะไร โมเดลที่ควรลองมีอะไร และต้องระวัง leakage ตรงไหน" },
        { t: "หา Data leakage", p: "ตรวจโค้ด ML นี้ว่ามี Data leakage ไหม ถ้ามีอยู่บรรทัดไหน ทำไมเป็นปัญหา และแก้อย่างไร:\n\n[วางโค้ด]" }
      ],
      resources: [
        { t: "scikit-learn: Getting Started", u: "https://scikit-learn.org/stable/getting_started.html", k: "เอกสาร" },
        { t: "Intro to Machine Learning (Kaggle Learn)", u: "https://www.kaggle.com/learn/intro-to-machine-learning", k: "คอร์ส" },
        { t: "ML Zoomcamp (DataTalksClub)", u: "https://github.com/DataTalksClub/machine-learning-zoomcamp", k: "คอร์ส" }
      ],
      project: { t: "ทำนายลูกค้าที่จะเลิกใช้ (Churn)", d: "ใช้ชุดข้อมูล Telco churn บน Kaggle สร้างโมเดลอย่างน้อย 3 ตัว เทียบกับ baseline และอธิบายผลให้ฝ่ายการตลาด", out: "Notebook + สรุป 1 หน้าว่าควรโทรหาลูกค้ากลุ่มไหนก่อน" },
      quiz: [
        { q: "ทำ StandardScaler กับข้อมูลทั้งหมดก่อนแบ่ง train/test ปัญหาคืออะไร", c: ["ช้า", "Data leakage เพราะข้อมูล test รั่วเข้าไปตอน fit scaler", "โมเดลไม่ทำงาน", "ไม่มีปัญหา"], a: 1, e: "ต้อง fit ตัวแปลงข้อมูลกับ train เท่านั้น ใช้ Pipeline ช่วยป้องกันเรื่องนี้" },
        { q: "จัดกลุ่มลูกค้าโดยไม่มีคำตอบให้เรียน ใช้วิธีใด", c: ["Logistic regression", "K-means clustering", "Random forest classifier", "Linear regression"], a: 1, e: "ไม่มี label ให้เรียน จึงเป็น Unsupervised learning เช่น K-means" }
      ]
    },
    ds3: {
      stage: "Data Science", title: "Feature Engineering และการวัดผลโมเดล", weeks: 3,
      summary: "ส่วนที่ทำให้โมเดลดีขึ้นจริง คือสร้าง Feature จากความรู้ธุรกิจ เลือกตัวชี้วัดให้ถูก และอธิบายโมเดล",
      concepts: ["Encoding categorical", "Feature จากวันที่และพฤติกรรม", "Cross-validation", "Precision / Recall / F1 / ROC-AUC", "Imbalanced data", "Hyperparameter tuning", "Feature importance / SHAP"],
      outcomes: [
        "เลือก Metric ตามต้นทุนของการทำนายผิดแต่ละแบบ",
        "สร้าง Feature จากประวัติการซื้อจนโมเดลดีขึ้นวัดได้",
        "อธิบายให้ผู้ใช้เข้าใจว่าโมเดลตัดสินจากอะไร"
      ],
      prompts: [
        { t: "เลือก Metric จากต้นทุน", p: "โมเดลของผมทำนาย [อะไร] ถ้าทำนายผิดเป็นบวกปลอมเสียหาย [อธิบาย] ถ้าพลาดเคสจริงเสียหาย [อธิบาย]\nควรใช้ Metric อะไรเป็นหลัก ตั้ง threshold อย่างไร ช่วยพาคิดเป็นขั้น" },
        { t: "ระดมไอเดีย Feature", p: "ผมกำลังทำนาย [target] จากข้อมูล [ตารางและคอลัมน์] ช่วยเสนอ Feature 15 ตัวที่มาจากความเข้าใจธุรกิจ แบ่งกลุ่ม: พฤติกรรมล่าสุด ความถี่ มูลค่า เวลา และบอกว่าตัวไหนเสี่ยง leakage" }
      ],
      resources: [
        { t: "Feature Engineering (Kaggle Learn)", u: "https://www.kaggle.com/learn/feature-engineering", k: "คอร์ส" },
        { t: "scikit-learn: Model evaluation", u: "https://scikit-learn.org/stable/modules/model_evaluation.html", k: "เอกสาร" },
        { t: "SHAP documentation", u: "https://shap.readthedocs.io/", k: "เอกสาร" }
      ],
      project: { t: "ปรับโมเดล Churn ให้ดีขึ้น", d: "เพิ่ม Feature, ทำ Cross-validation, ปรับ threshold ตามต้นทุน และอธิบายด้วย SHAP", out: "ตารางเปรียบเทียบผลก่อนและหลัง + กราฟ SHAP" },
      quiz: [
        { q: "ข้อมูลตรวจจับการโกง มีโกงเพียง 1% โมเดลที่ทายว่าไม่โกงทุกรายได้ Accuracy 99% แปลว่า", c: ["โมเดลดีมาก", "Accuracy หลอกตา ต้องดู Recall และ Precision ของคลาสโกง", "ต้องเพิ่มข้อมูล", "ใช้ได้เลย"], a: 1, e: "ข้อมูลไม่สมดุลทำให้ Accuracy สูงได้โดยไม่จับโกงได้เลยสักราย" },
        { q: "ทำไมต้องใช้ Cross-validation", c: ["ให้เทรนเร็วขึ้น", "ประเมินผลได้เสถียรกว่าการแบ่ง validation ครั้งเดียว", "เพิ่มข้อมูล", "ลด Feature"], a: 1, e: "การวัดหลายรอบบนข้อมูลส่วนต่างกันช่วยลดโชคดีหรือโชคร้ายจากการแบ่งครั้งเดียว" }
      ]
    },
    ds4: {
      stage: "Data Science", title: "Deep Learning เบื้องต้น", weeks: 4,
      summary: "Neural network ทำงานอย่างไร เทรนด้วย PyTorch และใช้ Transfer learning กับภาพและข้อความ",
      concepts: ["Neuron, Layer, Activation", "Loss และ Backpropagation", "PyTorch Tensor / DataLoader", "Training loop", "Overfitting, Dropout", "CNN สำหรับภาพ", "Transfer learning"],
      outcomes: [
        "เขียน Training loop ของ PyTorch ได้และอธิบายแต่ละบรรทัด",
        "Fine-tune โมเดลที่เทรนมาแล้วกับข้อมูลภาพของตัวเอง",
        "อ่านกราฟ loss แล้วบอกได้ว่า overfit หรือ underfit"
      ],
      prompts: [
        { t: "Training loop ทีละบรรทัด", p: "เขียน Training loop ของ PyTorch ที่สั้นที่สุดสำหรับ classification แล้วอธิบายทีละบรรทัดว่าเกิดอะไรขึ้น โดยเฉพาะ zero_grad, backward, step และทำไมต้องเรียงแบบนี้" },
        { t: "วินิจฉัยกราฟ loss", p: "train loss ของผม: [ตัวเลขแต่ละ epoch]\nvalidation loss: [ตัวเลข]\nช่วยวินิจฉัยว่าเกิดอะไรขึ้น และเสนอสิ่งที่ควรลองเรียงตามความคุ้มค่า" }
      ],
      resources: [
        { t: "Practical Deep Learning for Coders (fast.ai)", u: "https://course.fast.ai/", k: "คอร์ส" },
        { t: "PyTorch Tutorials", u: "https://pytorch.org/tutorials/", k: "เอกสาร" },
        { t: "Neural Networks (3Blue1Brown)", u: "https://www.3blue1brown.com/topics/neural-networks", k: "วิดีโอ" }
      ],
      project: { t: "จำแนกภาพอาหารไทย", d: "เก็บภาพอาหารไทย 3–5 ประเภท แล้ว Fine-tune โมเดลภาพที่เทรนไว้แล้ว ทำหน้าเว็บทดลองด้วย Gradio หรือ Streamlit", out: "ลิงก์เดโม + Notebook การเทรน" },
      quiz: [
        { q: "train loss ลดต่อเนื่อง แต่ validation loss เริ่มเพิ่มขึ้น แปลว่า", c: ["Underfitting", "Overfitting", "Learning rate ต่ำไป", "โมเดลสมบูรณ์"], a: 1, e: "โมเดลเริ่มจำข้อมูลเทรนแทนการเรียนรู้รูปแบบทั่วไป ใช้ early stopping, dropout หรือเพิ่มข้อมูล" },
        { q: "มีภาพเพียง 300 ภาพ วิธีใดได้ผลดีที่สุด", c: ["เทรน CNN จากศูนย์", "Transfer learning จากโมเดลที่เทรนกับภาพจำนวนมากแล้ว", "ใช้ Linear regression", "ไม่ควรทำ"], a: 1, e: "โมเดลที่เทรนมาแล้วรู้จักลักษณะภาพทั่วไป เราแค่ปรับส่วนท้ายให้รู้จักคลาสของเรา" }
      ]
    },
    ds5: {
      stage: "Data Science", title: "LLM และ GenAI สำหรับงานข้อมูล", weeks: 3,
      summary: "ใช้ LLM ทำงานกับข้อมูลจริงด้วย Embedding การค้นหาเชิงความหมาย RAG และการประเมินผล",
      concepts: ["Token และ Context window", "Prompt สำหรับระบบ (System prompt)", "Embedding", "Vector search", "RAG", "Structured output (JSON)", "ประเมินผล LLM"],
      outcomes: [
        "เรียก LLM API แล้วรับผลเป็น JSON ที่เอาไปใช้ต่อได้",
        "สร้างระบบถามตอบจากเอกสารของตัวเองด้วย RAG",
        "สร้างชุดทดสอบเพื่อวัดว่า Prompt ใหม่ดีกว่าเดิมจริง"
      ],
      prompts: [
        { t: "ออกแบบ RAG", p: "ผมอยากทำระบบถามตอบจาก [ชนิดเอกสาร จำนวน ภาษา] สำหรับ [ผู้ใช้] ช่วยออกแบบเป็นขั้น: แบ่ง chunk อย่างไร ใช้ embedding แบบไหน เก็บที่ไหน ดึงกี่ชิ้น และวัดผลอย่างไร บอก trade-off ของแต่ละทางเลือก" },
        { t: "สร้างชุดทดสอบ", p: "ช่วยสร้างชุดทดสอบ 20 ข้อสำหรับ LLM ที่ทำหน้าที่ [งาน] ครอบคลุมกรณีปกติ กรณีขอบ และกรณีที่ควรปฏิเสธ แต่ละข้อมี input และเกณฑ์ตัดสินว่าผ่าน" }
      ],
      resources: [
        { t: "Hugging Face Learn", u: "https://huggingface.co/learn", k: "คอร์ส" },
        { t: "Claude API Docs", u: "https://docs.claude.com/", k: "เอกสาร" },
        { t: "Sentence Transformers", u: "https://www.sbert.net/", k: "เอกสาร" }
      ],
      project: { t: "ผู้ช่วยตอบคำถามจากเอกสารไทย", d: "สร้าง RAG จากเอกสารสาธารณะไทย เช่น คู่มือสวัสดิการหรือประกาศรัฐ พร้อมชุดทดสอบ 20 ข้อ", out: "Repo บน GitHub + ผลทดสอบก่อนและหลังปรับ" },
      quiz: [
        { q: "RAG ช่วยแก้ปัญหาใดของ LLM", c: ["ทำให้ตอบเร็วขึ้น", "ให้ LLM ตอบจากเอกสารเฉพาะขององค์กรที่ไม่ได้อยู่ในข้อมูลเทรน", "ลดค่าใช้จ่ายเป็นศูนย์", "ทำให้ไม่ต้องเขียน Prompt"], a: 1, e: "RAG ดึงเนื้อหาที่เกี่ยวข้องมาใส่ใน Prompt ทำให้ตอบจากแหล่งที่ตรวจสอบได้" },
        { q: "เปลี่ยน Prompt แล้วรู้สึกว่าดีขึ้น ควรยืนยันอย่างไร", c: ["ลองถาม 1–2 คำถาม", "รันชุดทดสอบเดียวกันกับ Prompt เก่าและใหม่ แล้วเทียบคะแนน", "ถามเพื่อน", "ดูความยาวคำตอบ"], a: 1, e: "ชุดทดสอบคงที่ทำให้เทียบได้ตรงกันและเห็นกรณีที่แย่ลง" }
      ]
    },
    ds6: {
      stage: "Data Science", title: "MLOps เบื้องต้นและ Portfolio DS", weeks: 3,
      summary: "นำโมเดลออกจาก Notebook ไปใช้งานจริง ติดตามผล และรวม Portfolio ที่พร้อมสมัครงาน",
      concepts: ["Experiment tracking (MLflow)", "บันทึกและโหลดโมเดล", "สร้าง API ด้วย FastAPI", "Docker", "Model monitoring / drift", "Streamlit demo", "Case interview DS"],
      outcomes: [
        "บันทึกการทดลองทุกครั้งจนย้อนดูได้ว่าโมเดลไหนมาจากอะไร",
        "ห่อโมเดลเป็น API ที่รันใน Docker ได้",
        "มี Portfolio DS 3 ชิ้นพร้อมเดโมที่กดลองได้"
      ],
      prompts: [
        { t: "จาก Notebook เป็น API", p: "ผมมีโมเดล scikit-learn ที่บันทึกเป็นไฟล์แล้ว รับ input [รายการ feature] ช่วยพาทำ FastAPI ที่มี endpoint /predict ตรวจ input ให้ถูกชนิด และ Dockerfile ให้รันได้ อธิบายทีละไฟล์" },
        { t: "Mock interview DS", p: "สัมภาษณ์ผมตำแหน่ง Data Scientist ด้วยเคส ML 1 เคสจากธุรกิจไทย ถามทีละคำถามตั้งแต่นิยามปัญหา ข้อมูล โมเดล การวัดผล ไปจนถึงการนำไปใช้ ท้ายสุดประเมินตามเกณฑ์ที่บริษัทใหญ่ใช้" }
      ],
      resources: [
        { t: "MLOps Zoomcamp (DataTalksClub)", u: "https://github.com/DataTalksClub/mlops-zoomcamp", k: "คอร์ส" },
        { t: "MLflow Documentation", u: "https://mlflow.org/docs/latest/index.html", k: "เอกสาร" },
        { t: "FastAPI Tutorial", u: "https://fastapi.tiangolo.com/tutorial/", k: "เอกสาร" },
        { t: "Streamlit Docs", u: "https://docs.streamlit.io/", k: "เอกสาร" }
      ],
      project: { t: "Churn model ที่ใช้งานได้จริง", d: "นำโมเดล Churn มาทำ API + Docker + หน้าเดโม Streamlit พร้อมบันทึกการทดลองใน MLflow", out: "Repo ที่คนอื่น clone แล้วรันได้ด้วยคำสั่งเดียว" },
      quiz: [
        { q: "โมเดลแม่นมากตอนเทรน แต่ผ่านไป 3 เดือนผลแย่ลง สาเหตุที่น่าจะเป็นที่สุด", c: ["โค้ดเสีย", "Data drift คือลักษณะข้อมูลจริงเปลี่ยนไปจากตอนเทรน", "เซิร์ฟเวอร์ช้า", "Feature มากไป"], a: 1, e: "พฤติกรรมลูกค้าและตลาดเปลี่ยนเสมอ จึงต้อง monitor และเทรนใหม่เป็นระยะ" },
        { q: "Experiment tracking ช่วยอะไร", c: ["ทำให้โมเดลแม่นขึ้นเอง", "บันทึกพารามิเตอร์ ข้อมูล และผลของทุกการทดลองให้ย้อนดูและทำซ้ำได้", "ลดเวลาเทรน", "แทน Git"], a: 1, e: "เมื่อทดลองหลายสิบรอบ การบันทึกอย่างเป็นระบบทำให้รู้ว่าโมเดลที่ดีที่สุดมาจากการตั้งค่าใด" }
      ]
    },

    /* ---------- Data Engineering ---------- */
    de1: {
      stage: "Data Engineering", title: "Linux, Command line และ Git", weeks: 2,
      summary: "เครื่องมือพื้นฐานที่วิศวกรใช้ทุกวัน ทั้งเทอร์มินัล การจัดการไฟล์ และการเก็บโค้ดด้วย Git",
      concepts: ["คำสั่ง Shell พื้นฐาน", "Pipe และ redirect", "สิทธิ์ไฟล์", "Environment variable", "Git: commit, branch, merge", "Pull request", "SSH key"],
      outcomes: [
        "จัดการไฟล์ CSV ขนาดใหญ่ด้วยคำสั่ง head, wc, grep, sort",
        "ทำงานบน branch แล้วเปิด Pull request ได้",
        "เก็บรหัสผ่านไว้ใน environment variable ไม่ใช่ในโค้ด"
      ],
      prompts: [
        { t: "ฝึก Shell เป็นเกม", p: "ทำเกมฝึก Linux command line ให้ผม: ให้สถานการณ์ทีละข้อ เช่น หาไฟล์ CSV ที่ใหญ่ที่สุดในโฟลเดอร์ นับแถวที่มีคำว่า error ผมตอบเป็นคำสั่ง คุณตรวจและอธิบาย ทั้งหมด 10 ด่าน ยากขึ้นเรื่อย ๆ" },
        { t: "กู้ Git", p: "ผมใช้ Git แล้วเจอปัญหา: [อธิบายสิ่งที่ทำและข้อความที่เห็น]\nอธิบายว่าเกิดอะไรขึ้น ทางแก้ที่ปลอดภัยที่สุด และคำสั่งไหนที่ห้ามใช้เพราะจะทำงานหาย" }
      ],
      resources: [
        { t: "The Missing Semester (MIT)", u: "https://missing.csail.mit.edu/", k: "คอร์ส" },
        { t: "Pro Git Book", u: "https://git-scm.com/book/en/v2", k: "หนังสือ" },
        { t: "Learn Git Branching", u: "https://learngitbranching.js.org/", k: "ฝึกมือ" }
      ],
      project: { t: "Script ดาวน์โหลดและสรุปข้อมูล", d: "เขียน Shell หรือ Python script ที่ดาวน์โหลดข้อมูลเปิด แยกไฟล์ตามวันที่ และสรุปจำนวนแถว แล้วเก็บบน GitHub ด้วย commit ที่มีความหมาย", out: "Repo พร้อม README วิธีรัน" },
      quiz: [
        { q: "นับจำนวนแถวในไฟล์ sales.csv ใช้คำสั่งใด", c: ["count sales.csv", "wc -l sales.csv", "ls -l sales.csv", "cat -n"], a: 1, e: "wc -l นับจำนวนบรรทัด อย่าลืมว่ารวมบรรทัดหัวตารางด้วย" },
        { q: "รหัสผ่านฐานข้อมูลควรเก็บที่ไหน", c: ["ในโค้ดแล้ว commit", "ใน environment variable หรือ Secret manager และไม่ commit ลง Git", "ใน README", "ในชื่อไฟล์"], a: 1, e: "รหัสที่หลุดเข้า Git จะอยู่ในประวัติตลอด แม้ลบทีหลัง" }
      ]
    },
    de2: {
      stage: "Data Engineering", title: "Data Modeling และ Data Warehouse", weeks: 3,
      summary: "ออกแบบโครงสร้างข้อมูลที่ Query เร็ว ตีความตรงกัน และรองรับการเติบโต",
      concepts: ["OLTP vs OLAP", "Normalization", "Star schema กับ Fact และ Dimension", "Grain", "Slowly Changing Dimension", "Partition และ Clustering", "Data lake / Lakehouse"],
      outcomes: [
        "ออกแบบ Star schema จากระบบขายหน้าร้านได้",
        "กำหนด Grain ของ Fact table ได้ชัดก่อนเริ่มสร้าง",
        "เลือก SCD Type 1 หรือ 2 ได้ตามความต้องการธุรกิจ"
      ],
      prompts: [
        { t: "ออกแบบ Star schema ด้วยกัน", p: "ธุรกิจของผมคือ [อธิบาย] ระบบต้นทางมีตาราง [รายการ] ผู้ใช้อยากวิเคราะห์ [คำถาม]\nช่วยพาออกแบบ Star schema ทีละขั้น เริ่มจากถามผมว่า grain คืออะไร อย่าเพิ่งให้คำตอบทั้งหมด" },
        { t: "SCD ด้วยตัวอย่าง", p: "อธิบาย Slowly Changing Dimension Type 1, 2 และ 3 ด้วยตัวอย่างลูกค้าที่ย้ายจังหวัด แสดงตารางก่อนและหลังของแต่ละแบบ และบอกว่าเมื่อไรควรใช้แบบไหน" }
      ],
      resources: [
        { t: "Kimball Dimensional Modeling Techniques", u: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/", k: "บทความ" },
        { t: "BigQuery sandbox (ใช้ฟรี)", u: "https://cloud.google.com/bigquery/docs/sandbox", k: "เครื่องมือ" },
        { t: "Data Engineering Zoomcamp (DataTalksClub)", u: "https://github.com/DataTalksClub/data-engineering-zoomcamp", k: "คอร์ส" }
      ],
      project: { t: "Warehouse ของร้านกาแฟ", d: "แปลงตารางในสนามฝึกเป็น Star schema (fact_sales, dim_customer, dim_product, dim_date) แล้วเขียน Query รายงานเดิมใหม่บนโครงสร้างนี้", out: "ER diagram + SQL สร้างตาราง + Query ตัวอย่าง" },
      quiz: [
        { q: "Grain ของ fact_sales ที่เก็บ 1 แถวต่อสินค้า 1 รายการในใบเสร็จ คือ", c: ["รายวัน", "ต่อใบเสร็จ", "ต่อรายการสินค้าในใบเสร็จ", "ต่อลูกค้า"], a: 2, e: "Grain คือความหมายของ 1 แถว การระบุให้ชัดป้องกันการนับซ้ำ" },
        { q: "ต้องการรู้ยอดขายตามจังหวัดที่ลูกค้าอยู่ ณ วันที่ซื้อ แม้ภายหลังจะย้าย ใช้แบบใด", c: ["SCD Type 1", "SCD Type 2", "ลบข้อมูลเก่า", "ไม่ต้องเก็บ"], a: 1, e: "Type 2 เพิ่มแถวใหม่พร้อมช่วงเวลาที่มีผล จึงเก็บประวัติได้" }
      ]
    },
    de3: {
      stage: "Data Engineering", title: "ELT และ dbt", weeks: 3,
      summary: "แปลงข้อมูลใน Warehouse ด้วย SQL อย่างเป็นระบบ มีทดสอบ มีเอกสาร และตรวจย้อนที่มาได้",
      concepts: ["ETL vs ELT", "dbt model และ ref()", "Staging / Intermediate / Mart", "Tests: unique, not_null, relationships", "Incremental model", "Documentation และ Lineage", "Sources และ freshness"],
      outcomes: [
        "จัดโครงโปรเจกต์ dbt เป็นชั้น staging ถึง mart",
        "เขียน Test ที่จับข้อมูลผิดก่อนถึง Dashboard",
        "เปิด Lineage graph อธิบายที่มาของตัวเลขได้"
      ],
      prompts: [
        { t: "จัดโครง dbt", p: "ผมมีตารางดิบ [รายการตาราง] ใน [BigQuery/Snowflake/DuckDB] และต้องการ mart สำหรับ [รายงาน]\nช่วยวางโครงโปรเจกต์ dbt: model อะไรอยู่ชั้นไหน ชื่อไฟล์ และ test ที่ควรมี ยังไม่ต้องเขียน SQL ครบ" },
        { t: "เขียน Test จากเหตุการณ์จริง", p: "เมื่อเดือนก่อน Dashboard แสดงยอดขายเกินจริงเพราะ [สาเหตุ] ช่วยเขียน dbt test ที่จะจับปัญหานี้ได้ก่อนข้อมูลถึง Dashboard และอธิบายว่า test ทำงานอย่างไร" }
      ],
      resources: [
        { t: "dbt Learn (คอร์สฟรี)", u: "https://learn.getdbt.com/", k: "คอร์ส" },
        { t: "dbt Docs", u: "https://docs.getdbt.com/", k: "เอกสาร" },
        { t: "DuckDB: ฐานข้อมูลสำหรับฝึกบนเครื่อง", u: "https://duckdb.org/docs/", k: "เครื่องมือ" }
      ],
      project: { t: "dbt + DuckDB บนเครื่อง", d: "สร้างโปรเจกต์ dbt กับ DuckDB จากข้อมูลร้านกาแฟ มีอย่างน้อย 3 ชั้นและ 10 tests", out: "Repo + ภาพ Lineage graph" },
      quiz: [
        { q: "ข้อดีหลักของ ref() ใน dbt คือ", c: ["ทำให้ SQL สั้นลง", "dbt รู้ลำดับการรันและสร้าง Lineage ให้อัตโนมัติ", "เร็วขึ้น", "ไม่ต้องมีฐานข้อมูล"], a: 1, e: "ref() บอกความสัมพันธ์ระหว่าง model ทำให้รันตามลำดับถูกและตรวจย้อนที่มาได้" },
        { q: "order_id ใน mart ซ้ำกันทำให้ยอดขายเกินจริง ควรมี test ใด", c: ["not_null", "unique บน order_id", "accepted_values", "ไม่ต้องมี"], a: 1, e: "unique test จับการซ้ำได้ทันทีหลังรัน" }
      ]
    },
    de4: {
      stage: "Data Engineering", title: "Orchestration และ Docker", weeks: 3,
      summary: "ให้ Pipeline รันเองตามเวลา ลองใหม่เมื่อพัง แจ้งเตือนเมื่อผิด และรันเหมือนกันทุกเครื่องด้วย Docker",
      concepts: ["DAG และ Task", "Schedule และ Backfill", "Idempotency", "Retry และ Alert", "Airflow / Dagster / Prefect", "Docker image และ container", "docker compose"],
      outcomes: [
        "เขียน DAG ที่ดึงข้อมูล โหลด และรัน dbt ตามลำดับ",
        "ออกแบบ Task ให้รันซ้ำแล้วผลไม่ซ้ำซ้อน",
        "รัน Airflow บนเครื่องด้วย docker compose"
      ],
      prompts: [
        { t: "ออกแบบ Pipeline ที่ทนพัง", p: "Pipeline ของผม: [ขั้นตอน] รันทุก [ความถี่] ช่วยวิเคราะห์ว่าแต่ละขั้นพังได้อย่างไร ถ้ารันซ้ำจะเกิดอะไร และควรออกแบบให้ idempotent อย่างไร" },
        { t: "อ่าน Dockerfile", p: "อธิบาย Dockerfile นี้ทีละบรรทัด ชี้จุดที่ทำให้ image ใหญ่หรือ build ช้า และแนะนำวิธีปรับ:\n\n[วาง Dockerfile]" }
      ],
      resources: [
        { t: "Apache Airflow Docs", u: "https://airflow.apache.org/docs/", k: "เอกสาร" },
        { t: "Docker: Get started", u: "https://docs.docker.com/get-started/", k: "เอกสาร" },
        { t: "Dagster Docs", u: "https://docs.dagster.io/", k: "เอกสาร" }
      ],
      project: { t: "Pipeline รายวันแบบอัตโนมัติ", d: "ทำ DAG ที่ดึงข้อมูลเปิด (เช่น อัตราแลกเปลี่ยนหรือคุณภาพอากาศ) โหลดเข้า DuckDB หรือ BigQuery และรัน dbt ทุกวัน", out: "Repo ที่รันด้วย docker compose up ได้" },
      quiz: [
        { q: "Task ที่ idempotent หมายถึง", c: ["รันเร็ว", "รันซ้ำกี่ครั้งกับช่วงข้อมูลเดิมก็ได้ผลเหมือนรันครั้งเดียว", "ไม่มีวันพัง", "รันขนานได้"], a: 1, e: "ทำให้ retry และ backfill ได้อย่างปลอดภัยโดยข้อมูลไม่ซ้ำ" },
        { q: "Docker ช่วยแก้ปัญหาใด", c: ["ข้อมูลหาย", "โค้ดรันได้บนเครื่องผม แต่ไม่ได้บนเครื่องอื่น", "SQL ช้า", "ต้นทุน Cloud"], a: 1, e: "Container รวมโค้ดและสภาพแวดล้อมไว้ด้วยกัน รันที่ไหนก็เหมือนกัน" }
      ]
    },
    de5: {
      stage: "Data Engineering", title: "Cloud และ Big Data", weeks: 4,
      summary: "ประมวลผลข้อมูลขนาดใหญ่ด้วย Spark และ Cloud Warehouse โดยคุมค่าใช้จ่ายได้",
      concepts: ["Cloud storage (S3 / GCS)", "BigQuery / Snowflake", "Columnar format: Parquet", "Spark: DataFrame, lazy evaluation", "Partition และ Shuffle", "IAM และสิทธิ์", "ต้นทุนต่อ Query"],
      outcomes: [
        "แปลง CSV เป็น Parquet แบบแบ่ง partition แล้วเทียบความเร็วและต้นทุน",
        "เขียนงาน Spark ที่ประมวลผลข้อมูลหลายสิบล้านแถว",
        "ประมาณค่าใช้จ่ายก่อนรัน Query ใหญ่"
      ],
      prompts: [
        { t: "ลดต้นทุน Query", p: "Query นี้ใน BigQuery สแกนข้อมูล [ขนาด] ต่อครั้งและรันวันละ [จำนวน] ครั้ง ตารางมีคอลัมน์ [รายการ] ช่วยหาวิธีลดข้อมูลที่สแกน เช่น partition, clustering, เลือกคอลัมน์ และประมาณว่าลดได้เท่าไร:\n\n[วาง SQL]" },
        { t: "Spark แบบเข้าใจ", p: "อธิบายว่าเกิดอะไรขึ้นเมื่อรันโค้ด Spark นี้: stage ไหนเกิด shuffle ทำไม และจะลด shuffle ได้อย่างไร:\n\n[วางโค้ด]" }
      ],
      resources: [
        { t: "Apache Spark Documentation", u: "https://spark.apache.org/docs/latest/", k: "เอกสาร" },
        { t: "Google Cloud Skills Boost", u: "https://www.cloudskillsboost.google/", k: "คอร์ส" },
        { t: "Apache Parquet", u: "https://parquet.apache.org/docs/", k: "เอกสาร" }
      ],
      project: { t: "วิเคราะห์ข้อมูลแท็กซี่ NYC ด้วย Spark", d: "ใช้ชุดข้อมูล NYC Taxi (ใช้ใน DE Zoomcamp) โหลดเข้า Cloud storage แปลงเป็น Parquet และสรุปด้วย Spark กับ BigQuery", out: "Repo + ตารางเทียบเวลาและต้นทุนระหว่างวิธี" },
      quiz: [
        { q: "ทำไม Parquet มักเร็วและถูกกว่า CSV ใน Warehouse", c: ["ไฟล์มีสี", "เก็บแบบคอลัมน์และบีบอัด จึงอ่านเฉพาะคอลัมน์ที่ใช้", "ไม่มีหัวตาราง", "แก้ไขง่ายกว่า"], a: 1, e: "Columnar format อ่านเฉพาะคอลัมน์ที่ Query ต้องใช้ จึงสแกนข้อมูลน้อยลง" },
        { q: "ตารางใหญ่ที่ Query ส่วนใหญ่กรองตามวันที่ ควรทำอะไรก่อน", c: ["เพิ่มคอลัมน์", "Partition ตามวันที่", "แบ่งเป็นหลายตารางด้วยมือ", "ใช้ SELECT *"], a: 1, e: "Partition ทำให้ Warehouse ข้ามข้อมูลวันที่ไม่เกี่ยวข้องได้" }
      ]
    },
    de6: {
      stage: "Data Engineering", title: "Streaming, Data Quality และ Portfolio DE", weeks: 3,
      summary: "ข้อมูลแบบเรียลไทม์ การดูแลคุณภาพข้อมูล และ Portfolio ที่แสดง Pipeline ครบวงจร",
      concepts: ["Batch vs Streaming", "Kafka: topic, producer, consumer", "Event time vs processing time", "Data contract", "Data quality checks", "Observability", "System design interview"],
      outcomes: [
        "สร้าง producer และ consumer อย่างง่ายบน Kafka",
        "วางเกณฑ์คุณภาพข้อมูลและแจ้งเตือนเมื่อไม่ผ่าน",
        "อธิบายสถาปัตยกรรม Pipeline ของตัวเองบนกระดานได้ใน 10 นาที"
      ],
      prompts: [
        { t: "System design interview", p: "สัมภาษณ์ผมตำแหน่ง Data Engineer ด้วยโจทย์ system design: ออกแบบ Pipeline สำหรับ [ระบบ เช่น แอปส่งอาหารที่ต้องการ Dashboard ยอดขายเกือบเรียลไทม์] ถามทีละคำถาม ให้ผมเสนอและคุณท้าทาย ท้ายสุดประเมินจุดแข็งจุดอ่อน" },
        { t: "วางเกณฑ์คุณภาพข้อมูล", p: "ตาราง [ชื่อ] มีคอลัมน์ [รายการ] ใช้ทำ [รายงาน] ช่วยเสนอ Data quality checks แบ่งเป็น ความครบ ความถูกต้อง ความสดใหม่ ความสม่ำเสมอ พร้อมระดับความรุนแรงว่าอันไหนต้องหยุด Pipeline" }
      ],
      resources: [
        { t: "Apache Kafka Quickstart", u: "https://kafka.apache.org/quickstart", k: "เอกสาร" },
        { t: "Great Expectations (GX) Docs", u: "https://docs.greatexpectations.io/", k: "เอกสาร" },
        { t: "Data Engineering Zoomcamp", u: "https://github.com/DataTalksClub/data-engineering-zoomcamp", k: "คอร์ส" }
      ],
      project: { t: "Pipeline ครบวงจร (Capstone)", d: "ดึงข้อมูลเปิด โหลดเข้า Cloud แปลงด้วย dbt ตรวจคุณภาพ รันด้วย Orchestrator แล้วแสดงบน Dashboard", out: "Repo พร้อมแผนภาพสถาปัตยกรรมและวิดีโอสาธิต 3 นาที" },
      quiz: [
        { q: "รายงานต้องการยอดขายรายวัน อัปเดตวันละครั้งตอนเช้า ควรใช้แบบใด", c: ["Streaming ด้วย Kafka", "Batch pipeline รายวัน", "Real-time ML", "แก้ Excel ด้วยมือ"], a: 1, e: "เลือกความซับซ้อนให้พอดีกับความต้องการ Batch ง่ายกว่าและถูกกว่ามากเมื่อไม่ต้องการเรียลไทม์" },
        { q: "Data contract คืออะไร", c: ["สัญญาจ้างงาน", "ข้อตกลงระหว่างทีมต้นทางกับทีมใช้ข้อมูลเรื่อง schema ความหมาย และคุณภาพ", "ไฟล์ CSV", "สิทธิ์ใช้ Cloud"], a: 1, e: "ช่วยให้การเปลี่ยนแปลงฝั่งต้นทางไม่ทำ Pipeline ปลายทางพังโดยไม่รู้ตัว" }
      ]
    }
  },

  fitQuiz: [
    { q: "งานแบบไหนทำแล้วสนุกที่สุด", c: [
      { t: "หาคำตอบว่าทำไมยอดขายเปลี่ยน แล้วเล่าให้คนอื่นเข้าใจ", w: { da: 3, ds: 1, de: 0 } },
      { t: "ทดลองสร้างสิ่งที่ทำนายหรือตัดสินใจได้เอง", w: { da: 0, ds: 3, de: 1 } },
      { t: "สร้างระบบที่ทำงานเองอัตโนมัติ ไม่พัง", w: { da: 0, ds: 1, de: 3 } }
    ]},
    { q: "ถ้าต้องอยู่กับสิ่งนี้ทั้งวัน เลือกอะไร", c: [
      { t: "Dashboard และสไลด์นำเสนอ", w: { da: 3, ds: 0, de: 0 } },
      { t: "Notebook ที่เต็มไปด้วยการทดลอง", w: { da: 1, ds: 3, de: 0 } },
      { t: "โค้ด เทอร์มินัล และ Cloud", w: { da: 0, ds: 1, de: 3 } }
    ]},
    { q: "ความรู้สึกต่อคณิตศาสตร์", c: [
      { t: "ใช้ได้ถ้าเห็นว่าเอาไปใช้ทำอะไร", w: { da: 2, ds: 0, de: 2 } },
      { t: "ชอบ อยากรู้ว่าเบื้องหลังทำงานอย่างไร", w: { da: 0, ds: 3, de: 0 } },
      { t: "ไม่ค่อยชอบ ชอบตรรกะและระบบมากกว่า", w: { da: 1, ds: 0, de: 3 } }
    ]},
    { q: "อยากคุยกับใครบ่อยที่สุดในที่ทำงาน", c: [
      { t: "ฝ่ายธุรกิจ การตลาด ผู้บริหาร", w: { da: 3, ds: 1, de: 0 } },
      { t: "ทีม Product และนักวิจัย", w: { da: 0, ds: 3, de: 0 } },
      { t: "Software engineer และทีม Infrastructure", w: { da: 0, ds: 0, de: 3 } }
    ]},
    { q: "พื้นฐานตอนนี้ใกล้กับข้อไหนที่สุด", c: [
      { t: "ใช้ Excel คล่อง ทำรายงานบ่อย", w: { da: 3, ds: 0, de: 0 } },
      { t: "เรียนสายวิทย์ คณิต สถิติ หรือวิศวะ", w: { da: 0, ds: 3, de: 1 } },
      { t: "เคยเขียนโปรแกรมหรือดูแลระบบ IT", w: { da: 0, ds: 1, de: 3 } }
    ]},
    { q: "อยากเริ่มทำงานสาย Data เร็วแค่ไหน", c: [
      { t: "ภายใน 6 เดือน", w: { da: 3, ds: 0, de: 1 } },
      { t: "ใช้เวลาปีกว่าได้ ขอให้ลึก", w: { da: 0, ds: 3, de: 1 } },
      { t: "ประมาณ 1 ปี", w: { da: 1, ds: 1, de: 2 } }
    ]},
    { q: "ผลงานแบบไหนที่ภูมิใจที่สุด", c: [
      { t: "ข้อเสนอที่ผู้บริหารเอาไปใช้ตัดสินใจ", w: { da: 3, ds: 1, de: 0 } },
      { t: "โมเดลที่แม่นกว่าเดิมจนวัดผลได้", w: { da: 0, ds: 3, de: 0 } },
      { t: "ระบบที่ทั้งบริษัทพึ่งพาทุกวัน", w: { da: 0, ds: 0, de: 3 } }
    ]}
  ],

  promptLibrary: [
    { g: "เรียนเรื่องใหม่", t: "แผนเรียนจากศูนย์", p: "ผมอยากเรียน [หัวข้อ] เพื่อ [เป้าหมาย] มีเวลา [ชั่วโมง] ชั่วโมงต่อสัปดาห์ เป็นเวลา [สัปดาห์] สัปดาห์ ตอนนี้รู้ [พื้นฐานที่มี]\nช่วยวางแผนรายสัปดาห์ แต่ละสัปดาห์มีสิ่งที่ต้องเรียน แบบฝึก และวิธีวัดว่าผ่าน" },
    { g: "เรียนเรื่องใหม่", t: "Feynman technique", p: "ผมจะอธิบาย [แนวคิด] ให้คุณฟังเหมือนสอนเด็ก ม.3 ช่วยทำตัวเป็นนักเรียนที่ถามคำถามตรงจุดที่ผมอธิบายไม่ชัด จนกว่าผมจะอธิบายได้ครบ\n\nคำอธิบายของผม: [อธิบาย]" },
    { g: "ฝึกและทดสอบ", t: "สร้างแบบฝึกพร้อมข้อมูล", p: "สร้างแบบฝึก [SQL / pandas / สถิติ] เรื่อง [หัวข้อ] 5 ข้อ พร้อมข้อมูลตัวอย่างที่ผมรันได้จริง ใช้บริบทธุรกิจไทย ให้ทีละข้อ รอคำตอบผมก่อนไปข้อต่อไป" },
    { g: "ฝึกและทดสอบ", t: "ข้อสอบก่อนนอน", p: "ถามผม 10 ข้อแบบเร็ว ๆ เรื่อง [หัวข้อ] ที่เรียนวันนี้ ผสมทั้งแนวคิดและการใช้งาน ทีละข้อ ท้ายสุดบอกว่าเรื่องไหนต้องทบทวน" },
    { g: "โค้ดและการแก้ปัญหา", t: "ให้ใบ้ ไม่ให้เฉลย", p: "ผมติดปัญหานี้: [อธิบาย] โค้ดตอนนี้: [วางโค้ด]\nห้ามให้โค้ดที่แก้แล้ว ให้คำใบ้ทีละระดับ เริ่มจากใบ้กว้าง ๆ ถ้าผมยังติดค่อยใบ้ละเอียดขึ้น" },
    { g: "โค้ดและการแก้ปัญหา", t: "Code review ก่อนส่งงาน", p: "รีวิวโค้ดนี้แบบ Senior ในทีม Data ดูความถูกต้อง ความอ่านง่าย ประสิทธิภาพ และกรณีขอบ เรียงจากเรื่องที่สำคัญที่สุด:\n\n[วางโค้ด]" },
    { g: "โปรเจกต์และ Portfolio", t: "หาไอเดียโปรเจกต์", p: "ผมเรียนสาย [DA/DS/DE] มาถึงระดับ [ระดับ] สนใจเรื่อง [ความสนใจ] ช่วยเสนอไอเดียโปรเจกต์ Portfolio 5 อันที่ใช้ข้อมูลเปิดของไทยหรือข้อมูลที่หาได้จริง แต่ละอันบอกคำถามธุรกิจ แหล่งข้อมูล ทักษะที่ได้โชว์ และเวลาที่ใช้" },
    { g: "โปรเจกต์และ Portfolio", t: "เขียน README", p: "ช่วยเขียน README ของโปรเจกต์นี้ให้ผู้สัมภาษณ์อ่าน 1 นาทีแล้วเข้าใจ: ปัญหา ข้อมูล วิธี ผลลัพธ์ วิธีรัน ใช้ข้อมูลจากที่ผมให้เท่านั้น ห้ามแต่งตัวเลข\n\nรายละเอียด: [อธิบายโปรเจกต์]" },
    { g: "อาชีพและสัมภาษณ์", t: "วิเคราะห์ประกาศงาน", p: "วิเคราะห์ประกาศงานนี้: ทักษะที่ต้องมีจริง ทักษะที่เป็นข้อได้เปรียบ คำถามสัมภาษณ์ที่น่าจะเจอ และสิ่งที่ผมยังขาดเมื่อเทียบกับพื้นฐาน [พื้นฐานของผม]\n\n[วางประกาศงาน]" },
    { g: "อาชีพและสัมภาษณ์", t: "ซ้อมสัมภาษณ์", p: "สัมภาษณ์ผมตำแหน่ง [ตำแหน่ง] ระดับ [Junior/Mid] ที่บริษัท [ประเภทธุรกิจ] ผสม technical, case และ behavioral ถามทีละข้อ ให้คะแนนแต่ละข้อ และท้ายสุดสรุป 3 สิ่งที่ต้องปรับ" }
  ]
};
