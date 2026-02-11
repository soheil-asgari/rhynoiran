
import {
  verifyNameMatch,
  detectFee,
  verifyWithAI,
  auditVoucherWithAI,
  INTERNAL_BANK_ACCOUNTS,
  recoverBankFromDescription,
  detectBankInfoByNumber,
  findSmartRule,
  extractCounterpartyBankWithAI
} from "./bankIntelligence"
import { geminiClient, AI_MODELS, gpt5Client, embeddingClient, gpt5 } from "@/lib/arvanapi";
import { pool } from "@/lib/db";
import jalaali from 'jalaali-js';



export interface RahkaranSyncResult {
  success: boolean
  docId?: string
  error?: string
  message?: string
  party?: string
  sl?: string
  processedTrackingCodes?: string[]
  results?: string[]
}

export interface FeeResult {
  isFee: boolean
  reason: string
}
function convertShamsiToGregorian(shamsiDate: string): string {
  try {
    const parts = shamsiDate.split(/[\/\-]/).map(num => parseInt(normalizePersianNumbers(num)));
    if (parts.length !== 3) return shamsiDate;

    const { gy, gm, gd } = jalaali.toGregorian(parts[0], parts[1], parts[2]);

    // استفاده از پدینگ برای اطمینان از دو رقمی بودن ماه و روز
    const year = gy.toString();
    const month = gm.toString().padStart(2, '0');
    const day = gd.toString().padStart(2, '0');

    // خروجی به صورت YYYYMMDD (مثلاً 20260210)
    return `${year}${month}${day}`;
  } catch (e) {
    return shamsiDate;
  }
}
const PROJECT_MAPPING = [
  { keywords: ["مراغه", "پهرآباد"], slCode: "111306", dlCode: "110017", title: "پروژه ۲۱۰ واحدی مراغه" },
  { keywords: ["همدان"], slCode: "111306", dlCode: "110019", title: "پروژه همدان" },
  { keywords: ["تنکابن", "بیمارستان تنکابن"], slCode: "111306", dlCode: "110025", title: "پروژه بیمارستان تنکابن" },
  { keywords: ["شریف", "دانشگاه صنعتی شریف"], slCode: "111306", dlCode: "110027", title: "پروژه دانشگاه صنعتی شریف" },
  { keywords: ["ایکاپ", "ایران خودرو", "IKAP"], slCode: "111306", dlCode: "110031", title: "پروژه ایران خودرو" },
  { keywords: ["مپنا", "MAPNA"], slCode: "111306", dlCode: "110032", title: "پروژه مپنا" },
  { keywords: ["همراه اول", "ارتباطات سیار"], slCode: "111306", dlCode: "110033", title: "پروژه همراه اول" },
  { keywords: ["اردبیل", "استادیوم", "علی دایی"], slCode: "111306", dlCode: "502010", title: "پروژه استادیوم اردبیل" },
  { keywords: ["ژیمناستیک اردبیل"], slCode: "111306", dlCode: "502011", title: "پروژه سالن ژیمناستیک اردبیل" },
  { keywords: ["چیتگر", "قضایی چیتگر"], slCode: "111306", dlCode: "503011", title: "پروژه مجتمع قضایی چیتگر" },
  { keywords: ["مرند"], slCode: "111306", dlCode: "503016", title: "پروژه مرند" }
];
const SPECIAL_OVERRIDES = [
  {
    // ✅ قانون عمومی: هر جا "حسن انجام کار" بود -> معین ۱۱۱۳۱۱
    keywords: [
      "حسن انجام کار",
      "سپرده حسن",
      "وجه نقد ضمانتنامه",
      "وجه نقد ضمان"
    ],
    slCode: "111311",
    title: "سپرده حسن انجام کار (عمومی)",
    dlCode: null // تفصیلی را نال می‌گذاریم تا بعداً شاید سیستم بتواند پروژه را پیدا کند یا دستی ست شود
  },
  {
    // قانون خاص چیتگر (اگر هنوز نیاز است تفصیلی خاصی داشته باشد)
    keywords: ["مجتمع چیتگر", "دادور"],
    slCode: "111311",
    title: "سپرده حسن انجام کار - مجتمع چیتگر",
    dlCode: null
  }
]

const PETTY_CASH_HOLDERS = [
  "امین امین نیا",
  "امین امین‌نیا", // با نیم‌فاصله
  "امین امین",
  "ایرج امین نیا",
  "ایرج امین‌نیا"
]

const TRANSFER_TRIGGERS = [
  "انتقال",
  "انتقالی",
  "جبران رسوب",
  "جبران",
  "آذریورد",
  "آذر یورد",
  "اذربورد",
  "آذربورد",
  "آذر بورد",
  "اذر بورد",
  "اذریورد",
  "اذر یورد",
  "آذر",
  "اذر",
  "ساتنا به حساب شرکت",
  "به نام اراه و ساختمانی آذر"
]

const STRICT_FEE_KEYWORDS = [
  "تمبر",
  "ضمانت نامه",
  "ضمانتنامه",
  "صدور ضمان",
  "کارمزد",
  "آبونمان",
  "ابونمان",
  "هزینه",
  "ابطال",
  "عودت چک",
  "دسته چک",
  "حق اشتراک",
  "ضمان"
]

const GENERIC_WORDS = new Set([
  "شرکت",
  "موسسه",
  "سازمان",
  "بازرگانی",
  "تولیدی",
  "صنعتی",
  "گروه",
  "خدمات",
  "فنی",
  "مهندسی",
  "تجاری",
  "عمومی",
  "تعاونی",
  "آقای",
  "خانم",
  "فروشگاه",
  "راه",
  "ساختمانی",
  "توسعه",
  "گسترش",
  "پیمانکاری",
  "مشاوره",
  "بین",
  "المللی",
  "سازه",
  "صنعت",
  "طرح",
  "اجرا",
  "نظارت",
  "تجهیزات",
  "مجتمع",
  "کارخانه",
  "راه و ساختمانی",
  "بانک",
  "شعبه",
  "کد",
  "نامشخص",
  "بنام",
  "به",
  "نام",
  "واریز",
  "چک",
  "بابت",
  "امور",
  "دفتر",
  "شیمیایی",
  "شیمی",
  "صنایع",
  "تولیدی",
  "پخش",
  "نوید",
  "گستر",
  "آریا",
  "برتر",
  "نوین",
  "سازه",
  "صنعت"
])
const FEE_KEYWORDS = [
  "کارمزد",
  "هزینه بانکی",
  "آبونمان",
  "ابونمان", // با و بدون کلاه
  "حق اشتراک",
  "صدور چک",
  "صدور دسته چک",
  "هزینه پیامک",
  "سرویس پیامک",
  "تمبر",
  "خدمات بانکی",
  "کارمزد ساتنا",
  "کارمزد پایا",
  "عودت کارمزد  ساتنا/پایا",
  "عودت کارمزد",
  "کارمزد",
  "هزینه بانکی",
  "آبونمان",
  "ابونمان",
  "حق اشتراک",
  "صدور چک",
  "صدور دسته چک",
  "هزینه پیامک",
  "سرویس پیامک",
  "تمبر",
  "خدمات بانکی",
  "کارمزد",
  "هزینه بانکی",
  "آبونمان",
  "ابونمان",
  "حق اشتراک",
  "صدور چک",
  "صدور دسته چک",
  "هزینه پیامک",
  "سرویس پیامک",
  "تمبر",
  "تمبرضمان",
  "تمبر ضمان",
  "ضمان",
  "خدمات بانکی",
  "ابطال چک",
  "عودت چک",
  "رفع سوء اثر",
  "کارمزد رفع سوء اثر",
  "صدور چک",
  "تمتی چک",
  "کارمزد",
  "هزینه بانکی",
  "آبونمان",
  "ابونمان",
  "حق اشتراک",
  "صدور چک",
  "صدور دسته چک",
  "هزینه پیامک",
  "سرویس پیامک",
  "تمبر",
  "خدمات بانکی",
  "کارمزد ساتنا",
  "کارمزد پایا",
  "عودت کارمزد",
  "تمبرضمان",
  "تمبر ضمان",
  "ضمان",
  "ابطال چک",
  "عودت چک",
  "رفع سوء اثر",
  "کارمزد رفع سوء اثر"
]



const PROXY_URL = process.env.RAHKARAN_PROXY_URL
const PROXY_KEY = process.env.RAHKARAN_PROXY_KEY




