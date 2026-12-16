/* เนื้อหาเชิงลึก: สาย Data Science ds1–ds6 */
window.DEEP = window.DEEP || {};
(function () {
  const CHURN = [
    "import pandas as pd, numpy as np",
    "orders = pd.read_csv('orders.csv', parse_dates=['order_date'])",
    "items = pd.read_csv('order_items.csv')",
    "products = pd.read_csv('products.csv')",
    "customers = pd.read_csv('customers.csv')",
    "line = items.merge(products, left_on='product_id', right_on='id')",
    "rev = (line['qty'] * line['price']).groupby(line['order_id']).sum()",
    "ok = orders[orders['status'] == 'สำเร็จ']",
    "ok = ok.assign(revenue=ok['id'].map(rev))",
    "cut = pd.Timestamp('2025-10-01')",
    "past, future = ok[ok['order_date'] < cut], ok[ok['order_date'] >= cut]"
  ].join("\n");
  const FEAT = CHURN + "\n" + [
    "feat = past.groupby('customer_id').agg(orders=('id', 'count'), revenue=('revenue', 'sum'), last=('order_date', 'max'), channels=('channel', 'nunique'))",
    "feat['recency_days'] = (cut - feat['last']).dt.days",
    "feat = feat.drop(columns='last').join(customers.set_index('id')[['region', 'segment']])",
    "feat['churn'] = (~feat.index.isin(future['customer_id'])).astype(int)"
  ].join("\n");
  const SCORES = "y_true = [1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0]\nprob   = [0.92, 0.35, 0.61, 0.48, 0.12, 0.55, 0.83, 0.22, 0.41, 0.30, 0.08, 0.67, 0.74, 0.19, 0.27, 0.45, 0.58, 0.05, 0.39, 0.33]";

  Object.assign(window.DEEP, {
    ds1: {
      lessons: [
        { t: "Vector และ dot product หัวใจของโมเดลแทบทุกตัว", b: [
          "Vector คือรายการตัวเลขที่อธิบายสิ่งหนึ่ง เช่น ลูกค้าหนึ่งคน = [จำนวนออเดอร์, ยอดซื้อ, วันที่ห่างจากการซื้อล่าสุด] Dot product คือคูณทีละตำแหน่งแล้วบวกกัน ซึ่งก็คือผลรวมถ่วงน้ำหนัก",
          { code: "import numpy as np\nx = np.array([3, 2400, 15])       # ลูกค้า: ออเดอร์, ยอดซื้อ, recency\nw = np.array([0.8, 0.001, -0.05]) # น้ำหนักที่โมเดลเรียนมา\nscore = x @ w                     # 3*0.8 + 2400*0.001 + 15*(-0.05) = 4.05", lang: "python" },
          "Linear regression, logistic regression และแต่ละ neuron ใน Neural network ล้วนเริ่มจาก dot product ระหว่าง feature กับน้ำหนัก ส่วน embedding ของข้อความในโมดูล LLM ก็ใช้ dot product วัดความคล้ายกัน"
        ] },
        { t: "Matrix คำนวณทั้งตารางในคำสั่งเดียว", b: [
          "ข้อมูลลูกค้า 1,000 คน คือ matrix ขนาด 1000 × 3 การคูณ matrix กับ vector น้ำหนักคือการทำ dot product ทีละแถว ได้คะแนนของทุกคนพร้อมกัน",
          { code: "X = np.array([[3, 2400, 15],\n              [1,  320, 90],\n              [6, 5100,  4]])\nscores = X @ w      # ได้ 3 ค่า หนึ่งค่าต่อลูกค้า", lang: "python" },
          { note: "ขนาดต้องเข้ากัน `(n × d) @ (d,)` ได้ `(n,)` ถ้าเจอ Error เรื่อง shape ให้พิมพ์ `X.shape` และ `w.shape` ก่อนทุกครั้ง" }
        ] },
        { t: "อนุพันธ์และ Gradient descent", b: [
          "อนุพันธ์บอกว่าถ้าขยับ input นิดเดียว output เปลี่ยนเท่าไรและไปทางไหน การเทรนโมเดลคือการหาน้ำหนักที่ทำให้ค่าความผิดพลาด (loss) ต่ำที่สุด Gradient descent ทำแบบนี้ คือดูความชันของ loss ที่จุดปัจจุบัน แล้วก้าวลงเขาไปทีละนิด",
          { code: "# Linear regression ด้วย Gradient descent: y ≈ w*x + b\nx = np.array([1, 2, 3, 4, 5], dtype=float)\ny = np.array([3.1, 4.9, 7.2, 8.8, 11.1])\nw, b, lr = 0.0, 0.0, 0.05\nfor step in range(500):\n    pred = w * x + b\n    err = pred - y\n    dw = 2 * (err * x).mean()     # อนุพันธ์ของ MSE เทียบ w\n    db = 2 * err.mean()           # อนุพันธ์ของ MSE เทียบ b\n    w -= lr * dw\n    b -= lr * db\nprint(w, b)                        # ใกล้ 2 และ 1", lang: "python" },
          { table: [
            ["learning rate", "ผล"],
            ["เล็กเกินไป", "ลดลงช้ามาก ต้องรันหลายรอบ"],
            ["พอดี", "loss ลดลงเรื่อย ๆ แล้วนิ่ง"],
            ["ใหญ่เกินไป", "loss แกว่งหรือพุ่งขึ้น ไม่ลู่เข้า"]
          ] }
        ] },
        { t: "ความน่าจะเป็นที่ต้องใช้", b: [
          "Bayes' theorem บอกวิธีอัปเดตความเชื่อเมื่อได้หลักฐานใหม่ จุดที่คนพลาดบ่อยคือมองข้ามอัตราพื้นฐาน (base rate)",
          { code: "P(ป่วย | ผลบวก) = P(ผลบวก | ป่วย) × P(ป่วย) / P(ผลบวก)\nP(ผลบวก) = P(ผลบวก | ป่วย) × P(ป่วย) + P(ผลบวก | ไม่ป่วย) × P(ไม่ป่วย)", lang: "text" },
          "ในงาน ML เรื่องนี้โผล่ทุกครั้งที่ข้อมูลไม่สมดุล เช่น ตรวจจับการโกงที่มีโกงแค่ 0.5% แม้โมเดลแม่น 99% รายการที่ถูกแจ้งเตือนส่วนใหญ่ก็ยังไม่ใช่การโกง",
          { table: [
            ["การแจกแจง", "ใช้กับ", "ตัวอย่าง"],
            ["Normal", "ค่าต่อเนื่องที่เกิดจากหลายปัจจัยรวมกัน", "ส่วนสูง ความคลาดเคลื่อนของการวัด"],
            ["Binomial", "นับความสำเร็จจาก n ครั้ง", "จำนวนคนที่ซื้อจาก 1,000 คนที่เห็นโฆษณา"],
            ["Poisson", "นับเหตุการณ์ในช่วงเวลา", "ออเดอร์ต่อชั่วโมง"],
            ["Log-normal", "ค่าบวกที่เบ้ขวา", "ยอดซื้อ รายได้"]
          ] }
        ] }
      ],
      pitfalls: [
        { t: "shape ไม่ตรงกันตอนคูณ matrix", d: "พิมพ์ `.shape` ทุกตัว และใช้ `@` แทน `*` เมื่อต้องการ matrix multiplication" },
        { t: "np.std กับ pandas .std() ได้ไม่เท่ากัน", d: "numpy ใช้ ddof=0 pandas ใช้ ddof=1 (ตัวอย่าง) ระบุ ddof ให้ชัดเสมอ" },
        { t: "learning rate ใหญ่เกิน", d: "loss ไม่ลดหรือกลายเป็น nan ลดทีละ 10 เท่า และ scale feature ก่อนเทรน" }
      ],
      lab: {
        exercises: [
          { kind: "py", t: "Dot product", q: "บ้านหลังหนึ่งมี feature `x = [3, 120, 8]` (ห้องนอน, ตร.ม., อายุบ้าน) น้ำหนัก `w = [0.5, 0.03, -0.1]` และค่าคงที่ `b = 1.2` คำนวณ `x @ w + b` เก็บใน `answer`", starter: "import numpy as np\nx = np.array([3, 120, 8])\nw = np.array([0.5, 0.03, -0.1])\nb = 1.2\n\nanswer = \n", sol: "import numpy as np\nx = np.array([3, 120, 8])\nw = np.array([0.5, 0.03, -0.1])\nb = 1.2\nanswer = float(x @ w + b)" },
          { kind: "py", t: "คำนวณทั้ง matrix", q: "ใช้น้ำหนักชุดเดิม คำนวณคะแนนของบ้าน 3 หลังใน `X` พร้อมกัน เก็บ array ใน `answer`", starter: "import numpy as np\nX = np.array([[3, 120, 8], [2, 65, 20], [4, 210, 2]])\nw = np.array([0.5, 0.03, -0.1])\nb = 1.2\n\nanswer = \n", sol: "import numpy as np\nX = np.array([[3, 120, 8], [2, 65, 20], [4, 210, 2]])\nw = np.array([0.5, 0.03, -0.1])\nb = 1.2\nanswer = X @ w + b" },
          { kind: "py", t: "อนุพันธ์เชิงตัวเลข", q: "ประมาณความชันของ f(x) = (x − 3)² ที่ x = 5 ด้วยสูตร (f(x + h) − f(x − h)) ÷ 2h โดย h = 1e-5 เก็บใน `answer`", starter: "def f(x):\n    return (x - 3) ** 2\n\nh = 1e-5\nanswer = \n", sol: "def f(x):\n    return (x - 3) ** 2\nh = 1e-5\nanswer = (f(5 + h) - f(5 - h)) / (2 * h)" },
          { kind: "py", t: "Gradient descent เอง", q: "เขียน Gradient descent หา w, b ของ y ≈ w·x + b จากข้อมูลที่ให้ เริ่มที่ 0 ทั้งคู่ learning rate 0.05 รัน 500 รอบ เก็บ `answer = (w, b)`", starter: "import numpy as np\nx = np.array([1, 2, 3, 4, 5], dtype=float)\ny = np.array([3.1, 4.9, 7.2, 8.8, 11.1])\nw, b, lr = 0.0, 0.0, 0.05\n\n", sol: "import numpy as np\nx = np.array([1, 2, 3, 4, 5], dtype=float)\ny = np.array([3.1, 4.9, 7.2, 8.8, 11.1])\nw, b, lr = 0.0, 0.0, 0.05\nfor step in range(500):\n    err = w * x + b - y\n    w -= lr * 2 * (err * x).mean()\n    b -= lr * 2 * err.mean()\nanswer = (w, b)", hint: "ดูโค้ดในบทเรียน อัปเดต w และ b ในรอบเดียวกันโดยใช้ err ชุดเดียวกัน" },
          { kind: "num", t: "Bayes กับอัตราพื้นฐาน", q: "โรคหนึ่งพบ 1 ใน 1,000 คน ชุดตรวจให้ผลบวกถูก 99% ของคนป่วย และให้ผลลบถูก 99% ของคนไม่ป่วย ถ้าผลตรวจเป็นบวก โอกาสป่วยจริงกี่เปอร์เซ็นต์ (ทศนิยม 2 ตำแหน่ง)", val: 9.02, tol: 0.001, hint: "0.99 × 0.001 ÷ (0.99 × 0.001 + 0.01 × 0.999)" },
          { kind: "py", t: "ddof ทำให้ค่าต่างกัน", q: "คำนวณส่วนเบี่ยงเบนมาตรฐานของ `data` สองแบบ คือ `np.std(data)` และ `pd.Series(data).std()` เก็บ `answer = (ค่าแรก, ค่าที่สอง)` แล้วสังเกตว่าทำไมไม่เท่ากัน", starter: "import numpy as np, pandas as pd\ndata = [12, 15, 9, 20, 14]\n\nanswer = \n", sol: "import numpy as np, pandas as pd\ndata = [12, 15, 9, 20, 14]\nanswer = (np.std(data), pd.Series(data).std())" }
        ],
        mission: {
          t: "ดูคณิตให้เห็นภาพ",
          steps: [
            "ดูวิดีโอ Essence of Linear Algebra ตอน 1–4 และ Essence of Calculus ตอน 1–2 ของ 3Blue1Brown",
            "ใน Colab เขียน Gradient descent จากแบบฝึกข้อ 4 แล้วพล็อตค่า loss ทุกรอบ",
            "ลอง learning rate 0.001, 0.05, 0.2 พล็อตเทียบกัน",
            "เทียบ w, b ที่ได้กับ `LinearRegression().fit()` ของ scikit-learn",
            "อธิบาย Gradient descent ให้ AI ฟังเหมือนสอนเพื่อน แล้วให้ AI ถามจี้จุดที่อธิบายไม่ชัด"
          ],
          done: ["มีกราฟ loss ของ 3 learning rate", "ค่าที่ได้ใกล้กับ scikit-learn", "อธิบายได้ว่าทำไม learning rate ใหญ่เกินถึงไม่ลู่เข้า"]
        }
      },
      interview: [
        { q: "อธิบาย Gradient descent", a: "เริ่มจากน้ำหนักสุ่ม คำนวณ loss และความชันของ loss เทียบกับแต่ละน้ำหนัก แล้วขยับน้ำหนักสวนทางความชันทีละก้าวตาม learning rate ทำซ้ำจน loss ไม่ลดลงอีก" },
        { q: "ทำไม Accuracy 99% อาจไม่ดี", a: "ถ้าคลาสเป้าหมายมีแค่ 1% โมเดลที่ตอบว่าไม่ใช่ทุกครั้งก็ได้ 99% ต้องดู precision, recall และคิดเรื่อง base rate" }
      ],
      quiz2: [
        { q: "(100 × 5) @ (5,) ได้ผลขนาดเท่าไร", c: ["(5,)", "(100,)", "(100, 5)", "Error"], a: 1, e: "แต่ละแถวทำ dot product กับ vector ได้หนึ่งค่า รวม 100 ค่า" },
        { q: "loss เพิ่มขึ้นเรื่อย ๆ และกลายเป็น nan สาเหตุที่น่าจะเป็นที่สุด", c: ["learning rate เล็กเกินไป", "learning rate ใหญ่เกินไป หรือ feature ไม่ได้ scale", "ข้อมูลน้อย", "ใช้ numpy"], a: 1, e: "ก้าวใหญ่เกินทำให้กระโดดข้ามจุดต่ำสุดและแกว่งออกไปเรื่อย ๆ" },
        { q: "ยอดซื้อของลูกค้ามักมีการแจกแจงแบบใด", c: ["Normal", "Uniform", "เบ้ขวา เช่น log-normal", "Bernoulli"], a: 2, e: "ค่าเป็นบวก ส่วนใหญ่เล็ก มีไม่กี่รายที่ใหญ่มาก" }
      ]
    },

    ds2: {
      lessons: [
        { t: "ตั้งโจทย์ ML ให้ถูกก่อนเลือกโมเดล", b: [
          "ก่อนเขียนโค้ดสักบรรทัด ตอบคำถามเหล่านี้ให้ได้ ถ้าตอบไม่ได้ โมเดลที่แม่นแค่ไหนก็ไม่มีใครใช้",
          { list: [
            "ทำนายอะไร (target) และทำนายล่วงหน้าเท่าไร เช่น ลูกค้าคนนี้จะไม่ซื้อใน 90 วันข้างหน้าไหม",
            "ทำนายแล้วใครเอาไปทำอะไร เช่น ทีม CRM ส่งคูปองให้ 200 คนที่เสี่ยงที่สุด",
            "ถ้าไม่มีโมเดล ตอนนี้ตัดสินใจอย่างไร นี่คือ baseline ที่ต้องชนะ",
            "ข้อมูลที่ใช้ทำนายมี ณ เวลาที่ต้องทำนายจริงไหม ถ้าไม่มี คือ leakage"
          ] },
          "บางปัญหาไม่ต้องใช้ ML กฎง่าย ๆ อย่าง ไม่ซื้อเกิน 60 วันถือว่าเสี่ยง อาจได้ผลพอและอธิบายง่ายกว่า ให้เทียบกับกฎแบบนี้เสมอ"
        ] },
        { t: "แบ่งข้อมูลและ baseline", b: [
          { table: [
            ["ชุด", "ใช้ทำอะไร", "ห้ามทำ"],
            ["Train", "เทรนโมเดล ปรับ preprocessing", ""],
            ["Validation หรือ Cross-validation", "เลือกโมเดลและ hyperparameter", ""],
            ["Test", "วัดผลครั้งสุดท้ายครั้งเดียว", "ห้ามใช้เลือกอะไรทั้งนั้น"]
          ] },
          "ข้อมูลที่มีเวลาเกี่ยวข้อง เช่น churn หรือยอดขาย ให้แบ่งตามเวลา คือเทรนด้วยอดีต ทดสอบด้วยช่วงหลัง ถ้าสุ่มแบ่ง โมเดลจะได้เห็นอนาคตระหว่างเทรน",
          { code: "from sklearn.dummy import DummyClassifier\nbaseline = DummyClassifier(strategy='most_frequent').fit(X_train, y_train)\nprint('baseline accuracy', baseline.score(X_test, y_test))", lang: "python" }
        ] },
        { t: "โมเดลหลักที่ควรรู้จัก", b: [
          { table: [
            ["โมเดล", "จุดเด่น", "ข้อจำกัด"],
            ["Linear และ Logistic regression", "เร็ว อธิบายง่าย เป็น baseline ที่ดี", "จับความสัมพันธ์ไม่เป็นเส้นตรงไม่ได้ถ้าไม่สร้าง feature"],
            ["Decision tree", "อ่านเป็นกฎได้", "overfit ง่าย"],
            ["Random forest", "แม่นพอสมควรโดยปรับน้อย", "ช้ากว่า อธิบายยากขึ้น"],
            ["Gradient boosting (HistGradientBoosting, XGBoost, LightGBM)", "แม่นที่สุดกับข้อมูลตารางในงานส่วนใหญ่", "ต้องปรับ hyperparameter และระวัง overfit"],
            ["K-means", "จัดกลุ่มโดยไม่มี label", "ต้องเลือกจำนวนกลุ่ม และ scale feature ก่อน"]
          ] },
          "สำหรับข้อมูลตาราง gradient boosting ยังเป็นตัวเลือกแรกในปี 2026 Deep learning มักไม่ชนะในงานประเภทนี้"
        ] },
        { t: "Pipeline รวมการเตรียมข้อมูลกับโมเดลไว้ด้วยกัน", b: [
          { code: "from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nnum = ['orders', 'revenue', 'channels', 'recency_days']\ncat = ['region', 'segment']\npre = ColumnTransformer([\n    ('num', StandardScaler(), num),\n    ('cat', OneHotEncoder(handle_unknown='ignore'), cat),\n])\nmodel = Pipeline([('pre', pre), ('clf', LogisticRegression(max_iter=1000))])\nmodel.fit(X_train, y_train)\nprint(model.score(X_test, y_test))", lang: "python" },
          "Pipeline ทำให้ scaler และ encoder ถูก fit กับ train เท่านั้น และตอนนำไปใช้จริง ข้อมูลใหม่จะผ่านขั้นตอนเดียวกันทุกครั้ง ป้องกันทั้ง leakage และการลืมแปลงข้อมูล"
        ] },
        { t: "Data leakage สามแบบ", b: [
          { table: [
            ["แบบ", "ตัวอย่าง", "ป้องกัน"],
            ["Target leakage", "ใช้คอลัมน์ วันที่ยกเลิกสมาชิก ทำนาย churn", "ถามทุก feature ว่ารู้ค่านี้ ณ เวลาทำนายไหม"],
            ["Train-test contamination", "fit scaler กับข้อมูลทั้งหมดก่อนแบ่ง", "ใช้ Pipeline"],
            ["Time leakage", "สุ่มแบ่งข้อมูลที่มีเวลา โมเดลเห็นอนาคต", "แบ่งตามเวลา"]
          ] },
          "สัญญาณเตือนคือ โมเดลแม่นเกินจริง เช่น AUC 0.99 ในปัญหาที่ยาก ให้สงสัย leakage ก่อนดีใจ"
        ] }
      ],
      pitfalls: [
        { t: "ไม่มี baseline", d: "ไม่รู้ว่าโมเดลดีจริงหรือแค่ทายคลาสหลัก เทียบกับ DummyClassifier และกฎง่าย ๆ เสมอ" },
        { t: "ใช้ test set เลือกโมเดล", d: "ผลบน test สูงเกินจริง ใช้ cross-validation เลือก แล้วแตะ test ครั้งเดียว" },
        { t: "ลืม scale ก่อน K-means หรือ logistic regression", d: "feature ที่หน่วยใหญ่อย่างยอดเงินครอบงำ ใส่ StandardScaler ใน Pipeline" },
        { t: "OneHotEncoder เจอหมวดใหม่แล้ว Error", d: "ตั้ง `handle_unknown='ignore'`" }
      ],
      lab: {
        intro: ["ข้อมูลในแบบฝึกนี้เตรียมไว้แล้ว `past` คือออเดอร์สำเร็จก่อน 1 ต.ค. 2025 `future` คือหลังจากนั้น โจทย์คือทำนายว่าลูกค้าที่ซื้อในอดีตจะไม่กลับมาซื้อในไตรมาสสุดท้าย (churn) ข้อมูลนี้เล็กมาก ใช้ฝึกขั้นตอน ไม่ใช่ดูความแม่น"],
        exercises: [
          { kind: "py", t: "สร้างตาราง feature และ label", q: "สร้าง `feat` หนึ่งแถวต่อลูกค้าจาก `past` มีคอลัมน์ orders (จำนวนออเดอร์), revenue (ยอดรวม), recency_days (จำนวนวันจากออเดอร์ล่าสุดถึง cut) และ churn = 1 ถ้าลูกค้าไม่มีออเดอร์ใน `future` เก็บจำนวนลูกค้าที่ churn ใน `answer`", setup: CHURN, starter: "feat = past.groupby('customer_id').agg(\n    orders=('id', 'count'),\n    revenue=('revenue', 'sum'),\n    last=('order_date', 'max'),\n)\n# recency_days และ churn\n\nanswer = \n", sol: "feat = past.groupby('customer_id').agg(orders=('id', 'count'), revenue=('revenue', 'sum'), last=('order_date', 'max'))\nfeat['recency_days'] = (cut - feat['last']).dt.days\nfeat['churn'] = (~feat.index.isin(future['customer_id'])).astype(int)\nanswer = int(feat['churn'].sum())", hint: "`feat['churn'] = (~feat.index.isin(future['customer_id'])).astype(int)`" },
          { kind: "py", t: "Baseline", q: "ถ้าทายคลาสที่พบมากที่สุดทุกครั้ง จะได้ accuracy เท่าไร ปัด 3 ตำแหน่ง เก็บใน `answer`", setup: FEAT, starter: "print(feat['churn'].value_counts())\n\nanswer = \n", sol: "rate = feat['churn'].mean()\nanswer = round(max(rate, 1 - rate), 3)" },
          { kind: "py", t: "หา feature ที่รั่ว", q: "ทีมเสนอ feature ด้านล่างสำหรับทำนายว่าลูกค้าจะเลิกใช้ใน 90 วันข้างหน้า เก็บรายชื่อ feature ที่เป็น leakage (รู้ค่าไม่ได้ ณ วันที่ทำนาย) เป็น list ใน `answer`", unordered: true, starter: "features = {\n    'orders_last_90d': 'จำนวนออเดอร์ใน 90 วันก่อนวันทำนาย',\n    'recency_days': 'วันจากออเดอร์ล่าสุดถึงวันทำนาย',\n    'refund_count_next_30d': 'จำนวนการคืนสินค้าใน 30 วันหลังวันทำนาย',\n    'is_cancelled_flag': 'ธงที่ระบบตั้งเมื่อลูกค้ากดยกเลิกสมาชิก (ตั้งหลังลูกค้า churn แล้ว)',\n    'segment': 'กลุ่มลูกค้าตอนสมัคร',\n    'support_tickets_last_30d': 'จำนวนเรื่องร้องเรียนใน 30 วันก่อนวันทำนาย',\n}\n\nanswer = []\n", sol: "answer = ['refund_count_next_30d', 'is_cancelled_flag']" },
          { kind: "py", t: "Pipeline แรก", q: "สร้าง Pipeline ที่ใช้ StandardScaler กับคอลัมน์ตัวเลข OneHotEncoder กับ region, segment แล้ว LogisticRegression แบ่ง train กับ test 70:30 แบบ stratify แล้วพิมพ์ accuracy เทียบกับ baseline ข้อนี้ฝึกอิสระ ไม่มีการตรวจ", setup: FEAT, pkgs: ["scikit-learn"], free: true, starter: "from sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nX = feat.drop(columns='churn')\ny = feat['churn']\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)\n\nnum = ['orders', 'revenue', 'channels', 'recency_days']\ncat = ['region', 'segment']\n# สร้าง pre และ model ตามบทเรียน แล้ว fit และ score\n" },
          { kind: "py", t: "จัดกลุ่มลูกค้าด้วย K-means", q: "จัดลูกค้าเป็น 3 กลุ่มจาก orders, revenue, recency_days (scale ก่อน) แล้วพิมพ์ค่าเฉลี่ยของแต่ละกลุ่ม ตั้งชื่อกลุ่มเองจากค่าเฉลี่ยที่เห็น ข้อนี้ฝึกอิสระ", setup: FEAT, pkgs: ["scikit-learn"], free: true, starter: "from sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\n\ncols = ['orders', 'revenue', 'recency_days']\nZ = StandardScaler().fit_transform(feat[cols])\nfeat['cluster'] = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(Z)\nprint(feat.groupby('cluster')[cols].mean().round(1))\nprint(feat['cluster'].value_counts())\n" },
          { kind: "py", t: "ตรวจงาน AI: เติมค่าว่างด้วยข้อมูลของ test", q: "สมมติ AI เติมค่าว่างของ train ด้วยค่าเฉลี่ยจากข้อมูลทั้งหมด ข้อมูลของ test จึงรั่วเข้าไปในการเทรน หาค่าที่ควรใช้เติมจริง เก็บใน `answer`", starter: "import numpy as np\ntrain = np.array([100, 120, np.nan, 110, 90])\ntest = np.array([400, np.nan, 380])\n\nanswer = np.nanmean(np.concatenate([train, test]))", sol: "import numpy as np\ntrain = np.array([100, 120, np.nan, 110, 90])\ntest = np.array([400, np.nan, 380])\nanswer = np.nanmean(train)", hint: "ทุกค่าที่ใช้เตรียมข้อมูลต้องคำนวณจาก train เท่านั้น แล้วนำค่าเดิมไปใช้กับ test" }
        ],
        mission: {
          t: "Churn model กับข้อมูลจริงขนาดใหญ่",
          steps: [
            "ดาวน์โหลด Telco Customer Churn จาก Kaggle เปิดใน Colab",
            "เขียนนิยามปัญหา 5 บรรทัด ว่าทำนายอะไร ใครใช้ ใช้ทำอะไร baseline คืออะไร",
            "สร้าง Pipeline ที่มี preprocessing ครบ เทียบ Logistic regression, Random forest และ HistGradientBoosting ด้วย 5-fold cross-validation",
            "เลือกโมเดล แล้ววัดบน test set ครั้งเดียว",
            "ให้ AI ตรวจโค้ดหา leakage และจุดที่ใช้ test set ผิด"
          ],
          done: ["มีนิยามปัญหาและ baseline", "ใช้ Pipeline ทุกโมเดล", "เลือกโมเดลจาก cross-validation ไม่ใช่ test", "สรุปผลให้ทีมการตลาดอ่านได้ใน 1 หน้า"]
        }
      },
      interview: [
        { q: "Data leakage คืออะไร ยกตัวอย่าง", a: "การที่โมเดลได้เห็นข้อมูลที่จะไม่มี ณ เวลาทำนายจริง เช่น ใช้คอลัมน์ที่ถูกบันทึกหลังลูกค้ายกเลิกแล้ว หรือ fit scaler กับข้อมูลทั้งหมดก่อนแบ่ง ผลคือความแม่นตอนทดสอบสูงเกินจริง" },
        { q: "ทำไม gradient boosting มักชนะกับข้อมูลตาราง", a: "สร้าง tree ทีละต้นแก้ความผิดพลาดของต้นก่อนหน้า จับความสัมพันธ์ไม่เป็นเส้นตรงและ interaction ได้เอง ทนต่อ feature ที่ไม่ได้ scale และค่าผิดปกติพอสมควร" },
        { q: "จะรู้ได้อย่างไรว่าโมเดลคุ้มที่จะใช้", a: "เทียบกับ baseline และกฎที่ใช้อยู่ ด้วยตัวชี้วัดที่สัมพันธ์กับธุรกิจ เช่น จำนวนลูกค้าที่รักษาไว้ได้ต่อคูปองที่ส่ง แล้วทดลองจริงแบบ A/B ถ้าเป็นไปได้" }
      ],
      quiz2: [
        { q: "ข้อมูลยอดขายรายวัน 3 ปี ควรแบ่ง train/test อย่างไร", c: ["สุ่ม 80:20", "เทรนด้วยช่วงต้น ทดสอบด้วยช่วงท้าย", "ใช้ทั้งหมดเป็น train", "แบ่งตามวันในสัปดาห์"], a: 1, e: "ต้องจำลองสถานการณ์จริงที่ใช้อดีตทำนายอนาคต" },
        { q: "AUC 0.99 ในปัญหาทำนาย churn ที่ทีมเคยได้แค่ 0.75 ควรทำอะไรก่อน", c: ["ฉลอง", "ตรวจ leakage", "เพิ่มข้อมูล", "ลด feature"], a: 1, e: "ผลดีเกินจริงในปัญหายากมักเกิดจาก feature ที่รั่วข้อมูลอนาคต" },
        { q: "handle_unknown='ignore' ใน OneHotEncoder ช่วยอะไร", c: ["เพิ่มความแม่น", "ไม่ Error เมื่อเจอหมวดที่ไม่เคยเห็นตอนเทรน", "ลบค่าว่าง", "ลดคอลัมน์"], a: 1, e: "ข้อมูลจริงมีหมวดใหม่ได้เสมอ เช่น จังหวัดที่ไม่เคยมีลูกค้ามาก่อน" }
      ]
    },

    ds3: {
      lessons: [
        { t: "Confusion matrix และตัวชี้วัดที่ตามมา", b: [
          { table: [
            ["", "ทำนายว่าใช่", "ทำนายว่าไม่ใช่"],
            ["จริงคือใช่", "TP ถูก", "FN พลาด"],
            ["จริงคือไม่ใช่", "FP แจ้งเตือนผิด", "TN ถูก"]
          ] },
          { table: [
            ["ตัวชี้วัด", "สูตร", "ตอบคำถาม"],
            ["Precision", "TP ÷ (TP + FP)", "ที่แจ้งว่าใช่ ถูกจริงกี่ส่วน"],
            ["Recall", "TP ÷ (TP + FN)", "ของจริงทั้งหมด จับได้กี่ส่วน"],
            ["F1", "ค่าเฉลี่ยฮาร์มอนิกของสองค่าบน", "สมดุลระหว่างสองค่า"],
            ["ROC AUC", "พื้นที่ใต้กราฟ TPR กับ FPR", "จัดอันดับได้ดีแค่ไหน ไม่ขึ้นกับ threshold"],
            ["PR AUC", "พื้นที่ใต้กราฟ Precision กับ Recall", "เหมาะกว่า ROC AUC เมื่อคลาสบวกน้อยมาก"]
          ] }
        ] },
        { t: "เลือก threshold จากต้นทุน ไม่ใช่ 0.5", b: [
          "โมเดลส่วนใหญ่ให้ความน่าจะเป็น การตัดที่ 0.5 เป็นแค่ค่าเริ่มต้น ในงานจริงให้ถามว่าการพลาดแต่ละแบบเสียเท่าไร",
          { code: "# ส่งคูปองให้คนที่โมเดลบอกว่าจะ churn: คูปองละ 50 บาท (FP เสียเปล่า)\n# ถ้าพลาดคนที่ churn จริง เสียกำไรในอนาคต 500 บาท (FN)\nimport numpy as np\ncost = {}\nfor t in np.arange(0.1, 0.91, 0.1):\n    pred = (prob >= t).astype(int)\n    fp = ((pred == 1) & (y == 0)).sum()\n    fn = ((pred == 0) & (y == 1)).sum()\n    cost[round(t, 1)] = fp * 50 + fn * 500\nbest = min(cost, key=cost.get)", lang: "python" },
          "เมื่อ FN แพงกว่า FP มาก threshold ที่ดีที่สุดจะต่ำลง โมเดลยอมแจ้งเตือนผิดมากขึ้นเพื่อจับให้ครบ"
        ] },
        { t: "Cross-validation และการปรับ hyperparameter", b: [
          { code: "from sklearn.model_selection import cross_val_score, StratifiedKFold, RandomizedSearchCV\ncv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\nscores = cross_val_score(model, X, y, cv=cv, scoring='roc_auc')\nprint(scores.mean(), scores.std())", lang: "python" },
          "รายงานทั้งค่าเฉลี่ยและส่วนเบี่ยงเบน ถ้า std สูง แปลว่าผลขึ้นกับว่าข้อมูลแบ่งอย่างไร ต้องระวังก่อนสรุปว่าโมเดลไหนดีกว่า",
          "การปรับ hyperparameter ใช้ RandomizedSearchCV ก่อน GridSearchCV เพราะสำรวจช่วงกว้างได้ในเวลาเท่ากัน และทำทั้งหมดภายใน cross-validation บน train เท่านั้น"
        ] },
        { t: "Feature engineering ที่มาจากความเข้าใจธุรกิจ", b: [
          { table: [
            ["กลุ่ม", "ตัวอย่าง feature", "ทำไมช่วย"],
            ["Recency", "วันจากการซื้อล่าสุด", "ตัวทำนาย churn ที่แรงที่สุดในหลายธุรกิจ"],
            ["Frequency", "ออเดอร์ใน 30, 90, 180 วัน", "จับการเปลี่ยนพฤติกรรม"],
            ["Monetary", "ยอดซื้อเฉลี่ย ยอดรวม", "ลูกค้ามูลค่าสูงพฤติกรรมต่างกัน"],
            ["แนวโน้ม", "ออเดอร์ 90 วันล่าสุด ÷ 90 วันก่อนหน้า", "จับลูกค้าที่กำลังห่างหาย"],
            ["ความหลากหลาย", "จำนวนหมวดหรือช่องทางที่ใช้", "ผูกพันมากขึ้นเมื่อใช้หลายอย่าง"]
          ] },
          "ทุก feature ต้องคำนวณจากข้อมูลก่อนวันตัด (cut-off) เท่านั้น เขียนฟังก์ชันสร้าง feature ที่รับวันตัดเป็นพารามิเตอร์ จะสร้างชุดข้อมูลหลายช่วงเวลาได้ง่าย"
        ] },
        { t: "อธิบายโมเดล", b: [
          "ผู้ใช้จะเชื่อโมเดลเมื่อเข้าใจว่าตัดสินจากอะไร มีสองระดับ",
          { list: [
            "**ทั้งโมเดล** ดูว่า feature ไหนสำคัญ ใช้ `permutation_importance` ของ scikit-learn ซึ่งเชื่อถือได้กว่า feature_importances_ ของ tree",
            "**รายคน** ดูว่าทำไมลูกค้าคนนี้ได้คะแนนเสี่ยงสูง ใช้ SHAP ซึ่งแบ่งคะแนนให้แต่ละ feature"
          ] },
          { note: "ความสำคัญของ feature ไม่ได้บอกเหตุผล recency สำคัญต่อการทำนาย churn ไม่ได้แปลว่าการทำให้ลูกค้าซื้อเร็วขึ้นจะลด churn" }
        ] }
      ],
      pitfalls: [
        { t: "รายงาน accuracy กับข้อมูลไม่สมดุล", d: "ตัวเลขดูดีแต่โมเดลไม่ได้จับอะไร รายงาน precision, recall และ PR AUC" },
        { t: "ใช้ threshold 0.5 โดยไม่คิด", d: "เลือกจากต้นทุนของ FP และ FN หรือจากจำนวนที่ทีมรับไปจัดการได้" },
        { t: "ปรับ hyperparameter บน test set", d: "ผลสุดท้ายสูงเกินจริง ทำทุกอย่างใน cross-validation บน train" },
        { t: "สร้าง feature จากทั้งช่วงเวลา", d: "รวมข้อมูลหลังวันตัดเข้าไป เกิด leakage กำหนดวันตัดให้ชัดในฟังก์ชัน" }
      ],
      lab: {
        intro: ["ข้อ 1–4 ใช้ผลทำนายของโมเดลสมมติ 20 รายการ `y_true` คือคำตอบจริง `prob` คือความน่าจะเป็นที่โมเดลให้"],
        exercises: [
          { kind: "py", t: "Confusion matrix ด้วยมือ", q: "ตัดที่ threshold 0.5 นับ TP, FP, FN, TN เก็บ `answer = (tp, fp, fn, tn)`", starter: SCORES + "\n\npred = [1 if p >= 0.5 else 0 for p in prob]\n\nanswer = \n", sol: SCORES + "\npred = [1 if p >= 0.5 else 0 for p in prob]\ntp = sum(1 for t, p in zip(y_true, pred) if t == 1 and p == 1)\nfp = sum(1 for t, p in zip(y_true, pred) if t == 0 and p == 1)\nfn = sum(1 for t, p in zip(y_true, pred) if t == 1 and p == 0)\ntn = sum(1 for t, p in zip(y_true, pred) if t == 0 and p == 0)\nanswer = (tp, fp, fn, tn)" },
          { kind: "py", t: "Precision, Recall, F1", q: "จาก threshold 0.5 คำนวณ precision, recall, F1 เก็บ `answer = (precision, recall, f1)`", starter: SCORES + "\n\n", sol: SCORES + "\npred = [1 if p >= 0.5 else 0 for p in prob]\ntp = sum(1 for t, p in zip(y_true, pred) if t == 1 and p == 1)\nfp = sum(1 for t, p in zip(y_true, pred) if t == 0 and p == 1)\nfn = sum(1 for t, p in zip(y_true, pred) if t == 1 and p == 0)\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nanswer = (precision, recall, f1)" },
          { kind: "py", t: "Threshold จากต้นทุน", q: "ลอง threshold 0.1, 0.2, ..., 0.9 ต้นทุน FP = 50 บาท FN = 500 บาท หา threshold ที่ต้นทุนรวมต่ำสุด (ถ้าเท่ากันให้เลือกค่าน้อยสุด) เก็บใน `answer` ปัดทศนิยม 1 ตำแหน่ง", starter: SCORES + "\nimport numpy as np\ny = np.array(y_true)\nprob = np.array(prob)\n\n", sol: SCORES + "\nimport numpy as np\ny = np.array(y_true)\nprob = np.array(prob)\ncost = {}\nfor t in [round(0.1 * k, 1) for k in range(1, 10)]:\n    pred = (prob >= t).astype(int)\n    fp = int(((pred == 1) & (y == 0)).sum())\n    fn = int(((pred == 0) & (y == 1)).sum())\n    cost[t] = fp * 50 + fn * 500\nanswer = min(cost, key=lambda k: (cost[k], k))", hint: "ใช้ `[round(0.1 * k, 1) for k in range(1, 10)]` เพื่อเลี่ยงทศนิยมเพี้ยน" },
          { kind: "py", t: "ROC AUC", q: "คำนวณ ROC AUC ด้วย `sklearn.metrics.roc_auc_score` ปัด 3 ตำแหน่ง เก็บใน `answer`", pkgs: ["scikit-learn"], starter: SCORES + "\nfrom sklearn.metrics import roc_auc_score\n\nanswer = \n", sol: SCORES + "\nfrom sklearn.metrics import roc_auc_score\nanswer = round(roc_auc_score(y_true, prob), 3)" },
          { kind: "py", t: "Cross-validation กับข้อมูล churn", q: "รัน 5-fold cross-validation ของ Pipeline จากโมดูลก่อน ด้วย scoring='roc_auc' พิมพ์ค่าเฉลี่ยและ std สังเกตว่า std สูงแค่ไหนเมื่อข้อมูลน้อย ข้อนี้ฝึกอิสระ", setup: FEAT, pkgs: ["scikit-learn"], free: true, starter: "from sklearn.model_selection import cross_val_score, StratifiedKFold\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nX, y = feat.drop(columns='churn'), feat['churn']\npre = ColumnTransformer([('num', StandardScaler(), ['orders', 'revenue', 'channels', 'recency_days']), ('cat', OneHotEncoder(handle_unknown='ignore'), ['region', 'segment'])])\nmodel = Pipeline([('pre', pre), ('clf', LogisticRegression(max_iter=1000))])\ncv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\nscores = cross_val_score(model, X, y, cv=cv, scoring='roc_auc')\nprint(scores.round(3), scores.mean().round(3), scores.std().round(3))\n" },
          { kind: "py", t: "ตรวจงาน AI: แม่น 92% แต่ใช้ไม่ได้", q: "สมมติ AI สรุปว่าโมเดล churn แม่น 92% จึงพร้อมใช้ คำนวณทั้ง accuracy และ recall ของกลุ่มที่เลิกใช้ (1) เก็บ `answer = (accuracy, recall)` แล้วดูว่าโมเดลจับลูกค้าที่จะเลิกใช้ได้กี่คน", starter: "y_true = [0] * 92 + [1] * 8\ny_pred = [0] * 100\n\naccuracy = sum(t == p for t, p in zip(y_true, y_pred)) / len(y_true)\nanswer = accuracy", sol: "y_true = [0] * 92 + [1] * 8\ny_pred = [0] * 100\naccuracy = sum(t == p for t, p in zip(y_true, y_pred)) / len(y_true)\ntp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))\nrecall = tp / sum(y_true)\nanswer = (accuracy, recall)", hint: "recall = จำนวน churn ที่ทายถูก ÷ จำนวน churn ทั้งหมด" }
        ],
        mission: {
          t: "ปรับโมเดล Churn ให้พร้อมใช้งาน",
          steps: [
            "ต่อจากภารกิจโมดูลก่อน เพิ่ม feature แนวโน้มและความหลากหลายอย่างน้อย 4 ตัว",
            "เทียบ PR AUC ก่อนและหลังเพิ่ม feature ด้วย cross-validation",
            "สมมติต้นทุน FP และ FN จากธุรกิจ แล้วเลือก threshold",
            "คำนวณ permutation importance และใช้ SHAP อธิบายลูกค้า 3 ราย",
            "สรุปเป็นข้อความถึงทีมการตลาด ว่าควรส่งคูปองให้ใคร กี่คน คาดว่าคุ้มเท่าไร"
          ],
          done: ["มีตารางเทียบผลก่อนและหลัง", "threshold มาจากต้นทุน ไม่ใช่ 0.5", "อธิบายรายบุคคลได้อย่างน้อย 3 ราย"]
        }
      },
      interview: [
        { q: "Precision กับ Recall เลือกอะไรสำคัญกว่า", a: "ขึ้นกับต้นทุนของความผิดพลาด ตรวจคัดกรองโรคเน้น recall เพราะพลาดคนป่วยแพง กรองอีเมลสแปมเน้น precision เพราะทิ้งอีเมลสำคัญแพง" },
        { q: "ROC AUC กับ PR AUC ใช้ต่างกันอย่างไร", a: "ROC AUC อาจดูดีเกินจริงเมื่อคลาสลบเยอะมาก PR AUC สะท้อนประสิทธิภาพในคลาสบวกที่หายากได้ตรงกว่า" }
      ],
      quiz2: [
        { q: "FN แพงกว่า FP 10 เท่า threshold ที่เหมาะมักเป็นอย่างไร", c: ["สูงกว่า 0.5", "ต่ำกว่า 0.5", "เท่ากับ 0.5", "ไม่เกี่ยว"], a: 1, e: "ลด threshold เพื่อจับเคสบวกให้มากขึ้น ยอมแจ้งเตือนผิดเพิ่ม" },
        { q: "cross-validation ได้ค่า AUC 0.81 ± 0.12 แปลว่า", c: ["โมเดลดีมาก", "ผลแกว่งมากตามการแบ่งข้อมูล ยังสรุปไม่ได้ชัด", "ต้องใช้ test set", "AUC ผิด"], a: 1, e: "ส่วนเบี่ยงเบนสูงบอกว่าผลไม่เสถียร มักเกิดจากข้อมูลน้อย" },
        { q: "permutation importance วัดอะไร", c: ["ความสัมพันธ์เชิงเหตุผล", "ผลงานของโมเดลลดลงเท่าไรเมื่อสลับค่า feature นั้นแบบสุ่ม", "จำนวนครั้งที่ใช้ feature", "ค่า correlation"], a: 1, e: "ยิ่งลดมาก feature นั้นยิ่งสำคัญต่อการทำนาย แต่ไม่ได้บอกเหตุผล" }
      ]
    },

    ds4: {
      lessons: [
        { t: "Neuron หนึ่งตัวทำอะไร", b: [
          "Neuron รับ input หลายค่า ทำ dot product กับน้ำหนัก บวก bias แล้วส่งผ่าน activation function ที่ทำให้ไม่เป็นเส้นตรง ถ้าไม่มี activation การต่อหลายชั้นก็ยังเท่ากับเส้นตรงชั้นเดียว",
          { code: "import numpy as np\ndef sigmoid(z): return 1 / (1 + np.exp(-z))\ndef relu(z):    return np.maximum(0, z)\n\nx = np.array([0.5, -1.2, 3.0])\nW1 = np.array([[0.2, -0.4, 0.1], [0.7, 0.3, -0.5]])   # ชั้นซ่อน 2 neuron\nb1 = np.array([0.1, -0.2])\nh = relu(W1 @ x + b1)\nW2 = np.array([0.6, -0.9]); b2 = 0.05\ny = sigmoid(W2 @ h + b2)                              # ความน่าจะเป็น", lang: "python" }
        ] },
        { t: "Loss และ Backpropagation", b: [
          { table: [
            ["งาน", "ชั้นสุดท้าย", "Loss"],
            ["Regression", "ไม่มี activation", "MSE"],
            ["จำแนก 2 คลาส", "sigmoid", "Binary cross-entropy"],
            ["จำแนกหลายคลาส", "softmax", "Cross-entropy"]
          ] },
          "Backpropagation คือการใช้ chain rule คำนวณว่าน้ำหนักแต่ละตัวทำให้ loss เปลี่ยนเท่าไร ไล่จากชั้นท้ายกลับไปชั้นแรก PyTorch ทำส่วนนี้ให้อัตโนมัติด้วย autograd สิ่งที่คุณต้องเข้าใจคือมันคือ Gradient descent แบบเดียวกับโมดูลคณิต แค่มีน้ำหนักเป็นล้านตัว"
        ] },
        { t: "Training loop ของ PyTorch", b: [
          { code: "import torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(20, 64), nn.ReLU(), nn.Dropout(0.2), nn.Linear(64, 2))\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nloss_fn = nn.CrossEntropyLoss()\n\nfor epoch in range(20):\n    model.train()\n    for xb, yb in train_loader:\n        opt.zero_grad()            # ล้าง gradient ของรอบก่อน\n        loss = loss_fn(model(xb), yb)\n        loss.backward()            # backprop คำนวณ gradient\n        opt.step()                 # อัปเดตน้ำหนัก\n    model.eval()\n    with torch.no_grad():          # วัดผลโดยไม่เก็บ gradient\n        val_loss = sum(loss_fn(model(xb), yb).item() for xb, yb in val_loader)", lang: "python" },
          "ลืม `zero_grad()` gradient จะสะสมข้ามรอบ ลืม `model.eval()` Dropout จะยังทำงานตอนวัดผล ทั้งสองอย่างเป็นบั๊กที่พบบ่อยที่สุด"
        ] },
        { t: "Overfitting และวิธีรับมือ", b: [
          { table: [
            ["อาการ", "แปลว่า", "ลองทำ"],
            ["train loss ลด val loss เพิ่ม", "Overfitting", "Early stopping, Dropout, Weight decay, เพิ่มข้อมูล, Data augmentation"],
            ["ทั้งคู่สูงและไม่ลด", "Underfitting", "โมเดลใหญ่ขึ้น เทรนนานขึ้น ตรวจ learning rate"],
            ["loss แกว่งแรง", "learning rate สูงเกิน", "ลด learning rate"]
          ] }
        ] },
        { t: "ปี 2026 เริ่มจากโมเดลที่เทรนมาแล้ว", b: [
          "แทบไม่มีใครเทรนโมเดลภาพหรือข้อความจากศูนย์ในงานทั่วไปแล้ว ลำดับที่คุ้มที่สุดคือ",
          { steps: [
            "ลองใช้โมเดลพื้นฐาน (foundation model) ผ่าน API หรือโมเดลเปิดก่อน ด้วย Prompt หรือ few-shot",
            "ถ้าไม่พอ ใช้ embedding จากโมเดลที่เทรนแล้ว แล้วต่อด้วยโมเดลง่าย ๆ อย่าง logistic regression",
            "ถ้ายังไม่พอ fine-tune ด้วย transfer learning หรือเทคนิคประหยัดอย่าง LoRA",
            "เทรนจากศูนย์เฉพาะเมื่อมีข้อมูลมหาศาลและปัญหาเฉพาะทางมาก"
          ] },
          { code: "# Transfer learning ภาพด้วย torchvision\nfrom torchvision import models\nm = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)\nfor p in m.parameters():\n    p.requires_grad = False                 # แช่แข็งชั้นเดิม\nm.fc = nn.Linear(m.fc.in_features, 5)       # หัวใหม่สำหรับ 5 คลาสของเรา", lang: "python" }
        ] }
      ],
      pitfalls: [
        { t: "ลืม model.eval() ตอนวัดผล", d: "Dropout และ BatchNorm ทำงานแบบตอนเทรน ผลวัดเพี้ยน" },
        { t: "ใส่ softmax ก่อน CrossEntropyLoss", d: "PyTorch รวม softmax ไว้ใน loss แล้ว ส่ง logits ดิบเข้าไป" },
        { t: "เทรนจากศูนย์กับข้อมูลน้อย", d: "overfit ทันที ใช้ transfer learning" },
        { t: "เทรนบน CPU นานเกินจำเป็น", d: "ใช้ GPU ฟรีของ Colab หรือ Kaggle Notebooks" }
      ],
      lab: {
        intro: ["Pyodide ในเบราว์เซอร์ไม่มี PyTorch แบบฝึกจึงใช้ numpy สร้างส่วนประกอบของ Neural network ทีละชิ้น ซึ่งช่วยให้เข้าใจสิ่งที่ PyTorch ทำเบื้องหลัง"],
        exercises: [
          { kind: "py", t: "Forward pass", q: "คำนวณผลของ network สองชั้นตามโค้ดในบทเรียน (ReLU แล้ว sigmoid) ด้วยค่าที่ให้ เก็บ `y` ใน `answer`", starter: "import numpy as np\nx = np.array([0.5, -1.2, 3.0])\nW1 = np.array([[0.2, -0.4, 0.1], [0.7, 0.3, -0.5]])\nb1 = np.array([0.1, -0.2])\nW2 = np.array([0.6, -0.9])\nb2 = 0.05\n\n", sol: "import numpy as np\nx = np.array([0.5, -1.2, 3.0])\nW1 = np.array([[0.2, -0.4, 0.1], [0.7, 0.3, -0.5]])\nb1 = np.array([0.1, -0.2])\nW2 = np.array([0.6, -0.9])\nb2 = 0.05\nh = np.maximum(0, W1 @ x + b1)\nanswer = float(1 / (1 + np.exp(-(W2 @ h + b2))))" },
          { kind: "py", t: "Softmax", q: "เขียน softmax ของ logits `[2.0, 1.0, 0.1]` แบบกันตัวเลขล้น (ลบค่ามากสุดก่อน exp) เก็บ array ใน `answer`", starter: "import numpy as np\nz = np.array([2.0, 1.0, 0.1])\n\nanswer = \n", sol: "import numpy as np\nz = np.array([2.0, 1.0, 0.1])\ne = np.exp(z - z.max())\nanswer = e / e.sum()" },
          { kind: "py", t: "Cross-entropy loss", q: "คลาสที่ถูกคือ index 0 ความน่าจะเป็นจาก softmax ข้อก่อน คำนวณ cross-entropy = −log(p ของคลาสที่ถูก) เก็บใน `answer`", starter: "import numpy as np\nz = np.array([2.0, 1.0, 0.1])\ne = np.exp(z - z.max())\np = e / e.sum()\n\nanswer = \n", sol: "import numpy as np\nz = np.array([2.0, 1.0, 0.1])\ne = np.exp(z - z.max())\np = e / e.sum()\nanswer = float(-np.log(p[0]))" },
          { kind: "py", t: "เทรน neuron เดียวให้เรียนประตู AND", q: "เทรน logistic neuron ด้วย Gradient descent บนข้อมูล AND (4 แถว) น้ำหนักเริ่มเป็นศูนย์ learning rate 0.5 รัน 2,000 รอบ แล้วเก็บผลทำนายที่ปัดเป็น 0/1 เป็น list ใน `answer`", starter: "import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\ny = np.array([0, 0, 0, 1], dtype=float)\nw = np.zeros(2); b = 0.0; lr = 0.5\n\nfor step in range(2000):\n    p = 1 / (1 + np.exp(-(X @ w + b)))\n    # gradient ของ binary cross-entropy: (p - y)\n\n", sol: "import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\ny = np.array([0, 0, 0, 1], dtype=float)\nw = np.zeros(2); b = 0.0; lr = 0.5\nfor step in range(2000):\n    p = 1 / (1 + np.exp(-(X @ w + b)))\n    g = p - y\n    w -= lr * X.T @ g / len(y)\n    b -= lr * g.mean()\np = 1 / (1 + np.exp(-(X @ w + b)))\nanswer = [int(v >= 0.5) for v in p]", hint: "`w -= lr * X.T @ (p - y) / len(y)` และ `b -= lr * (p - y).mean()`" }
        ],
        mission: {
          t: "จำแนกภาพอาหารไทยด้วย transfer learning",
          steps: [
            "เปิด Kaggle Notebook หรือ Colab เปิด GPU",
            "เก็บภาพอาหารไทย 3–5 ประเภท ประเภทละ 60 ภาพขึ้นไป แบ่งเป็น train, val และ test",
            "ใช้ resnet18 หรือ efficientnet แบบมี weights แช่แข็งชั้นเดิม เปลี่ยนชั้นสุดท้าย เทรน 5–10 epoch",
            "พล็อต train loss กับ val loss ดูว่า overfit ไหม แล้วลองปลดแช่แข็งชั้นท้าย ๆ",
            "ทำเดโมด้วย Gradio หรือ Streamlit แล้วให้เพื่อนลองอัปโหลดภาพ"
          ],
          done: ["มีกราฟ loss ทั้งสองชุด", "accuracy บน test set รายงานครั้งเดียว", "มีเดโมที่คนอื่นลองได้"]
        }
      },
      interview: [
        { q: "ทำไมต้องมี activation function", a: "ถ้าไม่มี การต่อหลายชั้นเท่ากับการคูณ matrix ต่อกัน ซึ่งยุบเหลือเส้นตรงชั้นเดียว activation ทำให้ network เรียนความสัมพันธ์ที่ไม่เป็นเส้นตรงได้" },
        { q: "มีภาพ 500 ภาพ จะสร้างตัวจำแนกอย่างไร", a: "ใช้ transfer learning จากโมเดลที่เทรนกับภาพจำนวนมาก แช่แข็งส่วนใหญ่ เทรนหัวใหม่ ใช้ augmentation และ early stopping หรือลองใช้ embedding กับโมเดลง่ายก่อน" }
      ],
      quiz2: [
        { q: "ใน PyTorch ถ้าลืม opt.zero_grad() จะเกิดอะไร", c: ["ไม่มีผล", "gradient สะสมข้ามรอบ การอัปเดตเพี้ยน", "เทรนเร็วขึ้น", "Error ทันที"], a: 1, e: "PyTorch บวก gradient เข้าไปเรื่อย ๆ จนกว่าจะล้าง" },
        { q: "ควรส่งอะไรเข้า nn.CrossEntropyLoss", c: ["ผลหลัง softmax", "logits ดิบ", "ผลหลัง sigmoid", "label แบบ one-hot เท่านั้น"], a: 1, e: "loss นี้รวม log-softmax ไว้แล้ว ใส่ softmax ซ้ำทำให้ผลผิด" },
        { q: "งานจำแนกข้อความภาษาไทยในบริษัท ปี 2026 ควรเริ่มจากอะไร", c: ["เทรน Transformer จากศูนย์", "ลองโมเดลที่มีอยู่ด้วย Prompt หรือ embedding ก่อน", "เขียน RNN เอง", "ใช้ K-means"], a: 1, e: "เริ่มจากทางที่ถูกและเร็วที่สุด แล้วค่อยลงทุนเพิ่มเมื่อวัดได้ว่าไม่พอ" }
      ]
    },

    ds5: {
      lessons: [
        { t: "LLM ทำงานอย่างไรในระดับที่ต้องรู้", b: [
          "LLM แบ่งข้อความเป็น token แล้วทำนาย token ถัดไปทีละตัว ข้อความภาษาไทยมักใช้ token มากกว่าภาษาอังกฤษในความยาวเท่ากัน ค่าใช้จ่ายและความเร็วจึงต่างกัน",
          { table: [
            ["แนวคิด", "ความหมายในงานจริง"],
            ["Context window", "ปริมาณข้อความที่ส่งเข้าไปได้ในครั้งเดียว รวมคำสั่ง เอกสาร และประวัติสนทนา"],
            ["Temperature", "ความสุ่มของคำตอบ โมเดลรุ่นใหม่บางตัวไม่ให้ตั้งค่านี้แล้ว เช่น Claude Haiku 5.5 [คู่มือย้ายรุ่น](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide)ให้ตัดออกและคุมด้วย Prompt แทน"],
            ["System prompt", "คำสั่งระดับระบบที่กำหนดบทบาท กติกา และรูปแบบคำตอบ"],
            ["Structured output", "บังคับให้ตอบเป็น JSON ตาม schema เพื่อเอาไปใช้ต่อในโค้ด"],
            ["Tool use", "ให้โมเดลเรียกฟังก์ชัน เช่น รัน SQL หรือค้นเอกสาร แล้วนำผลมาตอบ"]
          ] }
        ] },
        { t: "Embedding และการค้นหาตามความหมาย", b: [
          "Embedding แปลงข้อความเป็น vector ข้อความที่ความหมายใกล้กันจะได้ vector ที่ชี้ไปทางเดียวกัน วัดด้วย cosine similarity",
          { code: "import numpy as np\ndef cosine(a, b):\n    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\n# 1 = ทิศเดียวกัน, 0 = ไม่เกี่ยวกัน", lang: "python" },
          "ภาษาไทยไม่มีช่องว่างระหว่างคำ วิธีค้นแบบคำต่อคำจึงใช้ได้ไม่ดี ถ้าไม่ใช้ embedding ให้ใช้ character n-gram หรือตัดคำด้วย PyThaiNLP ก่อน แต่ในระบบจริง embedding model ที่รองรับหลายภาษาให้ผลดีกว่ามาก"
        ] },
        { t: "RAG ให้ LLM ตอบจากเอกสารของคุณ", b: [
          { steps: [
            "**แบ่งเอกสาร (chunk)** เป็นช่วงละ 300–800 token มีส่วนซ้อนกันเล็กน้อยเพื่อไม่ตัดกลางความหมาย",
            "**สร้าง embedding** ของทุก chunk เก็บใน vector store เช่น pgvector, DuckDB หรือบริการ cloud",
            "**ค้นหา** chunk ที่ใกล้คำถามที่สุด 3–8 ชิ้น หลายระบบผสมการค้นด้วยคำ (BM25) กับ embedding",
            "**ส่งให้ LLM** พร้อมคำสั่งให้ตอบจากเอกสารที่แนบเท่านั้น และอ้างแหล่ง",
            "**ประเมิน** ว่าค้นเจอ chunk ที่ถูกไหม และคำตอบตรงกับเอกสารไหม แยกสองส่วนนี้"
          ] },
          { note: "เมื่อเอกสารไม่ยาว (ไม่กี่สิบหน้า) และ context window ใหญ่พอ การใส่เอกสารทั้งหมดลงไปตรง ๆ อาจง่ายและแม่นกว่าการทำ RAG ลองวิธีง่ายก่อนเสมอ" }
        ] },
        { t: "Agent, Tool use และ MCP", b: [
          "Agent คือ LLM ที่วางแผนเองว่าจะเรียกเครื่องมืออะไรตามลำดับไหน เช่น อ่านคำถาม เขียน SQL รัน ดูผล แล้วสรุป Model Context Protocol (MCP) เป็นมาตรฐานเปิดสำหรับต่อเครื่องมือเหล่านี้ ปลายปี 2025 Anthropic มอบ MCP ให้ Agentic AI Foundation ภายใต้ Linux Foundation ดูแล และเครื่องมือข้อมูลหลายตัวเปิด MCP server ให้ใช้แล้ว",
          { list: [
            "ให้สิทธิ์เท่าที่จำเป็น ฐานข้อมูลให้ใช้บัญชีอ่านอย่างเดียว",
            "ระวัง prompt injection เพราะเอกสารหรือหน้าเว็บที่ agent อ่านอาจมีคำสั่งแฝง อย่าให้ agent ทำสิ่งที่ย้อนกลับไม่ได้โดยไม่มีคนยืนยัน",
            "เก็บ log ทุกครั้งที่ agent เรียกเครื่องมือ เพื่อตรวจย้อนหลัง",
            "Agent ที่ตอบคำถามเรื่อง metric ควรอ่านจาก semantic layer ไม่ใช่เดา SQL จากตารางดิบ"
          ] }
        ] },
        { t: "ประเมินผล LLM ให้เป็นระบบ (Evals)", b: [
          "การลองถามสองสามคำถามแล้วรู้สึกว่าดี ไม่ใช่การประเมิน แนวปฏิบัติที่ทีมส่วนใหญ่ใช้ในปี 2026 คือ",
          { steps: [
            "**Error analysis ก่อน** อ่านผลจริง 50–100 รายการ จดว่าพลาดแบบไหน แล้วนับว่าแบบไหนเกิดบ่อย",
            "**ชุดทดสอบคงที่** รวมกรณีปกติ กรณีขอบ และกรณีที่ควรปฏิเสธ ใช้เทียบทุกครั้งที่เปลี่ยน Prompt หรือโมเดล",
            "**ตรวจด้วยโค้ดก่อน** JSON ถูก schema ไหม มีการอ้างแหล่งไหม ความยาวเกินไหม",
            "**LLM-as-judge สำหรับเรื่องที่โค้ดตรวจไม่ได้** เช่น คำตอบตรงกับเอกสารไหม แต่ต้องวัดว่า judge เห็นตรงกับคนแค่ไหนก่อนใช้",
            "**รันใน CI** ทุกครั้งที่แก้ Prompt และสุ่มตัวอย่างจากการใช้งานจริงมาตรวจต่อเนื่อง"
          ] },
          { h: "เรียก API ให้ได้ JSON ตาม schema" },
          { code: "import anthropic\nfrom pydantic import BaseModel\n\nclass Reply(BaseModel):\n    answer: str\n    source: str\n\nclient = anthropic.Anthropic()                 # อ่าน ANTHROPIC_API_KEY จาก environment\nmsg = client.messages.parse(\n    model=\"claude-haiku-5-5\",\n    max_tokens=2000,\n    system=\"ตอบจากเอกสารที่ให้เท่านั้น ถ้าไม่มีคำตอบ ให้ answer เป็น ไม่พบ และ source เป็นค่าว่าง\",\n    messages=[{\"role\": \"user\", \"content\": f\"เอกสาร:\\n{context}\\n\\nคำถาม: {question}\"}],\n    output_format=Reply,                       # SDK แปลงเป็น output_config.format ให้\n)\nresult = msg.parsed_output                     # ได้ Reply(answer=..., source=...)", lang: "python" },
          "การสั่งใน Prompt ว่าให้ตอบเป็น JSON ยังพลาดได้ ใช้ [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) ให้ API บังคับ schema แทน แต่ schema คุมแค่รูปแบบ ไม่ได้รับประกันว่าเนื้อหาถูก ยังต้องตรวจว่า `source` มีอยู่จริงและคำตอบตรงกับเอกสาร ถ้าใช้ผู้ให้บริการที่ไม่มีฟีเจอร์นี้ ให้ตรวจ JSON ด้วยโค้ดแบบในแบบฝึกข้อ 4"
        ] }
      ],
      pitfalls: [
        { t: "ส่งข้อมูลส่วนบุคคลเข้า API โดยไม่ตรวจนโยบาย", d: "เสี่ยงผิด PDPA และนโยบายบริษัท ตัดหรือแทนข้อมูลระบุตัวตนก่อนส่ง รวมถึงใน log และ vector store เพราะ[แนวทาง สคส. ปี 2569](https://www.pdpc.or.th/28888/) ระบุว่า embedding ก็อาจเป็นข้อมูลส่วนบุคคลได้" },
        { t: "ประเมินด้วยความรู้สึก", d: "ปรับ Prompt แล้วกรณีอื่นแย่ลงโดยไม่รู้ สร้างชุดทดสอบคงที่และรันทุกครั้ง" },
        { t: "เชื่อ LLM-as-judge ทันที", d: "judge มีอคติ เช่น ชอบคำตอบยาว ให้คนตรวจชุดหนึ่งก่อนแล้ววัดความตรงกัน" },
        { t: "ทำ RAG ทั้งที่เอกสารสั้น", d: "เพิ่มความซับซ้อนโดยไม่จำเป็น ลองใส่ทั้งเอกสารก่อน" },
        { t: "ให้ agent เขียนข้อมูลได้โดยไม่มีคนยืนยัน", d: "ความผิดพลาดหรือ prompt injection ทำความเสียหายจริง จำกัดสิทธิ์และให้คนกดยืนยัน" }
      ],
      lab: {
        exercises: [
          { kind: "py", t: "Cosine similarity", q: "คำนวณ cosine similarity ระหว่าง `a` กับ `b` และ `a` กับ `c` เก็บ `answer = (sim_ab, sim_ac)` ดูว่าคู่ไหนใกล้กว่า", starter: "import numpy as np\na = np.array([0.2, 0.8, 0.1, 0.5])\nb = np.array([0.25, 0.7, 0.0, 0.6])\nc = np.array([0.9, -0.1, 0.4, 0.0])\n\n", sol: "import numpy as np\na = np.array([0.2, 0.8, 0.1, 0.5])\nb = np.array([0.25, 0.7, 0.0, 0.6])\nc = np.array([0.9, -0.1, 0.4, 0.0])\ncos = lambda x, y: float(x @ y / (np.linalg.norm(x) * np.linalg.norm(y)))\nanswer = (cos(a, b), cos(a, c))" },
          { kind: "py", t: "ค้นหาเอกสารภาษาไทยด้วย character n-gram", q: "ใช้ TfidfVectorizer แบบ `analyzer='char_wb', ngram_range=(2, 3)` แปลง FAQ ทั้ง 5 ข้อ แล้วหาว่าคำถาม `query` ใกล้ FAQ ข้อไหนที่สุด เก็บ index (0–4) ใน `answer`", pkgs: ["scikit-learn"], starter: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nfaq = [\n    'สั่งซื้อแล้วจัดส่งกี่วัน กรุงเทพฯ 1-2 วัน ต่างจังหวัด 2-4 วัน',\n    'เปลี่ยนหรือคืนสินค้าได้ภายใน 7 วัน สินค้าต้องยังไม่เปิดใช้',\n    'ชำระเงินผ่านพร้อมเพย์ บัตรเครดิต หรือเก็บเงินปลายทาง',\n    'เมล็ดกาแฟคั่วสดทุกสัปดาห์ เก็บในที่แห้ง พ้นแสงแดด',\n    'ออกใบกำกับภาษีเต็มรูปได้ แจ้งชื่อบริษัทและเลขผู้เสียภาษีตอนสั่งซื้อ',\n]\nquery = 'อยากได้ใบกำกับภาษีในนามบริษัท'\n\n", sol: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nfaq = [\n    'สั่งซื้อแล้วจัดส่งกี่วัน กรุงเทพฯ 1-2 วัน ต่างจังหวัด 2-4 วัน',\n    'เปลี่ยนหรือคืนสินค้าได้ภายใน 7 วัน สินค้าต้องยังไม่เปิดใช้',\n    'ชำระเงินผ่านพร้อมเพย์ บัตรเครดิต หรือเก็บเงินปลายทาง',\n    'เมล็ดกาแฟคั่วสดทุกสัปดาห์ เก็บในที่แห้ง พ้นแสงแดด',\n    'ออกใบกำกับภาษีเต็มรูปได้ แจ้งชื่อบริษัทและเลขผู้เสียภาษีตอนสั่งซื้อ',\n]\nquery = 'อยากได้ใบกำกับภาษีในนามบริษัท'\nvec = TfidfVectorizer(analyzer='char_wb', ngram_range=(2, 3)).fit(faq)\nsims = cosine_similarity(vec.transform([query]), vec.transform(faq))[0]\nanswer = int(sims.argmax())" },
          { kind: "py", t: "แบ่งเอกสารเป็น chunk", q: "เขียนฟังก์ชันแบ่งข้อความยาว `text` เป็นช่วงละ 200 ตัวอักษร ซ้อนกัน 50 ตัวอักษร (ช่วงถัดไปเริ่มที่ตำแหน่ง +150) ช่วงสุดท้ายอาจสั้นกว่า หยุดเมื่อช่วงล่าสุดครอบถึงตัวอักษรสุดท้ายแล้ว เก็บจำนวน chunk ใน `answer`", starter: "text = 'ก' * 1000\n\ndef chunk(text, size=200, overlap=50):\n    out = []\n    # เติมโค้ด\n    return out\n\nanswer = len(chunk(text))\n", sol: "text = 'ก' * 1000\ndef chunk(text, size=200, overlap=50):\n    out, start = [], 0\n    while True:\n        out.append(text[start:start + size])\n        if start + size >= len(text):\n            break\n        start += size - overlap\n    return out\nanswer = len(chunk(text))", hint: "เริ่ม start = 0 วนเพิ่ม start ทีละ size − overlap หยุดเมื่อ start + size ≥ len(text)" },
          { kind: "py", t: "ตรวจ JSON ที่ LLM ตอบ", q: "LLM ตอบมา 5 รายการ บางรายการไม่ใช่ JSON หรือขาด key `answer` หรือ `source` เก็บ list ของ index ที่ใช้ไม่ได้ใน `answer`", starter: "import json\noutputs = [\n    '{\"answer\": \"ส่ง 1-2 วัน\", \"source\": \"faq-0\"}',\n    'ตอบ: ส่ง 2-4 วัน',\n    '{\"answer\": \"คืนได้ 7 วัน\"}',\n    '{\"answer\": \"ไม่พบ\", \"source\": \"\"}',\n    '{\"answer\": \"พร้อมเพย์\", \"source\": \"faq-2\"',\n]\n\nanswer = []\n", sol: "import json\noutputs = [\n    '{\"answer\": \"ส่ง 1-2 วัน\", \"source\": \"faq-0\"}',\n    'ตอบ: ส่ง 2-4 วัน',\n    '{\"answer\": \"คืนได้ 7 วัน\"}',\n    '{\"answer\": \"ไม่พบ\", \"source\": \"\"}',\n    '{\"answer\": \"พร้อมเพย์\", \"source\": \"faq-2\"',\n]\nanswer = []\nfor i, o in enumerate(outputs):\n    try:\n        d = json.loads(o)\n        if not {'answer', 'source'} <= d.keys():\n            answer.append(i)\n    except json.JSONDecodeError:\n        answer.append(i)", hint: "ห่อ `json.loads` ด้วย try/except แล้วเช็กว่ามีทั้งสอง key" },
          { kind: "py", t: "Judge เห็นตรงกับคนแค่ไหน", q: "คนกับ LLM-as-judge ตัดสินคำตอบ 12 รายการ (1 = ผ่าน) คำนวณ TPR (judge บอกผ่าน เมื่อคนบอกผ่าน) และ TNR (judge บอกไม่ผ่าน เมื่อคนบอกไม่ผ่าน) เก็บ `answer = (tpr, tnr)`", starter: "human = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1]\njudge = [1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1]\n\n", sol: "human = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1]\njudge = [1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1]\ntp = sum(h == 1 and j == 1 for h, j in zip(human, judge))\ntn = sum(h == 0 and j == 0 for h, j in zip(human, judge))\nanswer = (tp / human.count(1), tn / human.count(0))" }
        ],
        mission: {
          t: "ผู้ช่วยตอบคำถามจากเอกสารไทย พร้อมชุดทดสอบ",
          steps: [
            "เลือกเอกสารสาธารณะ เช่น คู่มือสวัสดิการ ประกาศรัฐ หรือ FAQ ของบริการที่คุณใช้",
            "สมัคร API ของ Claude หรือผู้ให้บริการที่ถนัด ตั้งค่า API key ใน environment variable ห้ามใส่ในโค้ด",
            "ลองแบบง่ายก่อน คือใส่เอกสารทั้งหมดใน Prompt ตามโค้ดในบทเรียน ถ้าเอกสารยาวเกิน ค่อยทำ chunk และค้นหา",
            "สร้างชุดทดสอบ 20 ข้อ (ปกติ 12 ข้อ, คำถามที่เอกสารไม่มีคำตอบ 4 ข้อ, คำถามหลอก 4 ข้อ)",
            "เขียนสคริปต์รันชุดทดสอบ ตรวจ JSON ด้วยโค้ด และให้คนตรวจความถูกต้อง บันทึกคะแนน",
            "ปรับ Prompt หนึ่งจุด รันชุดทดสอบใหม่ เทียบคะแนนก่อนและหลัง"
          ],
          done: ["API key อยู่ใน environment ไม่อยู่ในโค้ดหรือ Git", "ชุดทดสอบ 20 ข้อมีกรณีที่ควรปฏิเสธ", "มีตารางคะแนนก่อนและหลังปรับ Prompt", "README อธิบายข้อจำกัดของระบบ"]
        }
      },
      interview: [
        { q: "RAG ต่างจาก fine-tuning อย่างไร เลือกอย่างไร", a: "RAG ดึงเอกสารมาใส่ตอนถาม เหมาะกับความรู้ที่เปลี่ยนบ่อยและต้องอ้างแหล่ง fine-tuning ปรับพฤติกรรมหรือรูปแบบของโมเดล เหมาะกับงานที่รูปแบบคำตอบเฉพาะมาก เริ่มจาก Prompt และ RAG ก่อนเพราะถูกและแก้ง่ายกว่า" },
        { q: "จะรู้ได้อย่างไรว่า Prompt ใหม่ดีกว่าเดิม", a: "รันชุดทดสอบคงที่ทั้งสองเวอร์ชัน ใช้การตรวจด้วยโค้ดกับส่วนที่ตรวจได้ และ judge ที่วัดความตรงกับคนแล้วกับส่วนที่เหลือ ดูทั้งคะแนนรวมและกรณีที่แย่ลง" },
        { q: "ความเสี่ยงของการให้ agent ต่อฐานข้อมูลคืออะไร", a: "Query ผิดความหมาย ใช้ทรัพยากรมาก หรือถูกสั่งผ่าน prompt injection ป้องกันด้วยสิทธิ์อ่านอย่างเดียว จำกัดตารางที่เห็น ตั้งเพดานค่าใช้จ่าย เก็บ log และให้ใช้ metric จาก semantic layer" }
      ],
      quiz2: [
        { q: "ทำไมการค้นหาแบบแยกคำด้วยช่องว่างใช้กับภาษาไทยได้ไม่ดี", c: ["ภาษาไทยไม่มีสระ", "ภาษาไทยไม่เว้นวรรคระหว่างคำ", "คอมพิวเตอร์อ่านภาษาไทยไม่ได้", "ไม่มีผล"], a: 1, e: "ต้องตัดคำก่อน หรือใช้ character n-gram หรือ embedding ที่รองรับภาษาไทย" },
        { q: "ก่อนใช้ LLM-as-judge ในระบบประเมินผล ควรทำอะไร", c: ["ใช้ได้ทันที", "วัดว่า judge ตัดสินตรงกับคนแค่ไหนบนชุดตัวอย่าง", "ใช้โมเดลที่ใหญ่ที่สุดเสมอ", "ให้ judge ตรวจตัวเอง"], a: 1, e: "judge มีอคติได้ เช่น ชอบคำตอบยาว ต้องปรับให้ตรงกับมาตรฐานของคนก่อน" },
        { q: "เอกสาร 15 หน้า ต้องการระบบถามตอบ วิธีเริ่มที่คุ้มที่สุดคือ", c: ["สร้าง vector database ทันที", "ใส่ทั้งเอกสารใน Prompt แล้ววัดผลก่อน", "fine-tune โมเดล", "เทรนโมเดลใหม่"], a: 1, e: "ทางที่ง่ายที่สุดอาจพอ ถ้าไม่พอค่อยเพิ่มความซับซ้อน" }
      ]
    },

    ds6: {
      lessons: [
        { t: "จาก Notebook ไปสู่ระบบที่คนใช้จริง", b: [
          { table: [
            ["ขั้น", "คำถามที่ต้องตอบ", "เครื่องมือตัวอย่าง"],
            ["ทดลอง", "การทดลองไหนได้ผลดีที่สุด ทำซ้ำได้ไหม", "MLflow, Git"],
            ["บรรจุ", "โมเดลกับโค้ดเตรียมข้อมูลไปด้วยกันไหม", "Pipeline, joblib, Docker"],
            ["ให้บริการ", "คนอื่นเรียกใช้อย่างไร แบบ real-time หรือ batch", "FastAPI, งานรันตามเวลา"],
            ["เฝ้าดู", "ข้อมูลเปลี่ยนไหม ผลยังดีอยู่ไหม", "PSI, dashboard, alert"],
            ["อัปเดต", "เทรนใหม่เมื่อไร ใครอนุมัติ", "Orchestrator, model registry"]
          ] },
          "งานจำนวนมากไม่ต้องการ API real-time การคำนวณคะแนนทุกคืนแล้วเขียนลงตาราง ให้ทีม CRM ดึงไปใช้ ง่ายกว่าและพังยากกว่ามาก"
        ] },
        { t: "บันทึกการทดลองด้วย MLflow", b: [
          { code: "import mlflow\nmlflow.set_experiment(\"churn\")\nwith mlflow.start_run(run_name=\"hgb-v3\"):\n    mlflow.log_params({\"model\": \"HistGradientBoosting\", \"max_depth\": 6, \"cutoff\": \"2025-10-01\"})\n    model.fit(X_train, y_train)\n    mlflow.log_metric(\"pr_auc_cv\", cv_score)\n    mlflow.sklearn.log_model(model, name=\"model\")", lang: "python" },
          "บันทึกวันตัดข้อมูลและเวอร์ชันของโค้ดด้วยเสมอ หกเดือนข้างหน้าคุณจะต้องตอบให้ได้ว่าโมเดลที่ใช้อยู่เทรนจากข้อมูลช่วงไหน"
        ] },
        { t: "ให้บริการโมเดลด้วย FastAPI และ Docker", b: [
          { code: "# app.py\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\nimport joblib, pandas as pd\n\napp = FastAPI()\nmodel = joblib.load(\"model.joblib\")\n\nclass Customer(BaseModel):\n    orders: int = Field(ge=0)\n    revenue: float = Field(ge=0)\n    channels: int = Field(ge=1)\n    recency_days: int = Field(ge=0)\n    region: str\n    segment: str\n\n@app.post(\"/predict\")\ndef predict(c: Customer):\n    p = model.predict_proba(pd.DataFrame([c.model_dump()]))[0, 1]\n    return {\"churn_probability\": round(float(p), 4)}", lang: "python" },
          { code: "# Dockerfile\nFROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY app.py model.joblib ./\nCMD [\"uvicorn\", \"app:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]", lang: "dockerfile" },
          "Pydantic ตรวจ input ให้ก่อนถึงโมเดล ถ้าส่งค่าติดลบหรือขาดฟิลด์ จะได้ Error ที่อ่านรู้เรื่องแทนผลทำนายที่ผิดแบบเงียบ ๆ"
        ] },
        { t: "เฝ้าดู drift", b: [
          "หลังใช้งานไปสักพัก ลักษณะข้อมูลจะเปลี่ยน (data drift) และความสัมพันธ์ระหว่าง feature กับผลลัพธ์ก็เปลี่ยน (concept drift) ตัววัดที่ใช้กันมากคือ PSI (Population Stability Index)",
          { code: "PSI = Σ (สัดส่วนปัจจุบัน − สัดส่วนตอนเทรน) × ln(สัดส่วนปัจจุบัน ÷ สัดส่วนตอนเทรน)\n\nเกณฑ์ที่ใช้กันทั่วไป\n< 0.1     แทบไม่เปลี่ยน\n0.1–0.25  เปลี่ยนพอสมควร ควรตรวจ\n> 0.25    เปลี่ยนมาก พิจารณาเทรนใหม่", lang: "text" },
          "นอกจาก drift ของข้อมูล ให้ติดตามผลจริงเมื่อมีคำตอบกลับมา เช่น ลูกค้าที่ทำนายว่าจะ churn เลิกจริงกี่คน และติดตาม latency กับอัตรา Error ของระบบ"
        ] },
        { t: "LLMOps หลักเดียวกันกับระบบที่ใช้ LLM", b: [
          { list: [
            "เก็บ Prompt ใน Git เหมือนโค้ด มีเวอร์ชันและ review",
            "รันชุด eval ใน CI ทุกครั้งที่แก้ Prompt หรือเปลี่ยนโมเดล",
            "บันทึก trace ของแต่ละคำขอ ทั้ง input ที่ส่ง เครื่องมือที่เรียก ผลลัพธ์ เวลา และค่าใช้จ่าย",
            "ตั้งเพดานค่าใช้จ่ายและ rate limit",
            "ระบุชื่อโมเดลแบบตายตัว ไม่ใช้ชื่อที่ชี้ไปรุ่นล่าสุดอัตโนมัติ เพื่อไม่ให้พฤติกรรมเปลี่ยนเองโดยไม่ผ่านการทดสอบ"
          ] }
        ] }
      ],
      pitfalls: [
        { t: "บันทึกโมเดลแยกจากขั้นตอนเตรียมข้อมูล", d: "ตอนใช้งานแปลงข้อมูลไม่เหมือนตอนเทรน บันทึกทั้ง Pipeline เป็นไฟล์เดียว" },
        { t: "ไม่ตรวจ input", d: "ผลทำนายผิดเงียบ ๆ ใช้ Pydantic หรือ schema ตรวจทุกครั้ง" },
        { t: "ไม่มีแผนเทรนใหม่", d: "โมเดลเสื่อมโดยไม่มีใครรู้ ตั้งการเฝ้าดู PSI และผลจริง พร้อมเกณฑ์ว่าเมื่อไรต้องเทรนใหม่" },
        { t: "ทำ real-time API ทั้งที่ batch พอ", d: "เพิ่มความซับซ้อนและจุดพัง ถามผู้ใช้ก่อนว่าต้องการผลเร็วแค่ไหน" }
      ],
      lab: {
        exercises: [
          { kind: "py", t: "คำนวณ PSI", q: "สัดส่วนลูกค้าในแต่ละช่วง recency ตอนเทรน (`expected`) และเดือนนี้ (`actual`) คำนวณ PSI ปัด 4 ตำแหน่ง เก็บใน `answer`", starter: "import numpy as np\nexpected = np.array([0.30, 0.25, 0.20, 0.15, 0.10])\nactual   = np.array([0.20, 0.22, 0.22, 0.20, 0.16])\n\nanswer = \n", sol: "import numpy as np\nexpected = np.array([0.30, 0.25, 0.20, 0.15, 0.10])\nactual = np.array([0.20, 0.22, 0.22, 0.20, 0.16])\nanswer = round(float(((actual - expected) * np.log(actual / expected)).sum()), 4)" },
          { kind: "py", t: "ตรวจ input ก่อนเข้าโมเดล", q: "เขียนฟังก์ชัน `validate(rec)` คืน list ข้อความ Error ตามกติกานี้ ขาดฟิลด์ใน REQUIRED ให้คืน `'missing:<ชื่อ>'` ค่าตัวเลขติดลบให้คืน `'negative:<ชื่อ>'` แล้วเก็บ `answer = [validate(r) for r in records]`", starter: "REQUIRED = ['orders', 'revenue', 'recency_days', 'segment']\nrecords = [\n    {'orders': 3, 'revenue': 2400, 'recency_days': 15, 'segment': 'รายย่อย'},\n    {'orders': -1, 'revenue': 500, 'recency_days': 40, 'segment': 'ร้านค้า'},\n    {'orders': 2, 'recency_days': 10, 'segment': 'องค์กร'},\n]\n\ndef validate(rec):\n    errors = []\n    # ตรวจตามลำดับใน REQUIRED\n    return errors\n\nanswer = [validate(r) for r in records]\n", sol: "REQUIRED = ['orders', 'revenue', 'recency_days', 'segment']\nrecords = [\n    {'orders': 3, 'revenue': 2400, 'recency_days': 15, 'segment': 'รายย่อย'},\n    {'orders': -1, 'revenue': 500, 'recency_days': 40, 'segment': 'ร้านค้า'},\n    {'orders': 2, 'recency_days': 10, 'segment': 'องค์กร'},\n]\ndef validate(rec):\n    errors = []\n    for k in REQUIRED:\n        if k not in rec:\n            errors.append(f'missing:{k}')\n        elif isinstance(rec[k], (int, float)) and rec[k] < 0:\n            errors.append(f'negative:{k}')\n    return errors\nanswer = [validate(r) for r in records]" },
          { kind: "py", t: "Latency p50 และ p95", q: "จาก latency (มิลลิวินาที) ของ API 20 ครั้ง หา p50 และ p95 ด้วย `np.percentile` เก็บ `answer = (p50, p95)` สังเกตว่าค่าเฉลี่ยซ่อนปัญหาอะไร", starter: "import numpy as np\nlatency = [42, 38, 45, 51, 40, 39, 44, 47, 43, 41, 380, 46, 40, 43, 39, 48, 44, 42, 41, 520]\n\nanswer = \n", sol: "import numpy as np\nlatency = [42, 38, 45, 51, 40, 39, 44, 47, 43, 41, 380, 46, 40, 43, 39, 48, 44, 42, 41, 520]\nanswer = (np.percentile(latency, 50), np.percentile(latency, 95))" },
          { kind: "cmd", t: "คำสั่ง Docker", q: "พิมพ์คำสั่ง build image จาก Dockerfile ในโฟลเดอร์ปัจจุบัน ตั้งชื่อ image ว่า `churn-api`", accept: ["^docker (image )?build (-t|--tag) churn-api(:\\S+)? \\.$", "^docker (image )?build \\. (-t|--tag) churn-api(:\\S+)?$"], sol: "docker build -t churn-api .", hint: "`docker build -t <ชื่อ> <โฟลเดอร์>`" },
          { kind: "cmd", t: "รัน container", q: "พิมพ์คำสั่งรัน image `churn-api` โดยเปิดพอร์ต 8000 ของเครื่องไปที่พอร์ต 8000 ของ container", accept: ["^docker run( --rm| -d| -it)* -p 8000:8000( --rm| -d| -it)* churn-api(:\\S+)?$"], sol: "docker run -p 8000:8000 churn-api", hint: "`docker run -p <พอร์ตเครื่อง>:<พอร์ต container> <image>`" }
        ],
        mission: {
          t: "Churn API ที่คนอื่น clone แล้วรันได้",
          steps: [
            "บันทึก Pipeline ที่ดีที่สุดจากโมดูลก่อนด้วย `joblib.dump(model, 'model.joblib')`",
            "เขียน app.py และ Dockerfile ตามบทเรียน และ requirements.txt ที่ระบุเวอร์ชัน",
            "`docker build -t churn-api .` แล้ว `docker run -p 8000:8000 churn-api`",
            "เปิด http://localhost:8000/docs ทดลองส่งข้อมูลทั้งที่ถูกและผิด",
            "เพิ่มสคริปต์คำนวณ PSI ระหว่างข้อมูลเทรนกับข้อมูลเดือนล่าสุด",
            "เขียน README ให้คนอื่นรันได้ด้วยคำสั่งไม่เกิน 3 บรรทัด"
          ],
          done: ["หน้า /docs ทำงาน", "ส่งค่าติดลบแล้วได้ Error 422 ไม่ใช่ผลทำนาย", "มีสคริปต์ PSI", "เพื่อน clone แล้วรันได้โดยไม่ต้องถามคุณ"]
        }
      },
      interview: [
        { q: "Data drift กับ Concept drift ต่างกันอย่างไร", a: "Data drift คือการแจกแจงของ input เปลี่ยน เช่น ลูกค้าอายุน้อยลง Concept drift คือความสัมพันธ์ระหว่าง input กับผลลัพธ์เปลี่ยน เช่น พฤติกรรมก่อน churn เปลี่ยนหลังคู่แข่งออกโปร ตัวหลังตรวจได้เมื่อมีผลจริงกลับมา" },
        { q: "จะ deploy โมเดลแบบ batch หรือ real-time", a: "ถามว่าผลต้องเร็วแค่ไหน และ feature มีพร้อมตอนนั้นไหม ถ้าใช้วันละครั้ง batch ง่ายกว่า ถูกกว่า และดูแลง่ายกว่า real-time ใช้เมื่อการตัดสินใจเกิดระหว่างที่ผู้ใช้กำลังใช้งาน" }
      ],
      quiz2: [
        { q: "PSI = 0.31 หมายความว่าอย่างไร", c: ["แทบไม่เปลี่ยน", "เปลี่ยนพอสมควร", "เปลี่ยนมาก ควรตรวจและพิจารณาเทรนใหม่", "โมเดลแม่นขึ้น"], a: 2, e: "เกณฑ์ทั่วไปคือเกิน 0.25 ถือว่าเปลี่ยนมาก" },
        { q: "ทำไมควรระบุชื่อรุ่นของ LLM แบบตายตัวใน production", c: ["ถูกกว่า", "ป้องกันพฤติกรรมเปลี่ยนเองเมื่อผู้ให้บริการอัปเดตรุ่น โดยยังไม่ได้ผ่านชุดทดสอบ", "เร็วกว่า", "จำเป็นทางกฎหมาย"], a: 1, e: "การเปลี่ยนรุ่นควรผ่าน eval เหมือนการเปลี่ยนโค้ด" },
        { q: "ค่าเฉลี่ย latency 75 ms แต่ผู้ใช้บ่นว่าช้า ควรดูอะไร", c: ["ค่าเฉลี่ยอีกครั้ง", "p95 หรือ p99", "จำนวนผู้ใช้", "ขนาดโมเดล"], a: 1, e: "ค่าเฉลี่ยซ่อนคำขอที่ช้ามากไม่กี่ครั้ง percentile สูงบอกประสบการณ์ของผู้ใช้ที่โชคร้าย" }
      ]
    }
  });
})();
