/* ที่มาและวิดีโอฝึกทำของแต่ละโมดูล ตรวจว่าลิงก์เปิดได้เมื่อ 16 ธันวาคม 2026
   src: ที่มาของเนื้อหา { t: ชื่อ, u: ลิงก์, d: ใช้ประกอบเรื่องอะไร }
   vid: วิดีโอ { t: ชื่อคลิป, u: ลิงก์, ch: ช่อง, lang: ภาษา, len: ความยาว (ใส่เมื่อทราบ), d: ฝึกอย่างไร } */
window.SOURCES = {
  f1: {
    src: [
      { t: "แนวทางคุ้มครองข้อมูลส่วนบุคคลเกี่ยวกับ AI พ.ศ. 2569 (สคส.)", u: "https://www.pdpc.or.th/28888/", d: "ข้อมูลอะไรห้ามส่งให้ AI อ้างหน้า 5, 14, 18–19 และ 26" },
      { t: "How AI assistance impacts the formation of coding skills (Anthropic, ม.ค. 2026)", u: "https://www.anthropic.com/research/AI-assistance-coding-skills", d: "ผลของการใช้ AI ต่อความเข้าใจ ทดลองกับ 52 คน" },
      { t: "Test-Enhanced Learning (Roediger และ Karpicke, 2006)", u: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", d: "งานวิจัยเรื่อง retrieval practice" },
      { t: "Semantic Layers for Reliable LLM-Powered Data Analytics (arXiv, เม.ย. 2026)", u: "https://arxiv.org/abs/2604.25149", d: "ผลของการแนบนิยามธุรกิจให้ AI เป็น preprint ยังไม่ผ่าน peer review" },
      { t: "What is the Model Context Protocol", u: "https://modelcontextprotocol.io/docs/getting-started/intro", d: "ความหมายของ MCP" }
    ],
    vid: [
      { t: "สอนวิธีใช้ Claude AI สำหรับมือใหม่ ฉบับอัปเดต 2026", u: "https://www.youtube.com/watch?v=YkwGwMh7g7c", ch: "Readyplanet", lang: "ไทย", len: "19 นาที", d: "ทำตาม แล้วสร้าง Project สำหรับเรียนตามภารกิจของบทนี้" },
      { t: "สอนใช้ AI 101 Ep.1 Claude คืออะไร เขียน Prompt ยังไงให้ได้ผล", u: "https://www.youtube.com/watch?v=eAoTlDBR9AQ", ch: "Aj Earn KMUTNB", lang: "ไทย", len: "1 ชั่วโมง", d: "ลองเขียน Prompt ตั้งติวเตอร์ของตัวเอง แล้วเทียบกับ 5 ส่วนในบทเรียน" }
    ]
  },
  f2: {
    src: [
      { t: "Tidy Data (Hadley Wickham, Journal of Statistical Software)", u: "https://www.jstatsoft.org/article/view/v059i10", d: "หลักการจัดตารางให้หนึ่งแถวเป็นหนึ่งรายการ" },
      { t: "XLOOKUP function (Microsoft Support)", u: "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929", d: "พารามิเตอร์ของ XLOOKUP" },
      { t: "Create & use pivot tables (Google Docs Editors Help)", u: "https://support.google.com/docs/answer/1272900", d: "วิธีสร้าง Pivot Table ใน Google Sheets" }
    ],
    vid: [
      { t: "ทำสรุปข้อมูลใน Google Sheets ด้วย Pivot Table และสูตร SUMIFS", u: "https://www.youtube.com/watch?v=ZL2XMfpj648", ch: "บริหารงานแบบคนไอที", lang: "ไทย", len: "15 นาที", d: "ทำตาม แล้วทำซ้ำกับไฟล์ orders.csv และ order_items.csv ของบทนี้" },
      { t: "สรุป Power Query พื้นฐาน 10 รูปแบบ", u: "https://www.youtube.com/watch?v=GN1QmvticCw", ch: "เทพเอ็กเซล : Thep Excel", lang: "ไทย", len: "27 นาที", d: "เลือก 3 รูปแบบที่ตรงกับไฟล์งานของคุณ แล้วลองกับไฟล์จริง" }
    ]
  },
  f3: {
    src: [
      { t: "SELECT (เอกสาร SQLite)", u: "https://www.sqlite.org/lang_select.html", d: "ไวยากรณ์ที่สนามฝึกใช้ รวม JOIN, GROUP BY และ HAVING" },
      { t: "Joins Between Tables (เอกสาร PostgreSQL)", u: "https://www.postgresql.org/docs/current/tutorial-join.html", d: "INNER และ OUTER JOIN" }
    ],
    vid: [
      { t: "สอนพื้นฐาน SQL ทั้งหมดแบบจบในคลิปเดียว", u: "https://www.youtube.com/watch?v=vd1qdnCX5RU", ch: "BorntoDev", lang: "ไทย", len: "3 ชั่วโมง 29 นาที", d: "แบ่งดูวันละ 30 นาที แล้วเขียนคำสั่งเดียวกันในหน้าสนามฝึก" },
      { t: "Learn SQL Beginner to Advanced in Under 4 Hours", u: "https://www.youtube.com/watch?v=OT1RErkfLNQ", ch: "Alex The Analyst", lang: "อังกฤษ", len: "4 ชั่วโมง", d: "ใช้ทบทวนทีละหัวข้อหลังทำแบบฝึกในบทนี้" },
      { t: "AI & Text to SQL: How LLMs & Schema Power Data Analytics", u: "https://www.youtube.com/watch?v=S5ezVVJhQmE", ch: "IBM Technology", lang: "อังกฤษ", len: "9 นาที", d: "ดูก่อนทำข้อ ตรวจงาน AI เพื่อรู้ว่า AI ใช้ข้อมูลอะไรเขียน SQL" }
    ]
  },
  f4: {
    src: [
      { t: "What's new in pandas 3.0.0", u: "https://pandas.pydata.org/docs/whatsnew/v3.0.0.html", d: "ชนิด str, Copy-on-Write และสิ่งที่ถูกถอดออก" },
      { t: "Comparison with SQL (เอกสาร pandas)", u: "https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_sql.html", d: "ตารางเทียบคำสั่ง SQL กับ pandas" },
      { t: "Merge, join, concatenate (เอกสาร pandas)", u: "https://pandas.pydata.org/docs/user_guide/merging.html", d: "การ merge และพารามิเตอร์ validate" }
    ],
    vid: [
      { t: "สอน Python & Pandas สำหรับจัดการและวิเคราะห์ข้อมูล", u: "https://www.youtube.com/watch?v=SPdwqEPZ_EE", ch: "KongRuksiam Official", lang: "ไทย", len: "5 ชั่วโมง 17 นาที", d: "พิมพ์ตามใน Google Colab เป็นคลิปก่อน pandas 3 ถ้าโค้ดไม่ทำงานให้ดูหัวข้อ pandas 3 ในบทนี้" },
      { t: "Complete Python Pandas Data Science Tutorial (2025 Updated Edition)", u: "https://www.youtube.com/watch?v=2uvysYbKdjM", ch: "Keith Galli", lang: "อังกฤษ", len: "1 ชั่วโมง 34 นาที", d: "ทำตาม แล้วเปลี่ยนมาใช้ orders.csv ของบทนี้" }
    ]
  },
  f5: {
    src: [
      { t: "ASA Statement on Statistical Significance and P-Values", u: "https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf", d: "ความหมายของ p-value และการใช้ผิดที่พบบ่อย" },
      { t: "Simpson's Paradox (Stanford Encyclopedia of Philosophy)", u: "https://plato.stanford.edu/entries/paradox-simpson/", d: "ทำไมภาพรวมกับกลุ่มย่อยสรุปตรงข้ามกันได้" }
    ],
    vid: [
      { t: "สถิติพื้นฐาน: ทำความเข้าใจ \"ช่วงความเชื่อมั่น\" ฉบับคนไม่เก่งสถิติ", u: "https://www.youtube.com/watch?v=o_qZPRHSytw", ch: "Stats555", lang: "ไทย", len: "18 นาที", d: "ดูก่อนทำแบบฝึก Bootstrap แล้วอธิบายผลด้วยคำพูดตัวเอง" },
      { t: "p-values: What they are and how to interpret them", u: "https://www.youtube.com/watch?v=vemZtEM63GY", ch: "StatQuest with Josh Starmer", lang: "อังกฤษ", d: "หยุดคลิปทุกครั้งที่มีคำถาม แล้วตอบเองก่อนดูต่อ" }
    ]
  },
  da1: {
    src: [
      { t: "Window Functions (เอกสาร SQLite)", u: "https://www.sqlite.org/windowfunctions.html", d: "ROW_NUMBER, LAG, PARTITION BY และ frame" },
      { t: "Date And Time Functions (เอกสาร SQLite)", u: "https://www.sqlite.org/lang_datefunc.html", d: "ฟังก์ชันวันที่ในสนามฝึก" },
      { t: "SQL Language Expressions (เอกสาร SQLite)", u: "https://www.sqlite.org/lang_expr.html", d: "กติกาของตัวดำเนินการ รวมถึงการหาร" }
    ],
    vid: [
      { t: "SQL Window Function: RANK, DENSE RANK, LEAD/LAG", u: "https://www.youtube.com/watch?v=Ww71knvhQ-s", ch: "techTFQ", lang: "อังกฤษ", d: "เขียน Query เดียวกันกับตาราง orders ในหน้าสนามฝึก" },
      { t: "Cohort Retention Analysis: Exploring Data in SQL and Tableau", u: "https://www.youtube.com/watch?v=LXqpx9mr0Is", ch: "Angelina Frimpong", lang: "อังกฤษ", len: "ราว 1 ชั่วโมง", d: "ทำตามส่วน SQL แล้วนำวิธีไปใช้กับโปรเจกต์ Retention ของบทนี้" }
    ]
  },
  da2: {
    src: [
      { t: "Working with missing data (เอกสาร pandas)", u: "https://pandas.pydata.org/docs/user_guide/missing_data.html", d: "dropna, fillna และการทำงานกับค่าว่าง" },
      { t: "Time series / date functionality (เอกสาร pandas)", u: "https://pandas.pydata.org/docs/user_guide/timeseries.html", d: "การแปลงวันที่และข้อจำกัดของ Timestamp" }
    ],
    vid: [
      { t: "เขียน Python ฝึกใช้ Pandas วิเคราะห์ข้อมูลด้วยการตั้งคำถาม", u: "https://www.youtube.com/watch?v=VKWf8EeG1NU", ch: "หมีไลฟ์โค้ด - Me Live Code", lang: "ไทย", len: "49 นาที", d: "จดคำถามที่ผู้สอนตั้ง แล้วตั้งคำถามแบบเดียวกันกับข้อมูลของคุณ" },
      { t: "Data Cleaning in Pandas", u: "https://www.youtube.com/watch?v=bDhvCp3_lYw", ch: "Alex The Analyst", lang: "อังกฤษ", d: "ทำตาม โดยนับแถวก่อนและหลังทุกขั้นที่ลบข้อมูล" }
    ]
  },
  da3: {
    src: [
      { t: "Fundamentals of Data Visualization (Claus O. Wilke)", u: "https://clauswilke.com/dataviz/", d: "หนังสืออ่านฟรี เรื่องการเลือกกราฟและการใช้สี" }
    ],
    vid: [
      { t: "How to declutter data visualizations (5 steps)", u: "https://www.youtube.com/watch?v=X79o46W5plI", ch: "storytelling with data", lang: "อังกฤษ", d: "นำกราฟเก่าของคุณ 1 ตัวมาแก้ตามทีละขั้น" },
      { t: "Storytelling with Data (Cole Nussbaumer Knaflic, Talks at Google)", u: "https://www.youtube.com/watch?v=8EMW7io4rSI", ch: "Talks at Google", lang: "อังกฤษ", d: "ดูก่อนเขียนบทพูด 5 นาทีของโปรเจกต์" }
    ]
  },
  da4: {
    src: [
      { t: "Understand star schema and the importance for Power BI", u: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema", d: "การออกแบบ data model สำหรับ BI" },
      { t: "Prepare Your Data for AI to Improve Copilot Results", u: "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai", d: "การเตรียม semantic model ให้ Copilot" },
      { t: "Semantic Layer vs. Text-to-SQL: 2026 Benchmark Update (dbt)", u: "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026", d: "ผลทดสอบ 11 คำถาม จัดทำโดยผู้ขายเครื่องมือ" },
      { t: "Semantic Layers for Reliable LLM-Powered Data Analytics (arXiv, เม.ย. 2026)", u: "https://arxiv.org/abs/2604.25149", d: "ผลทดสอบ 100 คำถาม เป็น preprint ยังไม่ผ่าน peer review" }
    ],
    vid: [
      { t: "เพลย์ลิสต์ สอน Power BI พื้นฐาน", u: "https://www.youtube.com/playlist?list=PLNc5iOROSzEvtoznn5Ol7ficm-4IOgWHC", ch: "9Expert", lang: "ไทย", d: "ดูเรียงตอน แล้วสร้างหน้าเดียวกันจากข้อมูลร้านกาแฟ" },
      { t: "Live สอน Power BI & DAX เบื้องต้น EP1", u: "https://www.youtube.com/watch?v=_O5wE2N2CGc", ch: "เทพเอ็กเซล : Thep Excel", lang: "ไทย", d: "หยุดทุกสูตร DAX แล้วเขียนนิยามเป็นภาษาไทยหนึ่งประโยค" },
      { t: "Learn Power BI in Under 3 Hours (มีโปรเจกต์ท้ายคลิป)", u: "https://www.youtube.com/watch?v=I0vQ_VLZTWg", ch: "Alex The Analyst", lang: "อังกฤษ", len: "ไม่ถึง 3 ชั่วโมง", d: "ทำโปรเจกต์ท้ายคลิป แล้วเปลี่ยนเป็น KPI ของบทนี้" }
    ]
  },
  da5: {
    src: [
      { t: "How Not To Run an A/B Test (Evan Miller)", u: "https://www.evanmiller.org/how-not-to-run-an-ab-test.html", d: "ปัญหาของการแอบดูผลก่อนครบขนาดตัวอย่าง" },
      { t: "ASA Statement on Statistical Significance and P-Values", u: "https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf", d: "การเลือกรายงานเฉพาะผลที่มีนัยสำคัญ" }
    ],
    vid: [
      { t: "Sample Size Estimation in A/B Tests Explained", u: "https://www.youtube.com/watch?v=JEAsoUrX6KQ", ch: "Emma Ding", lang: "อังกฤษ", d: "ดูก่อนทำแบบฝึกขนาดตัวอย่าง แล้วคำนวณเทียบกับผลของคุณ" },
      { t: "A/B testing in Python: Step-by-Step", u: "https://www.youtube.com/watch?v=KWHkSP-gRB0", ch: "The Why of Psi", lang: "อังกฤษ", d: "ทำตาม แล้วใช้โค้ดเดียวกันกับแผนทดลองในภารกิจ" }
    ]
  },
  da6: {
    src: [
      { t: "ทีดีอาร์ไอ สำรวจตลาดงานด้าน AI (มิ.ย. 2025)", u: "https://tdri.or.th/2025/06/bigdata-report-labourmarket-q1-2025/", d: "ทักษะในประกาศงาน Data ของไทย" },
      { t: "Data Engineer Skills in 2026 (InterviewStack, พ.ย. 2026)", u: "https://interviewstack.io/blog/data-engineer-skills-companies-want-2026", d: "นับคำในประกาศงาน 8,932 ตำแหน่ง จัดทำโดยผู้ขายคอร์สเตรียมสัมภาษณ์" }
    ],
    vid: [
      { t: "How to Document Your Data Analyst Portfolio Project in Github", u: "https://www.youtube.com/watch?v=R8Z-01qtMJo", ch: "Isioma Andrew", lang: "อังกฤษ", d: "ทำตามกับโปรเจกต์แรกของคุณ และเพิ่มหัวข้อว่าตรวจผลของ AI อย่างไร" },
      { t: "COMPLETE Data Analytics Portfolio Project in 6 EASY Steps", u: "https://www.youtube.com/watch?v=5PrZvPeUw60", ch: "Amlan Mohanty", lang: "อังกฤษ", d: "ใช้ดูโครงงานตั้งแต่ต้นจนจบ แล้วทำของตัวเองด้วยข้อมูลไทย" }
    ]
  },
  ds1: {
    src: [
      { t: "Landscapes and Gradient Descent (Dive into Deep Learning)", u: "https://d2l.ai/chapter_optimization/gd.html", d: "Gradient descent และ learning rate" },
      { t: "numpy.std (เอกสาร NumPy)", u: "https://numpy.org/doc/stable/reference/generated/numpy.std.html", d: "ความหมายของ ddof" }
    ],
    vid: [
      { t: "Dot products and duality (Essence of linear algebra บทที่ 9)", u: "https://www.youtube.com/watch?v=LyGKycYT2v0", ch: "3Blue1Brown", lang: "อังกฤษ", len: "14 นาที", d: "ดูแล้วทำแบบฝึก Dot product โดยวาดภาพประกอบ" },
      { t: "Gradient Descent From Scratch in Python", u: "https://www.youtube.com/watch?v=gsfbWn4Gy5Q", ch: "NeuralNine", lang: "อังกฤษ", len: "29 นาที", d: "พิมพ์ตาม แล้วเปลี่ยน learning rate ดูว่าเมื่อไรไม่ลู่เข้า" }
    ]
  },
  ds2: {
    src: [
      { t: "Common pitfalls and recommended practices (เอกสาร scikit-learn)", u: "https://scikit-learn.org/stable/common_pitfalls.html", d: "Data leakage และการเตรียมข้อมูลผิดลำดับ" },
      { t: "Pipelines and composite estimators (เอกสาร scikit-learn)", u: "https://scikit-learn.org/stable/modules/compose.html", d: "การใช้ Pipeline และ ColumnTransformer" }
    ],
    vid: [
      { t: "Machine Learning สำหรับมือใหม่ 2026 เรียนจบในคลิปเดียว", u: "https://www.youtube.com/watch?v=yvyJcbYhPkU", ch: "Nut Datasteps", lang: "ไทย", len: "32 นาที", d: "ทำตามจนได้โมเดลแรก แล้วเพิ่ม baseline มาเทียบ" },
      { t: "Scikit-learn Crash Course", u: "https://www.youtube.com/watch?v=0B5eIE_1vpU", ch: "freeCodeCamp.org", lang: "อังกฤษ", len: "2 ชั่วโมง 9 นาที", d: "ใช้ทบทวน Pipeline เป็นคลิปเก่า ให้เทียบคำสั่งกับเอกสารรุ่นปัจจุบัน" }
    ]
  },
  ds3: {
    src: [
      { t: "Tuning the decision threshold (เอกสาร scikit-learn)", u: "https://scikit-learn.org/stable/modules/classification_threshold.html", d: "การเลือก threshold จากต้นทุน" },
      { t: "Cross-validation (เอกสาร scikit-learn)", u: "https://scikit-learn.org/stable/modules/cross_validation.html", d: "วิธีแบ่งข้อมูลเพื่อวัดผล" }
    ],
    vid: [
      { t: "ROC and AUC, Clearly Explained", u: "https://www.youtube.com/watch?v=4jRBRDbJemM", ch: "StatQuest with Josh Starmer", lang: "อังกฤษ", len: "16 นาที", d: "ดูก่อนทำแบบฝึก ROC AUC" },
      { t: "Customer Churn Prediction Using Machine Learning: End-to-End Python Project", u: "https://www.youtube.com/watch?v=lkPSmzFeNvI", ch: "Souvik Chai", lang: "อังกฤษ", len: "1 ชั่วโมง 10 นาที", d: "ทำตาม แล้วตรวจว่ามี leakage ไหม และดู recall ไม่ใช่แค่ accuracy" }
    ]
  },
  ds4: {
    src: [
      { t: "Optimizing Model Parameters (PyTorch Tutorials)", u: "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", d: "Training loop" },
      { t: "Transfer Learning for Computer Vision (PyTorch Tutorials)", u: "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html", d: "ใช้โมเดลที่เทรนแล้วกับภาพของตัวเอง" }
    ],
    vid: [
      { t: "The spelled-out intro to neural networks and backpropagation", u: "https://www.youtube.com/watch?v=VMj-3S1tku0", ch: "Andrej Karpathy", lang: "อังกฤษ", len: "2 ชั่วโมง 26 นาที", d: "พิมพ์ตามทุกบรรทัด แล้วอธิบาย backprop ใน 5 บรรทัด" },
      { t: "PyTorch for Deep Learning & Machine Learning – Full Course", u: "https://www.youtube.com/watch?v=V_xro1bcAuA", ch: "freeCodeCamp.org", lang: "อังกฤษ", len: "25 ชั่วโมง 37 นาที", d: "ใช้เป็นคอร์สอ้างอิง เลือกเฉพาะช่วง training loop และ computer vision" }
    ]
  },
  ds5: {
    src: [
      { t: "Structured outputs (Claude Docs)", u: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", d: "บังคับคำตอบเป็น JSON ตาม schema" },
      { t: "Claude Haiku 5.5 migration guide", u: "https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide", d: "การตัด temperature, top_p และ top_k ออก" },
      { t: "AI Evals: Everything You Need to Know (Hamel Husain และ Shreya Shankar)", u: "https://hamel.dev/blog/posts/evals-faq/", d: "Error analysis และ LLM-as-judge" },
      { t: "LLM01 Prompt Injection (OWASP Gen AI Security Project)", u: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/", d: "ความเสี่ยงและวิธีป้องกัน prompt injection" },
      { t: "แนวทางคุ้มครองข้อมูลส่วนบุคคลเกี่ยวกับ AI พ.ศ. 2569 (สคส.)", u: "https://www.pdpc.or.th/28888/", d: "สถานะของ log, embedding และโมเดล" }
    ],
    vid: [
      { t: "How to Build RAG From Scratch in 50 Lines of Python", u: "https://www.youtube.com/watch?v=f9uAG3AQGWM", ch: "Tech With Tim", lang: "อังกฤษ", len: "27 นาที", d: "ทำตาม แล้วเปลี่ยนเป็นเอกสารไทยของภารกิจ" },
      { t: "AI Eval Concepts Explained in 15 Minutes", u: "https://www.youtube.com/watch?v=3rlYBCDK0K4", ch: "Hamel Husain", lang: "อังกฤษ", len: "14 นาที", d: "ดูก่อนสร้างชุดทดสอบ 20 ข้อ" },
      { t: "Error Analysis: The Highest ROI Technique In AI Engineering", u: "https://www.youtube.com/watch?v=e2i6JbU2R-s", ch: "Hamel Husain", lang: "อังกฤษ", len: "12 นาที", d: "อ่านคำตอบของระบบคุณ แล้วจัดกลุ่มความผิดพลาดตามวิธีในคลิป" }
    ]
  },
  ds6: {
    src: [
      { t: "Rules of Machine Learning (Google for Developers)", u: "https://developers.google.com/machine-learning/guides/rules-of-ml", d: "แนวปฏิบัติการนำ ML ขึ้นใช้งานจริง" },
      { t: "ML Experiment Tracking (เอกสาร MLflow)", u: "https://mlflow.org/docs/latest/ml/tracking/", d: "การบันทึกการทดลอง" },
      { t: "FastAPI in Containers (เอกสาร FastAPI)", u: "https://fastapi.tiangolo.com/deployment/docker/", d: "การห่อ API ด้วย Docker" }
    ],
    vid: [
      { t: "Build & Deploy ML Churn model with FastAPI, MLFlow, Docker, & AWS", u: "https://www.youtube.com/watch?v=luJ64trcCwc", ch: "Anas Riad", lang: "อังกฤษ", len: "1 ชั่วโมง 24 นาที", d: "ตรงกับโปรเจกต์ของบทนี้ ทำถึง Docker ก่อน ส่วน AWS อาจมีค่าใช้จ่าย" },
      { t: "Deploy ML models with FastAPI, Docker, and Heroku", u: "https://www.youtube.com/watch?v=h5wLuVDr0oc", ch: "AssemblyAI", lang: "อังกฤษ", d: "ใช้ดูส่วน FastAPI กับ Docker ข้ามส่วน Heroku ได้" }
    ]
  },
  de1: {
    src: [
      { t: "AGENTS.md", u: "https://agents.md/", d: "รูปแบบไฟล์บอกกติกาให้ AI coding agent" },
      { t: "Config (The Twelve-Factor App)", u: "https://12factor.net/config", d: "เก็บค่าตั้งและความลับไว้นอกโค้ด" }
    ],
    vid: [
      { t: "เพลย์ลิสต์ สอน git และ github เบื้องต้น", u: "https://www.youtube.com/playlist?list=PLoTScYm9O0GGsV1ZAyP4m_iyAbflQrKrX", ch: "prasertcbs", lang: "ไทย", d: "ทำตามจน push ขึ้น GitHub ได้ แล้วทำภารกิจของบทนี้" },
      { t: "Git and GitHub for Beginners - Crash Course", u: "https://www.youtube.com/watch?v=RGOj5yH7evk", ch: "freeCodeCamp.org", lang: "อังกฤษ", d: "เน้นช่วง branch และ Pull request" }
    ]
  },
  de2: {
    src: [
      { t: "Introduction to partitioned tables (เอกสาร BigQuery)", u: "https://cloud.google.com/bigquery/docs/partitioned-tables", d: "Partition และผลต่อปริมาณข้อมูลที่อ่าน" },
      { t: "Apache Iceberg Documentation", u: "https://iceberg.apache.org/docs/latest/", d: "Open table format ใน lakehouse" }
    ],
    vid: [
      { t: "SQL Data Warehouse from Scratch: Full Hands-On Data Engineering Project", u: "https://www.youtube.com/watch?v=9GVqKuTVANE", ch: "Data with Baraa", lang: "อังกฤษ", d: "ทำตาม แล้วออกแบบ star schema ร้านกาแฟด้วยวิธีเดียวกัน" },
      { t: "DuckDB Tutorial For Beginners In 12 min", u: "https://www.youtube.com/watch?v=ZX5FdqzGT1E", ch: "MotherDuck", lang: "อังกฤษ", len: "12 นาที", d: "ดูก่อนทำภารกิจ Warehouse ร้านกาแฟบน DuckDB" }
    ]
  },
  de3: {
    src: [
      { t: "How we structure our dbt projects (dbt Docs)", u: "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview", d: "ชั้น staging, intermediate และ mart" },
      { t: "Add data tests to your DAG (dbt Docs)", u: "https://docs.getdbt.com/docs/build/data-tests", d: "test ที่ดีคืนแถวที่ผิด" },
      { t: "Configure incremental models (dbt Docs)", u: "https://docs.getdbt.com/docs/build/incremental-models", d: "Incremental model" }
    ],
    vid: [
      { t: "DuckDB & dbt: End-To-End Data Engineering Project (2/3)", u: "https://www.youtube.com/watch?v=SpfEQQXBGMQ", ch: "MotherDuck", lang: "อังกฤษ", d: "ใช้เครื่องมือชุดเดียวกับโปรเจกต์ของบทนี้ ทำตามแล้วเพิ่ม test ของตัวเอง" },
      { t: "dbt without the warehouse (or the bill): DuckDB end to end", u: "https://www.youtube.com/watch?v=oSEXU4hvvy0", ch: "dbt Labs", lang: "อังกฤษ", d: "ดูเทียบวิธีของรุ่นใหม่ แล้วจดว่าอะไรต่างจากคลิปแรก" }
    ]
  },
  de4: {
    src: [
      { t: "Best Practices (เอกสาร Airflow)", u: "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html", d: "การออกแบบ task ให้รันซ้ำได้" },
      { t: "Upgrading to Airflow 3", u: "https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html", d: "สิ่งที่เปลี่ยนจากรุ่น 2" },
      { t: "Time Zones (เอกสาร Airflow)", u: "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timezone.html", d: "ค่าเริ่มต้นเป็น UTC" }
    ],
    vid: [
      { t: "Docker Crash Course for Absolute Beginners", u: "https://www.youtube.com/watch?v=pg19Z8LL06w", ch: "TechWorld with Nana", lang: "อังกฤษ", d: "ทำตามให้จบก่อนเริ่ม Airflow" },
      { t: "Introduction to Apache Airflow in 2026", u: "https://www.youtube.com/watch?v=01Uh3ERY7UI", ch: "Orchestra", lang: "อังกฤษ", d: "ทำตามจนมี DAG แรก แล้วตั้งเขตเวลาให้ถูก" },
      { t: "What's new in Apache Airflow 3?", u: "https://www.youtube.com/watch?v=PMO5LPc112E", ch: "Data with Marc", lang: "อังกฤษ", d: "ดูเพื่อแยกว่าตัวอย่างเก่าตัวไหนใช้ไม่ได้แล้ว" }
    ]
  },
  de5: {
    src: [
      { t: "Estimate and control costs (เอกสาร BigQuery)", u: "https://cloud.google.com/bigquery/docs/best-practices-costs", d: "การประมาณและคุมค่าใช้จ่ายของ Query" },
      { t: "Spark Declarative Pipelines Programming Guide", u: "https://spark.apache.org/docs/latest/declarative-pipelines-programming-guide.html", d: "Declarative Pipelines ใน Spark" },
      { t: "Reading and Writing Parquet Files (เอกสาร DuckDB)", u: "https://duckdb.org/docs/stable/data/parquet/overview", d: "การอ่านและเขียน Parquet" }
    ],
    vid: [
      { t: "PySpark Tutorial for Beginners: Build Your First Data Pipeline (ETL)", u: "https://www.youtube.com/watch?v=ZhY4NVg8x5o", ch: "Learnetix", lang: "อังกฤษ", d: "ทำตามจนได้ไฟล์ Parquet แล้วทำซ้ำกับข้อมูล NYC Taxi" },
      { t: "PySpark Tutorial", u: "https://www.youtube.com/watch?v=_C8kWso4ne4", ch: "freeCodeCamp.org", lang: "อังกฤษ", d: "ใช้ทบทวน DataFrame ทีละหัวข้อ" }
    ]
  },
  de6: {
    src: [
      { t: "Apache Kafka Documentation", u: "https://kafka.apache.org/documentation/", d: "Topic, producer และ consumer" },
      { t: "Timely Stream Processing (เอกสาร Apache Flink)", u: "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/", d: "Event time, processing time และ watermark" },
      { t: "Open Data Contract Standard", u: "https://bitol-io.github.io/open-data-contract-standard/latest/", d: "โครงของ data contract" }
    ],
    vid: [
      { t: "Apache Kafka 101: Introduction", u: "https://www.youtube.com/watch?v=qu96DFXtbG4", ch: "Confluent", lang: "อังกฤษ", d: "ดูก่อน แล้ววาดภาพ topic, producer และ consumer เอง" },
      { t: "Deploy Kafka on Docker, Play with Kafka using Python", u: "https://www.youtube.com/watch?v=CEZ1VJW1duo", ch: "KtechHub", lang: "อังกฤษ", d: "ทำตามส่วน Python ถ้าคลิปใช้ ZooKeeper ให้ใช้ Kafka 4 ตาม Quickstart แทน" },
      { t: "Data Engineering Course for Beginners", u: "https://www.youtube.com/watch?v=PHsC_t0j1dU", ch: "freeCodeCamp.org", lang: "อังกฤษ", d: "ใช้ดูภาพรวม Pipeline ก่อนทำ Capstone" }
    ]
  }
};
