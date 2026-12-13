/* ชุดข้อมูลร้านกาแฟออนไลน์สมมติ สร้างแบบสุ่มที่ล็อก seed ไว้ ทุกคนจึงได้ข้อมูลชุดเดียวกัน */
(function () {
  let s = 20251213;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  const provinces = [
    ["กรุงเทพมหานคร", "กลาง", 9], ["นนทบุรี", "กลาง", 3], ["เชียงใหม่", "เหนือ", 3], ["ขอนแก่น", "อีสาน", 2],
    ["นครราชสีมา", "อีสาน", 2], ["ชลบุรี", "ตะวันออก", 3], ["ภูเก็ต", "ใต้", 2], ["สงขลา", "ใต้", 2]
  ];
  const weighted = [];
  provinces.forEach((p) => { for (let i = 0; i < p[2]; i++) weighted.push(p); });

  const first = ["สมชาย", "สุดา", "ปิยะ", "อรทัย", "ธนา", "กมล", "วิไล", "ณัฐ", "ศิริ", "พงษ์", "มาลี", "อนันต์", "จิราพร", "ภาคิน", "ชนิดา"];
  const last = ["ใจดี", "ทองคำ", "ศรีสุข", "บุญมา", "แก้วใส", "มั่นคง", "รุ่งเรือง", "พรหมมา"];
  const segments = ["รายย่อย", "รายย่อย", "รายย่อย", "ร้านค้า", "องค์กร"];

  const products = [
    [1, "เมล็ดกาแฟดอยช้าง 250g", "เมล็ดกาแฟ", 320], [2, "เมล็ดกาแฟน่าน 250g", "เมล็ดกาแฟ", 290],
    [3, "เมล็ดกาแฟชุมพร โรบัสต้า 500g", "เมล็ดกาแฟ", 380], [4, "กาแฟดริปซอง 10 ซอง", "กาแฟพร้อมชง", 189],
    [5, "Cold brew ขวด 500ml", "กาแฟพร้อมชง", 120], [6, "ดริปเปอร์เซรามิก", "อุปกรณ์", 450],
    [7, "กาต้มคอห่าน", "อุปกรณ์", 890], [8, "เครื่องบดมือหมุน", "อุปกรณ์", 1290],
    [9, "แก้วเก็บความเย็น", "ของที่ระลึก", 390], [10, "ชาไทยออร์แกนิก 200g", "ชา", 220]
  ];

  const customers = [];
  for (let i = 1; i <= 92; i++) {
    const p = pick(weighted);
    const m = 1 + Math.floor(rnd() * 12);
    const d = 1 + Math.floor(rnd() * 28);
    customers.push([i, pick(first) + " " + pick(last), p[0], p[1], pick(segments), `2024-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`]);
  }

  const channels = ["เว็บไซต์", "LINE", "Shopee", "Lazada"];
  const statuses = ["สำเร็จ", "สำเร็จ", "สำเร็จ", "สำเร็จ", "สำเร็จ", "สำเร็จ", "ยกเลิก", "คืนสินค้า"];
  const orders = [];
  const items = [];
  let oid = 1000;
  for (let i = 0; i < 520; i++) {
    oid++;
    const c = customers[Math.floor(Math.pow(rnd(), 1.6) * 80)];
    const m = 1 + Math.floor(rnd() * 12);
    const d = 1 + Math.floor(rnd() * 28);
    orders.push([oid, c[0], `2025-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, pick(statuses), pick(channels)]);
    const n = 1 + Math.floor(rnd() * 3);
    const used = new Set();
    for (let k = 0; k < n; k++) {
      const p = products[Math.floor(Math.pow(rnd(), 1.3) * products.length)];
      if (used.has(p[0])) continue;
      used.add(p[0]);
      items.push([oid, p[0], 1 + Math.floor(rnd() * (c[4] === "องค์กร" ? 6 : 3))]);
    }
  }
  orders.sort((a, b) => (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : a[0] - b[0]));

  window.DATASET = {
    tables: {
      customers: { cols: ["id", "name", "province", "region", "segment", "signup_date"], types: ["INTEGER PRIMARY KEY", "TEXT", "TEXT", "TEXT", "TEXT", "TEXT"], rows: customers },
      products: { cols: ["id", "name", "category", "price"], types: ["INTEGER PRIMARY KEY", "TEXT", "TEXT", "REAL"], rows: products },
      orders: { cols: ["id", "customer_id", "order_date", "status", "channel"], types: ["INTEGER PRIMARY KEY", "INTEGER", "TEXT", "TEXT", "TEXT"], rows: orders },
      order_items: { cols: ["order_id", "product_id", "qty"], types: ["INTEGER", "INTEGER", "INTEGER"], rows: items }
    },
    toCSV(name) {
      const t = this.tables[name];
      const esc = (v) => (typeof v === "string" && /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v);
      return [t.cols.join(",")].concat(t.rows.map((r) => r.map(esc).join(","))).join("\n");
    }
  };

  window.SQL_CHALLENGES = [
    { lv: "ง่าย", t: "ลูกค้าในกรุงเทพฯ", q: "แสดงชื่อและกลุ่ม (segment) ของลูกค้าที่อยู่กรุงเทพมหานคร เรียงตามชื่อ", sol: "SELECT name, segment FROM customers WHERE province = 'กรุงเทพมหานคร' ORDER BY name;", ordered: false },
    { lv: "ง่าย", t: "จำนวนลูกค้าแต่ละภาค", q: "นับจำนวนลูกค้าในแต่ละภาค (region) เรียงจากมากไปน้อย", sol: "SELECT region, COUNT(*) AS customers FROM customers GROUP BY region ORDER BY customers DESC, region;", ordered: false },
    { lv: "ง่าย", t: "ออเดอร์ที่ไม่สำเร็จ", q: "นับจำนวนออเดอร์ตามสถานะ (status)", sol: "SELECT status, COUNT(*) AS orders FROM orders GROUP BY status;", ordered: false },
    { lv: "กลาง", t: "ยอดขายตามหมวดสินค้า", q: "คำนวณยอดขาย (qty × price) ของแต่ละหมวดสินค้า นับเฉพาะออเดอร์สถานะ 'สำเร็จ' เรียงจากมากไปน้อย", sol: "SELECT p.category, SUM(i.qty * p.price) AS revenue FROM order_items i JOIN products p ON p.id = i.product_id JOIN orders o ON o.id = i.order_id WHERE o.status = 'สำเร็จ' GROUP BY p.category ORDER BY revenue DESC;", ordered: true },
    { lv: "กลาง", t: "ยอดขายรายเดือน", q: "ยอดขายรายเดือนของปี 2025 (เฉพาะออเดอร์สำเร็จ) แสดงคอลัมน์ month (รูปแบบ YYYY-MM) และ revenue เรียงตามเดือน", sol: "SELECT substr(o.order_date, 1, 7) AS month, SUM(i.qty * p.price) AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY month ORDER BY month;", ordered: true },
    { lv: "กลาง", t: "ลูกค้าที่ยังไม่เคยสั่ง", q: "แสดง id และชื่อลูกค้าที่ยังไม่มีออเดอร์เลย เรียงตาม id", sol: "SELECT c.id, c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL ORDER BY c.id;", ordered: true },
    { lv: "กลาง", t: "ช่องทางขายของแต่ละภาค", q: "นับออเดอร์สำเร็จแยกตามภาคของลูกค้าและช่องทาง (channel) แสดงเฉพาะคู่ที่มีมากกว่า 20 ออเดอร์", sol: "SELECT c.region, o.channel, COUNT(*) AS orders FROM orders o JOIN customers c ON c.id = o.customer_id WHERE o.status = 'สำเร็จ' GROUP BY c.region, o.channel HAVING COUNT(*) > 20;", ordered: false },
    { lv: "ยาก", t: "ลูกค้า 5 อันดับแรก", q: "หาลูกค้า 5 คนที่มียอดซื้อรวมสูงสุด (ออเดอร์สำเร็จ) แสดง name, province, total เรียงจากมากไปน้อย", sol: "SELECT c.name, c.province, SUM(i.qty * p.price) AS total FROM customers c JOIN orders o ON o.customer_id = c.id JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY c.id ORDER BY total DESC LIMIT 5;", ordered: true },
    { lv: "ยาก", t: "ออเดอร์แรกของลูกค้า", q: "หาวันที่ออเดอร์แรก (ทุกสถานะ) ของลูกค้าแต่ละคนด้วย Window function แสดง customer_id และ first_order เรียงตาม customer_id", sol: "SELECT customer_id, order_date AS first_order FROM (SELECT customer_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn FROM orders) WHERE rn = 1 ORDER BY customer_id;", ordered: true },
    { lv: "ยาก", t: "การเติบโตเทียบเดือนก่อน", q: "จากยอดขายรายเดือน (ออเดอร์สำเร็จ) แสดง month, revenue และ prev_revenue (ยอดเดือนก่อน) ด้วย LAG เรียงตามเดือน", sol: "WITH m AS (SELECT substr(o.order_date, 1, 7) AS month, SUM(i.qty * p.price) AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY month) SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) AS prev_revenue FROM m ORDER BY month;", ordered: true }
  ];

  window.PY_SNIPPETS = [
    { t: "ดูข้อมูล 5 แถวแรก", code: "import pandas as pd\norders = pd.read_csv('orders.csv')\nprint(orders.head())\nprint(orders.shape)" },
    { t: "ยอดขายตามหมวด", code: "import pandas as pd\norders = pd.read_csv('orders.csv')\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\n\ndf = items.merge(products, left_on='product_id', right_on='id')\ndf = df.merge(orders, left_on='order_id', right_on='id', suffixes=('_p', '_o'))\ndf = df[df['status'] == 'สำเร็จ']\ndf['revenue'] = df['qty'] * df['price']\nprint(df.groupby('category')['revenue'].sum().sort_values(ascending=False))" },
    { t: "ยอดขายรายเดือน", code: "import pandas as pd\norders = pd.read_csv('orders.csv', parse_dates=['order_date'])\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\n\ndf = items.merge(products, left_on='product_id', right_on='id').merge(orders, left_on='order_id', right_on='id', suffixes=('_p', '_o'))\ndf = df[df['status'] == 'สำเร็จ']\ndf['revenue'] = df['qty'] * df['price']\nmonthly = df.groupby(df['order_date'].dt.to_period('M'))['revenue'].sum()\nprint(monthly)\nprint('\\nเดือนที่ขายดีที่สุด:', monthly.idxmax())" },
    { t: "ค่าสถิติยอดต่อออเดอร์", code: "import pandas as pd\nitems = pd.read_csv('order_items.csv')\nproducts = pd.read_csv('products.csv')\n\ndf = items.merge(products, left_on='product_id', right_on='id')\ndf['revenue'] = df['qty'] * df['price']\nper_order = df.groupby('order_id')['revenue'].sum()\nprint(per_order.describe())\nprint('Median:', per_order.median())" }
  ];
})();
