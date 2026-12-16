/* เนื้อหาเชิงลึก: สาย Data Analytics da1–da6 */
window.DEEP = window.DEEP || {};
(function () {
  const REV = "SELECT substr(o.order_date, 1, 7) AS month, SUM(i.qty * p.price) AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY month";

  const DIRTY = [
    "import pandas as pd, numpy as np",
    "rng = np.random.default_rng(7)",
    "n = 200",
    "prov = np.array(['กรุงเทพมหานคร', 'กทม.', 'Bangkok', ' กรุงเทพฯ', 'เชียงใหม่', 'เชียงใหม่ ', 'Chiang Mai', 'ขอนแก่น', 'ภูเก็ต'])",
    "days = pd.Timestamp('2025-01-01') + pd.to_timedelta(rng.integers(0, 181, n), unit='D')",
    "iso = days.strftime('%Y-%m-%d')",
    "be = [f'{d.day:02d}/{d.month:02d}/{d.year + 543}' for d in days]",
    "use_be = rng.random(n) < 0.4",
    "amount = rng.gamma(2.0, 450.0, n).round(0)",
    "amount[rng.choice(n, 4, replace=False)] *= 40",
    "amt = pd.Series([f'{a:,.0f}' if r < 0.3 else str(a) for a, r in zip(amount, rng.random(n))], dtype=object)",
    "amt[rng.choice(n, 8, replace=False)] = None",
    "raw = pd.DataFrame({'order_id': np.arange(1001, 1001 + n), 'province': prov[rng.integers(0, len(prov), n)], 'order_date': np.where(use_be, be, iso), 'amount': amt})",
    "raw = pd.concat([raw, raw.sample(12, random_state=1)], ignore_index=True)",
    "del rng, n, prov, days, iso, be, use_be, amount, amt"
  ].join("\n");
  const PROV_MAP = "{'กทม.': 'กรุงเทพมหานคร', 'Bangkok': 'กรุงเทพมหานคร', 'กรุงเทพฯ': 'กรุงเทพมหานคร', 'Chiang Mai': 'เชียงใหม่'}";
  const MART = "import pandas as pd\norders = pd.read_csv('orders.csv', parse_dates=['order_date'])\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\ndf = items.merge(products, left_on='product_id', right_on='id').merge(orders, left_on='order_id', right_on='id', suffixes=('_p', '_o'))\ndf = df[df['status'] == 'สำเร็จ']\ndf = df.assign(revenue=df['qty'] * df['price'], month=df['order_date'].dt.strftime('%Y-%m'))\n";

  Object.assign(window.DEEP, {
    da1: {
      lessons: [
        { t: "CTE ช่วยให้ Query ยาวอ่านเป็นขั้น", b: [
          "CTE (Common Table Expression) คือการตั้งชื่อผลลัพธ์ย่อยด้วย `WITH` แล้วใช้ต่อเหมือนเป็นตาราง Query ที่มีหลายขั้นจะอ่านจากบนลงล่างได้ ไม่ต้องไล่ Subquery ซ้อนกันหลายชั้น",
          { code: "WITH monthly AS (\n  SELECT substr(o.order_date, 1, 7) AS month,\n         SUM(i.qty * p.price)        AS revenue\n  FROM orders o\n  JOIN order_items i ON i.order_id = o.id\n  JOIN products p    ON p.id = i.product_id\n  WHERE o.status = 'สำเร็จ'\n  GROUP BY month\n)\nSELECT month, revenue\nFROM monthly\nWHERE revenue > (SELECT AVG(revenue) FROM monthly)\nORDER BY month;", lang: "sql" },
          "ตั้งชื่อ CTE ให้บอกว่าข้อมูลข้างในคืออะไร เช่น `monthly`, `first_orders` ไม่ใช่ `t1`, `t2` เมื่อ Query ผิด คุณจะ SELECT จาก CTE ทีละตัวเพื่อหาจุดที่ผิดได้ทันที"
        ] },
        { t: "Window function คำนวณข้ามแถวโดยไม่ยุบแถว", b: [
          "GROUP BY ยุบหลายแถวเหลือแถวเดียว Window function คำนวณจากกลุ่มของแถวแต่ยังเก็บทุกแถวไว้ จึงใช้จัดอันดับ เทียบกับแถวก่อนหน้า หรือหายอดสะสมได้",
          { code: "ฟังก์ชัน() OVER (\n  PARTITION BY  แบ่งกลุ่มตามอะไร   -- ไม่ใส่ = ทั้งตารางเป็นกลุ่มเดียว\n  ORDER BY      เรียงภายในกลุ่มอย่างไร\n  ROWS BETWEEN  ช่วงแถวที่ใช้คำนวณ  -- ใช้กับค่าเฉลี่ยเคลื่อนที่\n)", lang: "sql" },
          { table: [
            ["ฟังก์ชัน", "ใช้ทำอะไร", "ถ้าค่าเท่ากัน"],
            ["`ROW_NUMBER()`", "ลำดับที่ 1, 2, 3 ใช้เลือกแถวแรกของแต่ละกลุ่ม", "ให้เลขต่างกันเสมอ"],
            ["`RANK()`", "จัดอันดับแบบกีฬา", "1, 1, 3"],
            ["`DENSE_RANK()`", "จัดอันดับไม่ข้ามเลข", "1, 1, 2"],
            ["`LAG(x)` / `LEAD(x)`", "ค่าจากแถวก่อนหน้า หรือแถวถัดไป", "ไม่เกี่ยว"],
            ["`SUM(x) OVER (ORDER BY ...)`", "ยอดสะสม", "ไม่เกี่ยว"]
          ] },
          { code: "-- สินค้าขายดีอันดับ 1 ของแต่ละหมวด\nWITH sales AS (\n  SELECT p.category, p.name, SUM(i.qty * p.price) AS revenue\n  FROM order_items i JOIN products p ON p.id = i.product_id\n  JOIN orders o ON o.id = i.order_id\n  WHERE o.status = 'สำเร็จ'\n  GROUP BY p.category, p.name\n), ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) AS rn\n  FROM sales\n)\nSELECT category, name, revenue FROM ranked WHERE rn = 1;", lang: "sql" },
          { note: "Window function ใช้ใน WHERE โดยตรงไม่ได้ เพราะคำนวณหลัง WHERE ต้องห่อด้วย CTE หรือ Subquery ก่อน แล้วค่อยกรองข้างนอก บาง Warehouse อย่าง BigQuery และ Snowflake มีคำสั่ง `QUALIFY` ให้กรองได้ในขั้นเดียว" }
        ] },
        { t: "เทียบกับช่วงก่อน และยอดสะสม", b: [
          { code: "WITH m AS (/* ยอดขายรายเดือน */)\nSELECT month,\n       revenue,\n       LAG(revenue) OVER (ORDER BY month)                         AS prev_revenue,\n       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))\n             / LAG(revenue) OVER (ORDER BY month), 1)             AS growth_pct,\n       SUM(revenue) OVER (ORDER BY month)                         AS cumulative,\n       AVG(revenue) OVER (ORDER BY month\n                          ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS ma3\nFROM m ORDER BY month;", lang: "sql" },
          "ค่าเฉลี่ยเคลื่อนที่ 3 เดือน (ma3) ช่วยลดความผันผวนรายเดือน เวลานำเสนอแนวโน้มให้ผู้บริหาร เส้น ma3 อ่านง่ายกว่ายอดรายเดือนที่ขึ้นลงตลอด",
          "ระวังเดือนที่ไม่มียอดขาย ถ้าเดือนนั้นไม่มีแถวเลย LAG จะไปดึงเดือนก่อนหน้าที่มีข้อมูลแทน ในงานจริงให้สร้างตารางปฏิทินแล้ว LEFT JOIN เพื่อให้มีทุกเดือน"
        ] },
        { t: "วันที่ใน SQL", b: [
          "แต่ละระบบใช้ฟังก์ชันวันที่ต่างกันมาก เวลาถาม AI ให้บอกระบบทุกครั้ง",
          { table: [
            ["งาน", "SQLite (ในเว็บนี้)", "PostgreSQL", "BigQuery"],
            ["ตัดเป็นเดือน", "`strftime('%Y-%m', d)`", "`date_trunc('month', d)`", "`DATE_TRUNC(d, MONTH)`"],
            ["ระยะห่างเป็นวัน", "`julianday(d2) - julianday(d1)`", "`d2 - d1`", "`DATE_DIFF(d2, d1, DAY)`"],
            ["บวก 30 วัน", "`date(d, '+30 day')`", "`d + INTERVAL '30 day'`", "`DATE_ADD(d, INTERVAL 30 DAY)`"]
          ] }
        ] },
        { t: "Cohort และการซื้อซ้ำ", b: [
          "Cohort คือการจัดลูกค้าเป็นกลุ่มตามเดือนที่ซื้อครั้งแรก แล้วติดตามว่าแต่ละกลุ่มกลับมาซื้ออีกแค่ไหน ใช้ตอบคำถามว่าลูกค้าที่ได้มาจากแคมเปญเดือนนี้มีคุณภาพดีกว่าเดือนก่อนไหม",
          { steps: [
            "หาเดือนแรกที่ลูกค้าแต่ละคนซื้อด้วย `MIN(month)` ต่อ customer_id",
            "หาทุกเดือนที่ลูกค้าแต่ละคนมีการซื้อด้วย `SELECT DISTINCT customer_id, month`",
            "JOIN สองชุดนี้ แล้วนับว่าแต่ละ cohort มีลูกค้ากี่คน และกี่คนกลับมาในเดือนหลังจากนั้น",
            "หารเป็นเปอร์เซ็นต์ และวางเป็นตาราง cohort × เดือนที่ผ่านไป"
          ] },
          "ถ้าจะทำตารางเต็มรูปแบบ ให้คำนวณจำนวนเดือนที่ผ่านไปจากเดือนแรก แล้วใช้เป็นคอลัมน์ ตารางนี้ทำใน SQL ได้ แต่การหมุนตาราง (pivot) ทำใน Spreadsheet หรือ pandas ง่ายกว่า"
        ] }
      ],
      pitfalls: [
        { t: "กรอง Window function ใน WHERE", d: "Error เพราะ WHERE ทำก่อน ห่อด้วย CTE แล้วกรองข้างนอก หรือใช้ QUALIFY ถ้าระบบรองรับ" },
        { t: "ROW_NUMBER โดยไม่มี ORDER BY ที่ชัด", d: "ผลเปลี่ยนทุกครั้งที่รัน ใส่คอลัมน์ตัดสินเพิ่ม เช่น `ORDER BY order_date, id`" },
        { t: "LAG ข้ามเดือนที่ไม่มีข้อมูล", d: "เทียบผิดเดือน สร้างตารางเดือนให้ครบก่อน แล้ว LEFT JOIN" },
        { t: "หาอัตราการเติบโตแล้วหารศูนย์", d: "ใช้ `NULLIF(prev, 0)` เป็นตัวหาร เพื่อได้ NULL แทน Error" }
      ],
      lab: {
        exercises: [
          { kind: "sql", t: "CTE หาเดือนที่สูงกว่าค่าเฉลี่ย", q: "ใช้ CTE หาเดือนที่ยอดขาย (ออเดอร์สำเร็จ) สูงกว่าค่าเฉลี่ยรายเดือน แสดง `month, revenue` เรียงตามเดือน", starter: "WITH monthly AS (\n  -- ยอดขายรายเดือน\n)\nSELECT month, revenue\nFROM monthly\n", sol: `WITH monthly AS (${REV}) SELECT month, revenue FROM monthly WHERE revenue > (SELECT AVG(revenue) FROM monthly) ORDER BY month;`, ordered: true },
          { kind: "sql", t: "สินค้าอันดับ 1 ของแต่ละหมวด", q: "หาสินค้าที่ยอดขาย (ออเดอร์สำเร็จ) สูงสุดในแต่ละหมวด แสดง `category, name, revenue`", starter: "WITH sales AS (\n  SELECT p.category, p.name, SUM(i.qty * p.price) AS revenue\n  FROM order_items i\n  JOIN products p ON p.id = i.product_id\n  JOIN orders o ON o.id = i.order_id\n  WHERE o.status = 'สำเร็จ'\n  GROUP BY p.category, p.name\n)\n-- จัดอันดับในแต่ละหมวด แล้วเลือกอันดับ 1\n", sol: "WITH sales AS (SELECT p.category, p.name, SUM(i.qty * p.price) AS revenue FROM order_items i JOIN products p ON p.id = i.product_id JOIN orders o ON o.id = i.order_id WHERE o.status = 'สำเร็จ' GROUP BY p.category, p.name), ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) AS rn FROM sales) SELECT category, name, revenue FROM ranked WHERE rn = 1;", ordered: false, hint: "`ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC)`" },
          { kind: "sql", t: "ยอดขายสะสม", q: "แสดง `month, revenue, cumulative` โดย cumulative คือยอดขายสะสมตั้งแต่ต้นปี เรียงตามเดือน", starter: "WITH m AS (\n  -- ยอดขายรายเดือน\n)\nSELECT month, revenue, \nFROM m\nORDER BY month;", sol: `WITH m AS (${REV}) SELECT month, revenue, SUM(revenue) OVER (ORDER BY month) AS cumulative FROM m ORDER BY month;`, ordered: true },
          { kind: "sql", t: "เติบโตเทียบเดือนก่อน", q: "แสดง `month, revenue, growth_pct` โดย growth_pct = เปอร์เซ็นต์การเปลี่ยนแปลงจากเดือนก่อน ปัดทศนิยม 1 ตำแหน่ง (เดือนแรกเป็น NULL) เรียงตามเดือน", starter: "WITH m AS (\n  -- ยอดขายรายเดือน\n)\nSELECT month, revenue,\n       -- ใช้ LAG\nFROM m ORDER BY month;", sol: `WITH m AS (${REV}) SELECT month, revenue, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct FROM m ORDER BY month;`, ordered: true, hint: "`ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1)`" },
          { kind: "sql", t: "ค่าเฉลี่ยเคลื่อนที่ 3 เดือน", q: "แสดง `month, revenue, ma3` โดย ma3 คือค่าเฉลี่ยของเดือนนี้กับสองเดือนก่อนหน้า ปัดทศนิยม 2 ตำแหน่ง", starter: "WITH m AS (\n  -- ยอดขายรายเดือน\n)\nSELECT month, revenue,\n       ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN  ), 2) AS ma3\nFROM m ORDER BY month;", sol: `WITH m AS (${REV}) SELECT month, revenue, ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma3 FROM m ORDER BY month;`, ordered: true },
          { kind: "sql", t: "ซื้อซ้ำภายใน 30 วัน", q: "นับจำนวนลูกค้าที่ออเดอร์สำเร็จครั้งที่ 2 ห่างจากครั้งแรกไม่เกิน 30 วัน แสดงคอลัมน์เดียวชื่อ `customers`", starter: "WITH o AS (\n  SELECT customer_id, order_date,\n         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn\n  FROM orders\n  WHERE status = 'สำเร็จ'\n)\n-- หา d1 (rn = 1) และ d2 (rn = 2) ของแต่ละคน แล้วนับคนที่ห่างกันไม่เกิน 30 วัน\n", sol: "WITH o AS (SELECT customer_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn FROM orders WHERE status = 'สำเร็จ'), f AS (SELECT customer_id, MAX(CASE WHEN rn = 1 THEN order_date END) AS d1, MAX(CASE WHEN rn = 2 THEN order_date END) AS d2 FROM o GROUP BY customer_id) SELECT COUNT(*) AS customers FROM f WHERE d2 IS NOT NULL AND julianday(d2) - julianday(d1) <= 30;", ordered: false, hint: "`MAX(CASE WHEN rn = 1 THEN order_date END) AS d1` แล้วใช้ `julianday(d2) - julianday(d1) <= 30`" },
          { kind: "sql", t: "Cohort แบบย่อ", q: "จัดลูกค้าตามเดือนที่สั่งครั้งแรก (ทุกสถานะ) แสดง `cohort, customers, retained` โดย retained คือจำนวนลูกค้าใน cohort ที่มีออเดอร์ในเดือนหลังจากเดือนแรก เรียงตาม cohort", starter: "WITH first AS (\n  SELECT customer_id, MIN(substr(order_date, 1, 7)) AS cohort\n  FROM orders GROUP BY customer_id\n), active AS (\n  SELECT DISTINCT customer_id, substr(order_date, 1, 7) AS month FROM orders\n)\n", sol: "WITH f AS (SELECT customer_id, MIN(substr(order_date, 1, 7)) AS cohort FROM orders GROUP BY customer_id), a AS (SELECT DISTINCT customer_id, substr(order_date, 1, 7) AS m FROM orders) SELECT f.cohort, COUNT(DISTINCT f.customer_id) AS customers, COUNT(DISTINCT CASE WHEN a.m > f.cohort THEN f.customer_id END) AS retained FROM f JOIN a ON a.customer_id = f.customer_id GROUP BY f.cohort ORDER BY f.cohort;", ordered: true, hint: "`COUNT(DISTINCT CASE WHEN a.month > f.cohort THEN f.customer_id END)`" },
          { kind: "sql", t: "ตรวจงาน AI: LAG ข้ามช่องทาง", q: "สมมติคุณขอจำนวนออเดอร์รายเดือนของแต่ละช่องทางเทียบกับเดือนก่อน AI ส่ง Query นี้มา แต่เดือนมกราคมของบางช่องทางได้ค่าเดือนก่อนมาจากช่องทางอื่น แก้ให้ถูก (คอลัมน์ `channel, month, orders, prev_orders` เรียงตาม channel, month)", starter: "WITH m AS (\n  SELECT channel, substr(order_date, 1, 7) AS month, COUNT(*) AS orders\n  FROM orders\n  GROUP BY channel, month\n)\nSELECT channel, month, orders,\n       LAG(orders) OVER (ORDER BY channel, month) AS prev_orders\nFROM m\nORDER BY channel, month;", sol: "WITH m AS (SELECT channel, substr(order_date, 1, 7) AS month, COUNT(*) AS orders FROM orders GROUP BY channel, month) SELECT channel, month, orders, LAG(orders) OVER (PARTITION BY channel ORDER BY month) AS prev_orders FROM m ORDER BY channel, month;", ordered: true, hint: "เดือนแรกของทุกช่องทางควรเป็น NULL ใช้ `PARTITION BY channel`" },
          { kind: "sql", t: "ตรวจงาน AI: เปอร์เซ็นต์เป็น 0 ทั้งตาราง", q: "สมมติ AI เขียน Query หาอัตรายกเลิกของแต่ละช่องทาง แต่ได้ 0 ทุกแถว เพราะ SQLite หารจำนวนเต็มแล้วตัดเศษทิ้ง แก้ให้ได้เปอร์เซ็นต์ ปัดทศนิยม 2 ตำแหน่ง (คอลัมน์ `channel, cancel_pct`)", starter: "SELECT channel,\n       SUM(status = 'ยกเลิก') / COUNT(*) * 100 AS cancel_pct\nFROM orders\nGROUP BY channel;", sol: "SELECT channel, ROUND(100.0 * SUM(status = 'ยกเลิก') / COUNT(*), 2) AS cancel_pct FROM orders GROUP BY channel;", ordered: false, hint: "คูณด้วย `100.0` ก่อนหาร เพื่อให้เป็นการหารแบบทศนิยม" }
        ],
        mission: {
          t: "Retention ฉบับนำเสนอได้",
          steps: [
            "รัน Query cohort ใน DuckDB บนเครื่อง เพิ่มคอลัมน์จำนวนเดือนที่ผ่านไปจากเดือนแรก",
            "ส่งออกผลเป็น CSV แล้ว pivot ใน Google Sheets ให้แถวเป็น cohort คอลัมน์เป็นเดือนที่ 0, 1, 2, ...",
            "แปลงเป็นเปอร์เซ็นต์ของเดือนที่ 0 และใส่ Conditional formatting ไล่สี",
            "เขียนข้อสรุป 3 บรรทัด เช่น cohort ไหนกลับมาซื้อดีที่สุด และน่าจะเพราะอะไร",
            "ให้ AI รับบทหัวหน้าที่สงสัยตัวเลข ถามจี้ข้อสรุปของคุณ"
          ],
          done: ["ตาราง cohort มีทุกเดือนที่มีข้อมูล", "เปอร์เซ็นต์เดือนที่ 0 เป็น 100% ทุกแถว", "มีข้อสรุปที่อ้างตัวเลขจริงจากตาราง"]
        }
      },
      interview: [
        { q: "RANK กับ DENSE_RANK ต่างกันอย่างไร", a: "ถ้ามีค่าเท่ากัน RANK ข้ามเลขถัดไป (1, 1, 3) DENSE_RANK ไม่ข้าม (1, 1, 2) ใช้ DENSE_RANK เมื่อต้องการ Top N แบบนับระดับ" },
        { q: "หาลูกค้าที่ซื้อเดือนติดกันสามเดือน คิดอย่างไร", a: "ทำรายการเดือนที่ลูกค้าแต่ละคนซื้อแบบไม่ซ้ำ ใช้ LAG ดูเดือนก่อนหน้าสองแถว แล้วเช็กว่าห่างกันทีละหนึ่งเดือน หรือใช้เทคนิคลบ ROW_NUMBER ออกจากลำดับเดือนเพื่อหากลุ่มเดือนติดกัน" },
        { q: "Window function กับ GROUP BY ต่างกันอย่างไร", a: "GROUP BY ยุบแถวเหลือหนึ่งแถวต่อกลุ่ม Window function คำนวณจากกลุ่มแต่ยังเก็บทุกแถว จึงแสดงรายละเอียดคู่กับค่ารวมหรืออันดับได้" }
      ],
      quiz2: [
        { q: "ต้องการยอดขายสะสมแยกตามช่องทาง ควรเขียน OVER แบบใด", c: ["OVER (ORDER BY month)", "OVER (PARTITION BY channel ORDER BY month)", "OVER (PARTITION BY month)", "GROUP BY channel"], a: 1, e: "PARTITION BY แยกช่องทาง ORDER BY ทำให้สะสมตามเวลา" },
        { q: "ทำไมควรใช้ CTE แทน Subquery ซ้อนหลายชั้น", c: ["เร็วกว่าเสมอ", "อ่านเป็นขั้นได้และตรวจทีละส่วนได้ง่าย", "ใช้ได้เฉพาะ SQLite", "ไม่ต้องใช้ JOIN"], a: 1, e: "ประโยชน์หลักคือความอ่านง่ายและดีบักง่าย ความเร็วขึ้นกับระบบ" },
        { q: "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW หมายถึง", c: ["2 แถวถัดไป", "แถวปัจจุบันกับ 2 แถวก่อนหน้า", "ทุกแถว", "เฉพาะแถวที่ 2"], a: 1, e: "เป็นหน้าต่าง 3 แถวที่เลื่อนไปทีละแถว ใช้ทำค่าเฉลี่ยเคลื่อนที่" }
      ]
    },

    da2: {
      lessons: [
        { t: "ตรวจข้อมูลชุดใหม่ใน 5 นาที", b: [
          "ก่อนวิเคราะห์อะไร ให้รัน checklist นี้กับข้อมูลทุกชุด จะเจอปัญหาส่วนใหญ่ก่อนที่มันจะไปโผล่ในรายงาน",
          { code: "df.shape                         # กี่แถว กี่คอลัมน์ ตรงกับที่คาดไหม\ndf.info()                        # ชนิดข้อมูล ตัวเลขถูกอ่านเป็นข้อความไหม\ndf.isna().sum()                  # ค่าว่างแต่ละคอลัมน์\ndf.duplicated().sum()            # แถวซ้ำทั้งแถว\ndf['order_id'].is_unique         # คีย์ที่ควรไม่ซ้ำ ไม่ซ้ำจริงไหม\ndf['province'].value_counts()    # ค่าในหมวดหมู่ สะกดหลายแบบไหม\ndf.describe()                    # min max ผิดปกติไหม เช่น ยอดติดลบ", lang: "python" },
          "จดสิ่งที่เจอทุกข้อไว้ใน Notebook เป็นข้อความ คนที่มารับงานต่อ หรือตัวคุณเองในเดือนหน้า จะรู้ว่าทำอะไรกับข้อมูลไปบ้างและเพราะอะไร"
        ] },
        { t: "ทำความสะอาดข้อความและหมวดหมู่", b: [
          { code: "province_map = {'กทม.': 'กรุงเทพมหานคร', 'Bangkok': 'กรุงเทพมหานคร',\n                'กรุงเทพฯ': 'กรุงเทพมหานคร', 'Chiang Mai': 'เชียงใหม่'}\n\nclean = (raw['province']\n         .str.strip()                 # ตัดช่องว่างหน้าและหลัง\n         .replace(province_map))      # รวมชื่อที่หมายถึงที่เดียวกัน\nclean.value_counts()", lang: "python" },
          "เก็บตาราง mapping ไว้เป็นไฟล์แยก (CSV หรือ dict ในโมดูล) เพราะจะเจอชื่อสะกดแบบใหม่เพิ่มเรื่อย ๆ อย่าเขียน replace กระจายไว้หลายที่ ถ้าหมวดหมู่มีหลายร้อยค่า ให้ AI ช่วยร่าง mapping ได้ แต่ต้องตรวจทุกบรรทัด เพราะ AI อาจจับคู่จังหวัดที่ชื่อคล้ายกันผิด"
        ] },
        { t: "วันที่ พ.ศ. กับข้อจำกัดของ pandas", b: [
          "ไฟล์จากระบบไทยหลายระบบเก็บวันที่เป็น พ.ศ. เช่น 15/03/2568 ถ้าแปลงด้วย `pd.to_datetime` ตรง ๆ จะ Error เพราะ Timestamp ของ pandas รองรับถึงปี ค.ศ. 2262 เท่านั้น ปี 2568 จึงเกินขอบเขต",
          "วิธีที่ปลอดภัยคือแปลงข้อความให้เป็น ค.ศ. ก่อน แล้วค่อย to_datetime ใช้ regex จับเฉพาะแถวที่เป็นรูปแบบ dd/mm/yyyy แถวที่เป็น ISO อยู่แล้วจะไม่ถูกแตะ",
          { code: "# จับรูปแบบ dd/mm/yyyy แล้วเขียนใหม่เป็น yyyy-mm-dd พร้อมลบ 543 ออกจากปี\nto_iso = lambda m: f\"{int(m[3]) - 543}-{m[2]}-{m[1]}\"\niso = raw['order_date'].str.replace(r'^(\\d{2})/(\\d{2})/(\\d{4})$', to_iso, regex=True)\ndates = pd.to_datetime(iso, format='%Y-%m-%d')", lang: "python" },
          { note: "ตรวจผลทุกครั้งด้วย `dates.min()` และ `dates.max()` ถ้าเห็นปี 1482 หรือ 2568 แปลว่าการแปลงพลาดบางแถว" }
        ] },
        { t: "ตัวเลขที่มาเป็นข้อความ และค่าว่าง", b: [
          { code: "amount = pd.to_numeric(raw['amount'].str.replace(',', ''), errors='coerce')\nprint(amount.isna().sum(), 'แถวแปลงไม่ได้หรือว่างอยู่แล้ว')", lang: "python" },
          "`errors='coerce'` แปลงค่าที่อ่านไม่ได้เป็น NaN แทนการหยุดทำงาน แต่ต้องนับดูเสมอว่ามีกี่แถว ถ้ามากผิดปกติ แปลว่ามีรูปแบบที่ยังไม่ได้จัดการ เช่น มีคำว่า บาท ต่อท้าย",
          { table: [
            ["วิธีจัดการค่าว่าง", "เหมาะเมื่อ", "ความเสี่ยง"],
            ["ลบแถว", "ค่าว่างน้อยและหายแบบสุ่ม", "ข้อมูลเอียงถ้าหายเฉพาะบางกลุ่ม"],
            ["เติมค่ามัธยฐาน", "ใช้เป็น feature ของโมเดล", "ความแปรปรวนลดลง"],
            ["เติมตามกลุ่ม", "ค่าต่างกันมากตามกลุ่ม เช่น ภาค", "ซับซ้อนขึ้น"],
            ["เก็บไว้เป็นหมวด ไม่ระบุ", "ข้อมูลหมวดหมู่", "ต้องอธิบายในรายงาน"]
          ] }
        ] },
        { t: "EDA คือการถามข้อมูลอย่างเป็นระบบ", b: [
          "EDA (Exploratory Data Analysis) ไม่ใช่การพล็อตกราฟทุกคอลัมน์ แต่คือการตั้งคำถามแล้วให้ข้อมูลตอบ เริ่มจากคำถามธุรกิจ แล้วแตกเป็นคำถามย่อย",
          { table: [
            ["ชั้น", "คำถามตัวอย่าง", "เครื่องมือ"],
            ["ภาพรวม", "ยอดขายรวม จำนวนออเดอร์ ช่วงเวลาที่มีข้อมูล", "`describe()`, `sum()`"],
            ["ตัวแปรเดียว", "ยอดต่อออเดอร์กระจายแบบไหน เบ้ไหม", "histogram, percentile"],
            ["สองตัวแปร", "ภาคไหนยอดเฉลี่ยสูง ช่องทางไหนยกเลิกบ่อย", "`groupby`, crosstab"],
            ["เวลา", "มีฤดูกาลไหม เดือนไหนผิดปกติ", "line chart รายสัปดาห์"],
            ["เจาะ", "ทำไมเดือนนั้นยอดตก แยกตามอะไรแล้วเห็นสาเหตุ", "แตกทีละมิติ"]
          ] },
          "เขียนผลเป็นข้อค้นพบที่มีตัวเลข เช่น ภาคใต้มียอดต่อออเดอร์สูงกว่าค่าเฉลี่ย 18% แต่มีลูกค้าเพียง 17 ราย ซึ่งใช้ตัดสินใจได้มากกว่าการเขียนว่า ภาคใต้ยอดดี"
        ] }
      ],
      pitfalls: [
        { t: "ทำความสะอาดแล้วไม่นับแถว", d: "ไม่รู้ว่าแต่ละขั้นทิ้งข้อมูลไปเท่าไร พิมพ์ `len(df)` หลังทุกขั้น" },
        { t: "ลบแถวซ้ำโดยไม่ดูก่อน", d: "บางแถวเหมือนกันทุกช่องเพราะลูกค้าสั่งซ้ำจริง ตรวจว่ามีคีย์ที่ควรไม่ซ้ำหรือไม่ก่อนตัดสิน" },
        { t: "to_datetime วันที่ พ.ศ. ตรง ๆ", d: "Error OutOfBoundsDatetime หรือได้ปีผิด แปลงปีเป็น ค.ศ. ในรูปข้อความก่อน" },
        { t: "dayfirst สับสน", d: "05/03 อาจเป็น 5 มี.ค. หรือ 3 พ.ค. ระบุ `format='%d/%m/%Y'` ให้ชัดทุกครั้ง" }
      ],
      lab: {
        intro: ["ทุกข้อมี DataFrame ชื่อ `raw` เตรียมไว้แล้ว เป็นข้อมูลออเดอร์ 212 แถวที่สกปรกแบบของจริง มีทั้งชื่อจังหวัดหลายแบบ วันที่ปน พ.ศ. ยอดเงินเป็นข้อความบางแถวมีจุลภาค มีค่าว่าง และมีแถวซ้ำ ลองรัน `print(raw.head(10))` ก่อนเริ่ม"],
        exercises: [
          { kind: "py", t: "นับแถวซ้ำ", q: "นับจำนวนแถวที่ซ้ำทั้งแถวใน `raw` เก็บจำนวนเต็มใน `answer`", setup: DIRTY, starter: "print(raw.head(10))\nprint(raw.shape)\n\nanswer = \n", sol: "answer = int(raw.duplicated().sum())" },
          { kind: "py", t: "รวมชื่อจังหวัด", q: "ทำความสะอาดคอลัมน์ province ให้เหลือ 4 ค่า คือ กรุงเทพมหานคร, เชียงใหม่, ขอนแก่น, ภูเก็ต (ยังไม่ต้องลบแถวซ้ำ) แล้วเก็บ `value_counts()` ของผลใน `answer`", setup: DIRTY, unordered: true, starter: "print(raw['province'].value_counts())\n\nprovince_map = {}\nclean = raw['province']\nanswer = clean.value_counts()\n", sol: `province_map = ${PROV_MAP}\nanswer = raw['province'].str.strip().replace(province_map).value_counts()`, hint: "ตัดช่องว่างด้วย `.str.strip()` ก่อน แล้วค่อย `.replace(province_map)`" },
          { kind: "py", t: "แปลงวันที่ พ.ศ.", q: "แปลงคอลัมน์ order_date เป็น datetime ให้ถูกทุกแถว (บางแถวเป็นวันเดือนปีแบบ พ.ศ.) แล้วนับจำนวนแถวที่อยู่ในเดือนมีนาคม 2025 เก็บใน `answer`", setup: DIRTY, starter: "s = raw['order_date']\nprint(s.sample(8, random_state=0))\n\n", sol: "to_iso = lambda m: f\"{int(m[3]) - 543}-{m[2]}-{m[1]}\"\niso = raw['order_date'].str.replace(r'^(\\d{2})/(\\d{2})/(\\d{4})$', to_iso, regex=True)\ndates = pd.to_datetime(iso, format='%Y-%m-%d')\nanswer = int(((dates.dt.year == 2025) & (dates.dt.month == 3)).sum())", hint: "ดูโค้ดในบทเรียนหัวข้อวันที่ พ.ศ." },
          { kind: "py", t: "ยอดเงินเป็นตัวเลข", q: "แปลงคอลัมน์ amount เป็นตัวเลข (ตัดจุลภาค ค่าที่แปลงไม่ได้ให้เป็น NaN) แล้วหามัธยฐาน เก็บใน `answer`", setup: DIRTY, starter: "print(raw['amount'].head(15))\n\n", sol: "answer = pd.to_numeric(raw['amount'].str.replace(',', ''), errors='coerce').median()", hint: "`pd.to_numeric(raw['amount'].str.replace(',', ''), errors='coerce')`" },
          { kind: "py", t: "รวมทุกขั้นแล้วสรุป", q: "ลบแถวซ้ำ ทำความสะอาดจังหวัดและยอดเงิน ตัดแถวที่ยอดเงินว่าง แล้วหายอดเงินรวมแยกตามจังหวัด เรียงจากมากไปน้อย เก็บ Series ใน `answer`", setup: DIRTY, starter: "df = raw.drop_duplicates()\n# ทำความสะอาด province และ amount\n\n", sol: `province_map = ${PROV_MAP}\ndf = raw.drop_duplicates()\ndf = df.assign(province=df['province'].str.strip().replace(province_map), amount=pd.to_numeric(df['amount'].str.replace(',', ''), errors='coerce')).dropna(subset=['amount'])\nanswer = df.groupby('province')['amount'].sum().sort_values(ascending=False)` },
          { kind: "py", t: "ดูการกระจายด้วยกราฟ", q: "วาด histogram ของยอดเงินหลังทำความสะอาด สังเกตว่าข้อมูลเบ้ไปทางไหน และมีค่าสุดโต่งกี่ค่า ข้อนี้ไม่มีการตรวจ ดูกราฟแล้วตอบตัวเอง", setup: DIRTY, pkgs: ["matplotlib"], free: true, starter: "import matplotlib.pyplot as plt\namount = pd.to_numeric(raw['amount'].str.replace(',', ''), errors='coerce').dropna()\nplt.figure(figsize=(7, 3.5))\nplt.hist(amount, bins=40)\nplt.title('Order amount distribution')\nplt.xlabel('Baht')\nplt.ylabel('Orders')\nprint(amount.describe())\n" },
          { kind: "py", t: "ตรวจงาน AI: dropna ลบข้อมูลดีทิ้ง", q: "สมมติคุณขอให้ AI ลบแถวที่ไม่มียอดเงิน แล้วรวมยอด AI ใช้ `dropna()` กับทั้งตาราง แถวที่ยอดครบแต่ไม่มีหมายเหตุจึงหายไปด้วย แก้ให้ลบเฉพาะแถวที่ `amount` ว่าง เก็บยอดรวมใน `answer`", starter: "import pandas as pd\ndf = pd.DataFrame({\n    'order_id': [1, 2, 3, 4, 5],\n    'amount': [320, None, 890, 450, 120],\n    'note': [None, 'ส่งด่วน', None, 'ของขวัญ', None],\n})\n\nclean = df.dropna()\nanswer = clean['amount'].sum()", sol: "import pandas as pd\ndf = pd.DataFrame({\n    'order_id': [1, 2, 3, 4, 5],\n    'amount': [320, None, 890, 450, 120],\n    'note': [None, 'ส่งด่วน', None, 'ของขวัญ', None],\n})\nclean = df.dropna(subset=['amount'])\nanswer = clean['amount'].sum()", hint: "`dropna(subset=['amount'])` และนับแถวก่อนกับหลังทุกครั้ง" }
        ],
        mission: {
          t: "EDA ข้อมูลจริงจาก data.go.th หรือ Kaggle",
          steps: [
            "เลือกชุดข้อมูลค้าปลีกหรือบริการที่มีอย่างน้อย 5,000 แถวและมีคอลัมน์วันที่",
            "รัน checklist ตรวจข้อมูล 7 บรรทัดจากบทเรียน จดทุกปัญหาที่เจอ",
            "ทำความสะอาดในฟังก์ชันเดียวชื่อ `clean(df)` ให้รันซ้ำได้ทั้งชุด",
            "ตั้งคำถาม EDA 10 ข้อตามตาราง 5 ชั้นในบทเรียน แล้วตอบด้วยโค้ด",
            "เขียนข้อค้นพบ 5 ข้อ แต่ละข้อมีตัวเลขประกอบ และบอกข้อจำกัดของข้อมูล"
          ],
          done: ["มีบันทึกปัญหาคุณภาพข้อมูลก่อนทำความสะอาด", "ฟังก์ชัน clean รันซ้ำได้และพิมพ์จำนวนแถวทุกขั้น", "ข้อค้นพบ 5 ข้อมีตัวเลขประกอบทุกข้อ", "เก็บขึ้น GitHub"]
        }
      },
      interview: [
        { q: "ได้ข้อมูลใหม่มา คุณตรวจอะไรเป็นอย่างแรก", a: "ขนาด ชนิดข้อมูล ค่าว่าง แถวซ้ำ ความไม่ซ้ำของคีย์ ค่าในหมวดหมู่ และ min max ที่ผิดปกติ แล้วเทียบยอดรวมกับแหล่งที่เชื่อถือได้ เช่น รายงานบัญชี" },
        { q: "มีค่าว่าง 20% ในคอลัมน์รายได้ลูกค้า จะทำอย่างไร", a: "ดูก่อนว่าหายแบบสุ่มหรือหายเฉพาะกลุ่ม ถ้าหายเฉพาะกลุ่มห้ามลบทิ้ง อาจเก็บเป็นหมวดไม่ระบุ หรือเติมตามกลุ่ม และบอกข้อจำกัดในรายงาน" }
      ],
      quiz2: [
        { q: "ทำไม `pd.to_datetime('15/03/2568', format='%d/%m/%Y')` ใช้ไม่ได้", c: ["รูปแบบผิด", "ปี 2568 เกินขอบเขตปีที่ Timestamp ของ pandas รองรับ", "pandas ไม่รองรับวันที่", "ต้องใช้ภาษาอังกฤษ"], a: 1, e: "Timestamp แบบนาโนวินาทีรองรับถึงปี ค.ศ. 2262 ต้องแปลงปีเป็น ค.ศ. ก่อน" },
        { q: "`errors='coerce'` ใน pd.to_numeric ทำอะไร", c: ["ลบแถวที่ผิด", "แปลงค่าที่อ่านไม่ได้เป็น NaN", "ปัดเศษ", "หยุดโปรแกรม"], a: 1, e: "ต้องนับ NaN หลังแปลงเสมอ เพื่อรู้ว่ามีกี่แถวที่แปลงไม่ได้" },
        { q: "ข้อค้นพบแบบใดเขียนได้ดีที่สุด", c: ["ภาคใต้ยอดดี", "ภาคใต้มียอดต่อออเดอร์สูงกว่าค่าเฉลี่ย 18% แต่มีลูกค้าเพียง 17 ราย", "ข้อมูลน่าสนใจ", "ควรทำการตลาดเพิ่ม"], a: 1, e: "มีตัวเลข มีบริบท และบอกข้อจำกัด ผู้อ่านตัดสินใจต่อได้" }
      ]
    },

    da3: {
      lessons: [
        { t: "เลือกกราฟจากคำถาม ไม่ใช่จากความสวย", b: [
          { table: [
            ["คำถาม", "กราฟที่เหมาะ", "หลีกเลี่ยง"],
            ["เทียบขนาดหลายหมวด", "Bar แนวนอน เรียงจากมากไปน้อย", "Pie ที่มีเกิน 4 ส่วน"],
            ["แนวโน้มตามเวลา", "Line", "Bar ที่มีหลายสิบแท่ง"],
            ["สัดส่วนของทั้งหมด", "Bar แบบ 100% หรือ Pie ไม่เกิน 3 ส่วน", "Donut 3 มิติ"],
            ["การกระจาย", "Histogram หรือ Box plot", "ค่าเฉลี่ยค่าเดียว"],
            ["ความสัมพันธ์สองตัวแปร", "Scatter", "Line ที่ลากผ่านจุดไม่เรียงลำดับ"],
            ["ตัวเลขสำคัญตัวเดียว", "ตัวเลขใหญ่พร้อมเทียบช่วงก่อน", "Gauge"]
          ] },
          "ถ้าไม่แน่ใจ Bar แนวนอนที่เรียงแล้วเกือบไม่เคยผิด สายตาคนเทียบความยาวได้แม่นกว่าเทียบมุมหรือพื้นที่"
        ] },
        { t: "ตัดสิ่งรกออก และใช้สีเพื่อเน้น", b: [
          "ทุกเส้นและทุกสีบนกราฟต้องมีเหตุผล ลองถามทีละองค์ประกอบว่า ถ้าลบออก คนอ่านจะเสียข้อมูลอะไรไหม ถ้าไม่เสีย ลบทิ้ง",
          { list: [
            "ลบกรอบกราฟ เส้นกริดหนัก และพื้นหลังสี",
            "ใส่ป้ายตัวเลขที่ปลายแท่งแทนแกนตัวเลข ถ้าแท่งไม่มาก",
            "ใช้สีเทาเป็นค่าเริ่มต้น และสีเดียวเน้นสิ่งที่อยากให้เห็น",
            "หลีกเลี่ยงการใช้แดงกับเขียวคู่กันเป็นตัวแบ่งความหมายหลัก ราว 1 ใน 12 ของผู้ชายแยกสองสีนี้ได้ยาก"
          ] },
          { code: "import matplotlib.pyplot as plt\n\nrev = revenue_by_category.sort_values()      # เรียงน้อยไปมาก เพื่อให้แท่งยาวสุดอยู่บน\ncolors = ['#2563EB' if c == 'อุปกรณ์' else '#CBD5E1' for c in rev.index]\n\nfig, ax = plt.subplots(figsize=(7, 3.5))\nax.barh(rev.index, rev.values, color=colors)\nax.spines[['top', 'right', 'bottom']].set_visible(False)\nax.set_xticks([])\nfor y, v in enumerate(rev.values):\n    ax.text(v, y, f' {v:,.0f}', va='center')\nax.set_title('อุปกรณ์ทำยอดขายมากกว่าเมล็ดกาแฟเกินสองเท่า', loc='left')", lang: "python" },
          { note: "matplotlib ไม่มีฟอนต์ไทยในตัว บนเครื่องของคุณให้ตั้ง `plt.rcParams['font.family'] = 'Tahoma'` (Windows) หรือติดตั้ง Sarabun แล้วตั้งชื่อนั้น ในเบราว์เซอร์ของเว็บนี้ไม่มีฟอนต์ไทย แบบฝึกจึงใช้ป้ายภาษาอังกฤษ" }
        ] },
        { t: "หัวกราฟคือข้อสรุป", b: [
          "หัวกราฟแบบ ยอดขายรายเดือน บอกแค่ว่ากราฟเป็นเรื่องอะไร คนอ่านต้องหาข้อสรุปเอง หัวกราฟที่ดีบอกสิ่งที่ควรเห็น แล้วกราฟเป็นหลักฐาน",
          { table: [
            ["หัวกราฟที่อ่อน", "หัวกราฟที่ดี"],
            ["ยอดขายรายเดือน 2025", "ยอดขายลดลงสามเดือนติดหลังขึ้นราคาในเดือนกรกฎาคม"],
            ["ยอดขายตามช่องทาง", "Shopee กับ Lazada รวมกันทำยอดครึ่งหนึ่งของทั้งหมด"],
            ["Retention", "ลูกค้าที่ได้มาจาก LINE กลับมาซื้อซ้ำมากกว่าช่องทางอื่นสองเท่า"]
          ] }
        ] },
        { t: "เล่าเรื่องจากข้อมูลใน 5 นาที", b: [
          "ผู้บริหารมีเวลาน้อย โครงที่ใช้ได้กับเกือบทุกการนำเสนอคือ บอกคำตอบก่อน แล้วค่อยให้หลักฐาน",
          { steps: [
            "**บริบท** หนึ่งประโยค ว่าเรากำลังตอบคำถามอะไร ทำไมสำคัญตอนนี้",
            "**คำตอบ** หนึ่งประโยค คือสิ่งที่พบที่สำคัญที่สุด",
            "**หลักฐาน** 2–3 กราฟ แต่ละกราฟมีหัวเป็นข้อสรุป",
            "**ข้อเสนอ** สิ่งที่ควรทำ พร้อมสิ่งที่จะวัดว่าได้ผล",
            "**ข้อจำกัด** สิ่งที่ข้อมูลยังบอกไม่ได้"
          ] },
          "ก่อนนำเสนอ ลองให้ AI รับบทผู้ฟังที่สงสัยทุกตัวเลข จะเจอคำถามที่คุณยังตอบไม่ได้ก่อนเข้าห้องประชุม"
        ] }
      ],
      pitfalls: [
        { t: "แกน Y ไม่เริ่มที่ศูนย์ในกราฟแท่ง", d: "ความต่างเล็ก ๆ ดูใหญ่เกินจริง กราฟแท่งต้องเริ่มที่ศูนย์เสมอ กราฟเส้นไม่จำเป็น" },
        { t: "ใส่สีทุกแท่งคนละสี", d: "คนอ่านคิดว่าสีมีความหมาย ใช้สีเดียว แล้วเน้นเฉพาะจุดสำคัญ" },
        { t: "กราฟเดียวตอบหลายคำถาม", d: "ไม่มีคำถามไหนถูกตอบชัด แยกเป็นหลายกราฟ กราฟละหนึ่งข้อสรุป" },
        { t: "ฟอนต์ไทยเป็นสี่เหลี่ยมใน matplotlib", d: "ตั้ง `font.family` เป็นฟอนต์ที่มีภาษาไทยบนเครื่อง" }
      ],
      lab: {
        exercises: [
          { kind: "py", t: "เตรียมข้อมูลสำหรับกราฟเส้น", q: "สร้าง Series ยอดขายรายเดือน (ออเดอร์สำเร็จ) ที่ index เป็นข้อความรูปแบบ YYYY-MM เรียงตามเดือน เก็บใน `answer`", starter: MART + "\nanswer = \n", sol: MART + "answer = df.groupby('month')['revenue'].sum().sort_index()", hint: "ในโค้ดตั้งต้นมีคอลัมน์ month แล้ว ใช้ `groupby('month')`" },
          { kind: "py", t: "กราฟเส้นที่มีหัวเป็นข้อสรุป", q: "วาดกราฟเส้นยอดขายรายเดือน เน้นเดือนที่สูงสุดด้วยจุดสีน้ำเงิน และเขียนหัวกราฟเป็นข้อสรุปภาษาอังกฤษ", pkgs: ["matplotlib"], free: true, starter: MART + "import matplotlib.pyplot as plt\nmonthly = df.groupby('month')['revenue'].sum().sort_index()\n\nfig, ax = plt.subplots(figsize=(8, 3.5))\nax.plot(monthly.index, monthly.values, color='#94A3B8')\npeak = monthly.idxmax()\nax.scatter([peak], [monthly[peak]], color='#2563EB', zorder=3)\nax.spines[['top', 'right']].set_visible(False)\nax.set_title('Write your conclusion here', loc='left')\nplt.xticks(rotation=45)\n" },
          { kind: "py", t: "Bar แนวนอนเน้นหนึ่งหมวด", q: "วาด Bar แนวนอนยอดขายตามหมวด เรียงแล้ว ใช้สีเทาทุกแท่ง ยกเว้นหมวดที่ขายได้มากที่สุด และใส่ป้ายตัวเลขที่ปลายแท่ง (ใช้ชื่อหมวดภาษาอังกฤษตาม dict ที่ให้)", pkgs: ["matplotlib"], free: true, starter: MART + "import matplotlib.pyplot as plt\nen = {'เมล็ดกาแฟ': 'Coffee beans', 'กาแฟพร้อมชง': 'Ready to drink', 'อุปกรณ์': 'Equipment', 'ของที่ระลึก': 'Merch', 'ชา': 'Tea'}\nrev = df.groupby('category')['revenue'].sum().rename(index=en).sort_values()\n\n# วาดกราฟที่นี่\n" },
          { kind: "py", t: "Small multiples", q: "วาดกราฟเส้นยอดขายรายเดือนแยกตามช่องทาง 4 กราฟเล็กเรียงกัน ใช้สเกลแกน Y เดียวกัน เพื่อเทียบได้ตรง", pkgs: ["matplotlib"], free: true, starter: MART + "import matplotlib.pyplot as plt\nch_en = {'เว็บไซต์': 'Website', 'LINE': 'LINE', 'Shopee': 'Shopee', 'Lazada': 'Lazada'}\npv = df.pivot_table(index='month', columns='channel', values='revenue', aggfunc='sum').rename(columns=ch_en)\n\nfig, axes = plt.subplots(1, 4, figsize=(12, 3), sharey=True)\nfor ax, col in zip(axes, pv.columns):\n    ax.plot(range(len(pv)), pv[col].values)\n    ax.set_title(col)\n" }
        ],
        mission: {
          t: "สไลด์ 5 หน้าจาก EDA",
          steps: [
            "เลือกข้อค้นพบ 3 ข้อที่สำคัญที่สุดจากโปรเจกต์ EDA ของโมดูลก่อน",
            "ทำกราฟข้อละ 1 กราฟ ใช้หลักตัดสิ่งรกและสีเน้น หัวกราฟเป็นข้อสรุป",
            "ทำสไลด์ตามโครง บริบท คำตอบ หลักฐาน ข้อเสนอ ข้อจำกัด",
            "อัดวิดีโอตัวเองนำเสนอไม่เกิน 5 นาที ดูย้อนแล้วจดจุดที่พูดวน",
            "ให้ AI รับบทผู้บริหารที่สงสัย ถามคำถาม 5 ข้อ แล้วปรับสไลด์"
          ],
          done: ["ทุกกราฟมีหัวเป็นข้อสรุป", "สีเน้นใช้แค่จุดเดียวต่อกราฟ", "นำเสนอจบภายใน 5 นาที", "มีหน้าข้อจำกัดของข้อมูล"]
        }
      },
      interview: [
        { q: "ทำไมไม่ควรใช้ Pie chart กับข้อมูล 8 หมวด", a: "คนเทียบมุมและพื้นที่ได้ไม่แม่น ส่วนเล็ก ๆ แยกไม่ออก Bar แนวนอนที่เรียงแล้วเทียบได้ทันที" },
        { q: "เล่าเรื่องจากข้อมูลให้ผู้บริหารฟัง คุณเริ่มอย่างไร", a: "บอกคำถามและคำตอบก่อนในสองประโยค แล้วค่อยแสดงหลักฐานที่จำเป็น ปิดด้วยข้อเสนอที่ทำได้และวิธีวัดผล" }
      ],
      quiz2: [
        { q: "ต้องการแสดงยอดขายรายสัปดาห์ตลอด 2 ปี ควรใช้กราฟใด", c: ["Pie", "Line", "Bar 104 แท่ง", "Gauge"], a: 1, e: "Line แสดงแนวโน้มตามเวลาได้ชัดที่สุดเมื่อมีหลายจุด" },
        { q: "กราฟแท่งเทียบสองสาขา แกน Y เริ่มที่ 950 ทำให้เกิดอะไร", c: ["อ่านง่ายขึ้น", "ความต่างดูใหญ่เกินจริง", "ไม่มีผล", "ตัวเลขผิด"], a: 1, e: "ความยาวแท่งไม่สัมพันธ์กับค่าจริง กราฟแท่งต้องเริ่มที่ศูนย์" },
        { q: "Small multiples เหมาะกับสถานการณ์ใด", c: ["มีตัวเลขเดียว", "เทียบรูปแบบเดียวกันข้ามหลายกลุ่ม", "แสดงสัดส่วน", "ข้อมูลน้อยมาก"], a: 1, e: "กราฟเล็กหลายตัวที่ใช้สเกลเดียวกันทำให้เทียบรูปทรงได้ง่ายกว่าเส้นซ้อนกันหลายสี" }
      ]
    },

    da4: {
      lessons: [
        { t: "ออกแบบ Dashboard จากการตัดสินใจ", b: [
          "Dashboard ที่ไม่มีคนเปิดเกือบทั้งหมดเริ่มจากคำถามว่าจะใส่กราฟอะไรดี Dashboard ที่คนใช้ทุกวันเริ่มจากคำถามว่าผู้ใช้ต้องตัดสินใจเรื่องอะไร",
          { steps: [
            "ผู้ใช้คือใคร ตัดสินใจเรื่องอะไร บ่อยแค่ไหน เช่น ผู้จัดการฝ่ายขายตัดสินใจทุกจันทร์ว่าจะเพิ่มงบโฆษณาช่องทางไหน",
            "การตัดสินใจนั้นต้องรู้อะไร เขียนเป็นคำถาม 3–5 ข้อ",
            "แต่ละคำถามตอบด้วยตัวชี้วัดอะไร นิยามให้ชัด",
            "วาง layout ให้ตัวเลขหลักอยู่บนซ้าย แนวโน้มถัดมา รายละเอียดด้านล่าง ตัวกรองอยู่ด้านบนจุดเดียว",
            "ให้ผู้ใช้จริงลองใช้ ถามว่าตอบคำถามแรกได้ในกี่วินาที"
          ] }
        ] },
        { t: "นิยาม KPI ให้ทุกฝ่ายตีความตรงกัน", b: [
          "ตัวเลขยอดขายของฝ่ายขายกับฝ่ายบัญชีไม่ตรงกันเป็นเรื่องปกติในทุกบริษัท สาเหตุเกือบทั้งหมดคือนิยามต่างกัน เอกสารนิยามจึงสำคัญกว่าตัว Dashboard",
          { table: [
            ["ช่อง", "ตัวอย่าง ยอดขายสุทธิ"],
            ["ชื่อ", "ยอดขายสุทธิ (Net revenue)"],
            ["สูตร", "SUM(qty × price) ของรายการในออเดอร์สถานะ สำเร็จ"],
            ["ไม่รวม", "ออเดอร์ยกเลิก คืนสินค้า ค่าส่ง ภาษีมูลค่าเพิ่ม"],
            ["นับตามวันไหน", "วันที่สั่งซื้อ (order_date)"],
            ["แหล่งข้อมูล", "ตาราง mart_sales อัปเดตทุกวัน 06:00"],
            ["เจ้าของ", "ทีม Data Analytics"]
          ] }
        ] },
        { t: "Data model ที่ทำให้ BI คำนวณถูกโดยไม่ต้องคิดมาก", b: [
          "Power BI และ Tableau ทำงานดีที่สุดกับ Star schema ซึ่งมีตาราง fact ตรงกลาง (ยอดขายแต่ละรายการ) ล้อมด้วยตาราง dimension (ลูกค้า สินค้า วันที่) เชื่อมกันแบบหลายต่อหนึ่ง",
          { list: [
            "ตาราง fact คือ `order_items` รวมกับข้อมูลออเดอร์ หนึ่งแถวต่อสินค้าหนึ่งรายการในออเดอร์",
            "dim_customer และ dim_product มีหนึ่งแถวต่อลูกค้าและต่อสินค้า",
            "dim_date เป็นตารางปฏิทินทุกวัน ใช้คำนวณเทียบช่วงเวลา",
            "หลีกเลี่ยงความสัมพันธ์แบบหลายต่อหลาย และการกรองสองทิศทาง ซึ่งทำให้ตัวเลขผิดแบบหาสาเหตุยาก"
          ] },
          "รายละเอียดการออกแบบ Star schema อยู่ในโมดูล Data Modeling ของสาย Data Engineering ถ้าสนใจลงลึก"
        ] },
        { t: "DAX ที่ใช้บ่อยใน Power BI", b: [
          { code: "Net Revenue = SUMX ( Sales, Sales[qty] * Sales[price] )\n\nOrders = DISTINCTCOUNT ( Sales[order_id] )\n\nAOV = DIVIDE ( [Net Revenue], [Orders] )              -- DIVIDE กันหารศูนย์\n\nRevenue LY = CALCULATE ( [Net Revenue], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )\n\nYoY % = DIVIDE ( [Net Revenue] - [Revenue LY], [Revenue LY] )\n\nLINE Revenue = CALCULATE ( [Net Revenue], Sales[channel] = \"LINE\" )", lang: "dax" },
          "หลักคิดของ DAX คือ Measure คำนวณตามบริบทของตัวกรองที่ผู้ใช้เลือก CALCULATE ใช้เปลี่ยนบริบทนั้น ส่วน calculated column คำนวณครั้งเดียวต่อแถวตอนโหลดข้อมูล ถ้าเป็นตัวเลขสรุป ให้ใช้ Measure เกือบเสมอ"
        ] },
        { t: "BI ยุค AI กับ Semantic layer, Copilot และ MCP", b: [
          "ปี 2026 ผู้ใช้หลายคนถามคำถามกับ Copilot แทนการเปิดกราฟเอง Microsoft ประกาศเลิกใช้ฟีเจอร์ Q&A แบบเดิมในเดือนธันวาคม 2026 และให้ใช้ Copilot แทน ในเดือนกันยายน 2026 ฟีเจอร์ agentic ของ Power BI เปิดใช้ทั่วไป และมี Power BI MCP server สำหรับสร้างรายงานผ่าน AI ในรุ่นทดลอง",
          "สิ่งที่เปลี่ยนสำหรับ Analyst คือ AI ตอบถูกได้แค่เท่ากับคุณภาพของ semantic model ถ้าชื่อคอลัมน์กำกวม Measure ไม่มีคำอธิบาย หรือมีตัวเลขยอดขายสามแบบ AI ก็จะเลือกผิด งานที่มีค่าจึงย้ายไปอยู่ที่",
          { list: [
            "ตั้งชื่อตาราง คอลัมน์ และ Measure ให้คนอ่านเข้าใจ เขียนคำอธิบายทุก Measure",
            "ซ่อนคอลัมน์เทคนิคที่ผู้ใช้ไม่ควรเห็น",
            "ใช้เครื่องมือ Prep data for AI ใน Power BI กำหนดว่า Copilot ควรใช้ข้อมูลส่วนไหน",
            "ทดสอบด้วยคำถามจริงของผู้ใช้ แล้วเทียบคำตอบของ AI กับตัวเลขที่คุณรู้ว่าถูก"
          ] },
          "ฝั่งเครื่องมือเปิด Open Semantic Interchange (OSI) 1.0 เผยแพร่เมื่อมกราคม 2026 เป็นรูปแบบ YAML กลางสำหรับนิยาม metric ที่ Snowflake, dbt Labs, Salesforce และรายอื่นร่วมกันผลักดัน แนวโน้มคือการนิยาม metric ครั้งเดียวแล้วใช้ได้ทั้ง BI และ AI agent"
        ] }
      ],
      pitfalls: [
        { t: "ใส่ทุกอย่างไว้หน้าเดียว", d: "ผู้ใช้หาคำตอบไม่เจอ หน้าแรกตอบคำถามหลักเท่านั้น รายละเอียดแยกหน้า" },
        { t: "ไม่มีเอกสารนิยาม KPI", d: "ตัวเลขไม่ตรงกับฝ่ายอื่นแล้วเสียความน่าเชื่อถือ เขียนนิยามก่อนสร้างกราฟ" },
        { t: "ใช้ calculated column แทน Measure", d: "ผลรวมผิดเมื่อผู้ใช้กรอง และไฟล์ใหญ่ขึ้น ตัวเลขสรุปให้เป็น Measure" },
        { t: "เชื่อคำตอบของ Copilot ทันที", d: "AI อาจเลือก Measure ผิดตัว ทดสอบกับคำถามที่รู้คำตอบก่อนเปิดให้ผู้ใช้" }
      ],
      lab: {
        intro: ["ก่อนทำ Dashboard ต้องมีตารางที่พร้อมใช้ (mart) แบบฝึกนี้ให้สร้างตารางนั้นด้วย SQL และคำนวณ KPI ที่จะขึ้นบนหน้าแรก"],
        exercises: [
          { kind: "sql", t: "สร้างตาราง mart_sales", q: "เขียน SELECT ที่ได้หนึ่งแถวต่อสินค้าหนึ่งรายการ เฉพาะออเดอร์สำเร็จ คอลัมน์ได้แก่ `order_id, order_date, month, channel, region, segment, category, product, qty, revenue` (month = YYYY-MM, product = ชื่อสินค้า, revenue = qty × price)", starter: "SELECT o.id AS order_id, o.order_date,\n       substr(o.order_date, 1, 7) AS month,\n       -- เติมคอลัมน์ที่เหลือ\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\n", sol: "SELECT o.id AS order_id, o.order_date, substr(o.order_date, 1, 7) AS month, o.channel, c.region, c.segment, p.category, p.name AS product, i.qty, i.qty * p.price AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id JOIN customers c ON c.id = o.customer_id WHERE o.status = 'สำเร็จ';", ordered: false },
          { kind: "num", t: "KPI มูลค่าเฉลี่ยต่อออเดอร์ (AOV)", q: "AOV = ยอดขายสุทธิ ÷ จำนวนออเดอร์สำเร็จ ตอบเป็นบาท ทศนิยม 2 ตำแหน่ง", sql: "SELECT SUM(i.qty * p.price) * 1.0 / COUNT(DISTINCT o.id) FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ'", tol: 0.0005, hint: "ตัวหารต้องเป็น `COUNT(DISTINCT o.id)` ไม่ใช่จำนวนแถวหลัง JOIN" },
          { kind: "num", t: "KPI อัตราการยกเลิก", q: "อัตราการยกเลิก = ออเดอร์สถานะยกเลิก ÷ ออเดอร์ทั้งหมด × 100 ตอบทศนิยม 2 ตำแหน่ง", sql: "SELECT 100.0 * SUM(CASE WHEN status = 'ยกเลิก' THEN 1 ELSE 0 END) / COUNT(*) FROM orders", tol: 0.0005 },
          { kind: "sql", t: "KPI ตามช่องทาง", q: "แสดง `channel, revenue, orders, aov` ของออเดอร์สำเร็จ โดย aov ปัดทศนิยม 2 ตำแหน่ง เรียงตาม revenue จากมากไปน้อย", starter: "SELECT o.channel,\n       SUM(i.qty * p.price) AS revenue,\n       -- orders และ aov\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nJOIN products p ON p.id = i.product_id\nWHERE o.status = 'สำเร็จ'\nGROUP BY o.channel\nORDER BY revenue DESC;", sol: "SELECT o.channel, SUM(i.qty * p.price) AS revenue, COUNT(DISTINCT o.id) AS orders, ROUND(SUM(i.qty * p.price) * 1.0 / COUNT(DISTINCT o.id), 2) AS aov FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY o.channel ORDER BY revenue DESC;", ordered: true },
          { kind: "sql", t: "ตรวจงาน AI: นับตามนิยาม KPI", q: "นิยามของทีมคือ **ลูกค้าที่ใช้งาน = ลูกค้าไม่ซ้ำที่มีออเดอร์สำเร็จอย่างน้อย 1 รายการ ในช่วง 1 ต.ค. ถึง 31 ธ.ค. 2025** สมมติ AI ไม่เคยเห็นนิยามนี้และส่ง Query ด้านล่างมา แก้ให้ตรงนิยาม (คอลัมน์ `active_customers`)", starter: "SELECT COUNT(*) AS active_customers\nFROM orders\nWHERE order_date >= '2025-10-01';", sol: "SELECT COUNT(DISTINCT customer_id) AS active_customers FROM orders WHERE status = 'สำเร็จ' AND order_date BETWEEN '2025-10-01' AND '2025-12-31';", ordered: false, hint: "นิยามมีสามส่วนที่ Query นี้ยังขาด คือ ไม่ซ้ำ สถานะสำเร็จ และวันสิ้นสุด" },
          { kind: "py", t: "วัดว่านิยาม metric ช่วย AI ได้แค่ไหน", q: "ข้อมูลสมมติ มีคำถาม 8 ข้อที่รู้คำตอบแล้ว (`truth`) เทียบกับคำตอบของ AI ก่อนและหลังแนบนิยาม metric นับว่าถูกเมื่อต่างจากคำตอบจริงไม่เกิน 1% เก็บสัดส่วนที่ถูกเป็นเปอร์เซ็นต์ใน `answer = (before_pct, after_pct)`", starter: "truth  = [1250, 88, 45200, 12.5, 310, 960, 7400, 52]\nbefore = [1250, 102, 61800, 12.5, 455, 960, 9100, 52]\nafter  = [1250, 88, 45200, 12.5, 310, 1010, 7400, 52]\n\n", sol: "truth  = [1250, 88, 45200, 12.5, 310, 960, 7400, 52]\nbefore = [1250, 102, 61800, 12.5, 455, 960, 9100, 52]\nafter  = [1250, 88, 45200, 12.5, 310, 1010, 7400, 52]\ndef score(pred):\n    ok = [abs(p - t) <= 0.01 * abs(t) for p, t in zip(pred, truth)]\n    return sum(ok) / len(ok) * 100\nanswer = (score(before), score(after))", hint: "ดูข้อที่เคยถูกแล้วกลับผิดด้วย คะแนนรวมที่ดีขึ้นอาจซ่อนข้อที่แย่ลง" }
        ],
        mission: {
          t: "Dashboard ยอดขายบน Looker Studio (ฟรี)",
          steps: [
            "รัน Query ข้อ 1 ใน DuckDB แล้วส่งออกเป็น mart_sales.csv หรือทำใน Google Sheets ตามโมดูล Spreadsheet",
            "เปิด lookerstudio.google.com สร้างรายงานใหม่ เชื่อมกับไฟล์ใน Google Sheets",
            "สร้าง calculated field ชื่อ AOV ด้วยสูตร `SUM(revenue) / COUNT_DISTINCT(order_id)`",
            "หน้าแรกมีตัวเลข Revenue, Orders, AOV ด้านบน กราฟเส้นรายเดือน และ Bar แนวนอนตามช่องทาง ตัวกรองภาคและหมวดอยู่แถวบนสุด",
            "หน้าที่สองเป็นตารางนิยาม KPI ตามแม่แบบในบทเรียน",
            "แชร์ลิงก์แบบดูอย่างเดียว ให้เพื่อนหรือ AI ลองตอบคำถามว่าช่องทางไหนควรได้งบเพิ่ม แล้วจับเวลา"
          ],
          done: ["ตัวเลข Revenue ตรงกับคำตอบแบบฝึกในโมดูล Spreadsheet", "AOV ตรงกับแบบฝึกข้อ 2", "มีหน้านิยาม KPI", "คนอื่นตอบคำถามหลักได้ใน 10 วินาที"]
        }
      },
      interview: [
        { q: "Measure กับ Calculated column ใน Power BI ต่างกันอย่างไร", a: "Calculated column คำนวณต่อแถวตอน refresh และเก็บในโมเดล Measure คำนวณตอนผู้ใช้ดูตามตัวกรองที่เลือก ตัวเลขสรุปควรเป็น Measure" },
        { q: "ผู้ใช้บอกว่า Dashboard ไม่มีใครเปิด คุณจะทำอย่างไร", a: "กลับไปคุยกับผู้ใช้ว่าตัดสินใจเรื่องอะไรและใช้ข้อมูลจากที่ไหนแทน ดูสถิติการเปิดใช้ ตัดหน้าที่ไม่มีคนดู และทำให้คำถามหลักตอบได้จากหน้าแรก" },
        { q: "จะเตรียม semantic model ให้ Copilot ตอบถูกได้อย่างไร", a: "ตั้งชื่อและเขียนคำอธิบาย Measure ให้ชัด ซ่อนคอลัมน์เทคนิค มี Measure เดียวต่อหนึ่งนิยาม กำหนดขอบเขตข้อมูลให้ AI แล้วทดสอบด้วยคำถามที่รู้คำตอบ" }
      ],
      quiz2: [
        { q: "ทำไม AOV ต้องหารด้วย DISTINCTCOUNT ของ order_id", c: ["เร็วกว่า", "ตาราง fact มีหลายแถวต่อออเดอร์ นับแถวจะได้จำนวนรายการสินค้า", "เป็นกฎของ Power BI", "ไม่จำเป็น"], a: 1, e: "Grain ของตารางคือรายการสินค้า จำนวนออเดอร์ต้องนับแบบไม่ซ้ำ" },
        { q: "ตาราง dim_date มีไว้ทำอะไร", c: ["เก็บเวลาที่ refresh", "ให้ฟังก์ชันเทียบช่วงเวลา เช่น ปีก่อน ทำงานได้และมีทุกวันแม้วันที่ไม่มียอดขาย", "ลดขนาดไฟล์", "ใช้แทน fact"], a: 1, e: "Time intelligence ใน DAX ต้องมีตารางวันที่ที่ต่อเนื่อง" },
        { q: "ทำไมคุณภาพของ semantic model สำคัญขึ้นในยุค Copilot", c: ["ไม่สำคัญแล้ว", "AI เลือกตาราง คอลัมน์ และ Measure จากชื่อและคำอธิบาย ถ้ากำกวมจะตอบผิด", "ทำให้กราฟสวย", "ลดค่าใช้จ่าย"], a: 1, e: "AI เข้าใจข้อมูลผ่าน metadata ที่คุณเขียนไว้" }
      ]
    },

    da5: {
      lessons: [
        { t: "Metric tree แตกตัวเลขใหญ่ให้หาสาเหตุได้", b: [
          "เมื่อมีคนถามว่าทำไมยอดขายตก คำตอบที่ดีเริ่มจากการแตกยอดขายเป็นตัวคูณ แล้วดูทีละตัวว่าตัวไหนเปลี่ยน",
          { code: "ยอดขาย\n├── จำนวนลูกค้าที่ซื้อ\n│   ├── ลูกค้าใหม่   = ผู้เข้าชม × อัตราการซื้อครั้งแรก\n│   └── ลูกค้าเก่า   = ลูกค้าเดือนก่อน × อัตราการกลับมาซื้อ\n├── จำนวนออเดอร์ต่อลูกค้า\n└── มูลค่าเฉลี่ยต่อออเดอร์ (AOV)\n    ├── จำนวนชิ้นต่อออเดอร์\n    └── ราคาเฉลี่ยต่อชิ้น", lang: "text" },
          "ถ้ายอดขายตก 15% แต่จำนวนลูกค้าคงที่ และ AOV ตก 15% คุณรู้ทันทีว่าต้องดูราคา ส่วนลด หรือสินค้าที่ลูกค้าเลือก ไม่ต้องไปดูโฆษณา"
        ] },
        { t: "ตัวชี้วัดที่ต้องนิยามเป็น", b: [
          { table: [
            ["ตัวชี้วัด", "สูตร", "ข้อควรระวัง"],
            ["Conversion rate", "ผู้ซื้อ ÷ ผู้เข้าชม", "นับเป็นคนหรือเป็นครั้งที่เข้าชม ต้องระบุ"],
            ["AOV", "ยอดขาย ÷ จำนวนออเดอร์", "ออเดอร์องค์กรไม่กี่รายดึงค่าขึ้นได้มาก"],
            ["Purchase frequency", "จำนวนออเดอร์ ÷ จำนวนลูกค้า ในช่วงเวลา", "ช่วงเวลาต้องเท่ากันเมื่อเทียบ"],
            ["Retention", "ลูกค้าที่กลับมาซื้อในช่วงถัดไป ÷ ลูกค้าในช่วงนี้", "นิยามคำว่ากลับมาให้ชัด"],
            ["Churn", "1 − Retention", "ธุรกิจที่ไม่มีสมาชิก ต้องตั้งเกณฑ์ เช่น ไม่ซื้อ 90 วัน"],
            ["CLV แบบง่าย", "AOV × ความถี่ต่อปี × จำนวนปีที่อยู่ × อัตรากำไร", "เป็นค่าประมาณ ใช้เทียบกลุ่ม ไม่ใช่ตัวเลขบัญชี"]
          ] },
          "North Star metric คือตัวเลขเดียวที่สะท้อนคุณค่าที่ลูกค้าได้รับ เช่น จำนวนลูกค้าที่ซื้อซ้ำต่อเดือน ส่วน guardrail metric คือตัวเลขที่ต้องไม่แย่ลงระหว่างที่เราดันตัวหลัก เช่น อัตราคืนสินค้า หรือคะแนนความพึงพอใจ"
        ] },
        { t: "ออกแบบ A/B test ก่อนเริ่ม", b: [
          { steps: [
            "**สมมติฐาน** ถ้าเปลี่ยน X จะทำให้ Y ดีขึ้น เพราะ Z",
            "**หน่วยที่สุ่ม** สุ่มเป็นผู้ใช้ ไม่ใช่สุ่มเป็นการเข้าชม เพื่อให้คนเดียวเห็นแบบเดียว",
            "**ตัวชี้วัดหลักหนึ่งตัว** และ guardrail",
            "**ผลต่างที่เล็กที่สุดที่คุ้มจะลงมือ (MDE)** เช่น conversion เพิ่มอย่างน้อย 0.5 จุด",
            "**ขนาดตัวอย่างและระยะเวลา** คำนวณจาก MDE และรันให้ครบสัปดาห์เต็ม เพื่อรวมพฤติกรรมวันธรรมดากับวันหยุด",
            "**ตรวจ Sample Ratio Mismatch (SRM)** ถ้าแบ่ง 50:50 แต่ได้ 52:48 กับผู้ใช้หลายหมื่นคน แปลว่าระบบสุ่มมีปัญหา ผลเชื่อไม่ได้"
          ] },
          { code: "# ขนาดตัวอย่างต่อกลุ่ม สำหรับเทียบสัดส่วนสองกลุ่ม (alpha 0.05 สองทาง, power 0.8)\nimport math\np1, p2 = 0.040, 0.046\nz_a, z_b = 1.96, 0.8416\nn = (z_a + z_b) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / (p2 - p1) ** 2\nprint(math.ceil(n))", lang: "python" }
        ] },
        { t: "วิเคราะห์ผลแบบไม่หลอกตัวเอง", b: [
          { code: "import math\nn1, x1 = 10000, 400     # กลุ่มควบคุม\nn2, x2 = 10000, 460     # กลุ่มทดลอง\np1, p2 = x1 / n1, x2 / n2\np = (x1 + x2) / (n1 + n2)\nse = math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2))\nz = (p2 - p1) / se\np_value = math.erfc(abs(z) / math.sqrt(2))   # สองทาง", lang: "python" },
          { list: [
            "**อย่าแอบดู (peeking)** แล้วหยุดทันทีที่ p ต่ำกว่า 0.05 โอกาสสรุปผิดจะสูงกว่าที่ตั้งไว้มาก",
            "**ทดสอบหลายตัวชี้วัดพร้อมกัน** ยิ่งดูหลายตัว ยิ่งเจอตัวที่ผ่านเพราะบังเอิญ ประกาศตัวหลักไว้ก่อน",
            "**Novelty effect** ผู้ใช้ลองของใหม่ช่วงแรก ผลอาจหายไปในสัปดาห์ที่สาม",
            "**รายงานขนาดผลพร้อมช่วงความเชื่อมั่น** การบอกแค่ว่าผ่านหรือไม่ผ่านไม่พอให้ทีมตัดสินใจ"
          ] }
        ] }
      ],
      pitfalls: [
        { t: "เปลี่ยนนิยาม metric กลางทาง", d: "เทียบช่วงเวลาไม่ได้ ถ้าต้องเปลี่ยน ให้คำนวณย้อนหลังด้วยนิยามใหม่ทั้งหมด" },
        { t: "สุ่มเป็นการเข้าชมแทนผู้ใช้", d: "คนเดียวเห็นทั้งสองแบบ ผลปนกัน สุ่มที่ระดับผู้ใช้" },
        { t: "หยุดทดลองทันทีที่ผลดี", d: "เพิ่มโอกาสได้ผลบวกปลอม กำหนดระยะเวลาไว้ก่อนแล้วรันให้ครบ" },
        { t: "ไม่ตรวจ SRM", d: "ระบบแบ่งกลุ่มผิดโดยไม่รู้ ตรวจสัดส่วนผู้ใช้สองกลุ่มก่อนอ่านผลทุกครั้ง" }
      ],
      lab: {
        exercises: [
          { kind: "sql", t: "แตกยอดขายรายเดือนเป็นตัวคูณ", q: "สำหรับออเดอร์สำเร็จ แสดงรายเดือนเป็นคอลัมน์ `month, customers, orders, revenue, aov` โดย customers = ลูกค้าไม่ซ้ำ, orders = ออเดอร์ไม่ซ้ำ, aov ปัดทศนิยม 2 ตำแหน่ง เรียงตามเดือน", starter: "SELECT substr(o.order_date, 1, 7) AS month,\n       -- customers, orders, revenue, aov\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nJOIN products p ON p.id = i.product_id\nWHERE o.status = 'สำเร็จ'\nGROUP BY month\nORDER BY month;", sol: "SELECT substr(o.order_date, 1, 7) AS month, COUNT(DISTINCT o.customer_id) AS customers, COUNT(DISTINCT o.id) AS orders, SUM(i.qty * p.price) AS revenue, ROUND(SUM(i.qty * p.price) * 1.0 / COUNT(DISTINCT o.id), 2) AS aov FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY month ORDER BY month;", ordered: true },
          { kind: "num", t: "ความถี่ในการซื้อ", q: "ทั้งปี 2025 ลูกค้าที่มีออเดอร์สำเร็จ สั่งซื้อเฉลี่ยคนละกี่ออเดอร์ (ออเดอร์สำเร็จ ÷ ลูกค้าไม่ซ้ำที่มีออเดอร์สำเร็จ) ตอบทศนิยม 2 ตำแหน่ง", sql: "SELECT COUNT(*) * 1.0 / COUNT(DISTINCT customer_id) FROM orders WHERE status = 'สำเร็จ'", tol: 0.001 },
          { kind: "py", t: "p-value ของ A/B test", q: "กลุ่มควบคุม 10,000 คน ซื้อ 400 คน กลุ่มทดลอง 10,000 คน ซื้อ 460 คน คำนวณ p-value แบบสองทางด้วย two-proportion z-test เก็บใน `answer` ปัด 4 ตำแหน่ง", starter: "import math\nn1, x1 = 10000, 400\nn2, x2 = 10000, 460\n\n", sol: "import math\nn1, x1 = 10000, 400\nn2, x2 = 10000, 460\np1, p2 = x1 / n1, x2 / n2\np = (x1 + x2) / (n1 + n2)\nse = math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2))\nz = (p2 - p1) / se\nanswer = round(math.erfc(abs(z) / math.sqrt(2)), 4)", hint: "ดูโค้ดในบทเรียนหัวข้อวิเคราะห์ผล" },
          { kind: "py", t: "ขนาดตัวอย่าง", q: "conversion ปัจจุบัน 4.0% อยากตรวจจับการเพิ่มขึ้นเป็น 4.6% ที่ alpha 0.05 สองทาง power 0.8 ต้องใช้ผู้ใช้ต่อกลุ่มกี่คน (ปัดขึ้น) เก็บจำนวนเต็มใน `answer`", starter: "import math\np1, p2 = 0.040, 0.046\nz_a, z_b = 1.96, 0.8416\n\n", sol: "import math\np1, p2 = 0.040, 0.046\nz_a, z_b = 1.96, 0.8416\nanswer = math.ceil((z_a + z_b) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / (p2 - p1) ** 2)" },
          { kind: "py", t: "ตรวจ SRM", q: "ตั้งใจแบ่ง 50:50 แต่ได้กลุ่ม A 50,600 คน กลุ่ม B 49,400 คน คำนวณ p-value ว่าสัดส่วนนี้ต่างจาก 0.5 หรือไม่ ด้วย z-test สัดส่วนเดียว สูตร `z = (pA − 0.5) / sqrt(0.25 / n)` ปัด 6 ตำแหน่ง เก็บใน `answer` ถ้าค่าน้อยมาก แปลว่าระบบสุ่มมีปัญหา", starter: "import math\na, b = 50600, 49400\n\n", sol: "import math\na, b = 50600, 49400\nn = a + b\nz = (a / n - 0.5) / math.sqrt(0.25 / n)\nanswer = round(math.erfc(abs(z) / math.sqrt(2)), 6)" },
          { kind: "num", t: "CLV แบบง่าย", q: "AOV 850 บาท ลูกค้าซื้อเฉลี่ย 4 ครั้งต่อปี อยู่กับร้านเฉลี่ย 2.5 ปี อัตรากำไรขั้นต้น 35% CLV เป็นกี่บาท", val: 2975, tol: 0.001 },
          { kind: "py", t: "ตรวจงาน AI: เลือกรายงานเฉพาะตัวที่มีนัยสำคัญ", q: "สมมติ AI ทดสอบ 20 ตัวชี้วัดจาก A/B test เดียว แล้วรายงานว่ามี 3 ตัวที่ได้ผลเพราะ p < 0.05 ทดสอบหลายตัวแบบนี้มีโอกาสเจอผลบังเอิญสูง ใช้ Bonferroni (เกณฑ์ = 0.05 ÷ จำนวนที่ทดสอบ) แล้วเก็บ index ของตัวที่ยังผ่านเป็น list ใน `answer`", starter: "p_values = [0.62, 0.041, 0.33, 0.78, 0.12, 0.0009, 0.55, 0.91, 0.27, 0.48,\n            0.012, 0.69, 0.84, 0.19, 0.37, 0.73, 0.08, 0.96, 0.22, 0.51]\n\nanswer = [i for i, p in enumerate(p_values) if p < 0.05]", sol: "p_values = [0.62, 0.041, 0.33, 0.78, 0.12, 0.0009, 0.55, 0.91, 0.27, 0.48,\n            0.012, 0.69, 0.84, 0.19, 0.37, 0.73, 0.08, 0.96, 0.22, 0.51]\nlimit = 0.05 / len(p_values)\nanswer = [i for i, p in enumerate(p_values) if p < limit]", hint: "เกณฑ์ใหม่คือ 0.05 / 20 = 0.0025" }
        ],
        mission: {
          t: "แผนทดลองหนึ่งหน้า",
          steps: [
            "เลือกธุรกิจที่คุณใช้บริการบ่อย เช่น แอปส่งอาหาร ร้านกาแฟ หรือร้านค้าออนไลน์",
            "วาด metric tree ของ North Star metric ที่คุณเลือก",
            "เลือกหนึ่งกิ่งที่คิดว่าปรับปรุงได้ เขียนสมมติฐานแบบ ถ้า... จะ... เพราะ...",
            "กำหนดตัวชี้วัดหลัก guardrail MDE คำนวณขนาดตัวอย่างและระยะเวลา",
            "ให้ AI รับบทหัวหน้าทีม Product ที่จะอนุมัติการทดลอง ถามจุดอ่อนของแผน"
          ],
          done: ["Metric tree มีอย่างน้อย 3 ชั้น", "สมมติฐานมีเหตุผลรองรับ", "คำนวณขนาดตัวอย่างพร้อมโค้ด", "มี guardrail อย่างน้อย 1 ตัว"]
        }
      },
      interview: [
        { q: "ยอดขายแอปส่งอาหารตก 15% สัปดาห์นี้ คุณวิเคราะห์อย่างไร", a: "ตรวจข้อมูลก่อนว่าไม่ใช่ปัญหา tracking แล้วแตกยอดเป็นจำนวนผู้ใช้ × ความถี่ × มูลค่าต่อครั้ง ดูทีละตัวแยกตามพื้นที่ แพลตฟอร์ม และกลุ่มลูกค้า หาว่าความลดลงกระจุกตรงไหน แล้วค่อยหาเหตุการณ์ที่ตรงกับช่วงนั้น" },
        { q: "A/B test ได้ผลบวกในสัปดาห์แรกแต่หายไปในสัปดาห์ที่สาม เกิดอะไรขึ้น", a: "อาจเป็น novelty effect หรือมีปัจจัยภายนอกช่วงแรก ควรดูผลตามเวลาแยกผู้ใช้ใหม่กับเก่า และตัดสินจากระยะเวลาที่กำหนดไว้ตั้งแต่แรก" },
        { q: "SRM คืออะไร", a: "สัดส่วนผู้ใช้ในแต่ละกลุ่มต่างจากที่ตั้งไว้มากเกินกว่าความบังเอิญ บอกว่าระบบสุ่มหรือการเก็บข้อมูลมีปัญหา ต้องแก้ก่อนอ่านผล" }
      ],
      quiz2: [
        { q: "Guardrail metric มีไว้ทำอะไร", c: ["วัดผลหลักของการทดลอง", "ตรวจว่าการเปลี่ยนแปลงไม่ทำให้ส่วนอื่นแย่ลง", "คำนวณขนาดตัวอย่าง", "แทน p-value"], a: 1, e: "เช่น ดัน conversion ด้วยส่วนลดหนักจนอัตรากำไรติดลบ guardrail จะจับได้" },
        { q: "ทำไมควรรัน A/B test ให้ครบสัปดาห์เต็ม", c: ["ระบบบังคับ", "พฤติกรรมวันธรรมดาและวันหยุดต่างกัน", "ให้ p-value ต่ำ", "ไม่จำเป็น"], a: 1, e: "รันไม่ครบรอบสัปดาห์ทำให้กลุ่มตัวอย่างไม่ตัวแทนผู้ใช้ทั้งหมด" },
        { q: "MDE เล็กลงครึ่งหนึ่ง ขนาดตัวอย่างที่ต้องใช้เปลี่ยนอย่างไร", c: ["เท่าเดิม", "เพิ่มประมาณ 2 เท่า", "เพิ่มประมาณ 4 เท่า", "ลดลงครึ่งหนึ่ง"], a: 2, e: "ขนาดตัวอย่างแปรผกผันกับกำลังสองของผลต่าง" }
      ]
    },

    da6: {
      lessons: [
        { t: "ตลาดงาน DA ปี 2026 ต้องการเห็นอะไร", b: [
          "ตำแหน่งระดับเริ่มต้นมีการแข่งขันสูงขึ้น หลายบริษัทเปิดรับคนมีประสบการณ์และทักษะ AI มากกว่าเด็กจบใหม่ สิ่งที่ทำให้คุณต่างคือหลักฐานว่าทำงานจริงได้ ไม่ใช่ใบประกาศจำนวนมาก",
          { list: [
            "โปรเจกต์ที่เริ่มจากคำถามธุรกิจ และจบที่ข้อเสนอแนะ",
            "แสดงว่าคุณตรวจข้อมูลและตรวจผลของ AI เป็น เช่น เขียนส่วน ข้อมูลมีปัญหาอะไรและแก้อย่างไร",
            "SQL ที่อ่านง่าย มี CTE ชื่อสื่อความหมาย",
            "การสื่อสาร เช่น README ที่อ่าน 1 นาทีแล้วเข้าใจ และกราฟที่หัวเป็นข้อสรุป"
          ] },
          "ทักษะที่ประกาศงานเริ่มขอเพิ่ม ได้แก่ dbt หรือการทำงานแบบ Analytics Engineering และความเข้าใจ semantic layer เพราะเป็นสิ่งที่ทำให้ AI ตอบเรื่องข้อมูลได้ถูก"
        ] },
        { t: "โครงโปรเจกต์ Portfolio ที่ผู้สัมภาษณ์อ่านจบ", b: [
          { code: "# ลูกค้าช่องทางไหนกลับมาซื้อซ้ำมากที่สุด\n\n## คำถาม\nร้านกาแฟออนไลน์อยากรู้ว่าควรลงงบหาลูกค้าใหม่ช่องทางไหน โดยดูจากคุณภาพลูกค้า ไม่ใช่แค่จำนวน\n\n## ข้อสรุป\nลูกค้าที่ได้จาก [ช่องทาง] กลับมาซื้อภายใน 90 วัน [x]% เทียบกับ [y]% ของ [อีกช่องทาง] (ดูกราฟ 2)\n\n## ข้อมูล\n- 520 ออเดอร์ ปี 2025 จาก 4 ตาราง\n- ปัญหาที่พบ: ... แก้โดย ...\n\n## วิธี\nSQL (DuckDB) สำหรับ cohort, Python สำหรับกราฟ\n\n## ข้อจำกัด\nไม่มีข้อมูลต้นทุนโฆษณา จึงยังคำนวณความคุ้มค่าไม่ได้\n\n## รันเอง\nuv sync && uv run jupyter lab", lang: "markdown" },
          "สังเกตว่าข้อสรุปอยู่ด้านบน ผู้สัมภาษณ์หลายคนอ่านแค่สามบรรทัดแรก"
        ] },
        { t: "Resume ที่ทุกบรรทัดบอกผลลัพธ์", b: [
          { table: [
            ["แบบที่อ่อน", "แบบที่ดี"],
            ["ทำรายงานยอดขายด้วย Excel", "สร้างรายงานยอดขายรายสัปดาห์อัตโนมัติด้วย SQL และ Looker Studio ลดเวลาทำรายงานจาก 4 ชั่วโมงเหลือ 15 นาที"],
            ["วิเคราะห์ข้อมูลลูกค้า", "วิเคราะห์ cohort ลูกค้า 12,000 ราย พบว่าลูกค้าจาก LINE กลับมาซื้อสูงกว่า 2 เท่า ทีมการตลาดย้ายงบ 20% ไปช่องทางนี้"],
            ["ใช้ Python ได้", "ทำความสะอาดข้อมูลจาก 3 ระบบด้วย pandas รวมชื่อจังหวัด 40 รูปแบบ และแปลงวันที่ พ.ศ."]
          ] },
          { note: "ถ้ายังไม่มีตัวเลขจากงานจริง ใช้ตัวเลขจากโปรเจกต์ Portfolio ได้ แต่ห้ามแต่งตัวเลขขึ้นมา ผู้สัมภาษณ์จะถามรายละเอียดเสมอ" }
        ] },
        { t: "ขั้นตอนสัมภาษณ์ที่พบบ่อย", b: [
          { table: [
            ["รอบ", "ทดสอบอะไร", "เตรียมตัว"],
            ["คัดกรองกับ HR", "ความสนใจ เงินเดือน ช่วงเวลาเริ่มงาน", "เล่าตัวเอง 1 นาที และเหตุผลที่อยากทำที่นี่"],
            ["SQL หรือ Take-home", "เขียน Query หรือวิเคราะห์ชุดข้อมูลใน 2–3 วัน", "ฝึกโจทย์จับเวลา เขียน README ส่งงานเหมือนโปรเจกต์"],
            ["Case", "แตกปัญหาธุรกิจ เช่น ยอดตก ทำไม", "ใช้ metric tree พูดออกเสียงสิ่งที่คิด"],
            ["กับหัวหน้าทีม", "ทำงานร่วมกับคนอื่นได้ไหม", "เตรียมเรื่องเล่าแบบ STAR 4–5 เรื่อง"]
          ] },
          "ถ้าใช้ AI ช่วยทำ Take-home ให้บอกตรง ๆ ว่าใช้ตรงไหนและตรวจอย่างไร บริษัทส่วนใหญ่ในปี 2026 ไม่ห้าม แต่ต้องการเห็นว่าคุณควบคุมผลลัพธ์ได้ และอธิบายทุกบรรทัดได้ตอนสัมภาษณ์"
        ] }
      ],
      pitfalls: [
        { t: "Portfolio มีแต่ Titanic กับ Iris", d: "ไม่ต่างจากคนอื่น เลือกข้อมูลที่ตอบคำถามธุรกิจจริง หรือข้อมูลไทยจาก data.go.th" },
        { t: "README เป็นแค่คำอธิบายโค้ด", d: "ผู้สัมภาษณ์ไม่รู้ว่าได้ข้อสรุปอะไร ใส่ข้อสรุปไว้บรรทัดแรก" },
        { t: "ส่งโค้ดที่ AI เขียนแต่อธิบายไม่ได้", d: "ถูกจับได้ในรอบสัมภาษณ์ทันที เขียนใหม่จนอธิบายได้ทุกบรรทัด" }
      ],
      lab: {
        intro: ["โจทย์ SQL แบบที่เจอในรอบสัมภาษณ์ ลองจับเวลาข้อละ 15 นาทีก่อนดูคำใบ้"],
        exercises: [
          { kind: "sql", t: "สินค้าราคาสูงอันดับ 2 ของแต่ละหมวด", q: "แสดง `category, name, price` ของสินค้าที่ราคาสูงเป็นอันดับ 2 ในหมวดของตัวเอง (หมวดที่มีสินค้าชิ้นเดียวไม่ต้องแสดง)", starter: "", sol: "SELECT category, name, price FROM (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) WHERE rn = 2;", ordered: false, hint: "จัดอันดับด้วย ROW_NUMBER ภายในหมวด แล้วเลือก rn = 2" },
          { kind: "sql", t: "ลูกค้าที่ซื้อหลายหมวด", q: "แสดง `customer_id, categories` ของลูกค้าที่เคยซื้อสินค้าตั้งแต่ 3 หมวดขึ้นไป (ออเดอร์สำเร็จ) เรียงตาม categories จากมากไปน้อย แล้วตาม customer_id", starter: "", sol: "SELECT o.customer_id, COUNT(DISTINCT p.category) AS categories FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY o.customer_id HAVING COUNT(DISTINCT p.category) >= 3 ORDER BY categories DESC, o.customer_id;", ordered: true, hint: "`COUNT(DISTINCT p.category)` กับ HAVING" },
          { kind: "num", t: "ลูกค้า 10% แรกทำยอดเท่าไร", q: "เรียงลูกค้าที่มีออเดอร์สำเร็จตามยอดซื้อรวมจากมากไปน้อย ลูกค้า 10% แรก (ปัดขึ้นเป็นจำนวนคน) ทำยอดขายกี่เปอร์เซ็นต์ของยอดรวม ตอบทศนิยม 1 ตำแหน่ง", sql: "WITH s AS (SELECT o.customer_id, SUM(i.qty * p.price) AS total FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY o.customer_id), r AS (SELECT total, ROW_NUMBER() OVER (ORDER BY total DESC) AS rn, COUNT(*) OVER () AS n FROM s) SELECT ROUND(100.0 * SUM(CASE WHEN rn <= (n + 9) / 10 THEN total ELSE 0 END) / SUM(total), 1) FROM r", tol: 0.003, hint: "ใช้ ROW_NUMBER เรียงลูกค้า และ COUNT(*) OVER () หาจำนวนลูกค้าทั้งหมด จำนวนคน 10% ปัดขึ้นเขียนได้เป็น `(n + 9) / 10` แบบหารจำนวนเต็ม" }
        ],
        mission: {
          t: "เปิด Portfolio บน GitHub",
          steps: [
            "สร้าง repo ชื่อเดียวกับ username ของคุณ เพื่อทำหน้า Profile README",
            "เขียน Profile README 5 บรรทัด บอกว่าคุณเป็นใคร กำลังหางานอะไร โปรเจกต์เด่น 3 ชิ้นพร้อมลิงก์",
            "ย้ายโปรเจกต์ SQL, EDA และ Dashboard เข้าคนละ repo แต่ละ repo มี README ตามโครงในบทเรียน",
            "ให้ AI รับบท Hiring manager อ่าน README แต่ละอัน แล้วบอกว่าอ่านแล้วอยากเรียกสัมภาษณ์ไหม เพราะอะไร",
            "ซ้อมสัมภาษณ์กับ AI ด้วย Prompt ในแท็บ ให้ AI ช่วย อย่างน้อย 5 รอบ"
          ],
          done: ["มี Profile README", "โปรเจกต์ 3 ชิ้นมี README ที่ข้อสรุปอยู่บรรทัดแรก", "Resume ทุกบรรทัดมีผลลัพธ์", "ซ้อมสัมภาษณ์ครบ 5 รอบ"]
        }
      },
      interview: [
        { q: "เล่าโปรเจกต์ที่ภูมิใจที่สุด", a: "ใช้ STAR สั้น ๆ เล่าว่าปัญหาธุรกิจคืออะไร คุณรับผิดชอบส่วนไหน ทำอะไรบ้างรวมถึงปัญหาข้อมูลที่เจอ และผลลัพธ์เป็นตัวเลข ปิดด้วยสิ่งที่จะทำต่างไปถ้าทำใหม่" },
        { q: "คุณใช้ AI ในการทำ take-home นี้ไหม", a: "ตอบตรง ๆ ว่าใช้ตรงไหน เช่น ร่าง Query และเขียนกราฟ แล้วอธิบายวิธีตรวจ เช่น เทียบยอดรวมกับอีกวิธี ความโปร่งใสสร้างความเชื่อใจมากกว่าการบอกว่าไม่ได้ใช้" }
      ],
      quiz2: [
        { q: "ส่วนใดของ README ควรอยู่บนสุด", c: ["วิธีติดตั้ง", "ข้อสรุปหลักของโปรเจกต์", "รายชื่อไลบรารี", "License"], a: 1, e: "ผู้อ่านส่วนใหญ่ตัดสินใจจากไม่กี่บรรทัดแรก" },
        { q: "บรรทัดใดใน Resume ดีที่สุด", c: ["มีทักษะ SQL", "ทำ Dashboard", "สร้าง Dashboard ด้วย SQL และ Looker Studio ลดเวลาทำรายงานจาก 4 ชั่วโมงเหลือ 15 นาที", "ชอบเรียนรู้"], a: 2, e: "บอกทั้งสิ่งที่ทำ เครื่องมือ และผลลัพธ์ที่วัดได้" },
        { q: "ใช้ AI ทำ take-home แล้วควรทำอย่างไร", c: ["ไม่บอกใคร", "บอกว่าใช้ตรงไหนและตรวจผลอย่างไร และอธิบายได้ทุกบรรทัด", "ส่งเฉพาะผลลัพธ์", "ปฏิเสธการสัมภาษณ์"], a: 1, e: "บริษัทต้องการเห็นว่าคุณควบคุมคุณภาพงานได้" }
      ]
    }
  });
})();