function escapeSql(str: string | undefined | null): string {
  if (!str) return ""
  return str.toString().replace(/'/g, "''")
}



async function executeSql(sql: string) {
  const proxyRes = await fetch(PROXY_URL!, {

    method: "POST",
    headers: { "Content-Type": "application/json", "x-proxy-key": PROXY_KEY! },
    body: JSON.stringify({ query: sql })
  });

  const responseText = await proxyRes.text();
  let proxyData;

  try {
    proxyData = JSON.parse(responseText);
  } catch (e) {
    // اگر پاسخ اصلاً JSON نبود (مثلاً ارور 502 سرور یا صفحه HTML بود)
    throw new Error(`Proxy Invalid Response (Non-JSON): ${responseText.substring(0, 200)}`);
  }

  if (!proxyRes.ok || !proxyData.success) {
    // لاگ کردن کل آبجکت در ترمینال برای دیباگ کردن
    console.error("Full Rahkaran Error Object:", proxyData);

    // استخراج پیام خطا با یک مقدار جایگزین برای جلوگیری از undefined
    const errorMessage = proxyData.error || proxyData.message || "Unknown error occurred in Proxy";
    const errorDetails = proxyData.details ? ` | Details: ${JSON.stringify(proxyData.details)}` : "";

    throw new Error(`SQL Error: ${errorMessage}${errorDetails}`);
  }

  return proxyData.recordset || [];
}

export interface SyncPayload {
  mode: "deposit" | "withdrawal"
  date: string
  // ✅ نام فیلد را به 'description' یا 'docDescription' تغییر دهید.
  description: string
  // اگر 'normalizedDesc' را هم لازم دارید، آن را اختیاری یا حذف کنید
  // normalizedDesc?: string // یا اگر لازم است
  totalAmount: number
  branchId?: number
  workspaceId: string
  bankDLCode?: string | null
  items: {
    partyName: string
    amount: number
    desc?: string
    tracking?: string
  }[]
}
// اضافه کردن کلاینت سوپابیس در بالای فایل




function calculateCosineSimilarity(vecA: number[], vecB: number[]) {
  let dotProduct = 0, mA = 0, mB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    mA += vecA[i] * vecA[i];
    mB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(mA) * Math.sqrt(mB));
}



export async function findAccountCode(partyName: string): Promise<{
  dlCode?: string
  dlType?: number
  slId?: number
  foundName: string
}> {
  let cleanName = partyName.replace(/Unknown/gi, "").trim()
  if (!cleanName || cleanName.length < 2) return { foundName: "نامشخص" }

  // 1. لیست کامل کلمات عمومی که باید حذف شوند تا به "نام اصلی" برسیم
  const extendedStopWords = [
    "واریز", "برداشت", "ساتنا", "پایا", "حواله", "توسط", "به نام", "بنام", "فی", "چک", "بانک",
    "شرکت",
    "مهندسی",
    "تولیدی",
    "بازرگانی",
    "صنعتی",
    "گروه",
    "آقای",
    "خانم",
    "فروشگاه",
    "موسسه",
    "تعاونی",
    "خدمات",
    "تجاری",
    "نامشخص",
    "عمومی",
    "خصوصی",
    "شیمیایی",
    "شیمی",
    "صنایع",
    "پخش",
    "نوید",
    "گستر",
    "سازه",
    "صنعت",
    "توسعه",
    "مجتمع",
    "کارخانه"
  ]
  const matchedPettyCash = PETTY_CASH_HOLDERS.find(h =>
    cleanName.includes(h) || h.includes(cleanName)
  );

  if (matchedPettyCash) {
    // جستجوی مستقیم در SQL برای پیدا کردن کد تفصیلی تنخواه دار
    const pettySql = `
      SELECT TOP 1 Code, Title, DLTypeRef 
      FROM [FIN3].[DL] 
      WHERE Title LIKE N'%${escapeSql(matchedPettyCash)}%' 
      AND DLTypeRef = 4 -- فرض بر اینکه کد تفصیلی اشخاص نوع 4 است
    `;
    const pettyRes = await executeSql(pettySql);
    if (pettyRes && pettyRes.length > 0) {
      console.log(`👤 Petty Cash Match Found: ${cleanName} => ${pettyRes[0].Title}`);
      return {
        dlCode: pettyRes[0].Code,
        dlType: pettyRes[0].DLTypeRef,
        foundName: pettyRes[0].Title
      };
    }
  }
  let processedName = cleanName
  // حذف کلمات زائد
  extendedStopWords.forEach(word => {
    processedName = processedName.replace(new RegExp(word, "g"), "").trim()
  })

  // اگر بعد از حذف، چیزی نماند (مثلا اسمش فقط "شرکت شیمیایی" بوده)، از همان اسم اولیه استفاده کن
  if (processedName.length < 2) processedName = cleanName

  // ---------------------------------------------------------
  // 1. جستجوی وکتور (بدون تغییر)
  // ---------------------------------------------------------
  try {
    const embRes = await embeddingClient.embeddings.create({
      model: AI_MODELS.Embeddings,
      input: cleanName.replace(/\s+/g, " ")
    });

    // ✅ فیکس کرش: چک می‌کنیم آیا دیتا وجود داره یا نه
    if (embRes && embRes.data && embRes.data.length > 0) {
      const queryEmbedding = embRes.data[0].embedding;
      const { rows: allEntities } = await pool.query("SELECT dl_code, dl_type, title, embedding FROM rahkaran_entities");

      const matches = allEntities
        .map(entity => {
          const entityEmbedding = typeof entity.embedding === 'string' ? JSON.parse(entity.embedding) : entity.embedding;
          return { ...entity, similarity: calculateCosineSimilarity(queryEmbedding, entityEmbedding) };
        })
        .filter(item => item.similarity >= 0.45)
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, 3);

      if (matches && matches.length > 0) {
        for (const best of matches) {
          if (verifyNameMatch(cleanName, best.title)) return { dlCode: best.dl_code, dlType: best.dl_type, foundName: best.title };
          // فقط اگر شباهت زیاد بود تایید کن
          if (best.similarity > 0.65) {
            const isVerified = await verifyWithAI(cleanName, best.title)
            if (isVerified) return { dlCode: best.dl_code, dlType: best.dl_type, foundName: best.title }
          }
        }
      }
    }
  } catch (e) {
    console.error("⚠️ Vector search warning:", e)
    // برنامه متوقف نمیشه و میره سراغ SQL
  }

  // ---------------------------------------------------------
  // 2. جستجوی SQL (اصلاح شده و دقیق)
  // ---------------------------------------------------------
  console.log(
    `⚠️ Using SQL Fallback for: ${cleanName} (Core: ${processedName})`
  )

  // جدا کردن کلمات مهم (حداقل 2 حرف)
  const words = processedName.split(/\s+/).filter(w => w.length > 1)
  const w1 = words[0] || ""
  const w2 = words[1] || ""

  // نکته: اگر w1 خالی بود، از خود cleanName استفاده کن
  const searchW1 = w1 || cleanName.split(" ")[0]

  const sqlSearch = `
    SET NOCOUNT ON;
    DECLARE @RawName nvarchar(500) = N'${escapeSql(cleanName)}';
    DECLARE @W1 nvarchar(100) = N'${escapeSql(searchW1)}';
    DECLARE @W2 nvarchar(100) = N'${escapeSql(w2)}';
    
    -- نرمال سازی حروف فارسی (ی و ک)
    SET @RawName = REPLACE(REPLACE(@RawName, N'ي', N'ی'), N'ك', N'ک');
    SET @W1 = REPLACE(REPLACE(@W1, N'ي', N'ی'), N'ك', N'ک');
    SET @W2 = REPLACE(REPLACE(@W2, N'ي', N'ی'), N'ك', N'ک');
    
    DECLARE @LikeName nvarchar(500) = REPLACE(@RawName, N' ', N'%');

    SELECT TOP 3 Code, DLTypeRef, Title, Score
    FROM (
        SELECT TOP 10 Code, DLTypeRef, Title,
            (
                (CASE WHEN CleanTitle = @RawName THEN 1000 ELSE 0 END) + -- تطابق دقیق کامل
                (CASE WHEN CleanTitle LIKE N'%'+ @LikeName +'%' THEN 500 ELSE 0 END) + -- تطابق با فاصله
                -- اگر دو کلمه داریم، هر دو باید باشند (امتیاز بسیار بالا برای چسب + پارس)
                (CASE WHEN @W1 <> '' AND @W2 <> '' AND CleanTitle LIKE N'%'+ @W1 +'%' AND CleanTitle LIKE N'%'+ @W2 +'%' THEN 800 ELSE 0 END) +
                -- امتیاز تکی
                (CASE WHEN @W1 <> '' AND CleanTitle LIKE N'%'+ @W1 +'%' THEN 50 ELSE 0 END)
            ) as Score
        FROM (
            SELECT Code, DLTypeRef, Title, 
                REPLACE(REPLACE(Title, N'ي', N'ی'), N'ك', N'ک') as CleanTitle
            FROM [FIN3].[DL]
            WHERE 
            (
                -- شرط جستجو: اگر دو کلمه مهم داریم، سعی کن هر دو را پیدا کنی، وگرنه اولی را پیدا کن
                (@W2 <> '' AND REPLACE(Title, N'ي', N'ی') LIKE N'%'+ @W1 +'%' AND REPLACE(Title, N'ي', N'ی') LIKE N'%'+ @W2 +'%')
                OR
                (@W2 = '' AND REPLACE(Title, N'ي', N'ی') LIKE N'%'+ @W1 +'%')
                OR
                -- فال‌بک نهایی: جستجوی کلی
                (REPLACE(Title, N'ي', N'ی') LIKE N'%'+ @LikeName +'%')
            )
        ) as T 
    ) as BestMatch
    WHERE Score >= 50
    ORDER BY Score DESC, LEN(Title) ASC; -- کوتاه‌ترین عنوان معمولاً دقیق‌ترین است
  `

  const res = await executeSql(sqlSearch)

  if (res && res.length > 0) {
    for (const row of res) {
      if (verifyNameMatch(cleanName, row.Title)) {
        console.log(`✅ Algo Verified SQL: "${cleanName}" => "${row.Title}"`)
        return { dlCode: row.Code, dlType: row.DLTypeRef, foundName: row.Title }
      }

      const isVerified = await verifyWithAI(cleanName, row.Title)
      if (isVerified) {
        console.log(`✅ AI Verified SQL: "${cleanName}" => "${row.Title}"`)
        return { dlCode: row.Code, dlType: row.DLTypeRef, foundName: row.Title }
      }
    }
  }

  // جستجوی معین (تلاش نهایی)
  const slSql = `
     SELECT TOP 1 SLID, Title FROM [FIN3].[SL] 
     WHERE Title LIKE N'%${escapeSql(searchW1)}%' 
     AND CAST(SLID AS VARCHAR(50)) NOT IN (N'111003', N'111005') 
     AND Code NOT LIKE '111%'
  `
  const slRes = await executeSql(slSql)
  const slRow = slRes[0] || {}

  return {
    slId: slRow.SLID,
    foundName: slRow.Title || "نامشخص"
  }
}

