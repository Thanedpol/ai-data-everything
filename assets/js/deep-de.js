/* เนื้อหาเชิงลึก: สาย Data Engineering de1–de6 */
window.DEEP = window.DEEP || {};
(function () {
  const ITEM_REV = "JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id";

  Object.assign(window.DEEP, {
    de1: {
      lessons: [
        { t: "เทอร์มินัลคือเครื่องมือหลักของวิศวกรข้อมูล", b: [
          "Server, container และ Cloud แทบทั้งหมดใช้ Linux และไม่มีหน้าจอให้คลิก งานตรวจไฟล์ ดู log และรันสคริปต์จึงเกิดในเทอร์มินัล บน Windows ให้ใช้ WSL (Windows Subsystem for Linux) จะได้สภาพแวดล้อมเดียวกับ server",
          { table: [
            ["คำสั่ง", "ทำอะไร", "ตัวอย่าง"],
            ["`pwd`, `ls -lh`, `cd`", "ดูว่าอยู่ที่ไหน มีไฟล์อะไร ย้ายโฟลเดอร์", "`ls -lh data/`"],
            ["`head`, `tail`", "ดูต้นหรือท้ายไฟล์", "`head -n 5 orders.csv`, `tail -f app.log`"],
            ["`wc -l`", "นับบรรทัด", "`wc -l orders.csv`"],
            ["`grep`", "ค้นหาบรรทัดที่มีคำ", "`grep -c ยกเลิก orders.csv`"],
            ["`cut`, `sort`, `uniq`", "ตัดคอลัมน์ เรียง นับค่าซ้ำ", "`cut -d, -f5 orders.csv | sort | uniq -c`"],
            ["`du -sh`, `df -h`", "ขนาดโฟลเดอร์ พื้นที่ดิสก์", "`du -sh data/*`"],
            ["`chmod +x`", "ให้สิทธิ์รันไฟล์", "`chmod +x load.sh`"]
          ] }
        ] },
        { t: "Pipe ต่อคำสั่งเล็ก ๆ เป็นงานใหญ่", b: [
          "เครื่องหมาย `|` ส่งผลลัพธ์ของคำสั่งหนึ่งให้คำสั่งถัดไป ตรวจไฟล์ CSV ขนาดหลายกิกะไบต์ได้ภายในไม่กี่วินาทีโดยไม่ต้องเปิดโปรแกรมอื่น",
          { code: "# ช่องทางไหนมีออเดอร์มากที่สุด (ข้ามบรรทัดหัวตาราง)\ntail -n +2 orders.csv | cut -d, -f5 | sort | uniq -c | sort -rn\n\n# ออเดอร์ที่ยกเลิกในเดือนมีนาคม เก็บลงไฟล์ใหม่\ngrep '2025-03' orders.csv | grep ยกเลิก > cancelled_march.csv", lang: "bash" },
          { note: "`cut -d,` แบ่งตามจุลภาคตรง ๆ ใช้ไม่ได้ถ้ามีจุลภาคอยู่ในค่า เช่น \"1,250\" ไฟล์แบบนั้นใช้ DuckDB หรือ Python อ่านแทน" }
        ] },
        { t: "ความลับไม่อยู่ในโค้ด", b: [
          "รหัสผ่านฐานข้อมูลและ API key ที่หลุดเข้า Git จะอยู่ในประวัติตลอดไป แม้ลบทีหลัง บอตที่สแกน GitHub หาคีย์หลุดเจอภายในไม่กี่นาที",
          { code: "# .env (ห้าม commit)\nDB_HOST=localhost\nDB_PASSWORD=change-me\n\n# .gitignore\n.env\n*.duckdb\ndata/raw/\n\n# Python อ่านค่าจาก environment\nimport os\npassword = os.environ[\"DB_PASSWORD\"]", lang: "bash" },
          "บน Cloud ให้ใช้ secret manager ของผู้ให้บริการ ส่วนใน GitHub Actions ใช้ Repository secrets"
        ] },
        { t: "Git สำหรับงานทีม", b: [
          { steps: [
            "`git switch -c add-orders-pipeline` สร้าง branch ใหม่สำหรับงานนี้",
            "แก้โค้ด แล้ว `git add` เฉพาะไฟล์ที่เกี่ยวข้อง",
            "`git commit -m \"Add daily orders pipeline\"` ข้อความบอกว่าทำอะไร ไม่ใช่ แก้บั๊ก หรือ update",
            "`git push -u origin add-orders-pipeline` แล้วเปิด Pull request",
            "เพื่อนร่วมทีม review แล้ว merge เข้า main",
            "`git switch main` แล้ว `git pull` ก่อนเริ่มงานถัดไป"
          ] },
          { table: [
            ["สถานการณ์", "คำสั่งที่ปลอดภัย", "ระวัง"],
            ["ดูว่าแก้อะไรไปบ้าง", "`git status`, `git diff`", ""],
            ["ยกเลิกการแก้ไฟล์ที่ยังไม่ commit", "`git restore <ไฟล์>`", "งานในไฟล์นั้นหายถาวร"],
            ["แก้ข้อความ commit ล่าสุดที่ยังไม่ push", "`git commit --amend`", "ห้ามใช้กับ commit ที่ push แล้ว"],
            ["ย้อน commit ที่ push แล้ว", "`git revert <hash>`", "อย่าใช้ `reset --hard` แล้ว force push บน branch ที่คนอื่นใช้"]
          ] }
        ] },
        { t: "ทำงานกับ AI coding agent ใน repo", b: [
          "ปี 2026 ทีมข้อมูลจำนวนมากใช้ AI agent แก้โค้ดใน repo โดยตรง ไฟล์ `AGENTS.md` ได้กลายเป็นรูปแบบกลางสำหรับบอก agent ว่าโปรเจกต์รันอย่างไร ทดสอบอย่างไร และห้ามแตะอะไร (โครงการนี้อยู่ภายใต้ Agentic AI Foundation เช่นเดียวกับ MCP)",
          { code: "# AGENTS.md\n## วิธีรัน\nuv sync && uv run pytest\n\n## กติกา\n- ห้ามแก้ไฟล์ใน data/raw/\n- ทุก model ใหม่ใน dbt ต้องมี test unique และ not_null ที่ primary key\n- ห้ามเขียน credential ลงไฟล์ ใช้ environment variable", lang: "markdown" },
          "ไม่ว่าโค้ดมาจากคนหรือ agent ให้ผ่าน Pull request และ review เหมือนกัน"
        ] }
      ],
      pitfalls: [
        { t: "commit ไฟล์ .env หรือข้อมูลดิบ", d: "ใส่ใน .gitignore ตั้งแต่สร้าง repo ถ้าหลุดไปแล้ว เปลี่ยนรหัสทันที การลบไฟล์ไม่พอ" },
        { t: "ทำงานบน main โดยตรง", d: "ย้อนกลับยากและคนอื่นไม่ได้ review สร้าง branch ทุกงาน" },
        { t: "commit ทีละก้อนใหญ่", d: "review ยากและย้อนเฉพาะส่วนไม่ได้ commit ทีละเรื่องที่สมบูรณ์" },
        { t: "ใช้ cut กับ CSV ที่มีจุลภาคในค่า", d: "คอลัมน์เลื่อน ใช้เครื่องมือที่เข้าใจ CSV จริงอย่าง DuckDB" }
      ],
      lab: {
        intro: ["พิมพ์คำสั่งที่ใช้ทำงานแต่ละข้อ ระบบจะเทียบกับรูปแบบคำสั่งที่ถูก ถ้ามีเทอร์มินัล ลองรันจริงกับไฟล์ CSV ที่ดาวน์โหลดจากสนามฝึกด้วย"],
        exercises: [
          { kind: "cmd", t: "นับบรรทัด", q: "นับจำนวนบรรทัดในไฟล์ `orders.csv`", accept: ["^wc -l orders\\.csv$", "^cat orders\\.csv \\| wc -l$"], sol: "wc -l orders.csv", hint: "word count มีตัวเลือก -l สำหรับนับบรรทัด" },
          { kind: "cmd", t: "ดู 5 บรรทัดแรก", q: "แสดง 5 บรรทัดแรกของ `orders.csv`", accept: ["^head (-n ?5|-5) orders\\.csv$"], sol: "head -n 5 orders.csv" },
          { kind: "cmd", t: "นับบรรทัดที่มีคำ", q: "นับจำนวนบรรทัดใน `orders.csv` ที่มีคำว่า ยกเลิก ด้วยคำสั่งเดียว", accept: ["^grep -c ['\"]?ยกเลิก['\"]? orders\\.csv$", "^grep ['\"]?ยกเลิก['\"]? orders\\.csv \\| wc -l$"], sol: "grep -c ยกเลิก orders.csv", hint: "grep มีตัวเลือก -c สำหรับนับ" },
          { kind: "cmd", t: "นับค่าในคอลัมน์", q: "นับจำนวนออเดอร์แยกตามช่องทาง ซึ่งอยู่คอลัมน์ที่ 5 ของ `orders.csv` (คั่นด้วยจุลภาค) โดยใช้ cut, sort และ uniq ต่อกันด้วย pipe", accept: ["^(tail -n ?\\+2 orders\\.csv \\| cut -d ?['\"]?,['\"]? -f ?5|cut -d ?['\"]?,['\"]? -f ?5 orders\\.csv) \\| sort \\| uniq -c( \\| sort -[nr]{1,2})?$"], sol: "cut -d, -f5 orders.csv | sort | uniq -c", hint: "`cut -d, -f5` ตัดคอลัมน์ แล้ว `sort` ก่อน `uniq -c` เพราะ uniq นับเฉพาะบรรทัดที่ติดกัน" },
          { kind: "cmd", t: "สร้าง branch", q: "สร้าง branch ใหม่ชื่อ `add-dashboard` และสลับไปใช้ทันทีในคำสั่งเดียว", accept: ["^git (switch -c|checkout -b) add-dashboard$"], sol: "git switch -c add-dashboard" },
          { kind: "cmd", t: "commit พร้อมข้อความ", q: "commit ไฟล์ที่ stage ไว้แล้ว พร้อมข้อความ `Add orders pipeline`", accept: ["^git commit -m ['\"]Add orders pipeline['\"]$"], sol: "git commit -m \"Add orders pipeline\"" },
          { kind: "cmd", t: "ตั้ง environment variable", q: "ใน bash ตั้งตัวแปร `DB_HOST` ให้มีค่า `localhost` สำหรับ shell นี้และโปรแกรมที่รันจาก shell นี้", accept: ["^export DB_HOST=['\"]?localhost['\"]?$"], sol: "export DB_HOST=localhost" }
        ],
        mission: {
          t: "Repo แรกแบบทำงานเป็นทีม",
          steps: [
            "ถ้าใช้ Windows ติดตั้ง WSL ด้วย `wsl --install` แล้วรีสตาร์ต",
            "ฝึกที่ learngitbranching.js.org ให้จบหมวด Introduction Sequence",
            "สร้าง repo บน GitHub ชื่อ coffee-pipeline มี README และ .gitignore ที่ตัด .env กับโฟลเดอร์ data",
            "เขียนสคริปต์ bash หรือ Python ที่ดาวน์โหลดไฟล์ข้อมูลเปิดหนึ่งไฟล์ นับบรรทัด และเขียนสรุปลงไฟล์ log",
            "ทำงานนี้บน branch แยก เปิด Pull request แล้ว merge เอง",
            "เพิ่มไฟล์ AGENTS.md บอกวิธีรันและกติกาของ repo"
          ],
          done: ["มี .gitignore ที่ตัด .env", "สคริปต์รันได้และสร้าง log", "มี Pull request ที่ merge แล้วอย่างน้อย 1 รายการ", "มี AGENTS.md"]
        }
      },
      interview: [
        { q: "ถ้า commit รหัสผ่านขึ้น GitHub ไปแล้ว จะทำอย่างไร", a: "เปลี่ยนรหัสหรือยกเลิกคีย์นั้นทันที เพราะถือว่าหลุดแล้ว จากนั้นลบออกจากประวัติด้วยเครื่องมืออย่าง git filter-repo ย้ายไปใช้ environment variable หรือ secret manager และเปิด secret scanning" },
        { q: "git merge กับ git rebase ต่างกันอย่างไร", a: "merge รวมประวัติสอง branch และเก็บ commit merge ไว้ rebase ย้าย commit ของเราไปต่อท้าย branch ปลายทางให้ประวัติเป็นเส้นตรง ห้าม rebase branch ที่คนอื่นใช้ร่วมแล้ว" }
      ],
      quiz2: [
        { q: "ทำไมต้อง sort ก่อน uniq -c", c: ["ให้สวย", "uniq นับเฉพาะบรรทัดซ้ำที่อยู่ติดกัน", "uniq ทำงานเร็วขึ้น", "ไม่จำเป็น"], a: 1, e: "ถ้าค่าเดียวกันอยู่ห่างกัน uniq จะนับแยก" },
        { q: "ควรใส่อะไรใน .gitignore ของโปรเจกต์ข้อมูล", c: ["README", "ไฟล์ .env และข้อมูลดิบขนาดใหญ่", "โค้ด SQL", "requirements.txt"], a: 1, e: "ความลับและไฟล์ข้อมูลไม่ควรอยู่ใน Git" },
        { q: "AGENTS.md มีไว้ทำอะไร", c: ["เก็บรหัสผ่าน", "บอก AI coding agent ว่าโปรเจกต์รันและทดสอบอย่างไร และมีกติกาอะไร", "แทน README", "รายชื่อทีม"], a: 1, e: "เป็นรูปแบบกลางที่เครื่องมือ agent หลายตัวอ่าน" }
      ]
    },

    de2: {
      lessons: [
        { t: "OLTP กับ OLAP ฐานข้อมูลสองแบบ สองหน้าที่", b: [
          { table: [
            ["", "OLTP (ระบบหน้าร้าน)", "OLAP (Data Warehouse)"],
            ["งานหลัก", "บันทึกออเดอร์ทีละรายการ", "สรุปข้อมูลหลายล้านแถว"],
            ["ออกแบบตาราง", "Normalize แยกตารางละเอียด ไม่เก็บซ้ำ", "Denormalize เป็น Star schema อ่านง่าย"],
            ["รูปแบบเก็บ", "แบบแถว", "แบบคอลัมน์"],
            ["ตัวอย่าง", "PostgreSQL, MySQL", "BigQuery, Snowflake, Redshift, DuckDB"]
          ] },
          "งานของ Data Engineer คือย้ายข้อมูลจากฝั่งซ้ายไปฝั่งขวาอย่างถูกต้อง และจัดโครงสร้างใหม่ให้นักวิเคราะห์ใช้ง่าย โดยไม่ไปถ่วงระบบหน้าร้าน"
        ] },
        { t: "Dimensional modeling ด้วย Fact, Dimension และ Grain", b: [
          { steps: [
            "**เลือกกระบวนการธุรกิจ** เช่น การขาย",
            "**ประกาศ grain** หนึ่งแถวใน fact หมายถึงอะไร เช่น สินค้าหนึ่งรายการในหนึ่งออเดอร์ ขั้นนี้สำคัญที่สุด",
            "**เลือก dimension** สิ่งที่ใช้แบ่งกลุ่มหรือกรอง เช่น ลูกค้า สินค้า วันที่ ช่องทาง",
            "**เลือก fact** ตัวเลขที่วัดได้ ณ grain นั้น เช่น จำนวนชิ้น ยอดเงิน"
          ] },
          { code: "        dim_date ─┐\n                  │\ndim_customer ── fact_sales ── dim_product\n                  │\n     (channel เป็น degenerate dimension เก็บใน fact)", lang: "text" },
          "fact ที่ grain ละเอียดใช้ตอบคำถามได้มากกว่า สรุปขึ้นไปได้เสมอ แต่แตกลงมาไม่ได้ ถ้าไม่แน่ใจให้เลือก grain ที่ละเอียดที่สุดที่ระบบต้นทางมี"
        ] },
        { t: "Slowly Changing Dimension", b: [
          "ข้อมูลใน dimension เปลี่ยนได้ เช่น ลูกค้าย้ายจังหวัด คำถามคือรายงานยอดขายย้อนหลังควรใช้จังหวัดเก่าหรือใหม่",
          { table: [
            ["แบบ", "ทำอย่างไร", "ผลต่อรายงานย้อนหลัง"],
            ["Type 1", "เขียนทับค่าเดิม", "ยอดเก่าย้ายไปอยู่จังหวัดใหม่ทั้งหมด"],
            ["Type 2", "ปิดแถวเดิม เพิ่มแถวใหม่ มีช่วงวันที่มีผล", "ยอดเก่าอยู่จังหวัดเก่า ยอดใหม่อยู่จังหวัดใหม่"],
            ["Type 3", "เพิ่มคอลัมน์ค่าก่อนหน้า", "เก็บได้แค่การเปลี่ยนครั้งล่าสุด"]
          ] },
          { code: "-- SCD Type 2: ลูกค้า 7 ย้ายไปเชียงใหม่ มีผล 2025-06-01\nUPDATE dim_customer\n   SET valid_to = '2025-05-31', is_current = 0\n WHERE customer_id = 7 AND is_current = 1;\n\nINSERT INTO dim_customer (customer_id, province, valid_from, valid_to, is_current)\nVALUES (7, 'เชียงใหม่', '2025-06-01', '9999-12-31', 1);", lang: "sql" },
          "ใน dbt ไม่ต้องเขียนเองทั้งหมด ใช้ฟีเจอร์ snapshot ซึ่งสร้างตาราง SCD Type 2 ให้อัตโนมัติ"
        ] },
        { t: "Partition, Clustering และไฟล์แบบคอลัมน์", b: [
          { list: [
            "**Partition** แบ่งตารางตามคอลัมน์ที่กรองบ่อย มักเป็นวันที่ Query ที่กรองวันจะอ่านเฉพาะส่วนที่เกี่ยวข้อง",
            "**Clustering** เรียงข้อมูลภายใน partition ตามคอลัมน์ที่กรองหรือ JOIN บ่อย เช่น customer_id",
            "**Parquet** เก็บแบบคอลัมน์และบีบอัด อ่านเฉพาะคอลัมน์ที่ใช้ เป็นรูปแบบมาตรฐานของ data lake"
          ] },
          "อย่าแบ่ง partition ละเอียดเกินไป เช่น แบ่งตาม customer_id ที่มีล้านค่า จะได้ไฟล์เล็กจำนวนมหาศาลที่อ่านช้ากว่าเดิม"
        ] },
        { t: "Lakehouse และ Open table format", b: [
          "แนวโน้มที่ชัดในปี 2025–2026 คือเก็บข้อมูลเป็นไฟล์ Parquet บน object storage (S3, GCS) แล้วใช้ open table format ครอบไว้ ให้ไฟล์เหล่านั้นทำตัวเหมือนตาราง คือมี transaction, schema ที่เปลี่ยนได้, ย้อนดูข้อมูลในอดีต และหลาย engine อ่านเขียนตารางเดียวกันได้",
          { table: [
            ["รูปแบบ", "จุดเด่น"],
            ["Apache Iceberg", "ได้รับการสนับสนุนจากผู้ให้บริการแทบทุกราย Snowflake, BigQuery, AWS, Databricks และ DuckDB อ่านเขียนได้"],
            ["Delta Lake", "เกิดจาก Databricks ใช้มากในระบบนิเวศ Spark"],
            ["DuckLake", "รูปแบบจากทีม DuckDB เก็บ metadata ในฐานข้อมูล SQL จัดการไฟล์เล็กจำนวนมากได้ดี"]
          ] },
          "สำหรับคนเริ่มเรียน ให้เข้าใจแนวคิดก่อนว่า ตารางคือไฟล์ Parquet หลายไฟล์รวมกับ metadata ที่บอกว่าไฟล์ไหนเป็นของเวอร์ชันไหน แล้วลองใช้ Iceberg ผ่าน DuckDB บนเครื่อง"
        ] }
      ],
      pitfalls: [
        { t: "ไม่ประกาศ grain", d: "fact มีหลายระดับปนกัน ยอดถูกนับซ้ำ เขียน grain เป็นประโยคไว้ใน comment ของตาราง" },
        { t: "ใช้ natural key จากระบบต้นทางอย่างเดียว", d: "เมื่อระบบต้นทางเปลี่ยนรหัสหรือรวมระบบ คีย์ชนกัน ใช้ surrogate key ใน dimension" },
        { t: "Partition ละเอียดเกินไป", d: "ไฟล์เล็กมหาศาล อ่านช้า เลือกคอลัมน์ที่มีค่าไม่มากและกรองบ่อย" },
        { t: "เขียนทับ dimension ทั้งที่ธุรกิจต้องการประวัติ", d: "รายงานย้อนหลังเปลี่ยนเองทุกครั้งที่ข้อมูลอัปเดต ใช้ SCD Type 2 หรือ dbt snapshot" }
      ],
      lab: {
        intro: ["แบบฝึกนี้สร้างตารางจริงในฐานข้อมูล ระบบจะรัน Query ตรวจ (verify) กับตารางที่คุณสร้าง แล้วเทียบกับตารางจากเฉลย ทุกครั้งที่กดรันจะเริ่มจากฐานข้อมูลใหม่"],
        exercises: [
          { kind: "sql", t: "สร้าง dim_product", q: "สร้างตาราง `dim_product` คอลัมน์ `product_key, name, category, price` จากตาราง products (product_key คือ id เดิม)", starter: "CREATE TABLE dim_product AS\nSELECT \nFROM products;", sol: "CREATE TABLE dim_product AS SELECT id AS product_key, name, category, price FROM products;", verify: "SELECT product_key, name, category, price FROM dim_product ORDER BY product_key", ordered: true },
          { kind: "sql", t: "สร้าง fact_sales", q: "สร้างตาราง `fact_sales` grain = สินค้าหนึ่งรายการในหนึ่งออเดอร์ที่สำเร็จ คอลัมน์ `order_id, date_key, customer_key, product_key, channel, qty, revenue` (date_key คือ order_date, revenue = qty × price)", starter: "CREATE TABLE fact_sales AS\nSELECT i.order_id,\n       o.order_date AS date_key,\n       -- เติมคอลัมน์ที่เหลือ\nFROM order_items i\nJOIN orders o ON o.id = i.order_id\nJOIN products p ON p.id = i.product_id\nWHERE o.status = 'สำเร็จ';", sol: "CREATE TABLE fact_sales AS SELECT i.order_id, o.order_date AS date_key, o.customer_id AS customer_key, i.product_id AS product_key, o.channel, i.qty, i.qty * p.price AS revenue FROM order_items i JOIN orders o ON o.id = i.order_id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ';", verify: "SELECT COUNT(*) AS n_rows, COUNT(DISTINCT order_id) AS orders, SUM(qty) AS qty, SUM(revenue) AS revenue, COUNT(DISTINCT channel) AS channels FROM fact_sales", ordered: true },
          { kind: "sql", t: "ตรวจ grain", q: "เขียน Query ที่คืนคู่ `(order_id, product_id)` ที่ปรากฏมากกว่า 1 แถวในตาราง order_items พร้อมคอลัมน์ `n` ถ้าไม่มีแถวเลย แปลว่า grain ถูกต้อง", starter: "SELECT order_id, product_id, COUNT(*) AS n\nFROM order_items\n", sol: "SELECT order_id, product_id, COUNT(*) AS n FROM order_items GROUP BY order_id, product_id HAVING COUNT(*) > 1;", ordered: false, hint: "GROUP BY ทั้งสองคอลัมน์ แล้ว HAVING COUNT(*) > 1" },
          { kind: "sql", t: "สร้าง dim_date", q: "สร้างตาราง `dim_date` ที่มีทุกวันของปี 2025 คอลัมน์ `date_key` (YYYY-MM-DD), `month` (เลข 1–12), `weekday` (0 = อาทิตย์ ถึง 6 = เสาร์ จาก strftime('%w')) ใช้ recursive CTE", starter: "CREATE TABLE dim_date AS\nWITH RECURSIVE d(date_key) AS (\n  SELECT '2025-01-01'\n  UNION ALL\n  SELECT date(date_key, '+1 day') FROM d WHERE date_key < '2025-12-31'\n)\nSELECT date_key,\n       -- month, weekday\nFROM d;", sol: "CREATE TABLE dim_date AS WITH RECURSIVE d(date_key) AS (SELECT '2025-01-01' UNION ALL SELECT date(date_key, '+1 day') FROM d WHERE date_key < '2025-12-31') SELECT date_key, CAST(strftime('%m', date_key) AS INTEGER) AS month, CAST(strftime('%w', date_key) AS INTEGER) AS weekday FROM d;", verify: "SELECT COUNT(*), MIN(date_key), MAX(date_key), SUM(month), SUM(weekday) FROM dim_date", ordered: true, hint: "`CAST(strftime('%m', date_key) AS INTEGER)`" },
          { kind: "sql", t: "SCD Type 2", q: "ลูกค้า id 7 ย้ายไปจังหวัดเชียงใหม่ มีผลวันที่ 2025-06-01 ปิดแถวเดิม (valid_to = 2025-05-31, is_current = 0) แล้วเพิ่มแถวใหม่", starter: "CREATE TABLE dim_customer AS\nSELECT id AS customer_id, province,\n       '2024-01-01' AS valid_from, '9999-12-31' AS valid_to, 1 AS is_current\nFROM customers;\n\n-- 1) UPDATE ปิดแถวเดิม\n-- 2) INSERT แถวใหม่\n", sol: "CREATE TABLE dim_customer AS SELECT id AS customer_id, province, '2024-01-01' AS valid_from, '9999-12-31' AS valid_to, 1 AS is_current FROM customers;\nUPDATE dim_customer SET valid_to = '2025-05-31', is_current = 0 WHERE customer_id = 7 AND is_current = 1;\nINSERT INTO dim_customer (customer_id, province, valid_from, valid_to, is_current) VALUES (7, 'เชียงใหม่', '2025-06-01', '9999-12-31', 1);", verify: "SELECT (SELECT COUNT(*) FROM dim_customer) AS n_rows, customer_id, province, valid_from, valid_to, is_current FROM dim_customer WHERE customer_id = 7 ORDER BY valid_from", ordered: true, hint: "ดูโค้ดในบทเรียนหัวข้อ Slowly Changing Dimension" },
          { kind: "sql", t: "ตรวจงาน AI: grain ไม่ตรงที่ขอ", q: "สมมติคุณขอตาราง `fact_orders` ที่ grain = หนึ่งแถวต่อหนึ่งออเดอร์สำเร็จ AI ส่งโค้ดนี้มา แต่ออเดอร์ที่มีหลายสินค้ากลายเป็นหลายแถว แก้ให้ตรง grain โดยยอดรวมต้องเท่าเดิม (คอลัมน์ `order_id, date_key, customer_key, revenue`)", starter: "CREATE TABLE fact_orders AS\nSELECT o.id AS order_id, o.order_date AS date_key, o.customer_id AS customer_key,\n       i.qty * p.price AS revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nJOIN products p ON p.id = i.product_id\nWHERE o.status = 'สำเร็จ';", sol: "CREATE TABLE fact_orders AS SELECT o.id AS order_id, o.order_date AS date_key, o.customer_id AS customer_key, SUM(i.qty * p.price) AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ' GROUP BY o.id, o.order_date, o.customer_id;", verify: "SELECT order_id, date_key, customer_key, revenue FROM fact_orders ORDER BY order_id, revenue", ordered: true, hint: "รวม revenue ด้วย `SUM` และ `GROUP BY` ระดับออเดอร์ แล้วตรวจว่า COUNT(*) = COUNT(DISTINCT order_id)" }
        ],
        mission: {
          t: "Warehouse ร้านกาแฟบน DuckDB",
          steps: [
            "นำ SQL จากแบบฝึกทั้ง 5 ข้อมารวมเป็นไฟล์ build_warehouse.sql แล้วรันใน DuckDB บนเครื่อง",
            "วาด ER diagram ของ star schema (ใช้ dbdiagram.io หรือ Whiteboard ก็ได้)",
            "เขียน Query รายงาน 3 ตัวบน star schema ได้แก่ ยอดขายรายเดือน ยอดขายตามภาค ยอดขายวันธรรมดากับวันหยุด",
            "ส่งออก fact_sales เป็น Parquet แบบแบ่ง partition ตามเดือนด้วย `COPY fact_sales TO 'lake/fact_sales' (FORMAT parquet, PARTITION_BY (month));` (เพิ่มคอลัมน์ month ก่อน)",
            "ลอง Query ไฟล์ Parquet โดยตรงด้วย `SELECT ... FROM 'lake/fact_sales/**/*.parquet'`"
          ],
          done: ["มี build_warehouse.sql ที่รันซ้ำได้ตั้งแต่ต้น", "มี ER diagram", "รายงานบน star schema ได้ยอดเท่ากับ Query จากตารางดิบ", "มีโฟลเดอร์ Parquet แบ่งตามเดือน"]
        }
      },
      interview: [
        { q: "Grain คืออะไร ทำไมสำคัญ", a: "ความหมายของหนึ่งแถวใน fact table ถ้าไม่ชัด จะมีการปนระดับข้อมูล ทำให้นับซ้ำหรือ JOIN ผิด ต้องประกาศก่อนเลือก dimension และ fact" },
        { q: "เลือก SCD Type 1 หรือ Type 2 อย่างไร", a: "ถามธุรกิจว่ารายงานย้อนหลังต้องสะท้อนค่า ณ เวลานั้นไหม ถ้าใช่ใช้ Type 2 ถ้าเป็นการแก้คำผิดหรือข้อมูลที่ไม่มีใครสนประวัติ ใช้ Type 1" },
        { q: "Open table format อย่าง Iceberg แก้ปัญหาอะไร", a: "ทำให้ไฟล์บน object storage มีคุณสมบัติของตาราง เช่น transaction, schema evolution, time travel และให้หลาย engine ใช้ตารางเดียวกันได้โดยไม่ต้องคัดลอกข้อมูล" }
      ],
      quiz2: [
        { q: "ตาราง fact_sales ที่ grain เป็นรายการสินค้า ถ้าต้องการยอดรายเดือนควรทำอย่างไร", c: ["สร้าง fact ใหม่ทุกครั้ง", "สรุปขึ้นจาก fact เดิมด้วย GROUP BY", "แก้ grain เป็นรายเดือน", "ทำไม่ได้"], a: 1, e: "grain ละเอียดสรุปขึ้นได้เสมอ" },
        { q: "คอลัมน์ใดเหมาะเป็น partition ของตาราง fact ยอดขายมากที่สุด", c: ["customer_id", "order_date หรือเดือน", "ชื่อสินค้า", "ยอดเงิน"], a: 1, e: "Query ส่วนใหญ่กรองตามช่วงเวลา และจำนวนค่าไม่มากเกินไป" },
        { q: "SCD Type 2 ต่างจาก Type 1 อย่างไร", c: ["เร็วกว่า", "เก็บประวัติเป็นหลายแถวพร้อมช่วงวันที่มีผล", "ลบข้อมูลเก่า", "ใช้กับ fact เท่านั้น"], a: 1, e: "รายงานย้อนหลังจึงใช้ค่า ณ เวลาที่เกิดเหตุการณ์ได้" }
      ]
    },

    de3: {
      lessons: [
        { t: "ELT และ Analytics Engineering", b: [
          "เดิมข้อมูลถูกแปลงก่อนโหลดเข้า warehouse (ETL) เมื่อ warehouse บน Cloud ราคาถูกลงและเร็วขึ้น ทีมส่วนใหญ่เปลี่ยนเป็นโหลดข้อมูลดิบเข้าไปก่อน แล้วแปลงด้วย SQL ข้างใน (ELT) dbt คือเครื่องมือมาตรฐานของขั้น T ใช้เขียนการแปลงเป็นไฟล์ SQL มี test มีเอกสาร และรู้ลำดับการรันเอง",
          "ตำแหน่ง Analytics Engineer เกิดจากตรงนี้ เป็นคนที่อยู่ระหว่าง Data Engineer กับ Analyst ดูแลชั้นข้อมูลที่ Analyst และ AI ใช้"
        ] },
        { t: "โครงโปรเจกต์ dbt", b: [
          { code: "models/\n├── staging/          # 1:1 กับตารางต้นทาง เปลี่ยนชื่อ แปลงชนิด ไม่ JOIN\n│   ├── _sources.yml\n│   ├── stg_shop__orders.sql\n│   └── stg_shop__order_items.sql\n├── intermediate/     # JOIN และตรรกะที่ใช้ซ้ำหลายที่\n│   └── int_order_lines.sql\n└── marts/            # ตารางที่คนใช้: fact และ dimension\n    ├── fct_sales.sql\n    ├── dim_customers.sql\n    └── _marts.yml    # test และคำอธิบาย", lang: "text" },
          { code: "-- models/staging/stg_shop__orders.sql\nselect\n    id            as order_id,\n    customer_id,\n    cast(order_date as date) as order_date,\n    status        as order_status,\n    channel\nfrom {{ source('shop', 'orders') }}\n\n-- models/marts/fct_sales.sql\nselect l.*, o.channel\nfrom {{ ref('int_order_lines') }} l\njoin {{ ref('stg_shop__orders') }} o using (order_id)\nwhere o.order_status = 'สำเร็จ'", lang: "sql" },
          "`source()` อ้างตารางต้นทาง `ref()` อ้าง model อื่น dbt ใช้สองฟังก์ชันนี้สร้าง lineage graph และรันตามลำดับที่ถูก"
        ] },
        { t: "Test และเอกสาร", b: [
          { code: "# models/marts/_marts.yml\nmodels:\n  - name: fct_sales\n    description: หนึ่งแถวต่อสินค้าหนึ่งรายการในออเดอร์ที่สำเร็จ\n    columns:\n      - name: order_id\n        data_tests:\n          - not_null\n          - relationships:\n              arguments:\n                to: ref('stg_shop__orders')\n                field: order_id\n      - name: revenue\n        description: qty × price ไม่รวมค่าส่งและ VAT\n  - name: stg_shop__orders\n    columns:\n      - name: order_id\n        data_tests: [unique, not_null]\n      - name: order_status\n        data_tests:\n          - accepted_values:\n              arguments:\n                values: ['สำเร็จ', 'ยกเลิก', 'คืนสินค้า']", lang: "yaml" },
          "แนวคิดสำคัญคือ test ของ dbt คือ Query ที่คืนแถวที่ผิด ถ้าได้ 0 แถว test ผ่าน คุณจึงเขียน test เองเป็น SQL ได้ทุกแบบ (singular test) เช่น ยอดเงินต้องไม่ติดลบ",
          { note: "ไวยากรณ์ใน yml เปลี่ยนตามเวอร์ชัน dbt รุ่นใหม่ใช้คีย์ `data_tests` และวางพารามิเตอร์ใต้ `arguments` ถ้าใช้โปรเจกต์เก่าอาจเห็น `tests` เฉย ๆ ตรวจเอกสารของเวอร์ชันที่ใช้อยู่เสมอ" }
        ] },
        { t: "Materialization และ Incremental model", b: [
          { table: [
            ["แบบ", "สร้างอะไร", "ใช้เมื่อ"],
            ["view", "view ในฐานข้อมูล", "staging ที่ข้อมูลไม่ใหญ่"],
            ["table", "ตารางใหม่ทั้งตารางทุกครั้ง", "marts ที่สร้างใหม่ได้เร็ว"],
            ["incremental", "เพิ่มหรืออัปเดตเฉพาะแถวใหม่", "fact ขนาดใหญ่"],
            ["ephemeral", "ไม่สร้างอะไร ฝังเป็น CTE", "ตรรกะย่อยที่ไม่ต้องเก็บ"]
          ] },
          { code: "{{ config(materialized='incremental', unique_key='order_id') }}\nselect * from {{ ref('stg_shop__orders') }}\n{% if is_incremental() %}\n  -- รอบถัดไป ดึงเฉพาะแถวที่ใหม่กว่าข้อมูลล่าสุดในตารางปลายทาง\n  where order_date > (select max(order_date) from {{ this }})\n{% endif %}", lang: "sql" },
          "ระวังข้อมูลมาช้า ออเดอร์ที่ถูกแก้ย้อนหลังจะไม่ถูกดึงด้วยเงื่อนไข > max หลายทีมจึงดึงย้อนหลังเผื่อไว้ 2–3 วัน แล้วใช้ unique_key ให้ dbt อัปเดตแถวเดิมแทนการเพิ่มซ้ำ"
        ] },
        { t: "dbt ปี 2026 กับ Fusion engine และ dbt Core v2", b: [
          "dbt Labs เขียน engine ใหม่ด้วยภาษา Rust ชื่อ Fusion ซึ่งเข้าใจ SQL ได้เอง ตรวจ Error ได้ก่อนรันจริง และ parse โปรเจกต์ได้เร็วขึ้นมาก ปี 2026 ส่วน runtime ของ Fusion ถูกเปิดเป็น dbt Core v2.0 ภายใต้สัญญาอนุญาต Apache 2.0 ส่วนฟีเจอร์เสริมบางอย่าง เช่น column-level lineage อยู่ในรุ่น Fusion ที่เผยแพร่แยก นอกจากนี้ dbt Labs ได้รวมกิจการกับ Fivetran",
          "สิ่งที่ไม่เปลี่ยนคือ วิธีเขียน model, ref, source, test และ yml ยังเหมือนเดิม สิ่งที่เรียนในโมดูลนี้จึงใช้ได้ทั้งสองรุ่น และ DuckDB ใช้เป็น warehouse สำหรับฝึก dbt บนเครื่องได้ทันที",
          "อีกเรื่องที่ควรรู้คือ semantic layer ซึ่งนิยาม metric ใน dbt ครั้งเดียว แล้วให้ BI และ AI agent ดึงไปใช้ตรงกัน มาตรฐาน Open Semantic Interchange 1.0 ที่ dbt Labs ร่วมผลักดันออกเมื่อมกราคม 2026"
        ] }
      ],
      pitfalls: [
        { t: "JOIN ในชั้น staging", d: "ตรรกะกระจาย แก้ยาก staging ทำแค่เปลี่ยนชื่อและชนิด JOIN ที่ intermediate" },
        { t: "อ้างตารางตรง ๆ แทน ref()", d: "dbt ไม่รู้ลำดับ และ lineage ขาด ใช้ ref() และ source() เสมอ" },
        { t: "incremental แบบ > max อย่างเดียว", d: "พลาดข้อมูลที่มาช้าหรือถูกแก้ ดึงย้อนหลังเผื่อและตั้ง unique_key" },
        { t: "ไม่มี test ที่ primary key", d: "แถวซ้ำไหลไปถึง Dashboard ตั้ง unique และ not_null ทุก model" }
      ],
      lab: {
        intro: ["แบบฝึกจำลองงาน dbt ด้วย SQL ล้วน ข้อที่เป็น test ให้เขียน Query ที่คืนแถวที่ผิด ในโค้ดตั้งต้นมีคำสั่งที่ใส่ข้อมูลผิดไว้แล้ว ห้ามลบบรรทัดนั้น"],
        exercises: [
          { kind: "sql", t: "staging model", q: "เขียน SELECT แบบ stg_shop__orders มีคอลัมน์ `order_id` (จาก id), `customer_id`, `order_date`, `order_status` (จาก status), `channel`, `is_completed` (1 ถ้าสถานะสำเร็จ ไม่เช่นนั้น 0)", starter: "SELECT id AS order_id,\n       customer_id,\n       -- เติมคอลัมน์ที่เหลือ\nFROM orders;", sol: "SELECT id AS order_id, customer_id, order_date, status AS order_status, channel, CASE WHEN status = 'สำเร็จ' THEN 1 ELSE 0 END AS is_completed FROM orders;", ordered: false },
          { kind: "sql", t: "test: relationships", q: "ระบบต้นทางส่งรายการสินค้าที่อ้าง product_id ซึ่งไม่มีอยู่จริงเข้ามา เขียน test ที่คืน `order_id, product_id` ของแถวใน order_items ที่หาสินค้าใน products ไม่เจอ", starter: "INSERT INTO order_items VALUES (9999, 99, 1);  -- ข้อมูลผิดจากต้นทาง ห้ามลบ\n\nSELECT i.order_id, i.product_id\nFROM order_items i\n", sol: "INSERT INTO order_items VALUES (9999, 99, 1);\nSELECT i.order_id, i.product_id FROM order_items i LEFT JOIN products p ON p.id = i.product_id WHERE p.id IS NULL;", ordered: false, hint: "LEFT JOIN products แล้วกรองแถวที่ p.id IS NULL" },
          { kind: "sql", t: "test: accepted_values", q: "มีออเดอร์ที่สถานะไม่อยู่ในรายการที่ตกลงกันไว้ (สำเร็จ, ยกเลิก, คืนสินค้า) เขียน test ที่คืน `id, status` ของแถวเหล่านั้น", starter: "INSERT INTO orders VALUES (2001, 1, '2025-12-31', 'รอชำระ', 'LINE');  -- ห้ามลบ\n\n", sol: "INSERT INTO orders VALUES (2001, 1, '2025-12-31', 'รอชำระ', 'LINE');\nSELECT id, status FROM orders WHERE status NOT IN ('สำเร็จ', 'ยกเลิก', 'คืนสินค้า');", ordered: false },
          { kind: "sql", t: "incremental load", q: "ตาราง `fct_orders` มีข้อมูลถึง 30 พ.ย. 2025 แล้ว เขียน INSERT ที่เพิ่มเฉพาะออเดอร์ที่ใหม่กว่าวันล่าสุดในตาราง (คำนวณวันล่าสุดจากตาราง ไม่ใช่พิมพ์วันที่เอง)", starter: "CREATE TABLE fct_orders AS\nSELECT id, customer_id, order_date, status FROM orders WHERE order_date <= '2025-11-30';\n\n-- เพิ่มเฉพาะแถวใหม่\n", sol: "CREATE TABLE fct_orders AS SELECT id, customer_id, order_date, status FROM orders WHERE order_date <= '2025-11-30';\nINSERT INTO fct_orders SELECT id, customer_id, order_date, status FROM orders WHERE order_date > (SELECT MAX(order_date) FROM fct_orders);", verify: "SELECT COUNT(*) AS n_rows, COUNT(DISTINCT id) AS ids, MAX(order_date) AS latest FROM fct_orders", ordered: true, hint: "`WHERE order_date > (SELECT MAX(order_date) FROM fct_orders)`" },
          { kind: "sql", t: "mart ลูกค้า", q: "เขียน dim_customers ที่ใช้ได้จริง มีคอลัมน์ `customer_id, region, segment, first_order, last_order, completed_orders, lifetime_revenue` (นับเฉพาะออเดอร์สำเร็จ ลูกค้าที่ไม่มีออเดอร์สำเร็จให้มี completed_orders = 0 และ lifetime_revenue = 0)", starter: "WITH lines AS (\n  SELECT o.customer_id, o.id AS order_id, o.order_date, i.qty * p.price AS revenue\n  FROM orders o\n  JOIN order_items i ON i.order_id = o.id\n  JOIN products p ON p.id = i.product_id\n  WHERE o.status = 'สำเร็จ'\n)\nSELECT c.id AS customer_id, c.region, c.segment,\n       -- เติมคอลัมน์\nFROM customers c\nLEFT JOIN lines l ON l.customer_id = c.id\nGROUP BY c.id, c.region, c.segment;", sol: "WITH lines AS (SELECT o.customer_id, o.id AS order_id, o.order_date, i.qty * p.price AS revenue FROM orders o JOIN order_items i ON i.order_id = o.id JOIN products p ON p.id = i.product_id WHERE o.status = 'สำเร็จ') SELECT c.id AS customer_id, c.region, c.segment, MIN(l.order_date) AS first_order, MAX(l.order_date) AS last_order, COUNT(DISTINCT l.order_id) AS completed_orders, COALESCE(SUM(l.revenue), 0) AS lifetime_revenue FROM customers c LEFT JOIN lines l ON l.customer_id = c.id GROUP BY c.id, c.region, c.segment;", ordered: false, hint: "`COUNT(DISTINCT l.order_id)` และ `COALESCE(SUM(l.revenue), 0)`" },
          { kind: "sql", t: "ตรวจงาน AI: test ที่ผ่านเสมอ", q: "dbt test ที่ดีต้องคืนแถวที่ผิด สมมติ AI เขียน test หาออเดอร์ที่ไม่มีลูกค้าอยู่จริงด้วย `NOT IN` แต่ตารางลูกค้ามี id เป็น NULL หนึ่งแถว test จึงไม่คืนแถวใดเลยทั้งที่มีข้อมูลผิด แก้ให้คืน `id, customer_id` ของออเดอร์ที่ผิด", starter: "WITH stg_customers(id) AS (VALUES (1), (2), (NULL)),\n     stg_orders(id, customer_id) AS (VALUES (101, 1), (102, 9), (103, 2), (104, 7))\nSELECT id, customer_id\nFROM stg_orders\nWHERE customer_id NOT IN (SELECT id FROM stg_customers);", sol: "WITH stg_customers(id) AS (VALUES (1), (2), (NULL)), stg_orders(id, customer_id) AS (VALUES (101, 1), (102, 9), (103, 2), (104, 7)) SELECT o.id, o.customer_id FROM stg_orders o LEFT JOIN stg_customers c ON c.id = o.customer_id WHERE c.id IS NULL;", ordered: false, hint: "`NOT IN` กับรายการที่มี NULL ไม่เป็นจริงเลย ใช้ LEFT JOIN แล้วหา `IS NULL` หรือ `NOT EXISTS` และลองใส่ข้อมูลผิดเพื่อดูว่า test ล้มจริง" }
        ],
        mission: {
          t: "โปรเจกต์ dbt + DuckDB บนเครื่อง",
          steps: [
            "ติดตั้ง dbt ตามคู่มือของ docs.getdbt.com สำหรับ DuckDB (ใช้ dbt Core v2 หรือ Fusion ก็ได้ ตามที่เอกสารแนะนำ ณ ตอนนั้น)",
            "สร้างโปรเจกต์ใหม่ ตั้ง profile ให้ใช้ไฟล์ warehouse.duckdb",
            "โหลด CSV ทั้ง 4 ไฟล์เข้า DuckDB เป็นตาราง raw แล้วประกาศใน _sources.yml",
            "สร้าง model ครบ 3 ชั้นตามบทเรียน และ fct_sales แบบ incremental",
            "เพิ่ม test อย่างน้อย 10 ตัว รวม singular test ยอดเงินต้องไม่ติดลบ",
            "รัน `dbt build` จนผ่าน แล้วเปิด `dbt docs` ดู lineage graph"
          ],
          done: ["`dbt build` ผ่านทั้ง run และ test", "มี model ครบ staging, intermediate, marts", "ทุก model มีคำอธิบาย", "มีภาพ lineage graph ใน README"]
        }
      },
      interview: [
        { q: "ทำไมแยก staging, intermediate และ marts", a: "แยกหน้าที่ให้ชัด staging ทำความสะอาดครั้งเดียวที่เดียว intermediate เก็บตรรกะที่ใช้ซ้ำ marts เป็นสัญญากับผู้ใช้ เมื่อแหล่งต้นทางเปลี่ยน แก้แค่ staging" },
        { q: "incremental model มีความเสี่ยงอะไร", a: "พลาดข้อมูลที่มาช้าหรือถูกแก้ย้อนหลัง ข้อมูลซ้ำถ้าไม่ตั้ง unique_key และ schema ที่เปลี่ยน ป้องกันด้วยการดึงย้อนหลังเผื่อ ตั้ง unique_key และ full refresh เป็นระยะ" },
        { q: "dbt test ทำงานอย่างไร", a: "แต่ละ test คอมไพล์เป็น Query ที่คืนแถวที่ผิดเงื่อนไข ถ้าได้ 0 แถวคือผ่าน จึงเขียน test เองด้วย SQL ได้ และตั้งระดับความรุนแรงเป็น warn หรือ error ได้" }
      ],
      quiz2: [
        { q: "test ของ dbt ผ่านเมื่อใด", c: ["Query รันไม่ Error", "Query คืน 0 แถว", "Query คืน 1 แถว", "ตารางมีข้อมูล"], a: 1, e: "test คือการค้นหาแถวที่ผิด ไม่เจอคือผ่าน" },
        { q: "ชั้น staging ควรทำอะไร", c: ["JOIN หลายตาราง", "เปลี่ยนชื่อ แปลงชนิด ทำความสะอาดเบื้องต้น 1:1 กับต้นทาง", "คำนวณ KPI", "สร้าง Dashboard"], a: 1, e: "ให้ทุก model ข้างบนได้ข้อมูลที่สะอาดและชื่อสม่ำเสมอจากที่เดียว" },
        { q: "dbt Core v2.0 ต่างจากเดิมอย่างไร", c: ["เลิกใช้ SQL", "สร้างบน runtime ของ Fusion engine ที่เขียนด้วย Rust และยังเป็น Apache 2.0", "ต้องจ่ายเงิน", "ใช้ได้เฉพาะ Snowflake"], a: 1, e: "วิธีเขียน model เหมือนเดิม แต่ engine ข้างใต้ใหม่และเร็วขึ้น" }
      ]
    },

    de4: {
      lessons: [
        { t: "Orchestrator ทำอะไรให้", b: [
          "Pipeline จริงมีหลายขั้นที่ต้องรันตามลำดับทุกวัน ทั้งดึงข้อมูล โหลด แปลงด้วย dbt ตรวจคุณภาพ แจ้งทีม Orchestrator ดูแลเรื่องที่ cron ทำไม่ได้",
          { list: [
            "รู้ว่างานไหนต้องรอใคร (dependency) และรันขนานได้ถ้าไม่เกี่ยวกัน",
            "ลองใหม่อัตโนมัติเมื่อพัง (retry) และแจ้งเตือนเมื่อพังจริง",
            "รันย้อนหลังช่วงวันที่ต้องการ (backfill)",
            "เก็บประวัติและ log ของทุกการรัน"
          ] },
          { table: [
            ["เครื่องมือ", "จุดเด่น"],
            ["Apache Airflow", "ใช้กันมากที่สุด ผู้ให้บริการ Cloud มีบริการแบบจัดการให้"],
            ["Dagster", "คิดเป็น asset (ตารางที่ต้องมี) ต่อกับ dbt ได้ดี"],
            ["Prefect", "เขียน Python ธรรมดาแล้วใส่ decorator"]
          ] }
        ] },
        { t: "สิ่งที่ Airflow 3 เปลี่ยนจากรุ่น 2", b: [
          "Airflow 3.0 ออกเมื่อเมษายน 2025 เป็นการเปลี่ยนครั้งใหญ่ที่สุดของโครงการ ถ้าเจอบทเรียนเก่าที่สอนรุ่น 2 ให้ระวังเรื่องเหล่านี้",
          { table: [
            ["เรื่อง", "Airflow 3"],
            ["DAG versioning", "ทุกการรันผูกกับเวอร์ชันของ DAG ที่ใช้ตอนนั้น ดูย้อนหลังได้ว่าโค้ดเป็นอย่างไร"],
            ["Assets", "แนวคิด Dataset เปลี่ยนชื่อเป็น Asset ใช้สั่งให้ DAG รันเมื่อข้อมูลต้นทางอัปเดต"],
            ["Event-driven scheduling", "รันตามเหตุการณ์ภายนอก ไม่ต้องรอเวลาอย่างเดียว"],
            ["Backfill", "ย้ายมาทำใน scheduler สั่งและติดตามจาก UI ได้"],
            ["UI ใหม่", "เขียนใหม่ด้วย React"],
            ["Import", "เขียน DAG ด้วย `from airflow.sdk import dag, task, Asset`"]
          ] },
          { code: "from airflow.sdk import dag, task, Asset\nimport pendulum\n\nraw_orders = Asset(\"s3://lake/raw/orders/\")\n\n@dag(schedule=\"0 6 * * *\", start_date=pendulum.datetime(2025, 1, 1, tz=\"Asia/Bangkok\"),\n     catchup=False, default_args={\"retries\": 2})\ndef daily_sales():\n    @task(outlets=[raw_orders])\n    def extract(ds=None):            # ds = วันที่ของรอบนี้ เช่น 2025-03-15\n        ...\n\n    @task\n    def load(ds=None):\n        ...                          # DELETE วันนั้น แล้ว INSERT ใหม่\n\n    @task\n    def run_dbt():\n        ...\n\n    extract() >> load() >> run_dbt()\n\ndaily_sales()", lang: "python" }
        ] },
        { t: "Idempotency รันซ้ำแล้วผลไม่ซ้ำ", b: [
          "Pipeline จะพังและถูกรันซ้ำเสมอ ถ้างานเขียนแบบเพิ่มข้อมูลอย่างเดียว การ retry หนึ่งครั้งทำให้ยอดขายวันนั้นเป็นสองเท่า",
          { code: "-- ไม่ idempotent: รันสองครั้ง ข้อมูลซ้ำ\nINSERT INTO daily_sales SELECT ... WHERE order_date = '{{ ds }}';\n\n-- idempotent: ลบส่วนของวันนั้นก่อน แล้วเขียนใหม่ทั้งชุด\nDELETE FROM daily_sales WHERE day = '{{ ds }}';\nINSERT INTO daily_sales SELECT ... WHERE order_date = '{{ ds }}';\n\n-- หรือใช้ MERGE / INSERT OVERWRITE PARTITION ตามที่ warehouse รองรับ", lang: "sql" },
          "หลักเดียวกันคือ งานของแต่ละรอบต้องทำงานกับช่วงข้อมูลของรอบนั้นเท่านั้น (ใช้ `ds` ไม่ใช่วันที่ปัจจุบันของเครื่อง) backfill ย้อนหลังจึงได้ผลถูกต้อง"
        ] },
        { t: "Docker รันเหมือนกันทุกเครื่อง", b: [
          { table: [
            ["คำ", "ความหมาย"],
            ["Image", "แม่แบบที่รวมระบบปฏิบัติการ ไลบรารี และโค้ด"],
            ["Container", "image ที่กำลังรัน"],
            ["Dockerfile", "สูตรสร้าง image"],
            ["Volume", "ที่เก็บข้อมูลที่อยู่รอดเมื่อ container ถูกลบ"],
            ["docker compose", "รันหลาย container พร้อมกันจากไฟล์ YAML เดียว เช่น Airflow + PostgreSQL"]
          ] },
          { code: "docker compose up -d        # เริ่มทุก service เบื้องหลัง\ndocker compose ps           # ดูสถานะ\ndocker compose logs -f scheduler\ndocker compose down         # หยุดและลบ container (ข้อมูลใน volume ยังอยู่)", lang: "bash" }
        ] }
      ],
      pitfalls: [
        { t: "ใช้วันที่ปัจจุบันของเครื่องในงาน", d: "backfill ได้ข้อมูลผิดวัน ใช้วันที่ของรอบ (ds หรือ logical date) เสมอ" },
        { t: "INSERT อย่างเดียว", d: "retry แล้วข้อมูลซ้ำ ใช้ DELETE แล้ว INSERT หรือ MERGE" },
        { t: "งานหนักใน DAG file ระดับบนสุด", d: "scheduler parse ไฟล์บ่อย ถ้ามี Query หรือ API call ข้างนอก task ระบบช้าทั้งหมด ใส่ทุกอย่างไว้ใน task" },
        { t: "catchup=True โดยไม่ตั้งใจ", d: "Airflow รันย้อนหลังทุกวันตั้งแต่ start_date ตั้ง catchup=False ถ้าไม่ต้องการ" }
      ],
      lab: {
        exercises: [
          { kind: "sql", t: "ทำให้งานโหลดรันซ้ำได้", q: "โค้ดนี้จำลองงานโหลดยอดขายวันที่ 2025-03-14 ที่ถูก Airflow สั่ง retry จึงรันสองรอบ ตอนนี้ตารางมีแถวซ้ำ แก้รอบที่สองให้เป็น idempotent โดยไม่ลบรอบแรก", starter: `CREATE TABLE daily_sales (day TEXT, channel TEXT, revenue REAL);\n\n-- รอบแรก (ห้ามลบ)\nINSERT INTO daily_sales\nSELECT o.order_date, o.channel, SUM(i.qty * p.price)\nFROM orders o ${ITEM_REV}\nWHERE o.status = 'สำเร็จ' AND o.order_date = '2025-03-14'\nGROUP BY o.order_date, o.channel;\n\n-- รอบที่สอง (retry) แก้ส่วนนี้ให้รันซ้ำแล้วไม่เกิดแถวซ้ำ\nINSERT INTO daily_sales\nSELECT o.order_date, o.channel, SUM(i.qty * p.price)\nFROM orders o ${ITEM_REV}\nWHERE o.status = 'สำเร็จ' AND o.order_date = '2025-03-14'\nGROUP BY o.order_date, o.channel;\n`, sol: `CREATE TABLE daily_sales (day TEXT, channel TEXT, revenue REAL);\nINSERT INTO daily_sales SELECT o.order_date, o.channel, SUM(i.qty * p.price) FROM orders o ${ITEM_REV} WHERE o.status = 'สำเร็จ' AND o.order_date = '2025-03-14' GROUP BY o.order_date, o.channel;\nDELETE FROM daily_sales WHERE day = '2025-03-14';\nINSERT INTO daily_sales SELECT o.order_date, o.channel, SUM(i.qty * p.price) FROM orders o ${ITEM_REV} WHERE o.status = 'สำเร็จ' AND o.order_date = '2025-03-14' GROUP BY o.order_date, o.channel;`, verify: "SELECT day, channel, revenue FROM daily_sales ORDER BY day, channel", ordered: true, hint: "DELETE แถวของวันนั้นก่อน แล้ว INSERT ชุดเดิมอีกครั้ง" },
          { kind: "py", t: "ลำดับการรันของ DAG", q: "เขียน topological sort ด้วยวิธี Kahn เริ่มจาก task ที่ไม่มีใครต้องรอ ถ้ามีหลายตัวพร้อมกันให้เลือกตามลำดับตัวอักษร เก็บลำดับเป็น list ใน `answer`", starter: "deps = {               # task: รายการ task ที่ต้องเสร็จก่อน\n    'extract_orders': [],\n    'extract_customers': [],\n    'load_raw': ['extract_orders', 'extract_customers'],\n    'dbt_staging': ['load_raw'],\n    'dbt_marts': ['dbt_staging'],\n    'quality_checks': ['dbt_marts'],\n    'refresh_dashboard': ['quality_checks'],\n    'notify_team': ['quality_checks'],\n}\n\nanswer = []\n", sol: "deps = {\n    'extract_orders': [],\n    'extract_customers': [],\n    'load_raw': ['extract_orders', 'extract_customers'],\n    'dbt_staging': ['load_raw'],\n    'dbt_marts': ['dbt_staging'],\n    'quality_checks': ['dbt_marts'],\n    'refresh_dashboard': ['quality_checks'],\n    'notify_team': ['quality_checks'],\n}\nremaining = {k: set(v) for k, v in deps.items()}\nanswer = []\nwhile remaining:\n    ready = sorted(k for k, v in remaining.items() if not v)\n    t = ready[0]\n    answer.append(t)\n    del remaining[t]\n    for v in remaining.values():\n        v.discard(t)", hint: "วนหา task ที่ไม่มี dependency เหลือ เรียงตัวอักษร หยิบตัวแรก แล้วลบมันออกจาก dependency ของตัวอื่น" },
          { kind: "cmd", t: "cron ทุกวัน 06:00", q: "เขียน cron expression ที่รันทุกวันเวลา 06:00", accept: ["^0 6 \\* \\* \\*$"], sol: "0 6 * * *", hint: "ลำดับคือ นาที ชั่วโมง วันที่ เดือน วันในสัปดาห์" },
          { kind: "cmd", t: "cron วันจันทร์ถึงศุกร์", q: "เขียน cron expression ที่รันเวลา 08:30 เฉพาะวันจันทร์ถึงศุกร์", accept: ["^30 8 \\* \\* (1-5|MON-FRI|mon-fri)$"], sol: "30 8 * * 1-5" },
          { kind: "cmd", t: "เริ่ม Airflow ด้วย docker compose", q: "พิมพ์คำสั่งเริ่มทุก service ในไฟล์ docker-compose.yaml แบบรันเบื้องหลัง", accept: ["^docker[ -]compose up -d$", "^docker[ -]compose up --detach$"], sol: "docker compose up -d" },
          { kind: "cmd", t: "ตรวจงาน AI: cron กับเขตเวลา", q: "สมมติคุณขอให้ pipeline รันทุกวัน 06:00 เวลาไทย (UTC+7) AI ตั้ง cron เป็น `0 6 * * *` ให้ แต่ DAG นี้ใช้ UTC ซึ่งเป็นค่าเริ่มต้นของ Airflow งานจึงรันตอนบ่ายโมง เขียน cron expression แบบ UTC ที่ถูกต้อง", accept: ["^0 23 \\* \\* \\*$"], sol: "0 23 * * *", hint: "06:00 ลบ 7 ชั่วโมง คือกี่โมงของวันก่อนหน้า อีกทางหนึ่งคือกำหนด timezone Asia/Bangkok ให้ DAG" }
        ],
        mission: {
          t: "Pipeline รายวันที่รันเองได้",
          steps: [
            "ติดตั้ง Docker Desktop",
            "ทำตามคู่มือ Running Airflow in Docker ในเอกสารทางการของ Airflow เวอร์ชันล่าสุด (ดาวน์โหลด docker-compose.yaml แล้ว `docker compose up airflow-init`)",
            "เขียน DAG ที่ดึงข้อมูลเปิดรายวันหนึ่งแหล่ง โหลดเข้า DuckDB แบบ DELETE แล้ว INSERT ตามวันที่ของรอบ และรัน `dbt build`",
            "ตั้ง retries = 2 และ catchup = False",
            "ทดลอง backfill ย้อนหลัง 7 วันจาก UI แล้วตรวจว่าไม่มีแถวซ้ำ",
            "ทำให้ task หนึ่งพังโดยตั้งใจ ดูว่า retry ทำงานและเห็น log"
          ],
          done: ["DAG แสดงใน UI และรันผ่าน", "backfill 7 วันแล้วจำนวนแถวต่อวันถูกต้อง", "rerun วันเดิมแล้วไม่มีแถวซ้ำ", "README อธิบายวิธีเริ่มระบบด้วยคำสั่งไม่เกิน 3 บรรทัด"]
        }
      },
      interview: [
        { q: "Idempotent pipeline คืออะไร ทำอย่างไร", a: "รันซ้ำกี่ครั้งกับช่วงข้อมูลเดิมได้ผลเหมือนรันครั้งเดียว ทำโดยเขียนทับเฉพาะ partition ของรอบนั้นด้วย DELETE แล้ว INSERT, MERGE หรือ INSERT OVERWRITE และใช้วันที่ของรอบแทนเวลาปัจจุบัน" },
        { q: "Airflow 3 ต่างจาก Airflow 2 อย่างไร", a: "มี DAG versioning, Asset แทน Dataset, event-driven scheduling, backfill ใน scheduler, UI ใหม่ และสถาปัตยกรรมแยก task execution ออกจาก metadata database ผ่าน API server" }
      ],
      quiz2: [
        { q: "cron `0 6 * * *` หมายถึง", c: ["ทุก 6 นาที", "ทุกวัน 06:00", "ทุกวันที่ 6 ของเดือน", "ทุกวันเสาร์"], a: 1, e: "นาที 0 ชั่วโมง 6 ทุกวัน ทุกเดือน ทุกวันในสัปดาห์" },
        { q: "ใน Airflow 3 แนวคิด Dataset ของรุ่น 2 เปลี่ยนเป็นอะไร", c: ["Table", "Asset", "Bundle", "Sensor"], a: 1, e: "Asset ใช้ประกาศข้อมูลที่ task สร้างหรือใช้ และสั่งให้ DAG รันเมื่อ asset อัปเดต" },
        { q: "ทำไมห้ามทำงานหนักไว้นอก task ใน DAG file", c: ["ผิดไวยากรณ์", "scheduler parse ไฟล์บ่อย งานหนักทำให้ระบบช้าทั้งหมด", "Airflow ไม่อนุญาต", "ไม่มีผล"], a: 1, e: "โค้ดระดับบนสุดรันทุกครั้งที่ parse ไม่ใช่เฉพาะตอนรัน task" }
      ]
    },

    de5: {
      lessons: [
        { t: "Cloud data platform ประกอบด้วยอะไร", b: [
          { table: [
            ["ชั้น", "AWS", "Google Cloud", "Azure"],
            ["Object storage", "S3", "Cloud Storage", "ADLS / Blob"],
            ["Warehouse", "Redshift", "BigQuery", "Synapse / Fabric"],
            ["Spark แบบจัดการให้", "EMR, Glue", "Dataproc", "Fabric, Databricks"],
            ["Orchestration", "MWAA (Airflow)", "Cloud Composer (Airflow)", "Data Factory"],
            ["สิทธิ์", "IAM", "IAM", "Entra ID + RBAC"]
          ] },
          "Snowflake และ Databricks ทำงานได้บนทั้งสามค่าย ไม่ต้องเรียนครบทุกค่าย เลือกหนึ่งค่ายให้ลึก แนวคิดย้ายไปค่ายอื่นได้เกือบทั้งหมด BigQuery มี sandbox ให้ทดลองฟรีโดยไม่ต้องใส่บัตรเครดิต เหมาะกับการเริ่ม"
        ] },
        { t: "คุมค่าใช้จ่ายด้วย Query ที่อ่านข้อมูลน้อย", b: [
          "Warehouse หลายค่ายคิดเงินตามปริมาณข้อมูลที่สแกน หรือตามเวลาที่เครื่องประมวลผลทำงาน Query ที่เขียนไม่ระวังจึงเสียเงินจริง",
          { list: [
            "เลือกเฉพาะคอลัมน์ที่ใช้ ห้าม `SELECT *` กับตารางใหญ่ ในระบบแบบคอลัมน์ ทุกคอลัมน์ที่เลือกคือค่าใช้จ่าย",
            "กรองด้วยคอลัมน์ partition เสมอ",
            "ดูค่าประมาณข้อมูลที่จะสแกนก่อนรัน (BigQuery แสดงให้ในหน้า editor)",
            "ตั้งเพดานค่าใช้จ่ายต่อ Query และงบประมาณรายเดือนพร้อมการแจ้งเตือน",
            "ตารางที่ Dashboard อ่านบ่อย ให้สรุปไว้ล่วงหน้าเป็นตารางเล็ก"
          ] },
          { note: "ราคาของแต่ละค่ายเปลี่ยนได้ ตรวจหน้า pricing ทางการทุกครั้งก่อนประมาณค่าใช้จ่ายให้ทีม" }
        ] },
        { t: "Spark ประมวลผลข้อมูลที่ใหญ่เกินเครื่องเดียว", b: [
          "Spark แบ่งข้อมูลเป็น partition กระจายไปหลายเครื่อง ทุกเครื่องทำงานพร้อมกัน แล้วรวมผล คำสั่งส่วนใหญ่เป็น lazy คือแค่วางแผน ยังไม่รันจริงจนกว่าจะเจอคำสั่งที่ต้องการผลลัพธ์ เช่น `count`, `show`, `write`",
          { code: "from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.appName(\"orders\").getOrCreate()\n\norders = spark.read.parquet(\"s3://lake/orders/\")\nitems = spark.read.parquet(\"s3://lake/order_items/\")\n\nrevenue = (orders.filter(F.col(\"status\") == \"สำเร็จ\")\n           .join(items, orders.id == items.order_id)\n           .groupBy(\"channel\")\n           .agg(F.sum(F.col(\"qty\") * F.col(\"price\")).alias(\"revenue\")))\n\nrevenue.write.mode(\"overwrite\").parquet(\"s3://lake/marts/revenue_by_channel/\")", lang: "python" },
          { table: [
            ["แนวคิด", "ความหมาย"],
            ["Transformation", "filter, join, groupBy วางแผนอย่างเดียว"],
            ["Action", "count, show, write สั่งให้รันจริง"],
            ["Shuffle", "ย้ายข้อมูลข้ามเครื่องเพื่อจัดกลุ่มหรือ JOIN แพงที่สุด"],
            ["Skew", "บาง key มีข้อมูลมากผิดปกติ เครื่องเดียวทำงานหนัก ที่เหลือรอ"],
            ["Broadcast join", "ส่งตารางเล็กไปทุกเครื่อง เลี่ยง shuffle ตารางใหญ่"]
          ] }
        ] },
        { t: "Spark 4.1: Declarative Pipelines", b: [
          "Spark 4.1 ออกเมื่อธันวาคม 2025 เพิ่ม Spark Declarative Pipelines ให้คุณประกาศว่าต้องการตารางอะไรและได้มาจาก Query ไหน แล้ว Spark จัดลำดับ การรันขนาน checkpoint และการ retry ให้เอง แนวคิดคล้าย dbt แต่ทำงานใน Spark และรองรับ streaming นอกจากนี้ชนิดข้อมูล VARIANT สำหรับข้อมูลกึ่งโครงสร้างอย่าง JSON และ SQL Scripting เปิดใช้งานเป็นค่าเริ่มต้นแล้ว",
          "แนวโน้มนี้บอกว่า ทั้ง dbt, Spark และ Airflow (ด้วย Asset) กำลังไปทางเดียวกัน คือให้วิศวกรประกาศผลลัพธ์ที่ต้องการ แล้วให้ระบบหาวิธีรันเอง การเข้าใจ dependency และ lineage จึงสำคัญกว่าการจำคำสั่ง"
        ] },
        { t: "ไม่ใช่ทุกงานต้องใช้ Spark", b: [
          "เครื่องแล็ปท็อปปี 2026 ประมวลผลข้อมูลหลายสิบล้านแถวได้สบายด้วย DuckDB หรือ Polars DuckDB 2.0 ที่ออกเมื่อตุลาคม 2026 เพิ่มโหมด client-server ทำให้ใช้เป็นฐานข้อมูลกลางของทีมเล็กได้ (ทีมพัฒนาแนะนำให้รอรุ่นแก้บั๊กก่อนใช้ใน production)",
          { table: [
            ["ขนาดข้อมูล", "เครื่องมือที่คุ้ม"],
            ["ไม่เกินไม่กี่ GB", "pandas, Polars, DuckDB บนเครื่อง"],
            ["หลายสิบถึงหลายร้อย GB", "DuckDB, Polars หรือ warehouse บน Cloud"],
            ["หลาย TB ขึ้นไป หรือ streaming ปริมาณสูง", "Spark หรือ warehouse ขนาดใหญ่"]
          ] }
        ] }
      ],
      pitfalls: [
        { t: "`SELECT *` บนตารางหลาย TB", d: "เสียเงินและเวลา เลือกคอลัมน์และกรอง partition" },
        { t: "collect() ข้อมูลใหญ่กลับมาที่ driver", d: "หน่วยความจำเต็ม เครื่องล่ม เขียนผลลงไฟล์หรือ limit ก่อน" },
        { t: "ไฟล์เล็กหลายแสนไฟล์", d: "อ่านช้ามาก รวมไฟล์ (compaction) ให้ได้ขนาดราว 128 MB ถึง 1 GB" },
        { t: "ใช้ Spark กับข้อมูล 2 GB", d: "ช้ากว่าและแพงกว่า DuckDB บนเครื่องเดียว เลือกเครื่องมือตามขนาดข้อมูล" }
      ],
      lab: {
        exercises: [
          { kind: "py", t: "Partition pruning", q: "ตารางแบ่ง partition รายเดือน `sizes_gb` คือขนาดแต่ละเดือน Query กรองเฉพาะเดือน 2025-10 ถึง 2025-12 และเลือก 3 จาก 20 คอลัมน์ที่ขนาดใกล้เคียงกัน ประมาณข้อมูลที่ต้องสแกน (GB) เก็บใน `answer` ปัด 2 ตำแหน่ง", starter: "sizes_gb = {'2025-01': 40, '2025-02': 38, '2025-03': 45, '2025-04': 44, '2025-05': 47, '2025-06': 50,\n            '2025-07': 52, '2025-08': 55, '2025-09': 58, '2025-10': 60, '2025-11': 66, '2025-12': 80}\n\nanswer = \n", sol: "sizes_gb = {'2025-01': 40, '2025-02': 38, '2025-03': 45, '2025-04': 44, '2025-05': 47, '2025-06': 50,\n            '2025-07': 52, '2025-08': 55, '2025-09': 58, '2025-10': 60, '2025-11': 66, '2025-12': 80}\nanswer = round(sum(v for k, v in sizes_gb.items() if '2025-10' <= k <= '2025-12') * 3 / 20, 2)", hint: "รวมขนาดสามเดือน แล้วคูณ 3/20 เพราะเลือก 3 จาก 20 คอลัมน์" },
          { kind: "num", t: "ประมาณค่าใช้จ่ายรายเดือน", q: "สมมติ warehouse คิด 6.25 ดอลลาร์ต่อ TiB ที่สแกน Dashboard รัน Query ที่สแกน 0.4 TiB ทุกชั่วโมงตลอด 30 วัน ค่าใช้จ่ายต่อเดือนกี่ดอลลาร์ (ราคานี้ใช้ฝึกคำนวณ ตรวจราคาจริงจากหน้า pricing ทางการเสมอ)", val: 1800, tol: 0.001, hint: "0.4 × 24 × 30 × 6.25" },
          { kind: "py", t: "แปลงโค้ด Spark เป็น pandas", q: "เขียนด้วย pandas ให้ได้ผลเหมือนโค้ด Spark ในบทเรียน คือยอดขาย (qty × price) ของออเดอร์สำเร็จ แยกตาม channel เก็บ Series เรียงตามชื่อช่องทางใน `answer`", starter: "import pandas as pd\norders = pd.read_csv('orders.csv')\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\n\n", sol: "import pandas as pd\norders = pd.read_csv('orders.csv')\nitems = pd.read_csv('order_items.csv').merge(pd.read_csv('products.csv'), left_on='product_id', right_on='id')\ndf = orders[orders['status'] == 'สำเร็จ'].merge(items, left_on='id', right_on='order_id')\nanswer = (df['qty'] * df['price']).groupby(df['channel']).sum().sort_index()" },
          { kind: "py", t: "เห็น data skew", q: "ข้อมูลถูกส่งไป 4 partition ด้วย `customer_id % 4` นับว่าแต่ละ partition ได้กี่แถวจาก orders.csv เก็บเป็น list เรียงตามเลข partition 0–3 ใน `answer` แล้วสังเกตว่าสมดุลไหม", starter: "import pandas as pd\norders = pd.read_csv('orders.csv')\n\nanswer = \n", sol: "import pandas as pd\norders = pd.read_csv('orders.csv')\nanswer = (orders['customer_id'] % 4).value_counts().sort_index().tolist()" },
          { kind: "cmd", t: "ส่งออก Parquet ด้วย DuckDB", q: "เขียนคำสั่ง DuckDB ที่ส่งออกตาราง `orders` เป็น Parquet ลงโฟลเดอร์ `lake/orders` แบ่ง partition ตาม `channel`", accept: ["^COPY orders TO ['\"]lake/orders/?['\"] \\(FORMAT ['\"]?parquet['\"]?, ?PARTITION_BY \\(?channel\\)?\\);?$", "^COPY orders TO ['\"]lake/orders/?['\"] \\(PARTITION_BY \\(?channel\\)?, ?FORMAT ['\"]?parquet['\"]?\\);?$"], sol: "COPY orders TO 'lake/orders' (FORMAT parquet, PARTITION_BY (channel));", hint: "`COPY <ตาราง> TO '<ที่>' (FORMAT parquet, PARTITION_BY (<คอลัมน์>));`" }
        ],
        mission: {
          t: "NYC Taxi ด้วย Spark กับ BigQuery",
          steps: [
            "เปิด BigQuery sandbox ด้วยบัญชี Google",
            "ดาวน์โหลดข้อมูล NYC Taxi ปีหนึ่ง (ไฟล์ Parquet รายเดือน) ตามที่ใช้ใน Data Engineering Zoomcamp",
            "ใน Colab ติดตั้ง pyspark สรุปจำนวนเที่ยวและรายได้รายวันด้วย Spark เขียนผลเป็น Parquet",
            "อัปโหลดข้อมูลเข้า BigQuery สร้างตารางแบบ partition ตามวันและ cluster ตาม location แล้วรัน Query เดียวกัน",
            "ทำ DuckDB บนเครื่องอีกทาง แล้วทำตารางเทียบเวลาที่ใช้และข้อมูลที่สแกน",
            "สรุปว่าขนาดข้อมูลแบบนี้ ควรใช้เครื่องมือไหนในงานจริง และเพราะอะไร"
          ],
          done: ["ผลจากสามเครื่องมือตรงกัน", "ตาราง BigQuery มี partition และ clustering", "มีตารางเทียบเวลาและข้อมูลที่สแกน", "มีข้อสรุปเลือกเครื่องมือพร้อมเหตุผล"]
        }
      },
      interview: [
        { q: "Shuffle ใน Spark คืออะไร ลดได้อย่างไร", a: "การย้ายข้อมูลข้ามเครื่องเพื่อจัดกลุ่มหรือ JOIN ตาม key แพงทั้งเครือข่ายและดิสก์ ลดด้วย broadcast join เมื่อตารางหนึ่งเล็ก กรองและเลือกคอลัมน์ก่อน JOIN และแก้ skew ด้วย salting หรือ adaptive query execution" },
        { q: "จะลดค่า BigQuery ของทีมอย่างไร", a: "ดูว่า Query ไหนแพงที่สุดจาก INFORMATION_SCHEMA แล้วแก้ด้วยการ partition และ cluster ตาราง เลิก SELECT * ทำตารางสรุปให้ Dashboard ตั้งเพดานต่อ Query และงบรายเดือน" },
        { q: "เมื่อไรไม่ควรใช้ Spark", a: "เมื่อข้อมูลพอดีกับเครื่องเดียว DuckDB หรือ Polars เร็วกว่า ถูกกว่า และดูแลง่ายกว่า" }
      ],
      quiz2: [
        { q: "ใน Spark คำสั่งใดทำให้เกิดการประมวลผลจริง", c: ["filter", "select", "groupBy", "write"], a: 3, e: "transformation แค่วางแผน action อย่าง write, count, show สั่งให้รัน" },
        { q: "Spark Declarative Pipelines ใน Spark 4.1 ทำอะไร", c: ["แทน SQL", "ให้ประกาศตารางและ Query แล้ว Spark จัดลำดับ ขนาน checkpoint และ retry เอง", "ลบ DataFrame", "ใช้ได้เฉพาะ Databricks"], a: 1, e: "เปลี่ยนจากการสั่งทีละขั้นเป็นการประกาศผลลัพธ์ที่ต้องการ" },
        { q: "ข้อมูล 3 GB ต้องสรุปทุกวัน เครื่องมือใดคุ้มที่สุด", c: ["Spark cluster 10 เครื่อง", "DuckDB หรือ Polars บนเครื่องเดียว", "Kafka", "Excel"], a: 1, e: "ข้อมูลขนาดนี้ไม่ต้องกระจายหลายเครื่อง" }
      ]
    },

    de6: {
      lessons: [
        { t: "Batch หรือ Streaming", b: [
          { table: [
            ["", "Batch", "Streaming"],
            ["ข้อมูลมาเป็น", "ก้อน ตามรอบเวลา", "เหตุการณ์ต่อเนื่อง"],
            ["ความหน่วง", "นาทีถึงวัน", "วินาทีหรือน้อยกว่า"],
            ["ความซับซ้อน", "ต่ำ", "สูง ต้องจัดการลำดับเหตุการณ์ ข้อมูลมาช้า และสถานะ"],
            ["ใช้เมื่อ", "รายงาน Dashboard รายวัน", "ตรวจจับการโกง แจ้งเตือน ราคาแบบเรียลไทม์"]
          ] },
          "ก่อนเลือก streaming ให้ถามว่าคนที่ใช้ข้อมูลจะตัดสินใจเร็วขึ้นจริงไหม ถ้าผู้จัดการดู Dashboard วันละครั้ง batch ทุกชั่วโมงก็เกินพอ"
        ] },
        { t: "Kafka เบื้องต้น", b: [
          { table: [
            ["แนวคิด", "ความหมาย"],
            ["Topic", "ช่องทางของเหตุการณ์ชนิดหนึ่ง เช่น orders"],
            ["Partition", "topic แบ่งเป็นหลายส่วนเพื่อรองรับปริมาณ ลำดับรับประกันภายใน partition เดียว"],
            ["Producer", "ผู้ส่งเหตุการณ์เข้า topic"],
            ["Consumer group", "กลุ่มผู้อ่านที่แบ่ง partition กันอ่าน"],
            ["Offset", "ตำแหน่งที่ consumer อ่านถึง ใช้อ่านต่อหลังล่มได้"]
          ] },
          "Kafka 4.0 ออกเมื่อมีนาคม 2025 เป็นรุ่นแรกที่ไม่ใช้ ZooKeeper เลย ทำงานด้วย KRaft อย่างเดียว ถ้าเจอบทเรียนเก่าที่ให้ติดตั้ง ZooKeeper คู่กัน ให้ข้ามส่วนนั้นได้ รุ่น 4 ยังเพิ่มรูปแบบการอ่านแบบคิว (queues) ให้ทดลองใช้",
          { code: "from confluent_kafka import Producer\nimport json\np = Producer({\"bootstrap.servers\": \"localhost:9092\"})\nevent = {\"order_id\": 1234, \"channel\": \"LINE\", \"amount\": 640, \"event_time\": \"2025-03-14T10:15:00+07:00\"}\np.produce(\"orders\", key=str(event[\"order_id\"]), value=json.dumps(event))\np.flush()", lang: "python" }
        ] },
        { t: "Event time, Window และข้อมูลมาช้า", b: [
          "ใน streaming เวลามีสองแบบ คือ event time คือเวลาที่เหตุการณ์เกิดจริง processing time คือเวลาที่ระบบได้รับ มือถือที่เน็ตหลุดอาจส่งออเดอร์มาช้าหลายนาที ถ้านับตาม processing time ยอดจะไปตกผิดช่วง",
          { list: [
            "**Tumbling window** ช่วงเวลาไม่ซ้อนกัน เช่น ทุก 5 นาที",
            "**Sliding window** ช่วงยาว 10 นาที เลื่อนทุก 1 นาที",
            "**Watermark** ยอมรอข้อมูลที่มาช้าได้นานเท่าไร เกินนั้นปิด window และทิ้งหรือส่งไปจัดการแยก"
          ] }
        ] },
        { t: "คุณภาพข้อมูลและ Data contract", b: [
          { table: [
            ["มิติ", "ตรวจอะไร", "ตัวอย่างเกณฑ์"],
            ["ความสดใหม่", "ข้อมูลล่าสุดเข้ามาเมื่อไร", "ไม่เกิน 2 ชั่วโมง"],
            ["ความครบ", "จำนวนแถว ค่าว่าง", "จำนวนแถววันนี้ไม่ต่างจากค่าเฉลี่ย 7 วันเกิน 30%"],
            ["ความถูกต้อง", "ค่าอยู่ในช่วงที่เป็นไปได้", "qty > 0, สถานะอยู่ในรายการ"],
            ["ความสอดคล้อง", "อ้างอิงข้ามตารางได้", "ทุก customer_id ใน orders มีใน customers"],
            ["ความไม่ซ้ำ", "คีย์ไม่ซ้ำ", "order_id unique"]
          ] },
          "Data contract คือข้อตกลงที่เขียนเป็นไฟล์ระหว่างทีมที่ผลิตข้อมูลกับทีมที่ใช้ ระบุ schema ความหมาย เกณฑ์คุณภาพ และเจ้าของ ถ้าทีมต้นทางจะเปลี่ยนคอลัมน์ ต้องแจ้งและผ่านการตรวจก่อน Pipeline ปลายทางจะไม่พังเงียบ ๆ",
          { code: "# contracts/orders.yaml\ndataset: orders\nowner: team-checkout\nfreshness: { max_delay: 2h }\ncolumns:\n  - { name: order_id,    type: integer, required: true, unique: true }\n  - { name: customer_id, type: integer, required: true }\n  - { name: status,      type: string,  allowed: [สำเร็จ, ยกเลิก, คืนสินค้า] }\n  - { name: amount,      type: number,  min: 0 }", lang: "yaml" },
          "เครื่องมือที่ใช้ตรวจมี dbt test, Great Expectations (GX Core ซึ่งตอนนี้ Fivetran ดูแลชุมชนโอเพนซอร์ส), Soda และฟีเจอร์ตรวจคุณภาพใน warehouse"
        ] },
        { t: "Observability รู้ก่อนผู้ใช้", b: [
          "เป้าหมายคือทีมข้อมูลต้องรู้ว่าตัวเลขผิดก่อนผู้บริหารจะเห็นใน Dashboard",
          { list: [
            "แจ้งเตือนเมื่อ test ระดับ error ไม่ผ่าน และหยุดไม่ให้ข้อมูลผิดไหลไปชั้นถัดไป",
            "ติดตามจำนวนแถว ความสด และเวลาที่ Pipeline ใช้ ทุกวัน",
            "บันทึก lineage เพื่อตอบได้ทันทีว่าตารางที่พังกระทบ Dashboard ไหน",
            "มีคู่มือรับมือเหตุ (runbook) ว่าใครทำอะไรเมื่อข้อมูลผิด"
          ] }
        ] }
      ],
      pitfalls: [
        { t: "เลือก streaming เพราะดูทันสมัย", d: "ต้นทุนดูแลสูงกว่าหลายเท่า เลือกตามความต้องการเรื่องเวลาจริงของผู้ใช้" },
        { t: "นับตาม processing time", d: "ยอดตกผิดช่วงเมื่อข้อมูลมาช้า ใช้ event time และ watermark" },
        { t: "test แค่เตือนแต่ Pipeline ยังรันต่อ", d: "ข้อมูลผิดถึง Dashboard แยกระดับ warn กับ error และหยุดเมื่อเป็น error" },
        { t: "ไม่มีเจ้าของข้อมูล", d: "ปัญหาไม่มีใครแก้ ระบุเจ้าของในทุก contract" }
      ],
      lab: {
        intro: ["ข้อ SQL ใช้ Query แบบที่ใช้ตรวจคุณภาพข้อมูลจริง ในโค้ดตั้งต้นบางข้อมีคำสั่งใส่ข้อมูลผิดไว้ ห้ามลบบรรทัดนั้น"],
        exercises: [
          { kind: "sql", t: "ตรวจความสดใหม่", q: "สมมติวันนี้คือ 2026-01-02 เขียน Query คืน `latest` (วันที่ออเดอร์ล่าสุด) และ `days_late` (วันนี้ลบ latest เป็นจำนวนวันเต็ม)", starter: "SELECT MAX(order_date) AS latest,\n       -- days_late ใช้ julianday\nFROM orders;", sol: "SELECT MAX(order_date) AS latest, CAST(julianday('2026-01-02') - julianday(MAX(order_date)) AS INTEGER) AS days_late FROM orders;", ordered: true, hint: "`CAST(julianday('2026-01-02') - julianday(MAX(order_date)) AS INTEGER)`" },
          { kind: "sql", t: "ชุด check คุณภาพ", q: "ทีมต้นทางส่งข้อมูลผิดเข้ามา เขียน Query เดียวคืนสองคอลัมน์ `check_name, failures` สามแถว คือ `qty_positive` (order_items ที่ qty เป็น NULL หรือ ≤ 0), `channel_valid` (orders ที่ channel ไม่อยู่ใน เว็บไซต์, LINE, Shopee, Lazada), `customer_exists` (orders ที่ customer_id ไม่มีใน customers)", starter: "INSERT INTO order_items VALUES (1001, 3, 0);\nINSERT INTO order_items VALUES (1002, 4, NULL);\nINSERT INTO orders VALUES (3001, 999, '2025-12-30', 'สำเร็จ', 'TikTok');\nINSERT INTO orders VALUES (3002, 5, '2025-12-30', 'สำเร็จ', 'Facebook');\n-- ห้ามลบ 4 บรรทัดบน\n\nSELECT 'qty_positive' AS check_name, COUNT(*) AS failures FROM order_items WHERE qty IS NULL OR qty <= 0\nUNION ALL\n-- อีกสอง check\n", sol: "INSERT INTO order_items VALUES (1001, 3, 0);\nINSERT INTO order_items VALUES (1002, 4, NULL);\nINSERT INTO orders VALUES (3001, 999, '2025-12-30', 'สำเร็จ', 'TikTok');\nINSERT INTO orders VALUES (3002, 5, '2025-12-30', 'สำเร็จ', 'Facebook');\nSELECT 'qty_positive' AS check_name, COUNT(*) AS failures FROM order_items WHERE qty IS NULL OR qty <= 0 UNION ALL SELECT 'channel_valid', COUNT(*) FROM orders WHERE channel NOT IN ('เว็บไซต์', 'LINE', 'Shopee', 'Lazada') UNION ALL SELECT 'customer_exists', COUNT(*) FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;", ordered: false, hint: "ต่อ Query สามตัวด้วย UNION ALL ตัวสุดท้ายใช้ LEFT JOIN แล้วกรอง c.id IS NULL" },
          { kind: "sql", t: "Tumbling window รายสัปดาห์", q: "นับออเดอร์ทุกสถานะในแต่ละสัปดาห์ของปี ใช้ `strftime('%W', order_date)` เป็นเลขสัปดาห์ แสดง `week, orders` เรียงตามสัปดาห์", starter: "SELECT strftime('%W', order_date) AS week,\n       \nFROM orders\n", sol: "SELECT strftime('%W', order_date) AS week, COUNT(*) AS orders FROM orders GROUP BY week ORDER BY week;", ordered: true },
          { kind: "sql", t: "ตรวจความผิดปกติของจำนวน", q: "หาวันที่จำนวนออเดอร์มากกว่า 2 เท่าของค่าเฉลี่ยรายวันของทั้งปี (นับเฉพาะวันที่มีออเดอร์) แสดง `order_date, orders` เรียงตามวันที่", starter: "WITH daily AS (\n  SELECT order_date, COUNT(*) AS orders FROM orders GROUP BY order_date\n)\n", sol: "WITH daily AS (SELECT order_date, COUNT(*) AS orders FROM orders GROUP BY order_date) SELECT order_date, orders FROM daily WHERE orders > 2 * (SELECT AVG(orders) FROM daily) ORDER BY order_date;", ordered: true },
          { kind: "py", t: "ข้อมูลที่มาช้าเกิน watermark", q: "window ช่วง 10:00 ถึง 10:05 ปิดหลังรอข้อมูลช้าได้ 2 นาที (คือรับได้ถึง arrival 10:07:00) นับเหตุการณ์ที่ event_time อยู่ใน window แต่มาถึงหลังจากนั้น เก็บใน `answer`", starter: "events = [  # (event_time, arrival_time)\n    ('10:00:30', '10:00:31'), ('10:01:10', '10:01:12'), ('10:02:00', '10:06:40'),\n    ('10:03:15', '10:07:30'), ('10:04:59', '10:05:01'), ('10:04:50', '10:09:10'),\n    ('10:05:20', '10:05:22'), ('10:01:40', '10:07:00'),\n]\n\nanswer = \n", sol: "events = [\n    ('10:00:30', '10:00:31'), ('10:01:10', '10:01:12'), ('10:02:00', '10:06:40'),\n    ('10:03:15', '10:07:30'), ('10:04:59', '10:05:01'), ('10:04:50', '10:09:10'),\n    ('10:05:20', '10:05:22'), ('10:01:40', '10:07:00'),\n]\nanswer = sum(1 for e, a in events if '10:00:00' <= e < '10:05:00' and a > '10:07:00')", hint: "เวลารูปแบบ HH:MM:SS เทียบเป็นข้อความได้ตรง ๆ" },
          { kind: "py", t: "ตรวจตาม Data contract", q: "เขียนโค้ดตรวจ `rows` ตาม `contract` คืน list ของข้อความ `'<แถว>:<คอลัมน์>:<ปัญหา>'` โดยปัญหาคือ `missing` (required แต่ไม่มีหรือเป็น None), `not_allowed` (ค่าไม่อยู่ใน allowed), `below_min` (น้อยกว่า min) ตรวจทีละแถวตามลำดับคอลัมน์ใน contract เก็บใน `answer`", starter: "contract = [\n    {'name': 'order_id', 'required': True},\n    {'name': 'status', 'required': True, 'allowed': ['สำเร็จ', 'ยกเลิก', 'คืนสินค้า']},\n    {'name': 'amount', 'required': True, 'min': 0},\n]\nrows = [\n    {'order_id': 1, 'status': 'สำเร็จ', 'amount': 320},\n    {'order_id': 2, 'status': 'รอชำระ', 'amount': 150},\n    {'order_id': None, 'status': 'ยกเลิก', 'amount': -20},\n    {'order_id': 4, 'amount': 90},\n]\n\nanswer = []\n", sol: "contract = [\n    {'name': 'order_id', 'required': True},\n    {'name': 'status', 'required': True, 'allowed': ['สำเร็จ', 'ยกเลิก', 'คืนสินค้า']},\n    {'name': 'amount', 'required': True, 'min': 0},\n]\nrows = [\n    {'order_id': 1, 'status': 'สำเร็จ', 'amount': 320},\n    {'order_id': 2, 'status': 'รอชำระ', 'amount': 150},\n    {'order_id': None, 'status': 'ยกเลิก', 'amount': -20},\n    {'order_id': 4, 'amount': 90},\n]\nanswer = []\nfor i, r in enumerate(rows):\n    for c in contract:\n        v = r.get(c['name'])\n        if v is None:\n            if c.get('required'):\n                answer.append(f\"{i}:{c['name']}:missing\")\n            continue\n        if 'allowed' in c and v not in c['allowed']:\n            answer.append(f\"{i}:{c['name']}:not_allowed\")\n        if 'min' in c and v < c['min']:\n            answer.append(f\"{i}:{c['name']}:below_min\")", hint: "`r.get(name)` คืน None ทั้งกรณีไม่มี key และค่าเป็น None ตรวจ missing ก่อน แล้ว continue" },
          { kind: "sql", t: "ตรวจงาน AI: freshness ที่มองไม่เห็นแหล่งที่ค้าง", q: "สมมติ AI เขียน check ความสดใหม่ด้วย `MAX(loaded_at)` ของทั้งตาราง check จึงผ่านแม้บางแหล่งหยุดส่งข้อมูล แก้ให้คืนทุก `source` ที่โหลดล่าสุดก่อนวันที่ 2025-12-30 พร้อม `last_load`", starter: "WITH loads(source, loaded_at) AS (VALUES\n  ('web', '2025-12-31'), ('web', '2025-12-30'),\n  ('line', '2025-12-31'),\n  ('shopee', '2025-12-24'), ('shopee', '2025-12-23'),\n  ('lazada', '2025-12-28'))\nSELECT source, MAX(loaded_at) AS last_load\nFROM loads\nHAVING MAX(loaded_at) < '2025-12-30';", sol: "WITH loads(source, loaded_at) AS (VALUES ('web', '2025-12-31'), ('web', '2025-12-30'), ('line', '2025-12-31'), ('shopee', '2025-12-24'), ('shopee', '2025-12-23'), ('lazada', '2025-12-28')) SELECT source, MAX(loaded_at) AS last_load FROM loads GROUP BY source HAVING MAX(loaded_at) < '2025-12-30';", ordered: false, hint: "ขาด `GROUP BY source`" }
        ],
        mission: {
          t: "Capstone Pipeline ครบวงจร",
          steps: [
            "เลือกแหล่งข้อมูลเปิดที่อัปเดตทุกวัน เช่น คุณภาพอากาศ อัตราแลกเปลี่ยน หรือข้อมูลจาก data.go.th",
            "เขียน data contract ของข้อมูลต้นทาง",
            "Airflow ดึงข้อมูลรายวันแบบ idempotent เก็บเป็น Parquet แบ่งตามวัน",
            "dbt แปลงเป็น star schema มี test ตาม contract และ freshness ของ source",
            "ต่อ Dashboard (Looker Studio, Metabase หรือ Evidence) อ่านจากชั้น marts",
            "ตั้งการแจ้งเตือนเมื่อ test ระดับ error ไม่ผ่าน",
            "วาดแผนภาพสถาปัตยกรรม อัดวิดีโออธิบาย 3 นาที และเขียน README"
          ],
          done: ["รันอัตโนมัติทุกวันอย่างน้อย 7 วันติด", "backfill แล้วไม่มีข้อมูลซ้ำ", "มี test ครอบทุกข้อใน contract", "มีแผนภาพสถาปัตยกรรมและวิดีโอ"]
        }
      },
      interview: [
        { q: "ออกแบบ Pipeline ให้ Dashboard ยอดขายของแอปส่งอาหารที่ต้องเกือบเรียลไทม์", a: "ถามก่อนว่าต้องเร็วแค่ไหนและใครใช้ตัดสินใจอะไร ถ้าต้องระดับนาที แอปส่งเหตุการณ์เข้า Kafka, stream processor รวมยอดตาม event time พร้อม watermark เขียนลงตารางที่ Dashboard อ่าน และมี batch รายวันกระทบยอดกับระบบบัญชี พร้อม data quality check และ alert" },
        { q: "Data contract ช่วยอะไร", a: "ทำให้ทีมต้นทางรู้ว่ามีใครพึ่งข้อมูลของตน และต้องแจ้งก่อนเปลี่ยน schema หรือความหมาย ทีมปลายทางตรวจได้อัตโนมัติว่าข้อมูลที่เข้ามาตรงตามข้อตกลง" },
        { q: "ถ้าผู้บริหารบอกว่าตัวเลขใน Dashboard ผิด จะทำอย่างไร", a: "ยืนยันว่าผิดจริงและผิดตั้งแต่เมื่อไร ใช้ lineage ไล่จาก Dashboard ไปหาต้นทาง ตรวจ test และ log ของรอบที่เกี่ยวข้อง แก้และ backfill แจ้งผู้ใช้ แล้วเพิ่ม test ที่จะจับปัญหานี้ได้ในอนาคต" }
      ],
      quiz2: [
        { q: "Kafka 4.0 เปลี่ยนเรื่องใดสำคัญที่สุด", c: ["เลิกใช้ topic", "ไม่ต้องใช้ ZooKeeper อีกต่อไป ทำงานด้วย KRaft", "เปลี่ยนเป็น SQL", "รองรับเฉพาะ Cloud"], a: 1, e: "การติดตั้งและดูแลง่ายขึ้นเพราะไม่มีระบบแยกอีกชุด" },
        { q: "Watermark ใช้ทำอะไร", c: ["เข้ารหัสข้อมูล", "กำหนดว่าจะรอข้อมูลที่มาช้าได้นานเท่าไรก่อนปิด window", "นับจำนวน partition", "ลบข้อมูลซ้ำ"], a: 1, e: "สมดุลระหว่างความครบของข้อมูลกับความเร็วของผลลัพธ์" },
        { q: "จำนวนแถววันนี้น้อยกว่าปกติ 60% ควรทำอย่างไร", c: ["ปล่อยผ่าน", "หยุดไม่ให้ไหลไปชั้นถัดไป แจ้งเตือน และตรวจต้นทาง", "ลบข้อมูลวันนี้", "เติมข้อมูลเอง"], a: 1, e: "ความผิดปกติของปริมาณมักบอกว่าต้นทางส่งข้อมูลไม่ครบ" }
      ]
    }
  });
})();
