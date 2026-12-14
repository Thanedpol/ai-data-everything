/* เนื้อหาเชิงลึก: พื้นฐานร่วม f1–f5 */
window.DEEP = window.DEEP || {};
Object.assign(window.DEEP, {
  f1: {
    lessons: [
      { t: "งาน Data ปี 2026 เปลี่ยนไปแค่ไหน", b: [
        "ทุกวันนี้ AI เขียน SQL ร่างโค้ด pandas และสรุปตารางได้ในไม่กี่วินาที คนที่ได้งานจึงไม่ใช่คนที่พิมพ์โค้ดเร็วที่สุด แต่เป็นคนที่รู้ว่าคำตอบไหนถูก ตัวเลขไหนผิดปกติ และคำถามธุรกิจข้อไหนควรถามต่อ",
        "ผลสำรวจนักวิเคราะห์ข้อมูลหลายชิ้นในปี 2026 ตรงกันว่าคนทำงานใช้ AI กันแทบทุกคน และทักษะที่สำคัญขึ้นคือการตรวจผลลัพธ์ของ AI (ดูแหล่งที่มาในหน้า อัปเดต 2026) ความหมายสำหรับคนเริ่มเรียนคือ คุณยังต้องเข้าใจ SQL สถิติ และข้อมูลจริง เพราะถ้าไม่เข้าใจ คุณจะตรวจงานของ AI ไม่ได้",
        { h: "อีกเรื่องที่เปลี่ยน คือ AI ต่อเข้าระบบข้อมูลได้เอง" },
        "Model Context Protocol (MCP) เป็นมาตรฐานเปิดที่ให้ AI เชื่อมกับฐานข้อมูล Data Warehouse และเครื่องมือ BI ได้โดยตรง ตอนนี้ดูแลโดย Agentic AI Foundation ภายใต้ Linux Foundation และเครื่องมือข้อมูลหลายตัวเปิด MCP server ให้ใช้แล้ว เช่น Power BI ที่เปิดรุ่นทดลองในปี 2026 ผลคือ AI ไม่ได้แค่ตอบคำถาม แต่รัน Query จริงได้ด้วย",
        { note: "สิ่งที่ต้องติดตัวไว้ตั้งแต่วันแรก ถ้าให้ AI เข้าถึงข้อมูล ให้สิทธิ์อ่านอย่างเดียว อ่าน Query ที่ AI จะรันก่อนกดยืนยัน และตรวจตัวเลขสำคัญด้วยวิธีที่สองทุกครั้ง" }
      ] },
      { t: "วงจรเรียน 4 จังหวะ ที่ใช้ได้กับทุกบทในเว็บนี้", b: [
        "การถาม AI แล้วอ่านคำตอบให้ความรู้สึกว่าเข้าใจ แต่พอต้องทำเองมักทำไม่ได้ วิธีที่ได้ผลคือบังคับให้ตัวเองดึงความรู้ออกมาใช้ ซึ่งงานวิจัยด้านการเรียนรู้เรียกว่า retrieval practice",
        { table: [
          ["จังหวะ", "ทำอะไร", "ใช้ AI อย่างไร"],
          ["1 เข้าใจ", "อ่านบทเรียน ดูตัวอย่างโค้ด", "ให้อธิบายซ้ำด้วยตัวอย่างที่ใกล้งานของคุณ"],
          ["2 ลองเอง", "ทำแบบฝึกโดยไม่ดูเฉลย", "ติดเมื่อไรให้ใบ้ทีละขั้น ห้ามขอโค้ดเต็ม"],
          ["3 ตรวจ", "รันโค้ด เทียบผลกับคำตอบ", "ให้ AI หาจุดอ่อนในโค้ดที่ผ่านแล้ว"],
          ["4 สอนกลับ", "อธิบายด้วยคำพูดตัวเองใน 5 บรรทัด", "ให้ AI ถามจี้จุดที่อธิบายไม่ชัด"]
        ] },
        "จังหวะที่ 4 คนมักข้าม แต่เป็นจังหวะที่บอกได้ชัดที่สุดว่าเข้าใจจริงหรือแค่คุ้นตา ถ้าอธิบายไม่ได้ ให้ย้อนไปจังหวะที่ 2"
      ] },
      { t: "โครง Prompt สำหรับการเรียน", b: [
        "Prompt ที่ได้คำตอบดีมีส่วนประกอบเดิมเสมอ ไม่ต้องจำสูตร แค่เช็กว่าครบ 5 ส่วนนี้",
        { table: [
          ["ส่วน", "บอกอะไร", "ตัวอย่าง"],
          ["บทบาท", "ให้ AI ทำหน้าที่อะไร", "เป็นติวเตอร์ SQL ที่ใจเย็น"],
          ["บริบท", "คุณเป็นใคร รู้อะไรแล้ว", "ทำงานบัญชี ใช้ Excel คล่อง ไม่เคยเขียนโค้ด"],
          ["งาน", "อยากได้อะไร", "สอน GROUP BY ให้ใช้กับรายงานยอดขายได้"],
          ["รูปแบบ", "คำตอบหน้าตาแบบไหน", "สอนทีละขั้น ขั้นละไม่เกิน 10 บรรทัด"],
          ["กติกา", "ห้ามหรือต้องทำอะไร", "ถามคำถาม 1 ข้อก่อนไปขั้นต่อไป ห้ามเฉลยทันที"]
        ] },
        { h: "เทียบ Prompt สองแบบ" },
        { code: "แบบที่ได้คำตอบกว้าง ๆ:\nสอน GROUP BY หน่อย\n\nแบบที่ได้คำตอบเอาไปใช้ได้:\nเป็นติวเตอร์ SQL ให้ผม ผมใช้ Excel ทำรายงานยอดขายรายเดือนทุกสัปดาห์\nแต่ไม่เคยเขียน SQL อยากใช้ GROUP BY ทำรายงานแบบเดียวกันได้\nสอนทีละขั้นด้วยตาราง orders(order_id, order_date, channel, amount)\nแต่ละขั้นถามผม 1 คำถาม รอผมตอบก่อน ถ้าผิดให้ใบ้ก่อนเฉลย", lang: "text" },
        "อีกเทคนิคที่ได้ผลคือแนบตัวอย่างข้อมูลจริงสัก 5 แถว (ที่ไม่ใช่ข้อมูลส่วนบุคคล) AI จะอธิบายด้วยคอลัมน์ของคุณเอง ไม่ใช่ตัวอย่างลอย ๆ"
      ] },
      { t: "AI ผิดตรงไหนบ่อย และตรวจอย่างไร", b: [
        "AI ไม่ได้ผิดแบบสุ่ม มันผิดเป็นรูปแบบ ถ้ารู้รูปแบบ คุณจะรู้ว่าต้องตรวจตรงไหน",
        { table: [
          ["รูปแบบที่ผิด", "ตัวอย่าง", "วิธีตรวจ"],
          ["แต่งฟังก์ชันหรือพารามิเตอร์", "เสนอพารามิเตอร์ที่ pandas ไม่มี", "รันจริง และเปิดเอกสารทางการ"],
          ["ใช้ความรู้รุ่นเก่า", "สอนวิธีที่ pandas 3 หรือ Airflow 3 เลิกใช้แล้ว", "บอกเวอร์ชันที่คุณใช้ใน Prompt แล้วถามว่ามีอะไรเปลี่ยน"],
          ["SQL ถูกไวยากรณ์แต่ผิดความหมาย", "JOIN แล้วแถวซ้ำ ยอดขายเกินจริง", "นับแถวก่อนและหลัง JOIN เทียบยอดรวมกับแหล่งที่สอง"],
          ["คำนวณตัวเลขในหัว", "บวกเลขหลายตัวแล้วพลาด", "ให้เขียนโค้ดคำนวณ แล้วรันเอง"],
          ["ตอบมั่นใจในเรื่องที่ไม่รู้", "อ้างสถิติที่ไม่มีแหล่ง", "ขอแหล่งอ้างอิง แล้วเปิดดูว่ามีจริง"]
        ] },
        "นิสัยที่ควรฝึกคือ **ตรวจด้วยวิธีที่สอง** ถ้าได้ยอดขายจาก SQL ให้ลองคำนวณจาก Pivot หรือ pandas อีกทาง ถ้าสองวิธีตรงกัน ความมั่นใจสูงขึ้นมาก"
      ] },
      { t: "ข้อมูลอะไรห้ามส่งให้ AI", b: [
        "ประเทศไทยมี พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (PDPA) ข้อมูลที่ระบุตัวคนได้ เช่น ชื่อ เบอร์โทร เลขบัตรประชาชน อีเมล ที่อยู่ ไม่ควรวางลงในแชต AI สาธารณะ ส่วนข้อมูลลับของบริษัท เช่น ยอดขายจริง สัญญา หรือโค้ดภายใน ให้ทำตามนโยบายบริษัท หลายบริษัทมี AI เวอร์ชันองค์กรที่อนุญาตให้ใช้ได้",
        { list: [
          "ฝึกด้วยข้อมูลสาธารณะหรือข้อมูลสมมติ เช่น ชุดข้อมูลร้านกาแฟในเว็บนี้ หรือ data.go.th",
          "ถ้าต้องถามเรื่องข้อมูลงาน ให้ส่งแค่ชื่อคอลัมน์และชนิดข้อมูล ไม่ต้องส่งค่าจริง",
          "ถ้าต้องส่งตัวอย่างแถว ให้แทนชื่อคนด้วยรหัส และปัดตัวเลขให้ไม่ตรงของจริง"
        ] }
      ] }
    ],
    pitfalls: [
      { t: "ให้ AI ทำแบบฝึกแทน", d: "ผ่านแบบฝึกแต่ทำงานจริงไม่ได้ ใช้ AI เป็นคนใบ้ ไม่ใช่คนทำ และตั้งกติกาใน Prompt ว่าห้ามเฉลยทันที" },
      { t: "เชื่อตัวเลขที่ AI คำนวณให้", d: "AI คำนวณเลขหลายหลักพลาดได้ ให้มันเขียนโค้ดหรือสูตรแทน แล้วคุณรันเอง" },
      { t: "ไม่บอกเวอร์ชันของเครื่องมือ", d: "คำตอบอาจเป็นวิธีที่เลิกใช้แล้ว บอกทุกครั้งว่าใช้ pandas, Power BI หรือ Airflow เวอร์ชันไหน" },
      { t: "ถามคำถามกว้างเกินไป", d: "ได้คำตอบกว้างกลับมา ใส่บริบท เป้าหมาย และตัวอย่างข้อมูลจริงลงไป" }
    ],
    lab: {
      exercises: [
        { kind: "num", t: "ตรวจตัวเลขที่ AI บอก", q: "สมมติ AI บอกว่า \"ในข้อมูลร้านกาแฟมีออเดอร์ที่ถูกยกเลิก 75 รายการ\" ตรวจเองด้วย SQL ในหน้าสนามฝึก (นับแถวใน `orders` ที่ status = 'ยกเลิก') แล้วพิมพ์จำนวนที่ถูกต้อง", sql: "SELECT COUNT(*) FROM orders WHERE status = 'ยกเลิก'", tol: 0, hint: "`SELECT COUNT(*) FROM orders WHERE status = 'ยกเลิก';`" },
        { kind: "sql", t: "ตรวจด้วยวิธีที่สอง", q: "AI บอกว่าช่องทางที่มีออเดอร์มากที่สุดคือ LINE จงเขียน SQL นับออเดอร์ทุกสถานะแยกตามช่องทาง (คอลัมน์ `channel`, `orders`) เพื่อดูว่าจริงไหม", starter: "SELECT channel, COUNT(*) AS orders\nFROM orders\n-- เติมส่วนที่ขาด\n", sol: "SELECT channel, COUNT(*) AS orders FROM orders GROUP BY channel;", ordered: false, hint: "ขาด `GROUP BY channel`" }
      ],
      mission: {
        t: "ตั้งติวเตอร์ส่วนตัวและสมุดบันทึกการเรียน",
        steps: [
          "เปิด Claude หรือ ChatGPT สร้างบทสนทนาใหม่ (ถ้าใช้ Claude ให้สร้าง Project ชื่อ Data Learning จะได้เก็บบริบทไว้ใช้ซ้ำ)",
          "คัดลอก Prompt ตั้งติวเตอร์จากแท็บ ให้ AI ช่วย แก้ข้อความใน [วงเล็บ] ให้ตรงกับคุณ แล้วส่ง",
          "เรียนกับ AI 20 นาทีในหัวข้อ SQL คืออะไร และใช้ทำอะไรในบริษัท",
          "สร้างเอกสาร (Google Docs หรือ Notion) ชื่อ Learning Log จดวันที่ สิ่งที่เรียน คำถามที่ยังค้าง และจุดที่ AI ตอบผิด",
          "จบวัน อธิบายสิ่งที่เรียนด้วยคำพูดตัวเอง 5 บรรทัด ส่งให้ AI ตรวจว่าขาดอะไร"
        ],
        done: ["มีบทสนทนาหรือ Project สำหรับเรียนโดยเฉพาะ", "มี Learning Log บันทึกวันแรกแล้ว", "เขียนสรุป 5 บรรทัดและให้ AI ตรวจแล้ว", "จดอย่างน้อย 1 จุดที่ต้องตรวจซ้ำเพราะไม่แน่ใจว่า AI ตอบถูก"]
      }
    },
    interview: [
      { q: "คุณใช้ AI ในการทำงานกับข้อมูลอย่างไร", a: "เล่าเป็นขั้น ว่าใช้ร่าง Query หรือโค้ด แล้วตรวจด้วยการนับแถว เทียบยอดรวมกับแหล่งที่สอง และอ่านทุกบรรทัดก่อนใช้ ยกตัวอย่างครั้งที่จับได้ว่า AI ผิด จะน่าเชื่อกว่าการบอกว่าใช้คล่อง" },
      { q: "ถ้า AI ให้ตัวเลขที่ต่างจาก Dashboard เดิม คุณจะทำอย่างไร", a: "ไม่เลือกข้างทันที ตรวจนิยามก่อน (นับออเดอร์ยกเลิกไหม ใช้วันสั่งหรือวันชำระ) แล้วตรวจช่วงเวลาและตัวกรอง ส่วนใหญ่ความต่างมาจากนิยามไม่ตรงกัน" }
    ],
    quiz2: [
      { q: "ข้อใดเป็นเหตุผลที่ดีที่สุดที่ยังต้องเรียน SQL แม้ AI เขียนให้ได้", c: ["AI เขียน SQL ไม่ได้", "เพื่อตรวจว่า SQL ที่ AI เขียนให้ความหมายตรงกับคำถามธุรกิจ", "บริษัทห้ามใช้ AI", "SQL จะหายไปเร็ว ๆ นี้"], a: 1, e: "SQL ที่รันผ่านอาจตอบผิดคำถาม คนที่เข้าใจ SQL จึงเป็นคนตรวจงานของ AI ได้" },
      { q: "MCP คืออะไร", c: ["ภาษาเขียนโปรแกรมใหม่", "มาตรฐานเปิดที่ให้ AI เชื่อมต่อเครื่องมือและแหล่งข้อมูลภายนอก", "ฐานข้อมูลของ Microsoft", "ใบรับรองวิชาชีพ"], a: 1, e: "Model Context Protocol ให้แอป AI เรียกใช้เครื่องมือ เช่น ฐานข้อมูลหรือ BI ผ่านมาตรฐานเดียวกัน" },
      { q: "ต้องการให้ AI ช่วยดู Query ที่ใช้กับข้อมูลลูกค้าจริง วิธีใดเหมาะที่สุด", c: ["วางข้อมูลลูกค้าทั้งหมดลงแชต", "ส่งเฉพาะ Query และโครงสร้างตาราง ไม่ส่งข้อมูลส่วนบุคคล", "ส่งภาพหน้าจอที่มีชื่อลูกค้า", "ไม่ต้องใช้ AI เลย"], a: 1, e: "AI ต้องการแค่โครงสร้างเพื่อช่วยเรื่อง Query ข้อมูลส่วนบุคคลไม่ควรออกนอกระบบที่บริษัทอนุญาต" }
    ]
  },

  f2: {
    lessons: [
      { t: "ตารางที่ดีหน้าตาเป็นอย่างไร (Tidy data)", b: [
        "เครื่องมือข้อมูลทุกตัว ตั้งแต่ Pivot Table, SQL ไปจนถึง pandas ทำงานง่ายที่สุดกับตารางที่มีกติกา 3 ข้อ คือ หนึ่งคอลัมน์เป็นหนึ่งตัวแปร หนึ่งแถวเป็นหนึ่งรายการ และหนึ่งช่องมีค่าเดียว",
        { table: [
          ["ปัญหาที่เจอบ่อย", "หน้าตา", "แก้เป็น"],
          ["เดือนเรียงเป็นคอลัมน์", "คอลัมน์ สินค้า, ม.ค., ก.พ., มี.ค.", "คอลัมน์ สินค้า, เดือน, ยอดขาย"],
          ["หลายค่าในช่องเดียว", "\"กาแฟ, ชา\"", "แยกเป็นหลายแถว"],
          ["ผสานเซลล์ (Merge cells)", "ชื่อภาคผสานหลายแถว", "เติมชื่อภาคทุกแถว"],
          ["แถวสรุปปนข้อมูล", "แถว \"รวม\" อยู่กลางตาราง", "ลบออก ให้ Pivot คำนวณเอง"]
        ] },
        "ข้อมูลที่ระบบส่งออกมาเป็นรูปแบบ Tidy อยู่แล้วเกือบทั้งหมด ปัญหามักเกิดจากไฟล์ที่คนทำด้วยมือ ถ้าต้องรับไฟล์จากทีมอื่นประจำ ให้ตกลงรูปแบบกันตั้งแต่แรก"
      ] },
      { t: "สูตรที่ใช้จริงทุกสัปดาห์", b: [
        "ไม่ต้องรู้สูตรเป็นร้อย ชุดนี้ครอบคลุมงานส่วนใหญ่ ใช้ได้ทั้ง Excel และ Google Sheets",
        { code: "=SUMIFS(F:F, C:C, \"เหนือ\", D:D, \"เมล็ดกาแฟ\")     รวมยอดเฉพาะภาคเหนือ หมวดเมล็ดกาแฟ\n=COUNTIFS(E:E, \"สำเร็จ\", G:G, \"LINE\")             นับออเดอร์สำเร็จทาง LINE\n=AVERAGEIFS(F:F, B:B, \">=\"&DATE(2025,1,1))          ค่าเฉลี่ยตั้งแต่ 1 ม.ค. 2025\n=XLOOKUP(B2, products!A:A, products!D:D, \"ไม่พบ\")   ดึงราคาสินค้าจากอีกชีต\n=IFERROR(F2/E2, 0)                                กันหารด้วยศูนย์\n=TEXT(B2, \"yyyy-mm\")                              แปลงวันที่เป็นเดือน ใช้จัดกลุ่ม", lang: "excel" },
        "XLOOKUP ดีกว่า VLOOKUP ตรงที่ไม่ต้องนับเลขคอลัมน์ และค้นหาไปทางซ้ายได้ ทั้ง Excel 365 และ Google Sheets รองรับแล้ว ถ้าเจอไฟล์เก่าที่ใช้ VLOOKUP ให้ระวังพารามิเตอร์ตัวสุดท้าย ต้องเป็น FALSE เพื่อหาค่าที่ตรงพอดี",
        { note: "Excel มี Copilot และ Google Sheets มี Gemini ช่วยเขียนสูตรได้แล้ว ใช้ได้ แต่ต้องอ่านสูตรที่ได้ทุกครั้งว่าอ้างช่วงเซลล์ถูกไหม สูตรที่อ้างคอลัมน์ผิดหนึ่งตัวยังให้ตัวเลขออกมาหน้าตาปกติ" }
      ] },
      { t: "Pivot Table สรุปข้อมูลหมื่นแถวในหนึ่งนาที", b: [
        "Pivot Table คือ GROUP BY แบบลากวาง มีช่องให้วาง 4 ช่อง",
        { table: [
          ["ช่อง", "ใส่อะไร", "เทียบกับ SQL"],
          ["Rows", "สิ่งที่จะแบ่งกลุ่มเป็นแถว เช่น ภาค", "GROUP BY region"],
          ["Columns", "สิ่งที่จะแบ่งเป็นคอลัมน์ เช่น ช่องทาง", "GROUP BY region, channel แล้วหมุนตาราง"],
          ["Values", "ตัวเลขที่จะสรุป เช่น SUM ยอดขาย", "SUM(revenue)"],
          ["Filters", "เงื่อนไขกรอง เช่น สถานะ = สำเร็จ", "WHERE status = 'สำเร็จ'"]
        ] },
        "ข้อมูลร้านกาแฟแยกเป็น 4 ตาราง ก่อนทำ Pivot ต้องรวมให้เป็นตารางเดียวด้วย XLOOKUP เช่น เพิ่มคอลัมน์ราคาและหมวดในตาราง order_items และดึงสถานะกับช่องทางจาก orders ขั้นตอนนี้คือการ JOIN แบบทำมือ พอไปเรียน SQL คุณจะเห็นว่ามันเป็นเรื่องเดียวกัน"
      ] },
      { t: "ทำความสะอาดข้อมูลไทยที่เจอบ่อย", b: [
        { table: [
          ["ปัญหา", "สังเกตอย่างไร", "แก้อย่างไร"],
          ["วันที่เป็น พ.ศ.", "ปีเป็น 2568 ทำให้คำนวณระยะเวลาผิด", "=DATE(YEAR(A2)-543, MONTH(A2), DAY(A2))"],
          ["ตัวเลขเก็บเป็นข้อความ", "ชิดซ้าย บวกแล้วได้ 0", "=VALUE(A2) หรือ Data > Split text to columns"],
          ["ช่องว่างเกินหรือช่องว่างพิเศษ", "\"กรุงเทพฯ \" กับ \"กรุงเทพฯ\" นับแยกกัน", "=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))"],
          ["ชื่อเดียวกันสะกดหลายแบบ", "กทม., กรุงเทพฯ, Bangkok", "ทำตารางแปลงค่า แล้ว XLOOKUP"],
          ["แถวซ้ำ", "จำนวนแถวมากกว่าที่ควร", "Data > Data cleanup > Remove duplicates"]
        ] },
        "กฎสำคัญคือ อย่าแก้ข้อมูลต้นฉบับ ให้เก็บชีตดิบไว้ แล้วทำความสะอาดในชีตใหม่หรือคอลัมน์ใหม่ ถ้าทำพลาดจะย้อนกลับได้เสมอ"
      ] }
    ],
    pitfalls: [
      { t: "SUM ทั้งคอลัมน์แล้วรวมแถวสรุปเข้าไปด้วย", d: "ยอดเกินจริงสองเท่า ลบแถวสรุปออกจากข้อมูลดิบ ให้ Pivot สรุปแทน" },
      { t: "VLOOKUP ลืมใส่ FALSE", d: "ได้ค่าที่ใกล้เคียงแทนค่าที่ตรง ตัวเลขดูปกติแต่ผิด เปลี่ยนไปใช้ XLOOKUP" },
      { t: "Pivot ไม่อัปเดตเมื่อเพิ่มข้อมูล", d: "ช่วงข้อมูลของ Pivot ไม่ครอบแถวใหม่ แปลงข้อมูลเป็น Table (Ctrl+T ใน Excel) แล้วใช้ Table เป็นแหล่งของ Pivot" },
      { t: "เปิด CSV ภาษาไทยแล้วอ่านไม่ออก", d: "Excel เดา encoding ผิด ใช้ Data > From Text/CSV แล้วเลือก UTF-8 ไฟล์ CSV จากเว็บนี้ใส่ BOM ไว้ให้แล้ว เปิดตรงได้" }
    ],
    lab: {
      intro: ["ดาวน์โหลดไฟล์ CSV ทั้ง 4 ไฟล์ด้านบน นำเข้า Google Sheets หรือ Excel คนละชีต แล้วตอบคำถามด้วยสูตรหรือ Pivot Table ใส่คำตอบเป็นตัวเลข ระบบจะเทียบกับค่าที่ถูกต้อง"],
      exercises: [
        { kind: "num", t: "นับลูกค้าภาคเหนือ", q: "ลูกค้าในตาราง customers ที่ region = เหนือ มีกี่คน", sql: "SELECT COUNT(*) FROM customers WHERE region = 'เหนือ'", tol: 0, hint: "`=COUNTIF(D:D, \"เหนือ\")` ถ้า region อยู่คอลัมน์ D" },
        { kind: "num", t: "ออเดอร์สำเร็จทาง LINE", q: "ในตาราง orders มีออเดอร์ที่ status = สำเร็จ และ channel = LINE กี่ออเดอร์", sql: "SELECT COUNT(*) FROM orders WHERE status = 'สำเร็จ' AND channel = 'LINE'", tol: 0, hint: "ใช้ COUNTIFS สองเงื่อนไข" },
        { kind: "num", t: "ยอดขายรวมของออเดอร์สำเร็จ", q: "คำนวณยอดขายรวม (qty × price) ของทุกรายการสินค้าในออเดอร์ที่สถานะสำเร็จ ตอบเป็นบาท", sql: "SELECT SUM(i.qty * p.price) FROM order_items i JOIN products p ON p.id = i.product_id JOIN orders o ON o.id = i.order_id WHERE o.status = 'สำเร็จ'", tol: 0.00001, hint: "ในชีต order_items เพิ่มคอลัมน์ price ด้วย XLOOKUP จาก products และคอลัมน์ status ด้วย XLOOKUP จาก orders แล้วใช้ SUMPRODUCT หรือคอลัมน์ revenue = qty × price ก่อน SUMIFS" },
        { kind: "num", t: "เดือนที่ขายดีที่สุด", q: "เดือนไหนของปี 2025 มียอดขาย (ออเดอร์สำเร็จ) สูงสุด ตอบเป็นเลขเดือน 1–12", sql: "SELECT CAST(substr(o.order_date, 6, 2) AS INTEGER) FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY substr(o.order_date, 1, 7) ORDER BY SUM(i.qty * p.price) DESC LIMIT 1", tol: 0, hint: "เพิ่มคอลัมน์เดือนด้วย `=TEXT(วันที่, \"yyyy-mm\")` แล้วทำ Pivot ให้เดือนเป็น Rows และยอดขายเป็น Values" },
        { kind: "num", t: "ส่วนแบ่งยอดขายหมวดอุปกรณ์", q: "หมวด อุปกรณ์ คิดเป็นกี่เปอร์เซ็นต์ของยอดขายรวม (ออเดอร์สำเร็จ) ตอบทศนิยม 1 ตำแหน่ง เช่น 42.5", sql: "SELECT ROUND(100.0 * SUM(CASE WHEN p.category = 'อุปกรณ์' THEN i.qty * p.price END) / SUM(i.qty * p.price), 1) FROM order_items i JOIN products p ON p.id = i.product_id JOIN orders o ON o.id = i.order_id WHERE o.status = 'สำเร็จ'", tol: 0.003, hint: "Pivot แบ่งตาม category แล้วตั้ง Values ให้แสดงเป็น % of grand total" }
      ],
      mission: {
        t: "Dashboard ยอดขายฉบับ Spreadsheet",
        steps: [
          "สร้าง Google Sheet ใหม่ นำเข้า CSV ทั้ง 4 ไฟล์ (File > Import > Insert new sheet)",
          "ในชีต order_items เพิ่มคอลัมน์ price, category ด้วย XLOOKUP จาก products และ order_date, status, channel จาก orders",
          "เพิ่มคอลัมน์ revenue = qty × price และ month = TEXT(order_date, \"yyyy-mm\")",
          "สร้าง Pivot 3 ตัว ได้แก่ ยอดขายรายเดือน, ยอดขายตามหมวด, ยอดขายตามช่องทาง (กรองเฉพาะสถานะสำเร็จทุกตัว)",
          "ทำกราฟเส้นจาก Pivot รายเดือน และกราฟแท่งแนวนอนจาก Pivot ตามหมวด",
          "เขียนข้อสรุป 3 บรรทัดไว้บนสุดของชีต ว่าเห็นอะไรจากตัวเลข"
        ],
        done: ["ทุกแถวใน order_items มี price และ status ไม่มีช่องว่าง", "ยอดรวมใน Pivot ตรงกับคำตอบข้อ 3 ของแบบฝึก", "มีกราฟ 2 ตัวที่หัวกราฟบอกข้อสรุป", "แชร์ลิงก์แบบดูอย่างเดียวได้"]
      }
    },
    interview: [
      { q: "VLOOKUP กับ XLOOKUP ต่างกันอย่างไร", a: "XLOOKUP ระบุคอลัมน์ผลลัพธ์ตรง ๆ ไม่ต้องนับเลขคอลัมน์ ค้นหาทางซ้ายได้ ค่าเริ่มต้นเป็นการหาแบบตรงพอดี และกำหนดค่าเมื่อหาไม่เจอได้ในตัว" },
      { q: "ได้ไฟล์ Excel จากฝ่ายขายที่ยุ่งมาก คุณเริ่มอย่างไร", a: "เก็บไฟล์ต้นฉบับไว้ ดูโครงสร้างก่อนว่าแถวหนึ่งหมายถึงอะไร หาแถวสรุป เซลล์ผสาน วันที่หลายรูปแบบ แล้วจัดเป็นตาราง Tidy ในชีตใหม่ จดทุกขั้นตอนไว้เพื่อทำซ้ำได้เดือนหน้า" }
    ],
    quiz2: [
      { q: "วันที่ในไฟล์เป็น 15/03/2568 ถ้านำไปลบกับวันที่ ค.ศ. จะเกิดอะไร", c: ["ได้ผลถูกต้อง", "ระยะเวลาเพี้ยนไปราว 543 ปี", "Excel แปลงให้อัตโนมัติเสมอ", "ขึ้น Error ทุกครั้ง"], a: 1, e: "ต้องแปลงปี พ.ศ. เป็น ค.ศ. ก่อนด้วยการลบ 543" },
      { q: "Pivot Table เทียบได้กับคำสั่ง SQL ใดมากที่สุด", c: ["JOIN", "GROUP BY กับฟังก์ชันสรุปเช่น SUM", "ORDER BY", "CREATE TABLE"], a: 1, e: "Rows คือการจัดกลุ่ม Values คือฟังก์ชันสรุป Filters คือ WHERE" },
      { q: "ทำไมควรแปลงช่วงข้อมูลเป็น Table ก่อนทำ Pivot", c: ["ให้สวยขึ้น", "ให้ Pivot ขยายครอบแถวที่เพิ่มเข้ามาภายหลังโดยอัตโนมัติ", "ให้ไฟล์เล็กลง", "ไม่มีประโยชน์"], a: 1, e: "Pivot ที่อ้างช่วงคงที่จะไม่เห็นข้อมูลใหม่ ทำให้รายงานผิดโดยไม่รู้ตัว" }
    ]
  },

  f3: {
    lessons: [
      { t: "อ่าน Query ให้ออกตามลำดับที่ฐานข้อมูลทำงานจริง", b: [
        "เราเขียน SQL เริ่มจาก SELECT แต่ฐานข้อมูลประมวลผลตามลำดับนี้ เข้าใจลำดับนี้แล้วจะแก้ Error ได้เกินครึ่ง",
        { code: "SELECT   channel, COUNT(*) AS orders   -- 5 เลือกคอลัมน์และตั้งชื่อ\nFROM     orders                         -- 1 เอาตารางไหน\nWHERE    status = 'สำเร็จ'               -- 2 กรองแถว\nGROUP BY channel                        -- 3 จัดกลุ่ม\nHAVING   COUNT(*) > 50                  -- 4 กรองกลุ่ม\nORDER BY orders DESC                    -- 6 เรียง\nLIMIT    3;                             -- 7 ตัดจำนวน", lang: "sql" },
        "เพราะ WHERE ทำงานก่อน SELECT คุณจึงใช้ชื่อเล่น `orders` ใน WHERE ไม่ได้ แต่ ORDER BY ทำงานหลัง SELECT จึงใช้ได้ และเพราะ WHERE ทำงานก่อน GROUP BY การกรองด้วย COUNT(*) ต้องไปไว้ที่ HAVING"
      ] },
      { t: "กรองข้อมูลให้แม่น", b: [
        { code: "WHERE channel IN ('Shopee', 'Lazada')               -- อยู่ในรายการ\n  AND order_date BETWEEN '2025-01-01' AND '2025-03-31'  -- รวมทั้งสองปลาย\n  AND name LIKE 'สม%'                               -- ขึ้นต้นด้วย สม\n  AND phone IS NULL                                 -- ไม่มีค่า ห้ามใช้ = NULL", lang: "sql" },
        "ระวัง AND กับ OR ปนกัน `WHERE status = 'สำเร็จ' AND channel = 'LINE' OR channel = 'เว็บไซต์'` จะได้ออเดอร์เว็บไซต์ทุกสถานะมาด้วย เพราะ AND ทำก่อน OR ใส่วงเล็บให้ชัดเสมอ เช่น `AND (channel = 'LINE' OR channel = 'เว็บไซต์')`",
        { note: "วันที่ในชุดข้อมูลนี้เก็บเป็นข้อความรูปแบบ YYYY-MM-DD จึงเปรียบเทียบกันได้ตรง ๆ ถ้าคอลัมน์เป็น timestamp ที่มีเวลา BETWEEN '2025-03-31' จะไม่รวมช่วงหลังเที่ยงคืนของวันนั้น ใช้ `< '2025-04-01'` แทน" }
      ] },
      { t: "สรุปข้อมูลด้วย GROUP BY", b: [
        { table: [
          ["ฟังก์ชัน", "นับอะไร", "ระวัง"],
          ["`COUNT(*)`", "จำนวนแถวทั้งหมด", "รวมแถวที่มีค่า NULL"],
          ["`COUNT(col)`", "แถวที่ col ไม่เป็น NULL", "ผลต่างจาก COUNT(*) ถ้ามีค่าว่าง"],
          ["`COUNT(DISTINCT col)`", "จำนวนค่าที่ไม่ซ้ำ", "ใช้นับลูกค้า ไม่ใช่นับออเดอร์"],
          ["`SUM / AVG`", "รวม และค่าเฉลี่ย", "AVG ข้ามค่า NULL ไม่นับเป็นศูนย์"],
          ["`MIN / MAX`", "ค่าน้อยสุด มากสุด", "ใช้กับวันที่ได้ เช่น ออเดอร์แรก"]
        ] },
        "กติกาของ GROUP BY คือ ทุกคอลัมน์ใน SELECT ต้องอยู่ใน GROUP BY หรืออยู่ในฟังก์ชันสรุป SQLite ยอมให้ผ่านแม้ผิดกติกานี้ แต่ PostgreSQL และ BigQuery จะขึ้น Error ฝึกเขียนให้ถูกตั้งแต่แรก"
      ] },
      { t: "JOIN และกับดักแถวซ้ำ (fan-out)", b: [
        "JOIN คือการเอาสองตารางมาต่อกันตามคอลัมน์ที่ตรงกัน คำถามสำคัญก่อน JOIN ทุกครั้งคือ **ความสัมพันธ์เป็นแบบไหน**",
        { table: [
          ["ความสัมพันธ์", "ตัวอย่าง", "หลัง JOIN"],
          ["หนึ่งต่อหนึ่ง", "orders กับใบแจ้งหนี้ของออเดอร์นั้น", "จำนวนแถวเท่าเดิม"],
          ["หลายต่อหนึ่ง", "orders ไปหา customers", "จำนวนแถวเท่า orders"],
          ["หนึ่งต่อหลาย", "orders ไปหา order_items", "แถวเพิ่มเท่าจำนวนสินค้าในแต่ละออเดอร์"]
        ] },
        "กรณีสุดท้ายคือที่มาของตัวเลขเกินจริง ถ้า JOIN orders กับ order_items แล้ว `COUNT(*)` คุณจะได้จำนวนรายการสินค้า ไม่ใช่จำนวนออเดอร์",
        { code: "-- ผิด: นับรายการสินค้า\nSELECT o.channel, COUNT(*) FROM orders o\nJOIN order_items i ON i.order_id = o.id GROUP BY o.channel;\n\n-- ถูก: นับออเดอร์ไม่ซ้ำ\nSELECT o.channel, COUNT(DISTINCT o.id) FROM orders o\nJOIN order_items i ON i.order_id = o.id GROUP BY o.channel;", lang: "sql" },
        "นิสัยที่ป้องกันได้คือ นับแถวก่อนและหลัง JOIN ทุกครั้ง ถ้าจำนวนเปลี่ยนโดยที่คุณไม่ได้ตั้งใจ แปลว่ามีอะไรผิด"
      ] },
      { t: "CASE WHEN และ Subquery", b: [
        "CASE WHEN คือ IF ของ SQL ใช้สร้างกลุ่มใหม่จากค่าที่มี",
        { code: "SELECT id,\n       CASE WHEN price >= 1000 THEN 'พรีเมียม'\n            WHEN price >= 300  THEN 'กลาง'\n            ELSE 'ประหยัด' END AS tier\nFROM products;", lang: "sql" },
        "Subquery คือ Query ซ้อนใน Query ใช้เมื่อต้องสรุปสองชั้น เช่น หายอดต่อออเดอร์ก่อน แล้วค่อยจัดกลุ่มออเดอร์ตามขนาด ในโมดูล SQL ขั้นกลางคุณจะเปลี่ยนไปเขียนด้วย CTE (WITH) ซึ่งอ่านง่ายกว่า",
        { note: "SQL แต่ละระบบมีฟังก์ชันต่างกันเล็กน้อย เช่น การตัดเดือนจากวันที่ SQLite ใช้ `substr(order_date, 1, 7)` หรือ `strftime('%Y-%m', order_date)` PostgreSQL ใช้ `date_trunc('month', order_date)` BigQuery ใช้ `DATE_TRUNC(order_date, MONTH)` เวลาถาม AI ให้บอกเสมอว่าใช้ระบบไหน" }
      ] }
    ],
    pitfalls: [
      { t: "`WHERE col = NULL`", d: "ไม่มีแถวไหนผ่าน เพราะ NULL เทียบด้วย = ไม่ได้ ใช้ `IS NULL` หรือ `IS NOT NULL`" },
      { t: "ยอดขายเกินจริงหลัง JOIN", d: "เกิดจาก JOIN แบบหนึ่งต่อหลาย นับแถวก่อนและหลัง หรือสรุปตารางลูกก่อนค่อย JOIN" },
      { t: "INNER JOIN แล้วลูกค้าหาย", d: "INNER JOIN ตัดลูกค้าที่ไม่มีออเดอร์ทิ้ง ถ้าต้องการทุกคนใช้ LEFT JOIN จากตาราง customers" },
      { t: "AND กับ OR ไม่ใส่วงเล็บ", d: "ได้แถวเกินเงื่อนไข ใส่วงเล็บทุกครั้งที่ใช้ OR ร่วมกับ AND" },
      { t: "หารจำนวนเต็มแล้วได้ 0", d: "ใน SQLite และ PostgreSQL `1/3` ได้ 0 คูณด้วย `1.0` ก่อนหาร เช่น `100.0 * a / b`" }
    ],
    lab: {
      exercises: [
        { kind: "sql", t: "กรองหลายเงื่อนไข", q: "แสดง `id, order_date, channel` ของออเดอร์ที่สถานะสำเร็จ ขายผ่าน Shopee หรือ Lazada ในไตรมาสแรกของปี 2025 (ม.ค.–มี.ค.) เรียงตาม id", starter: "SELECT id, order_date, channel\nFROM orders\nWHERE \n", sol: "SELECT id, order_date, channel FROM orders WHERE status = 'สำเร็จ' AND channel IN ('Shopee', 'Lazada') AND order_date BETWEEN '2025-01-01' AND '2025-03-31' ORDER BY id;", ordered: true, hint: "ใช้ `IN (...)` กับช่องทาง และ `BETWEEN` กับวันที่" },
        { kind: "sql", t: "นับลูกค้าไม่ซ้ำ", q: "แต่ละช่องทางมีลูกค้าไม่ซ้ำกี่คนที่เคยสั่ง (ทุกสถานะ) แสดง `channel, customers`", starter: "SELECT channel, \nFROM orders\nGROUP BY channel;", sol: "SELECT channel, COUNT(DISTINCT customer_id) AS customers FROM orders GROUP BY channel;", ordered: false, hint: "`COUNT(DISTINCT customer_id)`" },
        { kind: "sql", t: "สรุปสินค้าตามหมวด", q: "แต่ละหมวดสินค้ามีกี่รายการ และราคาเฉลี่ยเท่าไร แสดง `category, products, avg_price` (ปัดทศนิยม 2 ตำแหน่งด้วย ROUND)", starter: "SELECT category\nFROM products\n", sol: "SELECT category, COUNT(*) AS products, ROUND(AVG(price), 2) AS avg_price FROM products GROUP BY category;", ordered: false },
        { kind: "sql", t: "ยอดขายแยกภาค", q: "ยอดขาย (qty × price) ของออเดอร์สำเร็จ แยกตามภาคของลูกค้า แสดง `region, revenue`", starter: "SELECT c.region, SUM(i.qty * p.price) AS revenue\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\n-- JOIN อีกสองตาราง แล้วกรองและจัดกลุ่ม\n", sol: "SELECT c.region, SUM(i.qty * p.price) AS revenue FROM orders o JOIN customers c ON c.id = o.customer_id JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY c.region;", ordered: false, hint: "ต้องผ่าน order_items เพื่อไปหา products" },
        { kind: "sql", t: "แก้ Query ที่นับเกิน", q: "Query ด้านล่างตั้งใจนับจำนวนออเดอร์สำเร็จแยกตามช่องทาง แต่ได้ตัวเลขเกินจริง แก้ให้ถูก ผลลัพธ์มีคอลัมน์ `channel, orders`", starter: "SELECT o.channel, COUNT(*) AS orders\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nWHERE o.status = 'สำเร็จ'\nGROUP BY o.channel;", sol: "SELECT channel, COUNT(*) AS orders FROM orders WHERE status = 'สำเร็จ' GROUP BY channel;", ordered: false, hint: "JOIN กับ order_items ทำให้แถวเพิ่ม ตัด JOIN ออก หรือใช้ `COUNT(DISTINCT o.id)`" },
        { kind: "sql", t: "จัดกลุ่มขนาดออเดอร์", q: "จัดออเดอร์สำเร็จเป็น 3 กลุ่มตามมูลค่ารวมต่อออเดอร์ ได้แก่ เล็ก (น้อยกว่า 500), กลาง (500 ถึง 1,999), ใหญ่ (2,000 ขึ้นไป) แล้วนับจำนวนออเดอร์ แสดง `size, orders`", starter: "SELECT\n  CASE WHEN total < 500 THEN 'เล็ก'\n       -- เติมเงื่อนไข\n  END AS size,\n  COUNT(*) AS orders\nFROM (\n  -- Subquery: ยอดรวมต่อออเดอร์ (id, total)\n)\nGROUP BY size;", sol: "SELECT CASE WHEN total < 500 THEN 'เล็ก' WHEN total < 2000 THEN 'กลาง' ELSE 'ใหญ่' END AS size, COUNT(*) AS orders FROM (SELECT o.id, SUM(i.qty * p.price) AS total FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY o.id) GROUP BY size;", ordered: false, hint: "Subquery: `SELECT o.id, SUM(i.qty * p.price) AS total FROM ... WHERE o.status = 'สำเร็จ' GROUP BY o.id`" },
        { kind: "num", t: "ลูกค้าองค์กร", q: "ลูกค้ากลุ่ม (segment) องค์กร มีออเดอร์สำเร็จรวมกี่ออเดอร์", sql: "SELECT COUNT(*) FROM orders o JOIN customers c ON c.id = o.customer_id WHERE c.segment = 'องค์กร' AND o.status = 'สำเร็จ'", tol: 0, hint: "JOIN orders กับ customers แล้วกรองสองเงื่อนไข" }
      ],
      mission: {
        t: "ติดตั้งฐานข้อมูลบนเครื่องและรัน Query แรก",
        steps: [
          "ติดตั้ง DuckDB CLI จาก duckdb.org/docs/installation (ไฟล์เดียว ไม่ต้องตั้งค่า) หรือใช้ DBeaver ถ้าชอบหน้าจอแบบกด",
          "ดาวน์โหลด CSV ทั้ง 4 ไฟล์จากหน้านี้ไว้ในโฟลเดอร์เดียวกัน",
          "เปิด DuckDB ในโฟลเดอร์นั้น แล้วรัน `CREATE TABLE orders AS SELECT * FROM 'orders.csv';` ทำซ้ำกับอีก 3 ไฟล์",
          "รัน Query จากแบบฝึกข้อ 4 อีกครั้งบน DuckDB เทียบว่าได้ผลตรงกับในเว็บ",
          "ลองให้ AI เขียน Query ตอบคำถามที่คุณตั้งเอง 3 ข้อ แล้วตรวจทุก Query ด้วยการนับแถวก่อนและหลัง JOIN"
        ],
        done: ["DuckDB หรือ DBeaver ใช้งานได้บนเครื่อง", "สร้างตารางครบ 4 ตาราง", "ผลแบบฝึกข้อ 4 ตรงกับในเว็บ", "เก็บ Query ทั้งหมดไว้ในไฟล์ .sql พร้อม comment อธิบาย"]
      }
    },
    interview: [
      { q: "WHERE กับ HAVING ต่างกันอย่างไร", a: "WHERE กรองแถวก่อนจัดกลุ่ม HAVING กรองผลหลังจัดกลุ่ม จึงใช้ฟังก์ชันสรุปได้ เช่น HAVING COUNT(*) > 10" },
      { q: "LEFT JOIN กับ INNER JOIN เลือกใช้อย่างไร", a: "INNER เก็บเฉพาะแถวที่จับคู่ได้ทั้งสองฝั่ง LEFT เก็บทุกแถวฝั่งซ้าย ใช้ LEFT เมื่อต้องการเห็นสิ่งที่ไม่มีคู่ด้วย เช่น ลูกค้าที่ยังไม่เคยซื้อ" },
      { q: "ยอดขายจาก Query คุณสูงกว่ารายงานบัญชี 30% จะตรวจอะไรก่อน", a: "ตรวจ JOIN ที่อาจทำให้แถวซ้ำ ตรวจเงื่อนไขสถานะออเดอร์ (รวมยกเลิกหรือคืนสินค้าไหม) และช่วงวันที่ ว่าใช้วันสั่งหรือวันชำระ" }
    ],
    quiz2: [
      { q: "`SELECT channel, COUNT(*) AS n FROM orders WHERE n > 10 GROUP BY channel` ผิดเพราะอะไร", c: ["ลืม ORDER BY", "WHERE ทำงานก่อน SELECT จึงยังไม่รู้จัก n และกรองผลสรุปต้องใช้ HAVING", "COUNT ใช้ไม่ได้", "ต้องใช้ DISTINCT"], a: 1, e: "เปลี่ยนเป็น `HAVING COUNT(*) > 10` หลัง GROUP BY" },
      { q: "ต้องการจำนวนลูกค้าที่สั่งซื้อในเดือนมีนาคม ใช้อะไร", c: ["COUNT(*)", "COUNT(customer_id)", "COUNT(DISTINCT customer_id)", "SUM(customer_id)"], a: 2, e: "ลูกค้าคนเดียวสั่งได้หลายครั้ง ต้องนับค่าไม่ซ้ำ" },
      { q: "`SELECT 7/2` ใน SQLite ได้ผลเท่าไร", c: ["3.5", "3", "4", "Error"], a: 1, e: "จำนวนเต็มหารจำนวนเต็มได้จำนวนเต็ม ใช้ `7.0/2` เพื่อได้ 3.5" }
    ]
  },

  f4: {
    lessons: [
      { t: "Python เท่าที่ต้องใช้กับงานข้อมูล", b: [
        "งานข้อมูลใช้ Python ส่วนเล็ก ๆ ซ้ำ ๆ คือ เก็บค่าในตัวแปร วนรอบ เขียนฟังก์ชัน และใช้ไลบรารีอย่าง pandas จัดการตาราง",
        { code: "prices = [320, 290, 380, 189, 120]          # list: เก็บหลายค่าเรียงกัน\nproduct = {\"name\": \"ดอยช้าง\", \"price\": 320} # dict: เก็บคู่ ชื่อ กับ ค่า\n\ntotal = 0\nfor p in prices:                            # วนทีละค่า\n    if p > 200:\n        total += p\nprint(f\"รวมสินค้าราคาเกิน 200: {total} บาท\")  # f-string แทรกค่าในข้อความ\n\ndef vat(amount, rate=0.07):                 # ฟังก์ชันพร้อมค่าเริ่มต้น\n    return round(amount * rate, 2)\n\nexpensive = [p for p in prices if p > 300]  # list comprehension", lang: "python" },
        "ใช้เครื่องมือรันโค้ดแบบไหนก็ได้ ถ้าเพิ่งเริ่ม Google Colab ง่ายที่สุดเพราะไม่ต้องติดตั้ง ถ้าทำบนเครื่อง ปี 2026 คนนิยมใช้ `uv` สร้าง environment และติดตั้งแพ็กเกจเพราะเร็วมาก เช่น `uv init` แล้ว `uv add pandas`"
      ] },
      { t: "คำสั่งหลักของ pandas เทียบกับ SQL", b: [
        { table: [
          ["งาน", "pandas", "SQL"],
          ["อ่านไฟล์", "`pd.read_csv('orders.csv')`", "FROM orders"],
          ["เลือกคอลัมน์", "`df[['id', 'channel']]`", "SELECT id, channel"],
          ["กรองแถว", "`df[df['status'] == 'สำเร็จ']`", "WHERE status = 'สำเร็จ'"],
          ["หลายเงื่อนไข", "`df[(df.a > 1) & (df.b == 'x')]`", "WHERE a > 1 AND b = 'x'"],
          ["เพิ่มคอลัมน์", "`df.assign(revenue=df.qty * df.price)`", "SELECT qty * price AS revenue"],
          ["จัดกลุ่ม", "`df.groupby('channel')['revenue'].sum()`", "GROUP BY channel"],
          ["เชื่อมตาราง", "`items.merge(products, left_on='product_id', right_on='id')`", "JOIN products ON ..."],
          ["เรียง", "`df.sort_values('revenue', ascending=False)`", "ORDER BY revenue DESC"]
        ] },
        { code: "import pandas as pd\n\norders = pd.read_csv(\"orders.csv\", parse_dates=[\"order_date\"])\norders.info()                    # ดูชนิดข้อมูลและค่าว่างของทุกคอลัมน์\n\nsummary = (\n    orders[orders[\"status\"] == \"สำเร็จ\"]\n    .groupby(\"channel\")\n    .agg(orders=(\"id\", \"count\"), customers=(\"customer_id\", \"nunique\"))\n    .sort_values(\"orders\", ascending=False)\n)\nprint(summary)", lang: "python" },
        "การต่อคำสั่งเป็นสายในวงเล็บแบบด้านบน (method chaining) อ่านจากบนลงล่างได้เหมือน SQL และไม่ต้องสร้างตัวแปรกลางทางหลายตัว"
      ] },
      { t: "pandas 3 เปลี่ยนอะไร (ออกเดือนมกราคม 2026)", b: [
        "pandas 3.0 ออกเมื่อ 21 มกราคม 2026 มีสามเรื่องที่คนเริ่มเรียนต้องรู้",
        { h: "1. Copy-on-Write เป็นค่าเริ่มต้นและเป็นโหมดเดียว" },
        "โค้ดแบบ chained assignment คือการกรองแล้วกำหนดค่าต่อกันสองวงเล็บ จะไม่แก้ข้อมูลต้นฉบับอีกต่อไป และคำเตือน SettingWithCopyWarning ที่หลายคนเคยเห็นก็ถูกถอดออก เพราะพฤติกรรมชัดเจนแล้ว",
        { code: "# ใช้ไม่ได้ใน pandas 3: ค่าใน df ไม่เปลี่ยน\ndf[df[\"status\"] == \"ยกเลิก\"][\"flag\"] = 1\n\n# วิธีที่ถูก: กำหนดค่าผ่าน .loc ครั้งเดียว\ndf.loc[df[\"status\"] == \"ยกเลิก\", \"flag\"] = 1", lang: "python" },
        { h: "2. คอลัมน์ข้อความเป็นชนิด str โดยอัตโนมัติ" },
        "เดิมข้อความเก็บเป็นชนิด object ตอนนี้เป็นชนิด `str` ที่รับเฉพาะข้อความและค่าว่าง โค้ดที่เช็ก `dtype == object` ต้องแก้ ทีม pandas แนะนำให้อัปเกรดเป็น 2.3 ก่อน ทำให้โค้ดไม่มีคำเตือน แล้วค่อยขึ้น 3.0",
        { h: "3. เขียนคอลัมน์ใหม่ด้วย pd.col" },
        "pandas 3 เพิ่ม `pd.col()` ใช้อ้างคอลัมน์ใน `assign` โดยไม่ต้องเขียน lambda อ่านง่ายขึ้นมากเมื่อต่อคำสั่งเป็นสาย",
        { code: "# แบบเดิม\ndf = df.assign(revenue=lambda d: d[\"qty\"] * d[\"price\"])\n\n# pandas 3\ndf = df.assign(revenue=pd.col(\"qty\") * pd.col(\"price\"))", lang: "python" },
        { note: "แบบฝึก Python ทุกข้อในเว็บนี้รันด้วย pandas 3.0.2 บน Python 3.14 ผ่าน Pyodide ในเบราว์เซอร์ เป็น pandas 3 ตัวจริง ถ้าบนเครื่องของคุณยังเป็น pandas 2 ให้รัน `uv add \"pandas>=3\"` หรือ `pip install -U pandas`" }
      ] },
      { t: "รู้จัก Polars และ DuckDB ไว้ใช้เมื่อข้อมูลใหญ่", b: [
        "pandas ยังเป็นไลบรารีที่คนใช้มากที่สุดและต่อกับ scikit-learn ได้ทุกอย่าง แต่เมื่อข้อมูลใหญ่หลายกิกะไบต์ มีอีกสองทางเลือกที่ทีมจำนวนมากหันไปใช้",
        { table: [
          ["เครื่องมือ", "จุดเด่น", "เหมาะเมื่อ"],
          ["pandas", "ใช้กันทั่วไป เอกสารและตัวอย่างเยอะที่สุด", "ข้อมูลไม่เกินหน่วยความจำ งานวิเคราะห์ทั่วไป"],
          ["Polars", "เขียนด้วย Rust ทำงานขนานหลายคอร์ มีโหมด lazy", "ข้อมูลหลายล้านแถว ต้องการความเร็ว"],
          ["DuckDB", "ฐานข้อมูลในเครื่อง เขียน SQL กับไฟล์ CSV หรือ Parquet ได้ตรง ๆ", "ถนัด SQL หรืออยาก Query ไฟล์ใหญ่โดยไม่ต้องโหลดทั้งหมด"]
        ] },
        { code: "import duckdb\n# Query ไฟล์ CSV ด้วย SQL แล้วได้ผลเป็น DataFrame ของ pandas\ndf = duckdb.sql(\"SELECT channel, COUNT(*) AS n FROM 'orders.csv' GROUP BY channel\").df()", lang: "python" },
        "เริ่มจาก pandas ให้คล่องก่อน แนวคิดเดียวกันย้ายไปใช้กับ Polars และ DuckDB ได้ทันที"
      ] },
      { t: "อ่าน Error ก่อนถาม AI", b: [
        "บรรทัดสุดท้ายของ Error บอกชนิดและสาเหตุ อ่านบรรทัดนั้นก่อนเสมอ",
        { table: [
          ["Error", "แปลว่า", "มักเกิดจาก"],
          ["`KeyError: 'Status'`", "หาคอลัมน์ชื่อนี้ไม่เจอ", "สะกดผิด ตัวพิมพ์ใหญ่เล็กไม่ตรง หรือมีช่องว่างในชื่อคอลัมน์"],
          ["`TypeError: unsupported operand`", "เอาชนิดข้อมูลที่ไม่เข้ากันมาคำนวณ", "ตัวเลขถูกอ่านเป็นข้อความ"],
          ["`ValueError: You are trying to merge on int64 and str`", "คอลัมน์ที่ใช้ merge คนละชนิด", "รหัสฝั่งหนึ่งเป็นตัวเลข อีกฝั่งเป็นข้อความ"],
          ["`NameError: name 'df' is not defined`", "ยังไม่ได้สร้างตัวแปร", "ยังไม่รันเซลล์ก่อนหน้าใน Notebook"]
        ] },
        "ถ้าแก้เองไม่ได้ใน 10 นาที ค่อยถาม AI โดยส่งทั้งโค้ด Error เต็ม และบอกสิ่งที่ลองไปแล้ว พร้อมสั่งให้อธิบายก่อนแก้"
      ] }
    ],
    pitfalls: [
      { t: "กรองด้วย `and` แทน `&`", d: "pandas ใช้ `&` และ `|` กับเงื่อนไขหลายข้อ และต้องใส่วงเล็บแต่ละเงื่อนไข `(df.a > 1) & (df.b == 'x')`" },
      { t: "merge แล้วแถวเพิ่ม", d: "เหมือน JOIN ใน SQL เช็ก `len(df)` ก่อนและหลัง หรือใส่ `validate='many_to_one'` ให้ pandas ตรวจให้" },
      { t: "chained assignment", d: "ใน pandas 3 ค่าไม่เปลี่ยนเลย ใช้ `df.loc[เงื่อนไข, 'คอลัมน์'] = ค่า` แทน" },
      { t: "อ่านวันที่เป็นข้อความ", d: "คำนวณเดือนหรือระยะเวลาไม่ได้ ใส่ `parse_dates=['order_date']` ตอนอ่าน หรือใช้ `pd.to_datetime`" }
    ],
    lab: {
      intro: ["แบบฝึก Python ทุกข้อให้เก็บคำตอบสุดท้ายไว้ในตัวแปร `answer` ระบบจะรันเฉลยแล้วเทียบค่ากับของคุณ ไฟล์ customers.csv, products.csv, orders.csv, order_items.csv พร้อมให้อ่านแล้ว"],
      exercises: [
        { kind: "py", t: "list และเงื่อนไข", q: "จาก list ราคาสินค้า ให้หาผลรวมของสินค้าที่ราคาเกิน 300 บาท เก็บใน `answer`", starter: "prices = [320, 290, 380, 189, 120, 450, 890, 1290, 390, 220]\n\nanswer = 0\n", sol: "prices = [320, 290, 380, 189, 120, 450, 890, 1290, 390, 220]\nanswer = sum(p for p in prices if p > 300)", hint: "วน `for p in prices:` แล้ว `if p > 300:` บวกเข้า answer" },
        { kind: "py", t: "dict นับจำนวน", q: "นับว่าแต่ละช่องทางปรากฏกี่ครั้งใน list `channels` เก็บเป็น dict ใน `answer` เช่น `{'LINE': 2, ...}`", starter: "channels = ['LINE', 'Shopee', 'LINE', 'เว็บไซต์', 'Lazada', 'Shopee', 'LINE']\n\nanswer = {}\n", sol: "channels = ['LINE', 'Shopee', 'LINE', 'เว็บไซต์', 'Lazada', 'Shopee', 'LINE']\nanswer = {}\nfor c in channels:\n    answer[c] = answer.get(c, 0) + 1", hint: "`answer[c] = answer.get(c, 0) + 1`" },
        { kind: "py", t: "นับออเดอร์ตามสถานะ", q: "อ่าน orders.csv แล้วนับจำนวนออเดอร์แยกตาม status เก็บเป็น Series ใน `answer` (ลำดับไม่สำคัญ)", starter: "import pandas as pd\norders = pd.read_csv('orders.csv')\n\nanswer = \n", sol: "import pandas as pd\norders = pd.read_csv('orders.csv')\nanswer = orders.groupby('status').size()", unordered: true, hint: "`orders['status'].value_counts()` หรือ `orders.groupby('status').size()`" },
        { kind: "py", t: "merge แล้วสรุป", q: "คำนวณยอดขาย (qty × price) ของออเดอร์สำเร็จ แยกตามหมวดสินค้า เก็บเป็น Series เรียงจากมากไปน้อยใน `answer`", starter: "import pandas as pd\norders = pd.read_csv('orders.csv')\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\n\n# 1 merge items กับ products และ orders\n# 2 กรองสถานะสำเร็จ\n# 3 คำนวณ revenue แล้ว groupby category\n", sol: "import pandas as pd\norders = pd.read_csv('orders.csv')\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\ndf = items.merge(products, left_on='product_id', right_on='id').merge(orders, left_on='order_id', right_on='id', suffixes=('_p', '_o'))\ndf = df[df['status'] == 'สำเร็จ']\ndf = df.assign(revenue=df['qty'] * df['price'])\nanswer = df.groupby('category')['revenue'].sum().sort_values(ascending=False)", hint: "ตาราง products กับ orders มีคอลัมน์ id ทั้งคู่ ใส่ `suffixes=('_p', '_o')` ตอน merge ครั้งที่สอง" },
        { kind: "py", t: "กรองวันที่", q: "อ่าน customers.csv นับลูกค้าภาคกลางที่สมัครในครึ่งปีแรกของ 2024 (1 ม.ค.–30 มิ.ย.) เก็บจำนวนเต็มใน `answer`", starter: "import pandas as pd\ncustomers = pd.read_csv('customers.csv', parse_dates=['signup_date'])\n\nanswer = \n", sol: "import pandas as pd\ncustomers = pd.read_csv('customers.csv', parse_dates=['signup_date'])\nanswer = int(((customers['region'] == 'กลาง') & (customers['signup_date'] <= '2024-06-30')).sum())", hint: "`(customers['region'] == 'กลาง') & (customers['signup_date'] <= '2024-06-30')` แล้ว `.sum()`" },
        { kind: "py", t: "ชนิดข้อมูล str ของ pandas 3", q: "อ่าน orders.csv แล้วเก็บชื่อชนิดข้อมูลของคอลัมน์ status เป็นข้อความใน `answer` (ใช้ `str(...)`) เทียบกับ pandas 2 ที่จะได้ object", starter: "import pandas as pd\norders = pd.read_csv('orders.csv')\nprint(orders.dtypes)\n\nanswer = \n", sol: "import pandas as pd\norders = pd.read_csv('orders.csv')\nanswer = str(orders['status'].dtype)", hint: "`str(orders['status'].dtype)`" },
        { kind: "py", t: "สร้างคอลัมน์ด้วย pd.col", q: "merge order_items กับ products แล้วใช้ `assign` กับ `pd.col()` สร้างคอลัมน์ revenue = qty × price เก็บผลรวมของ revenue ใน `answer`", starter: "import pandas as pd\ndf = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\n\ndf = df.assign(revenue=)\nanswer = \n", sol: "import pandas as pd\ndf = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\ndf = df.assign(revenue=pd.col('qty') * pd.col('price'))\nanswer = int(df['revenue'].sum())", hint: "`df.assign(revenue=pd.col('qty') * pd.col('price'))`" },
        { kind: "py", t: "แก้โค้ดให้ทำงานใน pandas 3", q: "โค้ดนี้ตั้งใจใส่ flag = 1 ให้ออเดอร์ที่ถูกยกเลิก แต่ค่าไม่เปลี่ยนเพราะเป็น chained assignment แก้ให้ถูก แล้วเก็บผลรวมของคอลัมน์ flag ใน `answer`", starter: "import pandas as pd\ndf = pd.read_csv('orders.csv')\ndf['flag'] = 0\ndf[df['status'] == 'ยกเลิก']['flag'] = 1\n\nanswer = int(df['flag'].sum())\n", sol: "import pandas as pd\ndf = pd.read_csv('orders.csv')\ndf['flag'] = 0\ndf.loc[df['status'] == 'ยกเลิก', 'flag'] = 1\nanswer = int(df['flag'].sum())", hint: "`df.loc[df['status'] == 'ยกเลิก', 'flag'] = 1`" }
      ],
      mission: {
        t: "ตั้งเครื่องสำหรับงาน Python",
        steps: [
          "ติดตั้ง VS Code และส่วนเสริม Python กับ Jupyter",
          "ติดตั้ง uv ตามคำแนะนำที่ docs.astral.sh/uv แล้วสร้างโปรเจกต์ด้วย `uv init coffee-analysis`",
          "ในโฟลเดอร์โปรเจกต์ รัน `uv add pandas duckdb jupyter`",
          "สร้างไฟล์ analysis.ipynb คัดลอก CSV จากเว็บนี้มาไว้ในโฟลเดอร์ แล้วทำแบบฝึกข้อ 4 อีกครั้ง",
          "ทำคำถามเดียวกันด้วย DuckDB แล้วเทียบผลกับ pandas"
        ],
        done: ["รัน `uv run python --version` ได้", "Notebook อ่าน CSV ได้", "ผลจาก pandas กับ DuckDB ตรงกัน", "เก็บโปรเจกต์ขึ้น GitHub พร้อม README สั้น ๆ"]
      }
    },
    interview: [
      { q: "merge ใน pandas กับ JOIN ใน SQL ต่างกันไหม", a: "แนวคิดเดียวกัน `how='inner' | 'left' | 'right' | 'outer'` ตรงกับชนิด JOIN ใน SQL และมี `validate=` ให้ตรวจความสัมพันธ์ เช่น many_to_one เพื่อกันแถวซ้ำ" },
      { q: "pandas 3 มีอะไรเปลี่ยนที่กระทบโค้ดเดิม", a: "Copy-on-Write เป็นโหมดเดียว chained assignment ใช้ไม่ได้ต้องเปลี่ยนเป็น .loc ข้อความเป็นชนิด str แทน object มี pd.col ให้เขียน assign ง่ายขึ้น และต้องใช้ Python 3.11 ขึ้นไป ควรอัปเกรดเป็น 2.3 ก่อนแล้วแก้คำเตือนให้หมด" },
      { q: "เมื่อไรจะเลือก Polars หรือ DuckDB แทน pandas", a: "เมื่อข้อมูลใหญ่จนช้าหรือหน่วยความจำไม่พอ DuckDB เหมาะกับคนถนัด SQL และ Query ไฟล์ Parquet ได้ตรง Polars เหมาะกับงาน DataFrame ที่ต้องการความเร็วและทำงานขนาน" }
    ],
    quiz2: [
      { q: "ใน pandas 3 โค้ด `df[df.x > 0]['y'] = 1` ให้ผลอย่างไร", c: ["แก้ค่า y ใน df ตามเงื่อนไข", "ไม่แก้ค่าใน df เพราะเป็น chained assignment", "ลบแถว", "แก้ทุกแถว"], a: 1, e: "Copy-on-Write ทำให้ผลกรองเป็นสำเนา ต้องใช้ `df.loc[df.x > 0, 'y'] = 1`" },
      { q: "คำสั่งใดใช้ตรวจชนิดข้อมูลและค่าว่างของทุกคอลัมน์ได้เร็วที่สุด", c: ["df.head()", "df.info()", "df.sum()", "df.plot()"], a: 1, e: "info() แสดงชนิดข้อมูล จำนวนค่าที่ไม่ว่าง และหน่วยความจำ" },
      { q: "อยากเขียน SQL กับไฟล์ Parquet ขนาด 5 GB บนแล็ปท็อปโดยไม่ตั้งเซิร์ฟเวอร์ เครื่องมือใดเหมาะ", c: ["Excel", "DuckDB", "Power BI", "Notepad"], a: 1, e: "DuckDB เป็นฐานข้อมูลในโปรเซส อ่าน Parquet ได้ตรงและเลือกอ่านเฉพาะคอลัมน์ที่ใช้" }
    ]
  },

  f5: {
    lessons: [
      { t: "ค่ากลาง ใช้ค่าเฉลี่ยหรือมัธยฐาน", b: [
        "ค่าเฉลี่ย (mean) ใช้ข้อมูลทุกตัว จึงถูกดึงด้วยค่าสุดโต่ง มัธยฐาน (median) คือค่าที่อยู่ตรงกลางเมื่อเรียงแล้ว ไม่สนใจว่าปลายสุดไกลแค่ไหน",
        "ยอดซื้อต่อออเดอร์ของร้านค้าออนไลน์เกือบทุกร้านเบ้ขวา ออเดอร์ส่วนใหญ่ยอดเล็ก มีออเดอร์องค์กรไม่กี่รายยอดสูงมาก ค่าเฉลี่ยจึงสูงกว่ามัธยฐานเสมอ ถ้าผู้จัดการถามว่าลูกค้าทั่วไปซื้อครั้งละเท่าไร ให้ตอบด้วยมัธยฐาน ถ้าถามว่ารายได้รวมจะเป็นเท่าไรถ้าออเดอร์เพิ่ม 100 รายการ ให้ใช้ค่าเฉลี่ย",
        { code: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\nprint(per_order.mean(), per_order.median())   # ค่าเฉลี่ยสูงกว่ามัธยฐาน = เบ้ขวา", lang: "python" }
      ] },
      { t: "การกระจาย ดูด้วย SD, Percentile และ IQR", b: [
        { table: [
          ["ค่า", "บอกอะไร", "ใช้เมื่อ"],
          ["ส่วนเบี่ยงเบนมาตรฐาน (SD)", "ข้อมูลห่างจากค่าเฉลี่ยโดยเฉลี่ยเท่าไร", "ข้อมูลกระจายแบบสมมาตร"],
          ["Percentile (P90)", "90% ของข้อมูลมีค่าไม่เกินนี้", "ตั้งเกณฑ์ เช่น เวลาส่งของ 90% ของออเดอร์"],
          ["IQR = P75 − P25", "ช่วงกลางที่มีข้อมูลครึ่งหนึ่ง", "ข้อมูลเบ้ หาค่าผิดปกติ"]
        ] },
        "กฎหาค่าผิดปกติที่ใช้บ่อยคือ ค่าที่ต่ำกว่า P25 − 1.5×IQR หรือสูงกว่า P75 + 1.5×IQR ถือเป็น outlier ใช้คัดกรองเพื่อไปตรวจต่อ ไม่ใช่เพื่อลบทิ้งทันที",
        { code: "q1, q3 = per_order.quantile([0.25, 0.75])\niqr = q3 - q1\noutliers = per_order[(per_order < q1 - 1.5 * iqr) | (per_order > q3 + 1.5 * iqr)]", lang: "python" }
      ] },
      { t: "ตัวอย่างกับประชากร และช่วงความเชื่อมั่น", b: [
        "เราแทบไม่เคยเห็นข้อมูลทั้งหมด ผลสำรวจลูกค้า 400 คนเป็นตัวอย่างของลูกค้าทั้งหมด ค่าที่คำนวณจากตัวอย่างจึงคลาดเคลื่อนได้เสมอ ช่วงความเชื่อมั่น 95% บอกขอบเขตของความคลาดเคลื่อนนั้น",
        "วิธีที่เข้าใจง่ายและใช้ได้กับค่าเกือบทุกแบบคือ **bootstrap** ซึ่งสุ่มหยิบข้อมูลจากตัวอย่างเดิมแบบใส่คืน ให้ได้ขนาดเท่าเดิม คำนวณค่าที่สนใจ ทำซ้ำหลายพันครั้ง แล้วดูว่าค่าที่ได้ 95% อยู่ในช่วงไหน",
        { code: "import numpy as np\nrng = np.random.default_rng(42)\nvalues = per_order.to_numpy()\nidx = rng.integers(0, len(values), size=(2000, len(values)))\nmeans = values[idx].mean(axis=1)\nlow, high = np.percentile(means, [2.5, 97.5])", lang: "python" },
        { note: "Bias ในการเก็บตัวอย่างอันตรายกว่าขนาดตัวอย่างเล็ก แบบสอบถามที่ส่งเฉพาะลูกค้าที่ยังซื้ออยู่ จะไม่มีวันบอกได้ว่าทำไมลูกค้าเลิกซื้อ" }
      ] },
      { t: "ความสัมพันธ์ไม่ใช่เหตุผล", b: [
        "Correlation วัดว่าตัวแปรสองตัวขยับไปด้วยกันแค่ไหน ค่าอยู่ระหว่าง −1 ถึง 1 แต่ไม่ได้บอกว่าอะไรเป็นสาเหตุ สาเหตุที่พบบ่อยของความสัมพันธ์ที่หลอกตามีสามแบบ",
        { list: [
          "**ตัวแปรกวน (confounder)** ร้านที่ลงโฆษณามากขายได้มาก เพราะเป็นร้านใหญ่ ซึ่งมีงบโฆษณาและยอดขายสูงอยู่แล้วทั้งคู่",
          "**สาเหตุกลับทาง** ลูกค้าที่ใช้คูปองซื้อบ่อย อาจเพราะลูกค้าที่ซื้อบ่อยได้รับคูปองมากกว่า",
          "**Simpson's paradox** แยกดูทีละกลุ่มแล้ว A ดีกว่า B ทุกกลุ่ม แต่รวมกันแล้ว B ดีกว่า เพราะสัดส่วนของแต่ละกลุ่มต่างกัน"
        ] },
        "วิธีเดียวที่ยืนยันเหตุผลได้ชัดคือการทดลองแบบสุ่ม (A/B test) ซึ่งเรียนลึกในโมดูล Business Metrics"
      ] },
      { t: "p-value แบบเข้าใจ ไม่ต้องจำสูตร", b: [
        "สมมติทดลองปุ่มสั่งซื้อสีใหม่ อัตราการซื้อเพิ่มจาก 4.0% เป็น 4.6% คำถามคือ ถ้าปุ่มใหม่ไม่ได้ช่วยอะไรเลย โอกาสที่จะเห็นผลต่างเท่านี้หรือมากกว่าเพราะความบังเอิญมีเท่าไร คำตอบของคำถามนี้คือ p-value",
        { list: [
          "p-value น้อย (เช่น ต่ำกว่า 0.05) แปลว่าผลต่างแบบนี้ไม่น่าเกิดจากความบังเอิญ",
          "p-value ไม่ได้บอกว่าผลใหญ่แค่ไหน หรือคุ้มที่จะทำไหม",
          "p-value ไม่ใช่ความน่าจะเป็นที่ปุ่มใหม่ดีกว่า"
        ] },
        "ในงานจริง ให้รายงานขนาดผลต่างพร้อมช่วงความเชื่อมั่นเสมอ เช่น อัตราซื้อเพิ่ม 0.6 จุด (ช่วงความเชื่อมั่น 95% อยู่ที่ 0.1 ถึง 1.1 จุด) ผู้บริหารเข้าใจง่ายกว่า p-value"
      ] }
    ],
    pitfalls: [
      { t: "รายงานแต่ค่าเฉลี่ยของข้อมูลเบ้", d: "คนอ่านเข้าใจผิดว่าลูกค้าทั่วไปซื้อเยอะ รายงานมัธยฐานคู่กันเสมอ" },
      { t: "ลบ outlier ทิ้งโดยไม่ดู", d: "อาจลบลูกค้าองค์กรที่สำคัญที่สุดทิ้ง ตรวจที่มาก่อนว่าเป็นข้อผิดพลาดหรือเหตุการณ์จริง" },
      { t: "ดูผล A/B test ทุกวันแล้วหยุดเมื่อผ่าน", d: "เพิ่มโอกาสสรุปผิดมาก (peeking) กำหนดขนาดตัวอย่างและระยะเวลาก่อนเริ่ม" },
      { t: "สรุปเหตุผลจากกราฟความสัมพันธ์", d: "หาตัวแปรกวนก่อน และใช้คำว่า สัมพันธ์กับ แทน ทำให้" }
    ],
    lab: {
      intro: ["ข้อมูลที่ใช้คือยอดซื้อต่อออเดอร์ (ทุกสถานะ) คำนวณจาก order_items × products ทุกข้อเก็บคำตอบใน `answer`"],
      exercises: [
        { kind: "py", t: "เฉลี่ยกับมัธยฐาน", q: "คำนวณยอดซื้อต่อออเดอร์ แล้วเก็บ `answer = (ค่าเฉลี่ย, มัธยฐาน)` เป็น tuple", starter: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\n\nanswer = ( , )\n", sol: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\nanswer = (per_order.mean(), per_order.median())" },
        { kind: "py", t: "Percentile ที่ 90", q: "หายอดซื้อต่อออเดอร์ที่ percentile 90 เก็บใน `answer`", starter: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\n\nanswer = \n", sol: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\nanswer = per_order.quantile(0.9)", hint: "`per_order.quantile(0.9)`" },
        { kind: "py", t: "นับ outlier ด้วย IQR", q: "นับจำนวนออเดอร์ที่ยอดซื้อสูงกว่า P75 + 1.5×IQR เก็บจำนวนเต็มใน `answer`", starter: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\n\n", sol: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nper_order = (items['qty'] * items['price']).groupby(items['order_id']).sum()\nq1, q3 = per_order.quantile([0.25, 0.75])\niqr = q3 - q1\nanswer = int((per_order > q3 + 1.5 * iqr).sum())" },
        { kind: "py", t: "Bootstrap ช่วงความเชื่อมั่น", q: "ใช้ bootstrap 2,000 รอบ หาช่วงความเชื่อมั่น 95% ของค่าเฉลี่ยยอดซื้อต่อออเดอร์ ใช้ `rng = np.random.default_rng(42)` และ `rng.integers(0, n, size=(2000, n))` ตามตัวอย่างในบทเรียน เก็บ `answer = (low, high)`", pkgs: [], starter: "import pandas as pd, numpy as np\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nvalues = (items['qty'] * items['price']).groupby(items['order_id']).sum().to_numpy()\nn = len(values)\nrng = np.random.default_rng(42)\n\n", sol: "import pandas as pd, numpy as np\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nvalues = (items['qty'] * items['price']).groupby(items['order_id']).sum().to_numpy()\nn = len(values)\nrng = np.random.default_rng(42)\nidx = rng.integers(0, n, size=(2000, n))\nmeans = values[idx].mean(axis=1)\nlow, high = np.percentile(means, [2.5, 97.5])\nanswer = (low, high)", hint: "`means = values[idx].mean(axis=1)` แล้ว `np.percentile(means, [2.5, 97.5])`" },
        { kind: "py", t: "Correlation", q: "หาค่า correlation ระหว่างจำนวนชิ้นรวมต่อออเดอร์ (sum ของ qty) กับยอดซื้อต่อออเดอร์ ปัดทศนิยม 3 ตำแหน่ง เก็บใน `answer`", starter: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nitems['revenue'] = items['qty'] * items['price']\nby_order = items.groupby('order_id')[['qty', 'revenue']].sum()\n\nanswer = \n", sol: "import pandas as pd\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\nitems['revenue'] = items['qty'] * items['price']\nby_order = items.groupby('order_id')[['qty', 'revenue']].sum()\nanswer = round(by_order['qty'].corr(by_order['revenue']), 3)" },
        { kind: "num", t: "Simpson's paradox ด้วยมือ", q: "แคมเปญ A ลูกค้าใหม่ซื้อ 10 จาก 100 คน (10%) ลูกค้าเก่าซื้อ 400 จาก 1,000 คน (40%) แคมเปญ B ลูกค้าใหม่ซื้อ 120 จาก 1,000 คน (12%) ลูกค้าเก่าซื้อ 42 จาก 100 คน (42%) แยกกลุ่มแล้ว B ชนะทั้งสองกลุ่ม แต่ถ้ารวมทุกกลุ่ม อัตราการซื้อของ B ต่ำกว่า A กี่จุดเปอร์เซ็นต์ (ตอบทศนิยม 2 ตำแหน่ง)", val: 22.55, tol: 0.001, hint: "A รวม = 410/1100 B รวม = 162/1100 B ส่งแคมเปญไปหาลูกค้าใหม่ซึ่งซื้อยากเป็นส่วนใหญ่ ผลรวมจึงต่ำ นี่คือเหตุผลที่ต้องแยกกลุ่มก่อนสรุป" }
      ],
      mission: {
        t: "จับผิดตัวเลขในข่าว",
        steps: [
          "หาข่าวหรือโพสต์ภาษาไทยที่ใช้ตัวเลขสรุป เช่น รายได้เฉลี่ย ผลสำรวจ หรือการเปรียบเทียบก่อนและหลัง",
          "ระบุว่าใช้ค่ากลางแบบไหน ตัวอย่างมาจากไหน มีขนาดเท่าไร",
          "ถามตัวเองว่ามีตัวแปรกวนอะไรที่ทำให้ข้อสรุปผิดได้",
          "ให้ AI ทำหน้าที่ฝ่ายค้าน ถามจี้ว่าข้อสรุปของคุณผิดตรงไหน",
          "เขียนบทความ 1 หน้า อธิบายด้วยภาษาที่คนทั่วไปเข้าใจ"
        ],
        done: ["ระบุแหล่งข่าวและตัวเลขที่วิจารณ์ชัดเจน", "อธิบายอย่างน้อย 1 หลักสถิติที่ถูกละเลย", "เสนอว่าควรรายงานตัวเลขแบบไหนแทน"]
      }
    },
    interview: [
      { q: "อธิบาย p-value ให้ผู้จัดการที่ไม่ได้เรียนสถิติฟัง", a: "ถ้าสิ่งที่เราเปลี่ยนไม่มีผลจริง โอกาสที่จะเห็นผลต่างเท่านี้เพราะบังเอิญมีน้อยแค่ไหน ยิ่งน้อยยิ่งเชื่อได้ว่าไม่ใช่ความบังเอิญ แต่ไม่ได้บอกว่าผลใหญ่หรือคุ้มค่า ต้องดูขนาดผลต่างควบคู่" },
      { q: "ยอดขายสาขาที่จัดโปรโมชันสูงกว่าสาขาที่ไม่จัด สรุปได้ไหมว่าโปรโมชันได้ผล", a: "ยังไม่ได้ สาขาที่ถูกเลือกจัดโปรอาจเป็นสาขาใหญ่อยู่แล้ว ต้องเทียบกับช่วงก่อนจัด หรือสุ่มสาขาที่จัดตั้งแต่แรก" }
    ],
    quiz2: [
      { q: "ช่วงความเชื่อมั่น 95% ของยอดซื้อเฉลี่ยคือ 820–910 บาท ข้อใดตีความถูก", c: ["95% ของลูกค้าซื้อระหว่าง 820–910 บาท", "ถ้าทำวิธีนี้ซ้ำหลายครั้ง ช่วงที่ได้ 95% จะครอบค่าเฉลี่ยจริง", "ค่าเฉลี่ยจริงคือ 865 แน่นอน", "ข้อมูลผิดพลาด 5%"], a: 1, e: "ช่วงความเชื่อมั่นพูดถึงความไม่แน่นอนของค่าประมาณ ไม่ใช่การกระจายของลูกค้าแต่ละคน" },
      { q: "ข้อมูลเวลาส่งของ ต้องการเกณฑ์ที่ครอบคลุมออเดอร์เกือบทั้งหมด ควรใช้ค่าใด", c: ["Mean", "Median", "P90 หรือ P95", "Mode"], a: 2, e: "Percentile สูงบอกว่าออเดอร์ส่วนใหญ่ส่งทันภายในเวลาเท่าไร" },
      { q: "Bootstrap ทำอะไร", c: ["เพิ่มข้อมูลใหม่จากภายนอก", "สุ่มซ้ำจากตัวอย่างเดิมแบบใส่คืนเพื่อดูความไม่แน่นอนของค่าที่คำนวณ", "ลบ outlier", "ปรับข้อมูลให้เป็น normal"], a: 1, e: "Bootstrap ใช้ตัวอย่างที่มีจำลองการเก็บตัวอย่างซ้ำหลายพันครั้ง" }
    ]
  }
});