async function humanizenormalizedDesc(
  rawDesc: string,
  partyName: string,
  type: "deposit" | "withdrawal"
): Promise<string> {
  // لیست کلمات مزاحم در پرینت بانک ملی
  const cleanRaw = rawDesc
    .replace(/پیر سرجمع|پیرسرجمع|تسویه|واریزک|شاپرک|پایانه|سیستمی|مکانیزه|توسط/g, "") // "پیر سرجمع" اضافه شد
    .replace(/\s+/g, " ")
    .trim();

  // اگر نام طرف حساب اشتباهاً "موجودی بانک" یا "نامشخص" تشخیص داده شده، آن را در شرح نیاور
  const badNames = ["موجودی بانکهای ریالی", "موجودی های ریالی", "نامشخص", "Unknown"];
  const isBadName = badNames.some(bn => partyName.includes(bn));

  // اگر نام طرف حساب معتبر است
  if (!isBadName && partyName.length > 2) {
    // اگر توضیحات کوتاه است، فرمت ساده
    if (cleanRaw.length < 3 || cleanRaw === partyName) {
      return type === "deposit" ? `واریز توسط ${partyName}` : `برداشت وجه - ${partyName}`;
    }
    // اگر توضیحات بلند است، ترکیب کن
    return `بابت ${partyName} - ${cleanRaw}`;
  }

  // اگر نام طرف حساب مشخص نیست، فقط توضیحات تمیز شده را بگذار
  return cleanRaw.length > 2 ? `بابت ${cleanRaw}` : (type === "deposit" ? "واریز نامشخص" : "برداشت نامشخص");
}



// ---------------------------------------------------------
// 2. تولید شرح هدر سند (جدید: برای حل مشکل هدر) 🧠
// ---------------------------------------------------------
async function generateHumanHeader(date: string): Promise<string> {
  try {
    const prompt = `
    Generate a professional accounting voucher header in Farsi.
    Date: ${date}
    Output Example: "سند گردش وجوه نقد مورخ ${date}" or "ثبت عملیات بانکی روزانه"
    dont use  افتتاحیه or اختتامیه and  مالیات بر ارزش افزوده 
    Output ONLY Farsi text. No quotes.
    `
    const response = await gpt5.chat.completions.create(
      {
        model: AI_MODELS.GPT5,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 100,
      },
      { timeout: 20000 } // ✅ افزایش تایم‌اوت به ۲۰ ثانیه
    )

    const content = response.choices[0].message.content as string
    return content?.trim() || `گردش عملیات بانکی مورخ ${date}`
  } catch (e: any) {
    console.error("❌ HEADER AI FAILED:", e.message); // این لاگ را چک کنید
    return `گردش عملیات بانکی مورخ ${date}`
  }
}



// این تابع را به فایل rahkaran.ts اضافه کنید
// در فایل rahkaran.ts

async function findStrictAccountBySQL(partyName: string): Promise<{
  dlCode: string
  dlType: number
  foundName: string
} | null> {
  // 1. اگر نام "نامشخص" بود، اصلا نگرد (چون فایده‌ای ندارد)
  if (partyName.includes("نامشخص") || partyName.includes("Unknown")) {
    return null
  }

  // تمیزکاری اولیه: حذف کلمات اضافه
  let clean = partyName
    .replace(/توسط|به نام|در وجه|بابت|آقای|خانم|شرکت|فروشگاه/g, " ")
    .trim()

  // کلمات را جدا کن و فقط کلمات بیشتر از 2 حرف را نگه دار
  const words = clean.split(/\s+/).filter(w => w.length > 2)

  if (words.length === 0) return null

  // ساخت کوئری داینامیک
  const likeConditions = words
    .map(w => `Title LIKE N'%${escapeSql(w)}%'`)
    .join(" AND ")

  // 🛠 اصلاح شده: حذف شرط Status = 1
  const sql = `
    SELECT TOP 1 Code, Title, DLTypeRef 
    FROM [FIN3].[DL] 
    WHERE (${likeConditions})
  `

  try {
    const res = await executeSql(sql)
    if (res && res.length > 0) {
      console.log(
        `✅ Strict SQL Match Found: "${partyName}" => "${res[0].Title}"`
      )
      return {
        dlCode: res[0].Code,
        dlType: res[0].DLTypeRef,
        foundName: res[0].Title
      }
    }
  } catch (e) {
    console.error("Strict SQL Search Error:", e)
  }
  return null
}
// تابع جدید برای پیدا کردن کد تفصیلی از روی شماره حساب موجود در متن
async function findBankDLByAccountNum(
  normalizedDesc: string
): Promise<any | null> {
  // این ریجکس اعدادی مثل 1-6116111-850-1021 یا 1021.2.611... را پیدا می‌کند
  const accountRegex = /(\d{1,4}[-.\/]\d+[-.\/]\d+[-.\/]?\d*)/g
  const matches = normalizedDesc.match(accountRegex)

  if (!matches || matches.length === 0) return null

  for (const rawNum of matches) {
    // حذف جداکننده‌ها برای جستجوی تمیز در دیتابیس
    const cleanNum = rawNum.replace(/[-.\/]/g, "")

    // جستجو در دیتابیس: آیا تفصیلی‌ای داریم که عنوانش شامل این عدد باشد؟
    // معمولا در عنوان تفصیلی بانک‌ها شماره حساب ذکر می‌شود
    const sql = `
      SELECT TOP 1 Code, Title, DLTypeRef 
      FROM [FIN3].[DL] 
      WHERE REPLACE(REPLACE(REPLACE(Title, '-', ''), '.', ''), '/', '') LIKE N'%${escapeSql(cleanNum)}%'
      AND (Title LIKE N'%بانک%' OR Title LIKE N'%سپرده%' OR Title LIKE N'%جاری%')
    `

    try {
      const res = await executeSql(sql)
      if (res && res.length > 0) {
        console.log(
          `✅ Found Bank DL from normalizedDesc: ${rawNum} => ${res[0].Code}`
        )
        return {
          Code: res[0].Code,
          Title: res[0].Title,
          DLTypeRef: res[0].DLTypeRef,
          source: "normalizedDesc Account Match"
        }
      }
    } catch (e) {
      console.error("Error finding bank DL:", e)
    }
  }
  return null
}

async function predictSLWithAI(
  description: string,
  partyName: string,
  amount: number,
  isDeposit: boolean
): Promise<string | null> {
  try {
    // ۱. دریافت حساب‌های سطح معین (SL) از دیتابیس آروان
    const { rows: candidates } = await pool.query(
      "SELECT code, title FROM public.rahkaran_accounts WHERE account_type = 'SL' ORDER BY code ASC"
    );

    if (!candidates || candidates.length === 0) return null;

    const prompt = `
    You are a Senior Financial Accountant. Your goal is to select the correct Subsidiary Ledger (SL) code for a transaction based on its description and direction (Deposit/Withdrawal).

    Transaction Details:
    - Description: "${description}"
    - Counterparty: "${partyName}"
    - Amount: ${amount}
    - Type: ${isDeposit ? "DEPOSIT (Credit/بستانکار)" : "WITHDRAWAL (Debit/بدهکار)"}

    Available SL Codes:
    ${JSON.stringify(candidates.map(c => `${c.code}: ${c.title}`).join("\n"))}

    Instructions:
    1. **Analyze the nature:** Is it an Expense (Debit), Income (Credit), Asset Purchase, or Liability/Deposit (Soperde)?
    2. **Context Matching:** - "Mouse/Keyboard" -> Office Supplies/Assets (Assets)
       - "Lunch/Food" -> Personnel/Reception Expenses (Expenses)
       - "Guarantee/Hassan Anjam Kar" -> Performance Deposit (Liabilities/Assets)
       - "Charge/Tan-khah" -> Petty Cash
    3. **Select Best Match:** Return the exact Code.

    Output JSON ONLY: { "selected_code": "..." | null }
    `

    const aiRes = await gpt5.chat.completions.create({
      model: AI_MODELS.GPT5,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }, // camelCase اصلاح شد
      temperature: 0
    })

    const content = aiRes.choices[0].message.content as string
    const result = JSON.parse(content || "{}")
    if (result.selected_code) {
      console.log(
        `🧠 AI Semantic Match: "${description}" (${isDeposit ? "Dep" : "Wdr"}) => ${result.selected_code}`
      )
      return result.selected_code
    }
    return null
  } catch (e) {
    console.error("AI Semantic Error:", e)
    return null
  }
}

// --- 1. تابع پیش‌بینی هوشمند معین (Semantic AI) ---
// async function predictSLWithAI(
//   description: string,
//   partyName: string,
//   amount: number,
//   isDeposit: boolean
// ): Promise<string | null> {
//   try {
//     // ۱. دریافت حساب‌های سطح معین (SL) از دیتابیس آروان
//     const { rows: candidates } = await pool.query(
//       "SELECT code, title FROM public.rahkaran_accounts WHERE account_type = 'SL' ORDER BY code ASC"
//     );

//     if (!candidates || candidates.length === 0) return null;

//     // ۲. آماده‌سازی لیست حساب‌ها برای هوش مصنوعی
//     const accountsList = candidates
//       .map(c => `${c.code}: ${c.title}`)
//       .join("\n");

//     const prompt = `
//     You are a Senior Financial Accountant using the Iranian Rahkaran system.
//     Goal: Select the correct Subsidiary Ledger (SL) code for this transaction.

//     Transaction Details:
//     - Description: "${description}"
//     - Counterparty: "${partyName}"
//     - Amount: ${amount}
//     - Type: ${isDeposit ? "DEPOSIT (Credit/بستانکار)" : "WITHDRAWAL (Debit/بدهکار)"}

//     Available SL Codes:
//     ${accountsList}

//     Instructions:
//     1. Identify nature: Expense, Income, Asset, or Liability.
//     2. Context Examples: 
//        - "حقوق/دستمزد" -> Personnel Expenses
//        - "خرید ملزومات" -> Office Supplies
//        - "کارمزد" -> Bank Fees (621105)
//     3. Output JSON ONLY: { "selected_code": "code" | null }
//     `;

//     // ۳. فراخوانی کلاینت آروان (استفاده از مدل سریع و دقیق GPT-5-Mini)
//     const aiRes = await gpt5Client.chat.completions.create({
//       model: AI_MODELS.GPT5_MINI,
//       messages: [{ role: "user", content: prompt }],
//       response_format: { type: "json_object" },
//       temperature: 0
//     });

//     const content = aiRes.choices[0].message.content;
//     const result = JSON.parse(content || "{}");

//     if (result.selected_code) {
//       console.log(
//         `🧠 Arvan AI SL Match: "${description.substring(0, 30)}..." => ${result.selected_code}`
//       );
//       return result.selected_code;
//     }
//     return null;

//   } catch (e: any) {
//     console.error("❌ Arvan AI Semantic SL Prediction Error:", e.message);
//     return null;
//   }
// }

async function findFallbackSL(
  rawDesc: string,
  partyName: string,
  amount: number,
  isDeposit: boolean
): Promise<string> {
  const cleanDesc = rawDesc.replace(/[0-9]/g, "").trim();

  // ---------------------------------------------------------
  // گام ۱: جستجوی بهینه در دیتابیس آروان (PostgreSQL)
  // ---------------------------------------------------------
  try {
    // استفاده از عملگر @> برای چک کردن وجود کلمه در آرایه match_keywords
    // یا استفاده از ILIKE روی کل آرایه برای انعطاف بیشتر
    const query = `
  SELECT code 
  FROM public.rahkaran_accounts 
  WHERE account_type = 'SL' 
  AND EXISTS (
    SELECT 1 FROM unnest(match_keywords) AS k 
    WHERE $1 ILIKE '%' || k || '%'
  )
  LIMIT 1
`;

    const { rows } = await pool.query(query, [cleanDesc]);

    if (rows && rows.length > 0) {
      console.log(`⚡️ Arvan DB Match: Found SL "${rows[0].code}"`);
      return rows[0].code;
    }
  } catch (dbError) {
    console.error("❌ Arvan DB Query Error:", dbError);
  }

  // ---------------------------------------------------------
  // گام ۲: هوش مصنوعی (Semantic AI Search)
  // ---------------------------------------------------------
  // نکته: اگر برداشت (Withdrawal) باشد، احتمالاً هزینه یا تسویه بدهی است
  if (!isDeposit) {
    console.log(`🤔 Keywords failed. Asking AI for semantic match...`);
    const aiSL = await predictSLWithAI(rawDesc, partyName, amount, isDeposit);

    if (aiSL) {
      return aiSL;
    }
  }

  // ---------------------------------------------------------
  // گام ۳: آخرین سنگر (Default) - با رعایت منطق حسابداری
  // ---------------------------------------------------------
  // اگر واریز (Deposit) باشد: پیش‌فرض حساب‌های پرداختنی (۲۱۱۰۰۲) یا درآمد
  // اگر برداشت (Withdrawal) باشد: پیش‌فرض سایر حساب‌های دریافتنی (۱۱۱۹۰۱) یا هزینه
  console.warn(`🤷‍♂️ No SL found. Using Default.`);

  // اصلاح منطق بدهکار/بستانکار در مقادیر بازگشتی:
  // در واریز، طرف حساب معمولاً بستانکار می‌شود (۲۱۱...)
  // در برداشت، طرف حساب معمولاً بدهکار می‌شود (۱۱۱...)
  return isDeposit ? "211002" : "111901";
}

function normalizePersianNumbers(str: string): string {
  return str
    .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString())
    .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString())
}

async function smartAccountFinder(
  partyName: string,
  description: string,
  amount: number,
  mode: "deposit" | "withdrawal",
  hostDLCode?: string | null
): Promise<{
  dlCode?: string
  dlType?: number
  slId?: number
  foundName: string
  isFee?: boolean
  reason?: string
}> {
  const cleanName = partyName.replace(/Unknown|نامشخص/gi, "").trim()
  const normalizedDesc = normalizePersianNumbers(description)
  const isSmallAmount = amount < 3000000
  const extractedPersonMatch = normalizedDesc.match(/(?:توسط|به نام|واریز|حواله به|بنام)\s+([\u0600-\u06FF\s]{3,25})/);
  let targetSearchName = partyName.replace(/Unknown|نامشخص/gi, "").trim();

  if (extractedPersonMatch && extractedPersonMatch[1]) {
    const extracted = extractedPersonMatch[1].trim();
    // اگر نام استخراج شده کلمات عمومی مثل "ساتنا" نبود، جایگزین نام اصلی کن
    if (!STRICT_FEE_KEYWORDS.some(k => extracted.includes(k))) {
      targetSearchName = extracted;
      console.log(`🎯 Name extracted from Desc: "${targetSearchName}"`);
    }
  }
  const isPettyCashHolder = PETTY_CASH_HOLDERS.some(
    h => targetSearchName.includes(h) || normalizedDesc.includes(h)
  );

  if (isPettyCashHolder) {
    const holderName = PETTY_CASH_HOLDERS.find(
      h => targetSearchName.includes(h) || normalizedDesc.includes(h)
    )!;

    const personAcc = await findAccountCode(holderName);
    if (personAcc.dlCode) {
      return {
        dlCode: personAcc.dlCode,
        dlType: personAcc.dlType,
        foundName: personAcc.foundName,
        isFee: false,
        reason: "SPECIAL_SL:111003" // کد معین تنخواه گردان
      };
    }
  }
  for (const special of SPECIAL_OVERRIDES) {
    if (special.keywords.some(k => normalizedDesc.includes(k))) {
      return {
        foundName: special.title,
        dlCode: special.dlCode || undefined,
        isFee: false,
        reason: `SPECIAL_SL:${special.slCode}`
      }
    }
  }

  const isStrictFee = STRICT_FEE_KEYWORDS.some(k => normalizedDesc.includes(k))
  if (isStrictFee && !normalizedDesc.includes("جبران رسوب")) {
    return {
      foundName: "هزینه بانکی",
      isFee: true,
      reason: "Strict Fee Keyword"
    }
  }



  const hasTransferKeyword = TRANSFER_TRIGGERS.some(k =>
    normalizedDesc.includes(k)
  )
  if (hasTransferKeyword) {
    const aiBank = await extractCounterpartyBankWithAI(
      normalizedDesc,
      hostDLCode
    )
    if (aiBank)
      return {
        dlCode: aiBank.dlCode,
        foundName: aiBank.title,
        isFee: false,
        reason: "AI Extracted Bank"
      }

    const recoveredBank = recoverBankFromDescription(normalizedDesc, hostDLCode)
    if (recoveredBank)
      return {
        dlCode: recoveredBank.code,
        foundName: recoveredBank.title,
        isFee: false,
        reason: "Regex Detected Bank"
      }
  }

  const hasFeeKeywordLegacy = FEE_KEYWORDS.some(k => normalizedDesc.includes(k))
  if (hasFeeKeywordLegacy && isSmallAmount) {
    return {
      foundName: "هزینه بانکی",
      isFee: true,
      reason: "Legacy Fee Keyword"
    }
  }

  if (hasTransferKeyword) {
    // تکرار برای اطمینان (اگرچه بالا چک شد، اما در کد اصلی شما دو بار بود)
    const aiBank = await extractCounterpartyBankWithAI(
      normalizedDesc,
      hostDLCode
    )
    if (aiBank)
      return {
        dlCode: aiBank.dlCode,
        foundName: aiBank.title,
        isFee: false,
        reason: "AI Extracted Bank"
      }
    const recoveredBank = recoverBankFromDescription(normalizedDesc, hostDLCode)
    if (recoveredBank)
      return {
        dlCode: recoveredBank.code,
        foundName: recoveredBank.title,
        isFee: false,
        reason: "Regex Detected Bank"
      }
  }

  // --- استخراج نام شرکت/شخص از متن (بخش جدید و مهم) ---
  const personMatch = normalizedDesc.match(/توسط\s+([\u0600-\u06FF\s]+)/)
  let candidates: any[] = []
  if (personMatch && personMatch[1]) {
    const extractedName = personMatch[1].trim().split(" ").slice(0, 3).join(" ")
    if (extractedName.length > 3) {
      const acc = await findAccountCode(extractedName)
      if (acc.dlCode)
        candidates.push({
          Code: acc.dlCode,
          Title: acc.foundName,
          DLTypeRef: acc.dlType,
          source: "Extracted Person Name"
        })
    }
  }

  if (cleanName.length > 2) {
    const acc = await findAccountCode(cleanName)
    if (acc.dlCode)
      candidates.push({
        Code: acc.dlCode,
        Title: acc.foundName,
        DLTypeRef: acc.dlType,
        source: "Name Match"
      })
  }

  // AI Decision Logic (عیناً از کد شما)
  const uniqueCandidates = Array.from(
    new Map(candidates.map(item => [item.Code || item.dl_code, item])).values()
  )
  const prompt = `
  You are an expert Chief Accountant in Iran. Map this transaction to the correct DL Code.
  Transaction:
  - Type: ${mode}
  - Amount: ${amount} IRR
  - Input Name: "${partyName}"
  - Description: "${normalizedDesc}"
  Candidates: ${JSON.stringify(
    uniqueCandidates.map(c => ({
      code: c.Code || c.dl_code,
      name: c.Title || c.title,
      source: c.source
    })),
    null,
    2
  )}
  Rules:
  1. PETTY CASH PRIORITY: If the description or name matches any employee (like امین امین نیا), you MUST select the Petty Cash SL (111003).
  2. Self Transfer ("آذر یورد", "خودم", "جبران رسوب") -> If no bank candidate found, return UNKNOWN.
  3. Name Match -> Select Candidate.
  Output JSON: { "decision": "SELECTED_CODE" | "IS_FEE" | "UNKNOWN", "code": "...", "name": "...", "reason": "..." }
  `
  try {
    const aiResponse = await gpt5.chat.completions.create({
      model: AI_MODELS.GPT5,
      messages: [
        { role: "system", content: "Output JSON only." },
        { role: "user", content: prompt }
      ],
      temperature: 0.0,
      response_format: { type: "json_object" } // camelCase اصلاح شد
    })
    const content = aiResponse.choices[0].message.content as string
    console.log(`🤖 AI Decision: ${content}`)
    const result = JSON.parse(content || "{}")
    if (result.decision === "IS_FEE")
      return { foundName: "هزینه بانکی", isFee: true, reason: result.reason }
    if (result.decision === "SELECTED_CODE" && result.code) {
      const selectedCandidate = uniqueCandidates.find(
        c => (c.Code || c.dl_code) == result.code
      )
      return {
        dlCode: result.code,
        dlType: selectedCandidate?.DLTypeRef,
        foundName: result.name,
        isFee: false,
        reason: result.reason
      }
    }
  } catch (e) { }

  return { foundName: "نامشخص", isFee: false, reason: "عدم تشخیص قطعی" }
}

// ---------------------------------------------------------
// 🚀 بخش جدید: توابع بهینه‌سازی شده (Batch Processing)
// ---------------------------------------------------------

// ۱. تابع کمکی برای آماده‌سازی داده‌های هر تراکنش (جستجوی دیتابیس و استخراج نام)
async function prepareTransactionData(
  item: any,
  mode: "deposit" | "withdrawal",
  hostDLCode?: string | null
) {
  const amount = item.amount || 0;
  const rawDesc = item.desc || "";
  const partyName = item.partyName || "نامشخص";
  const cleanName = partyName.replace(/Unknown|نامشخص/gi, "").trim();
  const normalizedDesc = normalizePersianNumbers(rawDesc);
  const isDeposit = mode === "deposit";

  // ✅ گام 0: استفاده از هوش متمرکز BankIntelligence (این خط حیاتی است!)
  // این تابع قوانین مالیات، بیمه، حقوق و دیتابیس هوشمند را چک می‌کند
  const smartRule = await findSmartRule(normalizedDesc, cleanName);

  if (smartRule) {
    console.log(`🧠 Smart Rule Triggered: ${normalizedDesc.substring(0, 20)}... => ${smartRule.title} (${smartRule.code})`);
    return {
      status: "RESOLVED",
      data: {
        foundName: smartRule.title,
        dlCode: smartRule.type === 'DL' ? smartRule.code : undefined,
        // اگر نوع قانون SL بود (مثل مالیات حقوق)، کد معین را ست می‌کنیم
        slCode: smartRule.type === 'SL' ? smartRule.code : undefined,
        isFee: false,
        reason: `SMART_RULE:${smartRule.source}`
      }
    };
  }

  // 1. بررسی پروژه (Project Mapping)
  if (isDeposit) {
    const searchStr = `${normalizedDesc} ${cleanName}`.toLowerCase();
    const matchedProject = PROJECT_MAPPING.find(p =>
      p.keywords.some(k => searchStr.includes(k.toLowerCase()))
    );

    if (matchedProject) {
      console.log(`🎯 پروژه شناسایی شد: ${matchedProject.title} -> DL: ${matchedProject.dlCode}`);
      return {
        status: "RESOLVED",
        data: {
          foundName: matchedProject.title,
          dlCode: matchedProject.dlCode,
          slCode: matchedProject.slCode,
          isFee: false,
          reason: `PROJECT_FIX:${matchedProject.slCode}`
        }
      };
    }
  }

  // 2. بررسی‌های سریع (Special Overrides)
  for (const special of SPECIAL_OVERRIDES) {
    if (special.keywords.some(k => normalizedDesc.includes(k))) {
      return {
        status: "RESOLVED",
        data: {
          foundName: special.title,
          dlCode: special.dlCode || undefined,
          slCode: special.slCode,
          isFee: false,
          reason: `SPECIAL_SL:${special.slCode}`
        }
      };
    }
  }

  // 3. بررسی کارمزد (Strict Fee)
  const isStrictFee = STRICT_FEE_KEYWORDS.some(k => normalizedDesc.includes(k));
  if (isStrictFee && !normalizedDesc.includes("جبران رسوب")) {
    return {
      status: "RESOLVED",
      data: {
        foundName: "هزینه بانکی",
        isFee: true,
        reason: "Strict Fee Keyword"
      }
    };
  }

  // 4. بررسی تنخواه‌داران
  const matchingPettyCash = PETTY_CASH_HOLDERS.find(
    h => cleanName.includes(h) || normalizedDesc.includes(h)
  );
  if (matchingPettyCash) {
    const personAcc = await findAccountCode(matchingPettyCash);
    if (personAcc && personAcc.dlCode) {
      return {
        status: "RESOLVED",
        data: {
          dlCode: personAcc.dlCode,
          dlType: personAcc.dlType,
          foundName: personAcc.foundName,
          isFee: false,
          reason: "SPECIAL_SL:111003"
        }
      };
    }
  }

  // 5. بررسی انتقال بانکی
  const hasTransferKeyword = TRANSFER_TRIGGERS.some(k => normalizedDesc.includes(k));
  if (hasTransferKeyword) {
    const recoveredBank = recoverBankFromDescription(normalizedDesc, hostDLCode);
    if (recoveredBank) {
      return {
        status: "RESOLVED",
        data: {
          dlCode: recoveredBank.code,
          foundName: recoveredBank.title,
          isFee: false,
          reason: "Regex Detected Bank"
        }
      };
    }
  }

  // 6. جستجوی مستقیم در دیتابیس
  if (cleanName.length > 2) {
    const acc = await findAccountCode(cleanName);
    if (acc && acc.dlCode) {
      console.log(`✅ Direct Match Found: ${cleanName} -> ${acc.dlCode}`);
      return {
        status: "RESOLVED",
        data: {
          dlCode: acc.dlCode,
          dlType: acc.dlType,
          foundName: acc.foundName,
          isFee: false,
          reason: "Direct Database Match"
        }
      };
    }
  }

  // 7. استخراج نام از "توسط ..."
  const personMatch = normalizedDesc.match(/توسط\s+([\u0600-\u06FF\s]+)/);
  if (personMatch && personMatch[1]) {
    const extractedName = personMatch[1].trim().split(" ").slice(0, 3).join(" ");
    if (extractedName.length > 3) {
      const acc = await findAccountCode(extractedName);
      if (acc && acc.dlCode) {
        return {
          status: "RESOLVED",
          data: {
            dlCode: acc.dlCode,
            dlType: acc.dlType,
            foundName: acc.foundName,
            isFee: false,
            reason: "Extracted Person Name Match"
          }
        };
      }
    }
  }

  // 8. هزینه بانکی مبالغ کم
  const hasFeeKeywordLegacy = FEE_KEYWORDS.some(k => normalizedDesc.includes(k));
  const isSmallAmount = amount < 3000000;
  if (hasFeeKeywordLegacy && isSmallAmount) {
    return {
      status: "RESOLVED",
      data: {
        foundName: "هزینه بانکی",
        isFee: true,
        reason: "Legacy Fee Keyword"
      }
    };
  }

  console.log(`📡 No local match for "${cleanName}". Sending to AI...`);
  return {
    status: "NEEDS_AI",
    aiPayload: {
      id: Math.random().toString(36).substring(7),
      amount,
      partyName,
      description: normalizedDesc,
      candidates: []
    }
  };
}


// ۲. تابع جدید برای درخواست گروهی (Batch AI)
async function batchDecisionAI(
  items: any[],
  mode: string
): Promise<Record<string, { dlCode?: string; dlType?: number; foundName?: string; isFee?: boolean; reason?: string }>> {
  if (items.length === 0) return {};

  console.log(`🤖 Batch AI Processing for ${items.length} items...`);

  // خلاصه‌سازی آیتم‌ها برای کاهش توکن
  const promptList = items.map((item, index) => {
    return `ID: ${item.id}
    Desc: "${item.description}"
    Party: "${item.partyName}"
    Amt: ${item.amount}
    Candidates: ${JSON.stringify(item.candidates.map((c: any) => `${c.code}:${c.name}`))}`;
  }).join("\n---\n");

  const prompt = `
  You are an expert Chief Accountant. Analyze these ${items.length} transactions and map them to the correct DL Code.
  
  Global Context:
  - Type: ${mode}
  
  Rules:
  1. **Self Transfer** (keywords: "آذر یورد", "خودم", "جبران") -> If a bank candidate exists, select it. If not, mark as UNKNOWN (do not force a person).
  2. **Name Match** -> If a Candidate matches the Party/Desc, select it.
  3. **Fees** -> If context implies bank fee, set "isFee": true.
  
  Output JSON format:
  {
    "decisions": {
       "ID_FROM_INPUT": { "decision": "SELECTED_CODE" | "IS_FEE" | "UNKNOWN", "code": "...", "reason": "..." }
    }
  }
  `;

  try {
    const aiResponse = await gpt5Client.chat.completions.create({
      model: AI_MODELS.GPT5_MINI, // مدل سریع و ارزان
      messages: [
        { role: "system", content: "Output valid JSON object only." },
        { role: "user", content: prompt + "\n\nData List:\n" + promptList }
      ],
      temperature: 0.0,
      response_format: { type: "json_object" }
    });

    const content = aiResponse.choices[0].message.content as string;
    const result = JSON.parse(content || "{}");
    const decisions = result.decisions || {};

    // تبدیل خروجی AI به فرمت استاندارد ما
    const mappedResults: Record<string, any> = {};

    items.forEach(item => {
      const dec = decisions[item.id];
      if (!dec) return;

      if (dec.decision === "IS_FEE") {
        mappedResults[item.id] = { foundName: "هزینه بانکی", isFee: true, reason: dec.reason };
      } else if (dec.decision === "SELECTED_CODE" && dec.code) {
        // پیدا کردن آبجکت کامل کاندیدا برای گرفتن dlType
        const selectedCand = item.candidates.find((c: any) => c.code == dec.code);
        mappedResults[item.id] = {
          dlCode: dec.code,
          dlType: selectedCand?.dlType, // بازیابی dlType از کاندیداها
          foundName: selectedCand?.name || "AI Selected",
          isFee: false,
          reason: dec.reason
        };
      } else {
        mappedResults[item.id] = { foundName: "نامشخص", isFee: false, reason: "AI Unknown" };
      }
    });

    return mappedResults;

  } catch (e) {
    console.error("Batch AI Failed:", e);
    return {};
  }
}

// ---------------------------------------------------------
// 🚀 جایگزین تابع اصلی syncToRahkaranSystem
// ---------------------------------------------------------


export async function syncToRahkaranSystem(payload: SyncPayload): Promise<RahkaranSyncResult> {
  try {
    console.log("\n---------------------------------------------------")
    console.log("🚀 STARTING PIPELINE (PARALLEL FAST MODE)")
    console.log("---------------------------------------------------")

    const { mode, items, bankDLCode, branchId } = payload
    const isDeposit = mode === "deposit"
    const FIXED_BANK_DL = bankDLCode
    const FIXED_BANK_SL = "111005"
    const DEPOSIT_SL_CODE = "211002"
    const WITHDRAWAL_SL_CODE = "111901"
    const successfulTrackingCodes: string[] = []
    const debugDecisions: any[] = []

    const safeDate = payload.date; // تاریخ شمسی
    const jalaliDate = payload.description?.match(/\d{4}\/\d{2}\/\d{2}/)?.[0] || safeDate

    // هدر سند (تک بار)
    const headernormalizedDesc = await generateHumanHeader(jalaliDate)
    console.log("✅ Header:", headernormalizedDesc)
    const safeHeaderDesc = escapeSql(headernormalizedDesc)

    // =========================================================
    // ⚡ تابع پردازش تکی (Logic Unit)
    // =========================================================
    const processSingleItem = async (item: any) => {
      if (!item.amount || item.amount === 0) return null;

      let partyName = item.partyName || "نامشخص";
      const rawDesc = item.desc || "";

      // --- فیکس: استخراج دقیق‌تر نام برای بانک ملی ---
      // بانک ملی معمولاً می‌نویسد: "حواله ساتنا به شرکت ..." یا "واریز توسط ..."
      // ریجکس قبلی شما ممکن بود "به" یا "شرکت" را نادیده بگیرد.
      const strictNameMatch = rawDesc.match(/(?:به\s+شرکت|به\s+آقای|به\s+خانم|به\s+نام|توسط)\s+([\u0600-\u06FF\s]+)/);

      if (strictNameMatch && strictNameMatch[1]) {
        const extracted = strictNameMatch[1].trim();
        // جلوگیری از اینکه کلماتی مثل "بانک" یا "ساتنا" به عنوان اسم بروند
        if (extracted.length > 3 && !extracted.includes("بانک") && !extracted.includes("ساتنا")) {
          partyName = extracted;
        }
      }

      // تمیز کردن نام برای جستجو
      const cleanName = partyName.replace(/Unknown|نامشخص|موجودی بانکهای ریالی|پیر سرجمع/gi, "").trim();

      // مقادیر پیش‌فرض
      let res = {
        partyName,
        rawDesc,
        cleanName,
        amount: item.amount,
        tracking: item.tracking,
        finalDLCode: undefined as string | undefined,
        finalFoundName: "نامشخص",
        // پیش‌فرض معین را فعلاً خالی می‌گذاریم تا پایین تصمیم بگیریم
        finalSL: undefined as string | undefined,
        finalIsFee: false,
        finalReason: ""
      };

      // --- شروع تشخیص ---

      // 1. کارمزد (Strict Fee)
      const isStrictFee = STRICT_FEE_KEYWORDS.some(k => rawDesc.includes(k))
      if (isStrictFee && !rawDesc.includes("جبران رسوب")) {
        res.finalIsFee = true; res.finalFoundName = "هزینه کارمزد بانکی"; res.finalSL = "621105"; res.finalReason = "Strict Fee";
        return res;
      }

      // 2. تنخواه (Petty Cash)
      const isPettyCashHolder = PETTY_CASH_HOLDERS.some(h => cleanName.includes(h) || rawDesc.includes(h))
      if (isPettyCashHolder) {
        let targetName = PETTY_CASH_HOLDERS.find(h => cleanName.includes(h) || rawDesc.includes(h)) || cleanName
        const personAcc = await findAccountCode(targetName)
        if (personAcc.dlCode) {
          res.finalDLCode = personAcc.dlCode; res.finalFoundName = personAcc.foundName; res.finalSL = "111003"; res.finalReason = "Petty Cash";
          return res;
        }
      }

      // 3. قوانین هوشمند (Smart Rule - بیمه، مالیات، ...)
      const smartMatch = await findSmartRule(rawDesc, partyName)
      if (smartMatch) {
        // اگر کد عمومی بانک را برگرداند، نادیده بگیر و ادامه بده
        if (!["111005", "111003"].includes(smartMatch.code)) {
          res.finalFoundName = smartMatch.title; res.finalReason = `SMART:${smartMatch.code}`;
          if (smartMatch.type === "SL" || ["211003", "211004", "621105"].includes(smartMatch.code)) {
            res.finalSL = smartMatch.code;
          } else {
            res.finalDLCode = smartMatch.code;
          }
          return res;
        }
      }

      // 4. جستجوی پیشرفته (Smart Finder)
      const decision = await smartAccountFinder(partyName, rawDesc, item.amount, mode as any, bankDLCode)
      if (decision.dlCode || decision.isFee) {
        res.finalDLCode = decision.dlCode; res.finalFoundName = decision.foundName; res.finalIsFee = decision.isFee || false; res.finalReason = decision.reason || "Smart Finder";
        if (decision.reason?.startsWith("SPECIAL_SL:")) res.finalSL = decision.reason.split(":")[1];
      }

      // --- اصلاحات نهایی ---

      // اصلاح شرکت‌هایی که اشتباهی معین بانک (111005) گرفته‌اند
      if (res.finalSL === "111005" && res.finalDLCode && (!res.finalDLCode.startsWith("200") || res.finalDLCode === "200000")) {
        res.finalSL = isDeposit ? DEPOSIT_SL_CODE : WITHDRAWAL_SL_CODE
      }

      // اصلاح کارمزد
      if (res.finalDLCode === "FEE" || res.finalIsFee) {
        res.finalSL = "621105"; res.finalDLCode = undefined; res.finalFoundName = "هزینه کارمزد بانکی";
      }

      // اصلاح کد معین تنخواه در جای تفصیلی
      if (res.finalDLCode === "111003") {
        res.finalSL = "111003";
        const retryPerson = await findAccountCode(cleanName);
        res.finalDLCode = retryPerson.dlCode || undefined;
        if (retryPerson.foundName !== "نامشخص") res.finalFoundName = retryPerson.foundName;
      }

      return res;
    }

    // =========================================================
    // 🔥 اجرای همزمان (Parallel Execution)
    // =========================================================
    console.log(`⚡ Processing ${items.length} items simultaneously...`);
    const processedResults = await Promise.all(items.map(processSingleItem));

    const validItems = processedResults.filter(i => i !== null) as any[];

    // =========================================================
    // ⚡ تولید شرح‌ها (Batch Generation) - رفع مشکل شرح چرت و پرت
    // =========================================================
    const finalItems = await Promise.all(validItems.map(async (item) => {
      // اولویت نام: 1. نام پیدا شده در دیتابیس 2. نام تمیز شده 3. نام خام
      let displayName = item.finalFoundName;

      if (!displayName || displayName === "نامشخص" || displayName.includes("موجودی بانک")) {
        displayName = item.cleanName && item.cleanName.length > 2 ? item.cleanName : item.partyName;
      }

      // تولید شرح با نام نهایی
      const humanDesc = await humanizenormalizedDesc(item.rawDesc, displayName, mode as any);
      return { ...item, humanDesc };
    }));

    // =========================================================
    // ساخت SQL
    // =========================================================
    let sqlItemsBuffer = ""
    let currentRowIndex = 1

    for (const item of finalItems) {
      const safeDesc = escapeSql(item.humanDesc)
      debugDecisions.push({ Name: item.partyName, Decision: item.finalDLCode || item.finalSL, Mapped: item.finalFoundName, Desc: item.humanDesc })
      successfulTrackingCodes.push(item.tracking || "")

      const dlValue = item.finalDLCode ? `N'${item.finalDLCode}'` : "NULL"

      // ساخت رشته Insert (عیناً از کد قبل کپی شده و فقط متغیرها جایگزین شدند)
      sqlItemsBuffer += `
            SET @Amount = ${item.amount};
            SET @Desc = N'${safeDesc}';
            SET @Str_PartySLCode = N'${item.finalSL}'; 
            SET @Str_PartyDLCode = ${dlValue}; 
            SET @Str_BankSLCode = N'${FIXED_BANK_SL}'; 
            SET @Str_BankDLCode = N'${FIXED_BANK_DL}';
            
            -- تنظیمات معین/تفصیلی
            SET @Ref_SL = NULL; SELECT TOP 1 @Ref_SL = SLID, @Ref_GL = GLRef FROM [FIN3].[SL] WHERE Code = @Str_PartySLCode;
            IF @Ref_SL IS NULL SELECT TOP 1 @Ref_SL = SLID, @Ref_GL = GLRef FROM [FIN3].[SL] WHERE Code = CASE WHEN ${isDeposit ? 1 : 0} = 1 THEN '${DEPOSIT_SL_CODE}' ELSE '${WITHDRAWAL_SL_CODE}' END;
            
            SELECT TOP 1 @Ref_AccountGroup = AccountGroupRef FROM [FIN3].[GL] WHERE GLID = @Ref_GL;
            SET @Ref_DL = NULL; SET @Ref_DLType = NULL; SET @Var_DLLevel = 4;
            
            IF @Str_PartyDLCode IS NOT NULL
            BEGIN
                 SELECT TOP 1 @Ref_DL = DLID, @Ref_DLType = DLTypeRef FROM [FIN3].[DL] WHERE Code = @Str_PartyDLCode;
                 IF @Ref_DL IS NULL SET @Str_PartyDLCode = NULL; 
                 ELSE BEGIN
                     SELECT TOP 1 @RealLevel = [Level] FROM [FIN3].[DLTypeRelation] WHERE SLRef = @Ref_SL AND DLTypeRef = @Ref_DLType;
                     IF @RealLevel IS NOT NULL SET @Var_DLLevel = @RealLevel;
                 END
            END

            -- تنظیمات بانک
            SET @Ref_BankSL = NULL; SELECT TOP 1 @Ref_BankSL = SLID, @Ref_BankGL = GLRef FROM [FIN3].[SL] WHERE Code = @Str_BankSLCode;
            SELECT TOP 1 @Ref_BankAccountGroup = AccountGroupRef FROM [FIN3].[GL] WHERE GLID = @Ref_BankGL;
            SET @Ref_BankDL = NULL; SET @Ref_BankDLType = NULL;
            SELECT TOP 1 @Ref_BankDL = DLID, @Ref_BankDLType = DLTypeRef FROM [FIN3].[DL] WHERE Code = @Str_BankDLCode;

            -- INSERT ردیف طرف حساب
            EXEC [Sys3].[spGetNextId] 'FIN3.VoucherItem', @Id = @VoucherItemID OUTPUT;
            INSERT INTO [FIN3].[VoucherItem] (VoucherItemID, VoucherRef, BranchRef, SLRef, SLCode, GLRef, AccountGroupRef, Debit, Credit, Description, RowNumber, IsCurrencyBased, DLLevel4, DLTypeRef4, DLLevel5, DLTypeRef5, DLLevel6, DLTypeRef6)
            VALUES (@VoucherItemID, @VoucherID, @BranchRef, @Ref_SL, CAST(@Str_PartySLCode AS NVARCHAR(50)), @Ref_GL, @Ref_AccountGroup, ${isDeposit ? "0" : "@Amount"}, ${isDeposit ? "@Amount" : "0"}, @Desc, ${currentRowIndex}, 0,
            CASE WHEN @Var_DLLevel = 4 AND @Str_PartyDLCode IS NOT NULL THEN CAST(@Str_PartyDLCode AS NVARCHAR(50)) ELSE NULL END, CASE WHEN @Var_DLLevel = 4 AND @Str_PartyDLCode IS NOT NULL THEN @Ref_DLType ELSE NULL END,
            CASE WHEN @Var_DLLevel = 5 AND @Str_PartyDLCode IS NOT NULL THEN CAST(@Str_PartyDLCode AS NVARCHAR(50)) ELSE NULL END, CASE WHEN @Var_DLLevel = 5 AND @Str_PartyDLCode IS NOT NULL THEN @Ref_DLType ELSE NULL END,
            CASE WHEN @Var_DLLevel = 6 AND @Str_PartyDLCode IS NOT NULL THEN CAST(@Str_PartyDLCode AS NVARCHAR(50)) ELSE NULL END, CASE WHEN @Var_DLLevel = 6 AND @Str_PartyDLCode IS NOT NULL THEN @Ref_DLType ELSE NULL END);

            -- INSERT ردیف بانک
            EXEC [Sys3].[spGetNextId] 'FIN3.VoucherItem', @Id = @VoucherItemID OUTPUT;
            INSERT INTO [FIN3].[VoucherItem] (VoucherItemID, VoucherRef, BranchRef, SLRef, SLCode, GLRef, AccountGroupRef, Debit, Credit, Description, RowNumber, IsCurrencyBased, DLLevel4, DLTypeRef4, DLLevel5, DLTypeRef5, DLLevel6, DLTypeRef6)
            VALUES (@VoucherItemID, @VoucherID, @BranchRef, @Ref_BankSL, CAST(@Str_BankSLCode AS NVARCHAR(50)), @Ref_BankGL, @Ref_BankAccountGroup, ${isDeposit ? "@Amount" : "0"}, ${isDeposit ? "0" : "@Amount"}, @Desc, ${currentRowIndex + 1}, 0, CAST(@Str_BankDLCode AS NVARCHAR(50)), @Ref_BankDLType, NULL, NULL, NULL, NULL);
         `;
      currentRowIndex += 2;
    }

    if (finalItems.length > 0) {
      console.log("📋 DECISION REPORT:", JSON.stringify(debugDecisions, null, 2))

      // رشته SQL نهایی (بدون تغییر)
      const finalSql = `
          SET NOCOUNT ON; SET XACT_ABORT ON;
          DECLARE @ErrorMessage NVARCHAR(4000);
          DECLARE @VoucherID BIGINT; DECLARE @VoucherNumber BIGINT; DECLARE @DailyNumber INT;
          DECLARE @RefNumStr NVARCHAR(50); DECLARE @Sequence BIGINT;
          DECLARE @FiscalYearRef BIGINT; DECLARE @BranchRef BIGINT = ${branchId ? branchId : "NULL"};
          DECLARE @LedgerRef BIGINT = 1; DECLARE @VoucherTypeRef BIGINT = 30; DECLARE @UserRef INT = 1;
          DECLARE @Date NVARCHAR(20) = N'${safeDate}';
          DECLARE @Amount DECIMAL(18,0); DECLARE @Desc NVARCHAR(MAX);
          DECLARE @Str_PartySLCode NVARCHAR(50); DECLARE @Str_PartyDLCode NVARCHAR(50);
          DECLARE @Str_BankSLCode NVARCHAR(50); DECLARE @Str_BankDLCode NVARCHAR(50);
          DECLARE @Ref_SL BIGINT; DECLARE @Ref_GL BIGINT; DECLARE @Ref_AccountGroup BIGINT;
          DECLARE @Ref_BankSL BIGINT; DECLARE @Ref_BankGL BIGINT; DECLARE @Ref_BankAccountGroup BIGINT;
          DECLARE @Ref_DL BIGINT; DECLARE @Ref_DLType BIGINT; DECLARE @Var_DLLevel INT;
          DECLARE @Ref_BankDL BIGINT; DECLARE @Ref_BankDLType BIGINT;
          DECLARE @VoucherItemID BIGINT; DECLARE @VoucherLockID BIGINT; DECLARE @RealLevel INT;

          BEGIN TRY
            BEGIN TRANSACTION;
            SELECT TOP 1 @BranchRef = BranchID FROM [GNR3].[Branch];
            IF @BranchRef IS NULL THROW 51000, 'Error: No Branch found.', 1;
            SELECT TOP 1 @FiscalYearRef = FiscalYearRef FROM [GNR3].[LedgerFiscalYear] WHERE LedgerRef = @LedgerRef AND StartDate <= @Date AND EndDate >= @Date;
            IF @FiscalYearRef IS NULL SELECT TOP 1 @FiscalYearRef = FiscalYearRef FROM [GNR3].[LedgerFiscalYear] WHERE LedgerRef = @LedgerRef ORDER BY EndDate DESC;
            
            SELECT @VoucherNumber = ISNULL(MAX(Number), 0) + 1 FROM [FIN3].[Voucher] WITH (UPDLOCK, HOLDLOCK) WHERE FiscalYearRef = @FiscalYearRef AND LedgerRef = @LedgerRef AND VoucherTypeRef = @VoucherTypeRef;
            IF @VoucherNumber IS NULL SET @VoucherNumber = 1;
            
            SET @Sequence = @VoucherNumber; SET @RefNumStr = CAST(@VoucherNumber AS NVARCHAR(50));
            WHILE EXISTS (SELECT 1 FROM [FIN3].[Voucher] WHERE FiscalYearRef = @FiscalYearRef AND LedgerRef = @LedgerRef AND (ReferenceNumber = @RefNumStr OR Sequence = @Sequence))
            BEGIN SET @VoucherNumber = @VoucherNumber + 1; SET @Sequence = @VoucherNumber; SET @RefNumStr = CAST(@VoucherNumber AS NVARCHAR(50)); END

            SELECT @DailyNumber = ISNULL(MAX(DailyNumber), 0) + 500 FROM [FIN3].[Voucher] WITH (UPDLOCK, SERIALIZABLE) WHERE LedgerRef = @LedgerRef AND BranchRef = @BranchRef AND FiscalYearRef = @FiscalYearRef AND Date = @Date;
            
            EXEC [Sys3].[spGetNextId] 'FIN3.Voucher', @Id = @VoucherID OUTPUT;
            INSERT INTO [FIN3].[Voucher] (VoucherID, LedgerRef, FiscalYearRef, BranchRef, Number, Date, VoucherTypeRef, Creator, CreationDate, LastModifier, LastModificationDate, IsExternal, Description, State, IsTemporary, IsCurrencyBased, ShowCurrencyFields, DailyNumber, Sequence)
            VALUES (@VoucherID, @LedgerRef, @FiscalYearRef, @BranchRef, @VoucherNumber, @Date, @VoucherTypeRef, @UserRef, GETDATE(), @UserRef, GETDATE(), 0, N'${safeHeaderDesc}', 0, 0, 0, 0, @DailyNumber, @Sequence);
            
            EXEC [Sys3].[spGetNextId] 'FIN3.VoucherLock', @Id = @VoucherLockID OUTPUT;
            INSERT INTO [FIN3].[VoucherLock] (VoucherLockID, VoucherRef, UserRef, LastModificationDate) VALUES (@VoucherLockID, @VoucherID, @UserRef, GETDATE());

            ${sqlItemsBuffer}

            UPDATE [FIN3].[Voucher] SET State = 1 WHERE VoucherID = @VoucherID;
            COMMIT TRANSACTION;
            SELECT 'Success' AS Status, @VoucherNumber AS VoucherNum, @DailyNumber AS DailyNum, @RefNumStr AS RefNum;
          END TRY
          BEGIN CATCH
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
            SET @ErrorMessage = ERROR_MESSAGE();
            THROW 51000, @ErrorMessage, 1;
          END CATCH
        `;

      const sqlRes = await executeSql(finalSql)
      if (sqlRes && sqlRes[0]?.Status === "Success") {
        return { success: true, docId: sqlRes[0].VoucherNum.toString(), message: "OK", processedTrackingCodes: successfulTrackingCodes }
      } else {
        throw new Error(sqlRes?.[0]?.ErrMsg || "Unknown SQL Error")
      }
    }
    return { success: true, message: "No items" }
  } catch (error: any) {
    console.error("🔥 FATAL:", error)
    return { success: false, error: error.message }
  }
}
