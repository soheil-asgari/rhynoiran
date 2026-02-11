module.exports = [
"[project]/Desktop/rhyno-iran/lib/arvanapi.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AI_MODELS",
    ()=>AI_MODELS,
    "embeddingClient",
    ()=>embeddingClient,
    "geminiClient",
    ()=>geminiClient,
    "gpt5",
    ()=>gpt5,
    "gpt5Client",
    ()=>gpt5Client
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/openai/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/openai/client.mjs [app-rsc] (ecmascript) <export OpenAI as default>");
;
const gpt5Client = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
    apiKey: process.env.ARVAN_API_KEY,
    baseURL: "https://arvancloudai.ir/gateway/models/GPT-5-Mini/00CY8lXKXPAsfYWSXH3FELsumI_9aePBgcOxxQ6rsDS1hlhp_8BjWAGz2vsKEfzpiPXdWvQ9HqXj7hsuur36Wto8tV6WSvSASE__KEAm-O1C90o5GYddPRjvKRHEadEzvymkVTQRf2wltLCpt4uD_RvN3uGc05Ma0FmhnnUY7Kri18vgC5UE-KEFhfWjWp6iWOUqQt2k23hfGpJYgKOZoBFfW9dDAYuzyosT6sOIORC6xCbagPzWoQHo/v1"
});
const geminiClient = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
    apiKey: process.env.ARVAN_API_KEY,
    baseURL: "https://arvancloudai.ir/gateway/models/Gemini-2.5-Pro/1_JS1NTxmEW4GkOR_6rOkB4LeL4VYdgfmDe6IvW1B6aH8m-6On7cHNaT7Vk5jb42YAeFbZPMr0ZglWI8Dhf9JqC9eHZrOpBSlvvIWfvYtDFagF4I2rnhgutxiiFJlLOz8KLOpt5TqmoXnDoKQ0_TF25Qi74gmoOOV3HgCZG8HCZNEX_fXsOAPMUoWra9sRCdL0fkmpi8QPp-xvW5rxCTZeL2qnc9HVNOH640aRTvQHYXEXBXKiSYNeDZpqR-UmPoKCM/v1"
});
const embeddingClient = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
    apiKey: process.env.ARVAN_API_KEY,
    baseURL: "https://arvancloudai.ir/gateway/models/Bge-m3/MbtQE83ppr6qivkw8BYi3dfrk08uLo9BJffmH33drPAi8-TKSzO_VBvXgQqp-ha2M8-QlBVYJ8XeHsFDb_S3pZa2CEPMZVP1yGzCrB0EqGYA5JBNKJ8VyfIPiDiTYjH3KfsDbldX1znSzKIHlSRVFr1OwZ_k7zHE6tUHXoolytZRmDIzwcTugLTPZ4-VE_8QLeun0xRyUKtHrKrKd3rgba_JcLnhFMUpgJH7iMupQS-f7A/v1"
});
const gpt5 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
    apiKey: process.env.ARVAN_API_KEY,
    baseURL: "https://arvancloudai.ir/gateway/models/GPT-5/VD1yD7dE6Xvpr-tHXouRk5wY1hAn_ftuLNtVilk50rBQ2c2kgve4f88jyc8oaNE44wMTcS-IuWnSL4-pCjN3GiRr_zQH-Cs8N0hlTBARdsJhhFLKx7akvYeIFGfN_9INbKu-v_ykfc1_h4Uyh7CrD9LEHKZ5qOoBDwG-k4Nh452fPWoVxg8pY7vJIJzGPF2IpeDJM08za2CcAIxwIhG_uE2tMosGqaWT7w7rqBIREkI/v1"
});
const AI_MODELS = {
    GPT5_MINI: "GPT-5-Mini-w92wh",
    GEMINI_PRO: "Gemini-2-5-Pro-toh3v",
    Embeddings: "Bge-m3-ykjpn",
    GPT5: "GPT-5-tyy1b"
};
}),
"[project]/Desktop/rhyno-iran/lib/services/bankIntelligence.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "INTERNAL_BANK_ACCOUNTS",
    ()=>INTERNAL_BANK_ACCOUNTS,
    "auditVoucherWithAI",
    ()=>auditVoucherWithAI,
    "detectBankInfoByNumber",
    ()=>detectBankInfoByNumber,
    "detectFee",
    ()=>detectFee,
    "detectFeeWithAI",
    ()=>detectFeeWithAI,
    "extractCounterpartyBankWithAI",
    ()=>extractCounterpartyBankWithAI,
    "findBestEntitiesByEmbedding",
    ()=>findBestEntitiesByEmbedding,
    "findSmartRule",
    ()=>findSmartRule,
    "generateCleanDescription",
    ()=>generateCleanDescription,
    "matchAccountByDescriptionAI",
    ()=>matchAccountByDescriptionAI,
    "matchBankByNumber",
    ()=>matchBankByNumber,
    "recoverBankFromDescription",
    ()=>recoverBankFromDescription,
    "verifyNameMatch",
    ()=>verifyNameMatch,
    "verifyWithAI",
    ()=>verifyWithAI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/arvanapi.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/db.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const INTERNAL_BANK_ACCOUNTS = [
    {
        // بانک ملی شعبه مرکزی مراغه (کد 200001)
        keywords: [
            "0104813180001",
            "104813180001",
            "813180001",
            "18000101048131" // حالت معکوس احتمالی (کد شعبه در آخر)
        ],
        dl: "200001",
        title: "بانک ملی شعبه مرکزی مراغه"
    },
    {
        // بانک اقتصاد نوین شعبه مراغه (حساب جاری اصلی - کد 200002)
        keywords: [
            "1021261161111",
            "2611611111021",
            "261161111",
            "1021261" // کد شعبه و شماره کوتاه
        ],
        dl: "200002",
        title: "بانک اقتصاد نوین شعبه مراغه (حساب جاری)"
    },
    {
        // بانک اقتصاد نوین شعبه مراغه (حساب دوم - کد 200003)
        keywords: [
            "102185061161111",
            "161161118501021",
            "16116111850",
            "85061161111",
            "6116111850" // بخش اصلی حساب بدون شعبه
        ],
        dl: "200003",
        title: "بانک اقتصاد نوین شعبه مراغه (حساب دوم)"
    },
    {
        // بانک پاسارگاد شعبه مرکزی مراغه (کد 200004)
        keywords: [
            "16048100100425641",
            "100425641",
            "0425641160481001" // معکوس احتمالی
        ],
        dl: "200004",
        title: "بانک پاسارگاد شعبه مرکزی مراغه"
    },
    {
        // بانک تجارت مراغه (کد 200005)
        keywords: [
            "546093999" // استاندارد
        ],
        dl: "200005",
        title: "بانک تجارت مراغه"
    },
    {
        // بانک سپه شعبه مراغه (حساب اول - کد 200006)
        keywords: [
            "1669252000",
            "1669252",
            "92521669" // معکوس احتمالی
        ],
        dl: "200006",
        title: "بانک سپه شعبه مراغه"
    },
    {
        // بانک سپه شعبه مراغه (حساب دوم - کد 200007)
        keywords: [
            "540947000",
            "540947",
            "0947540"
        ],
        dl: "200007",
        title: "بانک سپه شعبه مراغه"
    },
    {
        // بانک آینده شعبه مراغه (حساب اول - کد 200010)
        keywords: [
            "0100127174001",
            "100127174001",
            "127174001",
            "7400101001271" // معکوس احتمالی
        ],
        dl: "200010",
        title: "بانک آینده شعبه مراغه"
    },
    {
        // بانک آینده شعبه مراغه (حساب دوم - کد 200019)
        keywords: [
            "0201734828005",
            "201734828005",
            "734828005",
            "8280050201734" // معکوس احتمالی
        ],
        dl: "200019",
        title: "بانک آینده شعبه مراغه"
    },
    {
        // بانک ملی مراغه (کد 200026)
        keywords: [
            "0223789681001",
            "223789681001",
            "0171056896",
            "171056896" // کارت بدون صفر
        ],
        dl: "200026",
        title: "بانک ملی مراغه"
    },
    {
        // بانک مسکن مرکزی مراغه (کد 200033)
        keywords: [
            "14005303749",
            "5303749",
            "037491400530" // معکوس احتمالی
        ],
        dl: "200033",
        title: "بانک مسکن مرکزی مراغه"
    },
    {
        // بانک ملت شعبه بهشتی مراغه (کد 200034)
        keywords: [
            "9880346828" // استاندارد
        ],
        dl: "200034",
        title: "بانک ملت شعبه بهشتی مراغه"
    },
    {
        // بانک کارآفرین شهید بهشتی (کد 200035)
        keywords: [
            "0101684239601",
            "101684239601",
            "1684239601" // کوتاه
        ],
        dl: "200035",
        title: "بانک کار آفرین شهید بهشتی"
    },
    {
        // بانک ملی مراغه (طرح مهربانی - کد 200036)
        keywords: [
            "0364507742001",
            "364507742001",
            "64507742001",
            "IR4801700000000364507742001"
        ],
        dl: "200036",
        title: "بانک ملی مراغه (طرح مهربانی)"
    },
    {
        // بانک کارآفرین شهید بهشتی (حساب دیگر - کد 200037)
        keywords: [
            "3201784853609",
            "784853609" // کوتاه
        ],
        dl: "200037",
        title: "بانک کار آفرین شهید بهشتی (شعبه بهشتی)"
    },
    {
        // بانک ملی مراغه (حساب جدید - کد 200038)
        keywords: [
            "0233196898007",
            "233196898007",
            "33196898007" // کوتاه
        ],
        dl: "200038",
        title: "بانک ملی مراغه - حساب جدید"
    },
    {
        // بانک اقتصاد نوین مراغه (حساب سپرده - کد 200039)
        keywords: [
            "102175061161111",
            "750611611111021",
            "75061161111" // کوتاه
        ],
        dl: "200039",
        title: "بانک اقتصاد نوین مراغه - حساب سپرده"
    },
    {
        // بانک ملت شعبه سردار جنگل مراغه (کد 200040)
        keywords: [
            "2324874267" // استاندارد
        ],
        dl: "200040",
        title: "بانک ملت شعبه سردار جنگل مراغه"
    },
    {
        // بانک کارآفرین شهید بهشتی (کد 200042)
        keywords: [
            "1102009952609",
            "2009952609" // کوتاه
        ],
        dl: "200042",
        title: "بانک کار آفرین شهید بهشتی"
    }
];
function toEnglishDigits(str) {
    return str.replace(/[۰-۹]/g, (d)=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString()).replace(/[٠-٩]/g, (d)=>"٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}
function matchBankByNumber(numberStr) {
    // 1. تمیزکاری ورودی
    const cleanInput = toEnglishDigits(numberStr).replace(/[^0-9]/g, "");
    if (cleanInput.length < 5) return null;
    let bestMatch = null;
    let maxMatchLength = 0;
    for (const bank of INTERNAL_BANK_ACCOUNTS){
        for (const key of bank.keywords){
            // 2. تمیزکاری کلید
            const cleanKey = toEnglishDigits(key).replace(/[^0-9]/g, "");
            if (!cleanKey) continue;
            // 3. بررسی تطابق دو طرفه
            if (cleanInput.includes(cleanKey) || cleanKey.includes(cleanInput)) {
                // طول بخش مشترک را پیدا می‌کنیم (معمولا طولِ کوچکترِ این دو است)
                // اما اینجا چون بحث 'includes' است، طول cleanKey مهم است اگر ورودی بزرگتر باشد
                const matchLen = Math.min(cleanInput.length, cleanKey.length);
                // شرط اطمینان (حداقل 5 رقم)
                if (matchLen >= 5) {
                    // 🔥 تغییر حیاتی: اگر این تطابق "طولانی‌تر" از قبلی است، آن را نگه دار
                    // این باعث می‌شود 161161118501021 (طولانی) برنده شود، نه 16116111850 (کوتاه)
                    if (matchLen > maxMatchLength) {
                        maxMatchLength = matchLen;
                        bestMatch = {
                            dlCode: bank.dl,
                            title: bank.title
                        };
                    }
                }
            }
        }
    }
    // در نهایت بهترین گزینه را برگردان
    return bestMatch;
}
function detectBankInfoByNumber(identifier, excludeDLCode) {
    const DEFAULT = {
        slCode: "111005",
        dlCode: "200001",
        bankName: "بانک نامشخص (پیش‌فرض)"
    };
    if (!identifier) return DEFAULT;
    // تمیزکاری ورودی: حذف تمام غیر اعداد
    const cleanInput = identifier.replace(/\D/g, "") // \D یعنی هر چیزی غیر از عدد
    ;
    if (cleanInput.length < 5) return DEFAULT;
    for (const bank of INTERNAL_BANK_ACCOUNTS){
        for (const key of bank.keywords){
            // ✅ نکته مهم: تمیزکاری کلیدهای کانفیگ قبل از مقایسه
            const cleanKey = key.replace(/\D/g, "");
            // مقایسه دو طرفه (شاید ورودی بخشی از کلید باشد یا برعکس)
            if (cleanInput.includes(cleanKey) || cleanKey.includes(cleanInput)) {
                // اطمینان از حداقل ۵ رقم تطابق
                const commonLen = Math.min(cleanInput.length, cleanKey.length);
                if (commonLen >= 5) {
                    return {
                        slCode: "111005",
                        dlCode: bank.dl,
                        bankName: bank.title
                    };
                }
            }
        }
    }
    return DEFAULT;
}
// تابع کمکی برای محاسبه شباهت کسینوسی در حافظه
function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let mA = 0;
    let mB = 0;
    for(let i = 0; i < vecA.length; i++){
        dotProduct += vecA[i] * vecB[i];
        mA += vecA[i] * vecA[i];
        mB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(mA) * Math.sqrt(mB));
}
async function findBestEntitiesByEmbedding(searchText, matchCount = 5) {
    try {
        // ۱. دریافت Embedding متن جستجو از طریق کلاینت جدید آروان
        // توجه: مدل Embedding-3-Large معمولاً خروجی با ابعاد بالا دارد
        const embeddingResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["embeddingClient"].embeddings.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].Embeddings,
            input: searchText.replace(/\n/g, " ")
        });
        const queryEmbedding = embeddingResponse.data[0].embedding;
        // ۲. دریافت تمام ردیف‌ها از دیتابیس آروان
        // چون pgvector نداریم، ستون embedding باید به صورت TEXT یا JSONB ذخیره شده باشد
        const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query("SELECT dl_code, title, embedding FROM public.rahkaran_entities");
        if (!rows || rows.length === 0) return [];
        // ۳. محاسبه شباهت کسینوسی در سمت سرور (Application Level)
        const results = rows.map((row)=>{
            // اگر ستون embedding در دیتابیس به صورت رشته ذخیره شده، پارسش می‌کنیم
            const rowEmbedding = typeof row.embedding === 'string' ? JSON.parse(row.embedding) : row.embedding;
            return {
                code: row.dl_code,
                title: row.title,
                similarity: cosineSimilarity(queryEmbedding, rowEmbedding)
            };
        })// ۴. فیلتر کردن بر اساس آستانه شباهت (مثلاً ۰.۳) و مرتب‌سازی
        .filter((item)=>item.similarity > 0.3).sort((a, b)=>b.similarity - a.similarity).slice(0, matchCount);
        return results;
    } catch (e) {
        console.error("❌ Arvan Embedding Search Failed:", e);
        return [];
    }
}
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
    "پخش",
    "نوید",
    "گستر",
    "آریا",
    "برتر"
]);
const FAST_FEE_KEYWORDS = [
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
    "ابطال چک",
    "عودت چک",
    "رفع سوء اثر",
    "کارمزد رفع سوء اثر",
    "صدور چک",
    "تمتی چک",
    "تمبر",
    "ضمام",
    "ضمان"
];
async function extractCounterpartyBankWithAI(description, hostDLCode) {
    // پیدا کردن اطلاعات بانک میزبان برای اینکه به AI بگوییم این را نادیده بگیر
    let hostInfo = "";
    if (hostDLCode) {
        const hostBank = INTERNAL_BANK_ACCOUNTS.find((b)=>b.dl === hostDLCode);
        if (hostBank) {
            // به AI میگوییم این شماره‌ها را ایگنور کن چون مال خودمان است
            hostInfo = `CRITICAL: You MUST IGNORE this account number (Host/My Account): ${hostBank.keywords[0]} or any similar format. Do NOT return this number.`;
        }
    }
    try {
        const completion = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "system",
                    content: `You are a bank transaction text analyzer.
          Task: Extract the *Counterparty* (Other Side) Bank Account Number from the text.
          
          Rules:
          1. ${hostInfo}
          2. Find the account number that is the SOURCE (if deposit) or DESTINATION (if withdrawal).
          3. Only return digits.
          4. If the only account number in text is the Host Account, return null.
          
          Output JSON: { "found_number": "123456789" } or { "found_number": null }`
                },
                {
                    role: "user",
                    content: `Text: "${description}"`
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0
        });
        const content = completion.choices[0].message.content;
        const result = JSON.parse(content || "{}");
        const foundNumber = result.found_number;
        if (foundNumber) {
            console.log(`🤖 AI Extracted Number: ${foundNumber}`);
            // حالا چک می‌کنیم این شماره در لیست بانک‌های ما هست یا نه
            const matchedBank = matchBankByNumber(foundNumber);
            if (matchedBank) {
                // چک نهایی امنیتی: اگر AI اشتباه کرد و دوباره کد میزبان را داد، ما جلویش را می‌گیریم
                if (hostDLCode && matchedBank.dlCode === hostDLCode) {
                    console.warn("🤖 AI returned host bank despite instructions. Ignoring.");
                    return null;
                }
                return matchedBank;
            }
        }
    } catch (e) {
        console.error("AI Extraction Failed:", e);
    }
    return null;
}
function recoverBankFromDescription(description, excludeDLCode// ✅ آرگومان جدید برای جلوگیری از انتخاب خودمان
) {
    if (!description) return null;
    // 1. نرمال‌سازی اعداد (تبدیل فارسی به انگلیسی)
    const normalizedDesc = description.replace(/[۰-۹]/g, (d)=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString()).replace(/[٠-٩]/g, (d)=>"٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
    // 2. الگوی یابی قدرتمند (Regex)
    // گروه اول: شماره‌های با جداکننده (مثل 1-611...)
    // گروه دوم: شماره‌های طولانی و پیوسته (مثل شبا یا شماره کارت یا سپرده‌های ملی)
    const accountPattern = /(\d{1,5}[-.\/]\d{1,10}[-.\/]\d{1,10}(?:[-.\/]\d{1,5})?)|(\d{10,26})/g;
    const matches = normalizedDesc.match(accountPattern);
    if (matches) {
        // 🔄 شروع جستجوی سریالی: تک تک شماره‌های پیدا شده را چک کن
        for (const rawMatch of matches){
            // تمیزکاری (حذف خط تیره و ...)
            const cleanNumber = rawMatch.replace(/[-.\/]/g, "");
            // آیا این شماره در لیست بانک‌های ما هست؟
            const detected = detectBankInfoByNumber(cleanNumber);
            // شرط 1: بانک معتبر پیدا شده باشد (کد 200001 یعنی نامشخص)
            if (detected.dlCode !== "200001") {
                // شرط 2 (حیاتی): بانک پیدا شده، نباید همان بانک میزبان باشد!
                if (excludeDLCode && detected.dlCode === excludeDLCode) {
                    console.log(`⚠️ RecoverLoop: Found Host Bank (${detected.bankName}) in desc. Skipping to next number...`);
                    continue; // ⏩ برو سراغ شماره بعدی در متن!
                }
                // اگر رسیدیم اینجا، یعنی یک بانک "غریبه" و "معتبر" پیدا کردیم. پیروزی! 🎯
                console.log(`✅ Recovered Bank from Description: ${detected.bankName} (Ref: ${cleanNumber})`);
                return {
                    code: detected.dlCode,
                    title: detected.bankName
                };
            }
        }
    }
    return null // اگر همه شماره‌ها را گشتیم و چیزی پیدا نشد
    ;
}
function verifyNameMatch(inputName, foundName) {
    const normalize = (s)=>s.replace(/[يیكک]/g, (m)=>m === "ك" ? "ک" : "ی").replace(/ئ/g, "ی").replace(/[^\w\s\u0600-\u06FF]/g, "").toLowerCase();
    const inputNorm = normalize(inputName);
    const foundNorm = normalize(foundName);
    if (inputNorm === foundNorm) return true;
    if (foundNorm.includes(inputNorm) && inputNorm.length > 4) return true;
    const inputTokens = inputNorm.split(/\s+/).filter((w)=>w.length > 2 && !GENERIC_WORDS.has(w));
    if (inputTokens.length === 0) return false;
    let matchCount = 0;
    for (const token of inputTokens){
        if (foundNorm.includes(token)) matchCount++;
    }
    return matchCount >= Math.ceil(inputTokens.length * 0.7);
}
async function detectFeeWithAI(partyName, desc, amount) {
    if (desc.includes("جبران رسوب")) {
        // اگر فرمت شماره حساب (حداقل دو خط تیره یا فرمت خاص) دیده شد
        // مثل: 1-6116111-850-10
        const hasAccountNumber = /\d+[-\/]\d+[-\/]\d+/.test(desc);
        if (hasAccountNumber) {
            console.log("🛡️ Force Override: Jobran Rosub with Account # is NOT a fee.");
            // برگرداندن false باعث می‌شود سیستم در مراحل بعد سراغ تشخیص "انتقال" برود
            return {
                isFee: false,
                reason: "جبران رسوب دارای شماره حساب (تراکنش داخلی)"
            };
        }
    }
    const normalizeText = (text)=>text ? text.replace(/[يیكک]/g, (m)=>m === "ك" ? "ک" : "ی") : "";
    const combinedSearchText = normalizeText(`${partyName} ${desc}`);
    const hasFeeKeyword = FAST_FEE_KEYWORDS.some((k)=>combinedSearchText.includes(k));
    if (amount < 10000 && (partyName === "نامشخص" || partyName === "")) {
        return {
            isFee: true,
            reason: "مبلغ ناچیز و طرف حساب نامشخص (Fast Check)"
        };
    }
    if (hasFeeKeyword) {
        return {
            isFee: true,
            reason: "تشخیص کلمه کلیدی کارمزد (Fast Check)"
        };
    }
    if (amount < 500000) {
        try {
            const aiRes = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
                model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
                messages: [
                    {
                        role: "system",
                        content: 'You are a bank transaction classifier. Answer JSON: { "isFee": boolean }'
                    },
                    {
                        role: "user",
                        content: `Is this a bank fee/service charge? Description: "${desc}", Amount: ${amount}`
                    }
                ],
                response_format: {
                    type: "json_object"
                }
            });
            const content = aiRes.choices[0].message.content;
            const result = JSON.parse(content || "{}");
            if (result.isFee) {
                return {
                    isFee: true,
                    reason: "تشخیص هوشمند بافت تراکنش (AI Check)"
                };
            }
        } catch (e) {
            console.error("AI Fee Check Error", e);
        }
    }
    return {
        isFee: false,
        reason: ""
    };
}
function detectFee(partyName, desc, amount) {
    const res = FAST_FEE_KEYWORDS.some((k)=>desc.includes(k));
    if (res) return {
        isFee: true,
        reason: "Keyword"
    };
    if (amount < 10000 && partyName === "نامشخص") return {
        isFee: true,
        reason: "Small Amount"
    };
    return {
        isFee: false,
        reason: ""
    };
}
async function verifyWithAI(inputName, dbName) {
    // نرمال‌سازی اولیه برای حذف فاصله‌های اضافی
    if (inputName.replace(/\s/g, "") === dbName.replace(/\s/g, "")) return true;
    try {
        const completion = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "system",
                    content: `You are a fuzzy string matcher for Persian business names.
          
RULES for MATCHING (Return "match": true):
1. **Phonetic Match:** "Arisman" == "Erisman", "Azar" == "Azer".
2. **Repeated Words:** Ignore repeated city names (e.g., "Tehran Erisman Tehran" == "Tehran Arisman").
3. **Prefix/Suffix:** Ignore "Sherkat", "Bazargani", "Gorooh", "Havale", "Satna".
4. **Typos:** Allow minor typos in Persian letters (س/ص, ت/ط, ا/آ).

Input 1: "${inputName}"
Input 2: "${dbName}"

Reply JSON: { "match": boolean }`
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0.1
        });
        const content = completion.choices[0].message.content;
        const result = JSON.parse(content || "{}");
        return result.match === true;
    } catch (e) {
        return false;
    }
}
async function matchAccountByDescriptionAI(description, partyName) {
    try {
        // ---------------------------------------------------------
        // اصلاح حیاتی: حذف "بانک" و "صندوق" از لیست کاندیداها
        // ---------------------------------------------------------
        // اگر این‌ها در لیست باشند، AI همیشه "موجودی بانک" را انتخاب می‌کند چون کلماتش شبیه تراکنش است.
        const query = `
      SELECT code, title, account_type 
      FROM public.rahkaran_accounts
      WHERE code NOT LIKE '111005%' -- حذف موجودی بانکهای ریالی
      AND code NOT LIKE '111001%' -- حذف صندوق
      ORDER BY code ASC
    `;
        const { rows: accounts } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(query);
        if (!accounts || accounts.length === 0) {
            console.warn("⚠️ No accounts found in Arvan DB.");
            return null;
        }
        // ساخت لیست برای AI
        const accountsList = accounts.map((acc)=>`- [${acc.code}] ${acc.title} (${acc.account_type})`).join("\n");
        // ---------------------------------------------------------
        // اصلاح پرامپت: دستور صریح برای پیدا کردن طرف حساب
        // ---------------------------------------------------------
        const prompt = `
    You are a Senior Accountant reconciling a Bank Statement.
    YOUR TASK: Find the CONTRA ACCOUNT (طرف حساب) for this transaction.

    INPUT:
    - Description: "${description}"
    - Counterparty: "${partyName}"

    RULES:
    1. 🚫 FORBIDDEN: Do NOT select "Bank Balance" or "Cash" (Self-referencing).
    2. ✅ PRIORITY: If a Person/Company name matches "${partyName}", SELECT THEM immediately.
    3. 💰 FEES: If it's a bank fee (کارمزد), select "Bank Service Expense" (هزینه کارمزد).
    4. 🔄 TRANSFERS: If it's a transfer between our accounts, look for "Funds in Transit" (وجوه در راه) NOT "Bank Balance".

    Available Candidates:
    ${accountsList}

    Return JSON ONLY: { "found": boolean, "code": "string", "reason": "brief reason" }
    `;
        // درخواست به مدل
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "system",
                    content: "Output valid JSON only."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0
        });
        const content = response.choices[0].message.content;
        console.log("matchAccountByDescriptionAI", content);
        const result = JSON.parse(content || "{}");
        if (result.found && result.code) {
            const matchedAccount = accounts.find((a)=>a.code === result.code);
            if (matchedAccount) {
                console.log(`🧠 Arvan AI Match Fixed: ${partyName} => ${matchedAccount.title} (${matchedAccount.code})`);
                return {
                    type: matchedAccount.account_type,
                    code: matchedAccount.code,
                    title: matchedAccount.title,
                    source: "AI_DB"
                };
            }
        }
        return null;
    } catch (e) {
        console.error("❌ Arvan AI Account Matching Failed:", e.message);
        return null;
    }
}
async function findSmartRule(description, partyName) {
    const desc = (description || "").toLowerCase();
    const name = (partyName || "").toLowerCase();
    const fullText = `${desc} ${name}`;
    const normalizedText = fullText.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ");
    // --- سطح ۱: قوانین هاردکد شده (برای اطمینان ۱۰۰٪) ---
    // مالیات حقوق
    if (normalizedText.includes("مالیات حقوق") || normalizedText.includes("مالیات") && normalizedText.includes("کارکنان")) {
        return {
            type: "DL",
            code: "211202",
            title: "حسابهای پرداختنی-مالیات حقوق",
            source: "HARDCODE"
        };
    }
    // بیمه
    if (normalizedText.includes("حق بیمه") || normalizedText.includes("تامین اجتماعی") || normalizedText.includes("لیست بیمه")) {
        return {
            type: "DL",
            code: "211004",
            title: "بیمه پرداختنی",
            source: "HARDCODE"
        };
    }
    // حقوق
    if (normalizedText.includes("حقوق") && !normalizedText.includes("مالیات") && (normalizedText.includes("پرسنل") || normalizedText.includes("کارکنان"))) {
        return {
            type: "DL",
            code: "211003",
            title: "حقوق پرداختنی",
            source: "HARDCODE"
        };
    }
    // --- سطح ۲: استفاده از هوش مصنوعی روی دیتابیس (rahkaran_accounts) ---
    // اگر قوانین بالا مچ نشدند، از AI می‌خواهیم در جدول بگردد
    const aiMatch = await matchAccountByDescriptionAI(description, partyName);
    if (aiMatch) return aiMatch;
    return null;
}
async function auditVoucherWithAI(data) {
    try {
        const prompt = `
    You are a Smart Financial Auditor. Verify if the selected accounting code matches the transaction.

    Transaction Data:
    - Description: "${data.inputDesc}"
    - Extracted Name: "${data.inputName}"
    - Selected Account: "${data.selectedAccountName}" (Code: ${data.selectedAccountCode})
    - Amount: ${data.amount}
    - Is Fee Logic Active: ${data.isFee ? "YES" : "NO"}

    CRITICAL APPROVAL RULES (Highest Priority):

    1. **EXCEPTION CODE 504600:**
       - If Selected Account Code is "504600", TREAT IT AS A VALID BANK. **APPROVE immediately**.


    2. **SPECIAL CASE: PETTY CASH (TANKHAH):**
       - If the Description contains "Amin Amin" or "Amin Nia" (امین امین‌نیا):
       - These transactions are ALWAYS valid regardless of being "Deposit" (واریز) or "Withdrawal" (برداشت).
       - If Selected Account Code is "000002" or Account Name contains "Amin Nia" -> **APPROVE IMMEDIATELY**.
       - Reason: He is the Petty Cash Officer (تنخواه‌گردان) and can both receive and return funds.


    3. **INTERNAL TRANSFERS (Jobran Rosob / Self-Transfer):**
       - IF Description explicitly says "Jobran Rosob" OR "Transfer to self/own account":
       - THEN Selected Account MUST be a BANK (Starts with "200...") OR Code "504600".
       - If it is a person/company in this specific context -> REJECT.

    4. **SATNA / PAYA / HAVALE (Method of Payment):**
       - These words describe HOW money is sent.
       - It is **VALID** to send Satna/Paya to a Vendor, Person, or Company.
       - **DO NOT REJECT** just because description says "Satna" and account is not a bank. This was a previous error.

    5. **FUZZY NAME MATCHING (Typos are OK):**
       - Ignore prefixes like "Sherkat", "Bazargani", "Aghaye".
       - Allow slight spelling differences (e.g., "Tehran Risman" == "Tehran Arisman").
       - If the core name sounds similar -> **APPROVE**.
       
    6. **FEES & COMMISSIONS (SAFE PASS):**
        - If transaction is a Bank Fee (Commission/Aboman) and code is ~621105 -> **APPROVE**.
       - IF the Description mentions "Karmozd" (Commission), "Tambr" (Stamp), "Hazine" (Expense), "Aboman", "Sodoor".
       - OR IF "Selected Account" is "هزینه بانکی" (Bank Fee).
       - OR IF "Is Fee Logic Active" is YES.
       - **ACTION: APPROVE IMMEDIATELY.**
       - **CRITICAL:** Do NOT reject if the Code is NULL or Account is "Unknown" or "Namoshakhas". 
       - REASON: Bank fees are general ledger expenses and often do not have a specific counterparty (DL) code. This is expected behavior.
    7. **FEES & COMMISSIONS (SAFE PASS):**
       - If "Karmozd" or "Bank Fee" is detected -> **APPROVE IMMEDIATELY**.
       - Do NOT reject even if Code is NULL.
    8. **DEPOSITS BY PERSONS (واریز توسط اشخاص):**
       - It is VALID for a person (Vendor or Staff) to deposit money into the bank.
       - **DO NOT REJECT** a person just because the description says "Varizi" (واریزی). 
       - If the name in Description matches the Selected Account -> **APPROVE**.
    // قانون جدید برای اولویت نام بر نوع تراکنش
    9. **NAME OVERRIDES METHOD:**
       - IF the Description contains a specific Person's name (e.g., Bahram Marjani) or a Company name (e.g., Bayan Tarh).
       - AND the Selected Account matches that Name.
       - **APPROVE IMMEDIATELY**, even if the method is "Satna", "Paya", or "Enteghali".
       - DO NOT treat these as "Internal Transfers" (Bank-to-Bank) if a third-party name is present.
    Output JSON ONLY: { "approved": boolean, "reason": "Short explanation" }
    `;
        const completion = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0
        });
        const content = completion.choices[0].message.content;
        const result = JSON.parse(content || "{}");
        return {
            approved: result.approved,
            reason: result.reason || "تایید توسط ناظر"
        };
    } catch (error) {
        console.error("Audit Error:", error);
        // در صورت قطعی اینترنت یا خطا، سخت‌گیری نکن و رد نکن
        return {
            approved: true,
            reason: "Audit Service Unavailable - Auto Approved"
        };
    }
}
function generateCleanDescription(rawDesc, partyName, type) {
    // ۱. اگر هر دو خالی بودند، برگردان پیش‌فرض
    if (!rawDesc && (!partyName || partyName === "نامشخص")) {
        return type === "deposit" ? "واریز وجه (نامشخص)" : "برداشت وجه (نامشخص)";
    }
    // ۲. تمیزکاری متن اصلی
    let clean = (rawDesc || "").replace(/آپلود اولیه:.*\.pdf/gi, "").replace(/No Title/gi, "").replace(/\s+/g, " ").trim();
    const parts = clean.split(/[-–_،,\n]/).map((p)=>p.trim());
    const uniqueParts = [
        ...new Set(parts)
    ].filter((p)=>p.length > 2);
    // ۳. هوشمندسازی شرح نهایی
    let finalDesc = uniqueParts.join(" - ");
    // اگر متن اصلی دیتای خاصی نداشت، از نام طرف حساب استفاده کن
    if (!finalDesc || finalDesc.length < 3) {
        const action = type === "deposit" ? "واریز از" : "پرداخت به";
        if (partyName && partyName !== "نامشخص") {
            return `${action} ${partyName}`;
        }
        return type === "deposit" ? "واریز وجه" : "برداشت وجه";
    }
    // ۴. ترکیب نام طرف حساب با شرح (اختیاری - برای خوانایی بیشتر در سند حسابداری)
    // این کار باعث می‌شود حتی اگر شرح تکراری باشد، نام طرف حساب آن را متمایز کند
    if (partyName && partyName !== "نامشخص" && !finalDesc.includes(partyName)) {
        return `${partyName} - ${finalDesc}`.substring(0, 450);
    }
    return finalDesc;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/Desktop/rhyno-iran/lib/services/rahkaran.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "findAccountCode",
    ()=>findAccountCode,
    "syncToRahkaranSystem",
    ()=>syncToRahkaranSystem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/services/bankIntelligence.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/arvanapi.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$jalaali$2d$js$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/jalaali-js/index.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function convertShamsiToGregorian(shamsiDate) {
    try {
        const parts = shamsiDate.split(/[\/\-]/).map((num)=>parseInt(normalizePersianNumbers(num)));
        if (parts.length !== 3) return shamsiDate;
        const { gy, gm, gd } = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$jalaali$2d$js$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].toGregorian(parts[0], parts[1], parts[2]);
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
    {
        keywords: [
            "مراغه",
            "پهرآباد"
        ],
        slCode: "111306",
        dlCode: "110017",
        title: "پروژه ۲۱۰ واحدی مراغه"
    },
    {
        keywords: [
            "همدان"
        ],
        slCode: "111306",
        dlCode: "110019",
        title: "پروژه همدان"
    },
    {
        keywords: [
            "تنکابن",
            "بیمارستان تنکابن"
        ],
        slCode: "111306",
        dlCode: "110025",
        title: "پروژه بیمارستان تنکابن"
    },
    {
        keywords: [
            "شریف",
            "دانشگاه صنعتی شریف"
        ],
        slCode: "111306",
        dlCode: "110027",
        title: "پروژه دانشگاه صنعتی شریف"
    },
    {
        keywords: [
            "ایکاپ",
            "ایران خودرو",
            "IKAP"
        ],
        slCode: "111306",
        dlCode: "110031",
        title: "پروژه ایران خودرو"
    },
    {
        keywords: [
            "مپنا",
            "MAPNA"
        ],
        slCode: "111306",
        dlCode: "110032",
        title: "پروژه مپنا"
    },
    {
        keywords: [
            "همراه اول",
            "ارتباطات سیار"
        ],
        slCode: "111306",
        dlCode: "110033",
        title: "پروژه همراه اول"
    },
    {
        keywords: [
            "اردبیل",
            "استادیوم",
            "علی دایی"
        ],
        slCode: "111306",
        dlCode: "502010",
        title: "پروژه استادیوم اردبیل"
    },
    {
        keywords: [
            "ژیمناستیک اردبیل"
        ],
        slCode: "111306",
        dlCode: "502011",
        title: "پروژه سالن ژیمناستیک اردبیل"
    },
    {
        keywords: [
            "چیتگر",
            "قضایی چیتگر"
        ],
        slCode: "111306",
        dlCode: "503011",
        title: "پروژه مجتمع قضایی چیتگر"
    },
    {
        keywords: [
            "مرند"
        ],
        slCode: "111306",
        dlCode: "503016",
        title: "پروژه مرند"
    }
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
        keywords: [
            "مجتمع چیتگر",
            "دادور"
        ],
        slCode: "111311",
        title: "سپرده حسن انجام کار - مجتمع چیتگر",
        dlCode: null
    }
];
const PETTY_CASH_HOLDERS = [
    "امین امین نیا",
    "امین امین‌نیا",
    "امین امین",
    "ایرج امین نیا",
    "ایرج امین‌نیا"
];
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
];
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
];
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
]);
const FEE_KEYWORDS = [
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
];
const PROXY_URL = process.env.RAHKARAN_PROXY_URL;
const PROXY_KEY = process.env.RAHKARAN_PROXY_KEY;
function escapeSql(str) {
    if (!str) return "";
    return str.toString().replace(/'/g, "''");
}
async function executeSql(sql) {
    const proxyRes = await fetch(PROXY_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-proxy-key": PROXY_KEY
        },
        body: JSON.stringify({
            query: sql
        })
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
// اضافه کردن کلاینت سوپابیس در بالای فایل
function calculateCosineSimilarity(vecA, vecB) {
    let dotProduct = 0, mA = 0, mB = 0;
    for(let i = 0; i < vecA.length; i++){
        dotProduct += vecA[i] * vecB[i];
        mA += vecA[i] * vecA[i];
        mB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(mA) * Math.sqrt(mB));
}
async function findAccountCode(partyName) {
    let cleanName = partyName.replace(/Unknown/gi, "").trim();
    if (!cleanName || cleanName.length < 2) return {
        foundName: "نامشخص"
    };
    // 1. لیست کامل کلمات عمومی که باید حذف شوند تا به "نام اصلی" برسیم
    const extendedStopWords = [
        "واریز",
        "برداشت",
        "ساتنا",
        "پایا",
        "حواله",
        "توسط",
        "به نام",
        "بنام",
        "فی",
        "چک",
        "بانک",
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
    ];
    const matchedPettyCash = PETTY_CASH_HOLDERS.find((h)=>cleanName.includes(h) || h.includes(cleanName));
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
    let processedName = cleanName;
    // حذف کلمات زائد
    extendedStopWords.forEach((word)=>{
        processedName = processedName.replace(new RegExp(word, "g"), "").trim();
    });
    // اگر بعد از حذف، چیزی نماند (مثلا اسمش فقط "شرکت شیمیایی" بوده)، از همان اسم اولیه استفاده کن
    if (processedName.length < 2) processedName = cleanName;
    // ---------------------------------------------------------
    // 1. جستجوی وکتور (بدون تغییر)
    // ---------------------------------------------------------
    try {
        const embRes = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["embeddingClient"].embeddings.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].Embeddings,
            input: cleanName.replace(/\s+/g, " ")
        });
        // ✅ فیکس کرش: چک می‌کنیم آیا دیتا وجود داره یا نه
        if (embRes && embRes.data && embRes.data.length > 0) {
            const queryEmbedding = embRes.data[0].embedding;
            const { rows: allEntities } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query("SELECT dl_code, dl_type, title, embedding FROM rahkaran_entities");
            const matches = allEntities.map((entity)=>{
                const entityEmbedding = typeof entity.embedding === 'string' ? JSON.parse(entity.embedding) : entity.embedding;
                return {
                    ...entity,
                    similarity: calculateCosineSimilarity(queryEmbedding, entityEmbedding)
                };
            }).filter((item)=>item.similarity >= 0.45).sort((a, b)=>b.similarity - a.similarity).slice(0, 3);
            if (matches && matches.length > 0) {
                for (const best of matches){
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyNameMatch"])(cleanName, best.title)) return {
                        dlCode: best.dl_code,
                        dlType: best.dl_type,
                        foundName: best.title
                    };
                    // فقط اگر شباهت زیاد بود تایید کن
                    if (best.similarity > 0.65) {
                        const isVerified = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyWithAI"])(cleanName, best.title);
                        if (isVerified) return {
                            dlCode: best.dl_code,
                            dlType: best.dl_type,
                            foundName: best.title
                        };
                    }
                }
            }
        }
    } catch (e) {
        console.error("⚠️ Vector search warning:", e);
    // برنامه متوقف نمیشه و میره سراغ SQL
    }
    // ---------------------------------------------------------
    // 2. جستجوی SQL (اصلاح شده و دقیق)
    // ---------------------------------------------------------
    console.log(`⚠️ Using SQL Fallback for: ${cleanName} (Core: ${processedName})`);
    // جدا کردن کلمات مهم (حداقل 2 حرف)
    const words = processedName.split(/\s+/).filter((w)=>w.length > 1);
    const w1 = words[0] || "";
    const w2 = words[1] || "";
    // نکته: اگر w1 خالی بود، از خود cleanName استفاده کن
    const searchW1 = w1 || cleanName.split(" ")[0];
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
  `;
    const res = await executeSql(sqlSearch);
    if (res && res.length > 0) {
        for (const row of res){
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyNameMatch"])(cleanName, row.Title)) {
                console.log(`✅ Algo Verified SQL: "${cleanName}" => "${row.Title}"`);
                return {
                    dlCode: row.Code,
                    dlType: row.DLTypeRef,
                    foundName: row.Title
                };
            }
            const isVerified = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyWithAI"])(cleanName, row.Title);
            if (isVerified) {
                console.log(`✅ AI Verified SQL: "${cleanName}" => "${row.Title}"`);
                return {
                    dlCode: row.Code,
                    dlType: row.DLTypeRef,
                    foundName: row.Title
                };
            }
        }
    }
    // جستجوی معین (تلاش نهایی)
    const slSql = `
     SELECT TOP 1 SLID, Title FROM [FIN3].[SL] 
     WHERE Title LIKE N'%${escapeSql(searchW1)}%' 
     AND CAST(SLID AS VARCHAR(50)) NOT IN (N'111003', N'111005') 
     AND Code NOT LIKE '111%'
  `;
    const slRes = await executeSql(slSql);
    const slRow = slRes[0] || {};
    return {
        slId: slRow.SLID,
        foundName: slRow.Title || "نامشخص"
    };
}
async function humanizenormalizedDesc(rawDesc, partyName, type) {
    // لیست کلمات مزاحم در پرینت بانک ملی
    const cleanRaw = rawDesc.replace(/پیر سرجمع|پیرسرجمع|تسویه|واریزک|شاپرک|پایانه|سیستمی|مکانیزه|توسط/g, "") // "پیر سرجمع" اضافه شد
    .replace(/\s+/g, " ").trim();
    // اگر نام طرف حساب اشتباهاً "موجودی بانک" یا "نامشخص" تشخیص داده شده، آن را در شرح نیاور
    const badNames = [
        "موجودی بانکهای ریالی",
        "موجودی های ریالی",
        "نامشخص",
        "Unknown"
    ];
    const isBadName = badNames.some((bn)=>partyName.includes(bn));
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
    return cleanRaw.length > 2 ? `بابت ${cleanRaw}` : type === "deposit" ? "واریز نامشخص" : "برداشت نامشخص";
}
// ---------------------------------------------------------
// 2. تولید شرح هدر سند (جدید: برای حل مشکل هدر) 🧠
// ---------------------------------------------------------
async function generateHumanHeader(date) {
    try {
        const prompt = `
    Generate a professional accounting voucher header in Farsi.
    Date: ${date}
    Output Example: "سند گردش وجوه نقد مورخ ${date}" or "ثبت عملیات بانکی روزانه"
    dont use  افتتاحیه or اختتامیه and  مالیات بر ارزش افزوده 
    Output ONLY Farsi text. No quotes.
    `;
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 100
        }, {
            timeout: 20000
        } // ✅ افزایش تایم‌اوت به ۲۰ ثانیه
        );
        const content = response.choices[0].message.content;
        return content?.trim() || `گردش عملیات بانکی مورخ ${date}`;
    } catch (e) {
        console.error("❌ HEADER AI FAILED:", e.message); // این لاگ را چک کنید
        return `گردش عملیات بانکی مورخ ${date}`;
    }
}
// این تابع را به فایل rahkaran.ts اضافه کنید
// در فایل rahkaran.ts
async function findStrictAccountBySQL(partyName) {
    // 1. اگر نام "نامشخص" بود، اصلا نگرد (چون فایده‌ای ندارد)
    if (partyName.includes("نامشخص") || partyName.includes("Unknown")) {
        return null;
    }
    // تمیزکاری اولیه: حذف کلمات اضافه
    let clean = partyName.replace(/توسط|به نام|در وجه|بابت|آقای|خانم|شرکت|فروشگاه/g, " ").trim();
    // کلمات را جدا کن و فقط کلمات بیشتر از 2 حرف را نگه دار
    const words = clean.split(/\s+/).filter((w)=>w.length > 2);
    if (words.length === 0) return null;
    // ساخت کوئری داینامیک
    const likeConditions = words.map((w)=>`Title LIKE N'%${escapeSql(w)}%'`).join(" AND ");
    // 🛠 اصلاح شده: حذف شرط Status = 1
    const sql = `
    SELECT TOP 1 Code, Title, DLTypeRef 
    FROM [FIN3].[DL] 
    WHERE (${likeConditions})
  `;
    try {
        const res = await executeSql(sql);
        if (res && res.length > 0) {
            console.log(`✅ Strict SQL Match Found: "${partyName}" => "${res[0].Title}"`);
            return {
                dlCode: res[0].Code,
                dlType: res[0].DLTypeRef,
                foundName: res[0].Title
            };
        }
    } catch (e) {
        console.error("Strict SQL Search Error:", e);
    }
    return null;
}
// تابع جدید برای پیدا کردن کد تفصیلی از روی شماره حساب موجود در متن
async function findBankDLByAccountNum(normalizedDesc) {
    // این ریجکس اعدادی مثل 1-6116111-850-1021 یا 1021.2.611... را پیدا می‌کند
    const accountRegex = /(\d{1,4}[-.\/]\d+[-.\/]\d+[-.\/]?\d*)/g;
    const matches = normalizedDesc.match(accountRegex);
    if (!matches || matches.length === 0) return null;
    for (const rawNum of matches){
        // حذف جداکننده‌ها برای جستجوی تمیز در دیتابیس
        const cleanNum = rawNum.replace(/[-.\/]/g, "");
        // جستجو در دیتابیس: آیا تفصیلی‌ای داریم که عنوانش شامل این عدد باشد؟
        // معمولا در عنوان تفصیلی بانک‌ها شماره حساب ذکر می‌شود
        const sql = `
      SELECT TOP 1 Code, Title, DLTypeRef 
      FROM [FIN3].[DL] 
      WHERE REPLACE(REPLACE(REPLACE(Title, '-', ''), '.', ''), '/', '') LIKE N'%${escapeSql(cleanNum)}%'
      AND (Title LIKE N'%بانک%' OR Title LIKE N'%سپرده%' OR Title LIKE N'%جاری%')
    `;
        try {
            const res = await executeSql(sql);
            if (res && res.length > 0) {
                console.log(`✅ Found Bank DL from normalizedDesc: ${rawNum} => ${res[0].Code}`);
                return {
                    Code: res[0].Code,
                    Title: res[0].Title,
                    DLTypeRef: res[0].DLTypeRef,
                    source: "normalizedDesc Account Match"
                };
            }
        } catch (e) {
            console.error("Error finding bank DL:", e);
        }
    }
    return null;
}
async function predictSLWithAI(description, partyName, amount, isDeposit) {
    try {
        // ۱. دریافت حساب‌های سطح معین (SL) از دیتابیس آروان
        const { rows: candidates } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query("SELECT code, title FROM public.rahkaran_accounts WHERE account_type = 'SL' ORDER BY code ASC");
        if (!candidates || candidates.length === 0) return null;
        const prompt = `
    You are a Senior Financial Accountant. Your goal is to select the correct Subsidiary Ledger (SL) code for a transaction based on its description and direction (Deposit/Withdrawal).

    Transaction Details:
    - Description: "${description}"
    - Counterparty: "${partyName}"
    - Amount: ${amount}
    - Type: ${isDeposit ? "DEPOSIT (Credit/بستانکار)" : "WITHDRAWAL (Debit/بدهکار)"}

    Available SL Codes:
    ${JSON.stringify(candidates.map((c)=>`${c.code}: ${c.title}`).join("\n"))}

    Instructions:
    1. **Analyze the nature:** Is it an Expense (Debit), Income (Credit), Asset Purchase, or Liability/Deposit (Soperde)?
    2. **Context Matching:** - "Mouse/Keyboard" -> Office Supplies/Assets (Assets)
       - "Lunch/Food" -> Personnel/Reception Expenses (Expenses)
       - "Guarantee/Hassan Anjam Kar" -> Performance Deposit (Liabilities/Assets)
       - "Charge/Tan-khah" -> Petty Cash
    3. **Select Best Match:** Return the exact Code.

    Output JSON ONLY: { "selected_code": "..." | null }
    `;
        const aiRes = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0
        });
        const content = aiRes.choices[0].message.content;
        const result = JSON.parse(content || "{}");
        if (result.selected_code) {
            console.log(`🧠 AI Semantic Match: "${description}" (${isDeposit ? "Dep" : "Wdr"}) => ${result.selected_code}`);
            return result.selected_code;
        }
        return null;
    } catch (e) {
        console.error("AI Semantic Error:", e);
        return null;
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
async function findFallbackSL(rawDesc, partyName, amount, isDeposit) {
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
        const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(query, [
            cleanDesc
        ]);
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
function normalizePersianNumbers(str) {
    return str.replace(/[۰-۹]/g, (d)=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString()).replace(/[٠-٩]/g, (d)=>"٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}
async function smartAccountFinder(partyName, description, amount, mode, hostDLCode) {
    const cleanName = partyName.replace(/Unknown|نامشخص/gi, "").trim();
    const normalizedDesc = normalizePersianNumbers(description);
    const isSmallAmount = amount < 3000000;
    const extractedPersonMatch = normalizedDesc.match(/(?:توسط|به نام|واریز|حواله به|بنام)\s+([\u0600-\u06FF\s]{3,25})/);
    let targetSearchName = partyName.replace(/Unknown|نامشخص/gi, "").trim();
    if (extractedPersonMatch && extractedPersonMatch[1]) {
        const extracted = extractedPersonMatch[1].trim();
        // اگر نام استخراج شده کلمات عمومی مثل "ساتنا" نبود، جایگزین نام اصلی کن
        if (!STRICT_FEE_KEYWORDS.some((k)=>extracted.includes(k))) {
            targetSearchName = extracted;
            console.log(`🎯 Name extracted from Desc: "${targetSearchName}"`);
        }
    }
    const isPettyCashHolder = PETTY_CASH_HOLDERS.some((h)=>targetSearchName.includes(h) || normalizedDesc.includes(h));
    if (isPettyCashHolder) {
        const holderName = PETTY_CASH_HOLDERS.find((h)=>targetSearchName.includes(h) || normalizedDesc.includes(h));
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
    for (const special of SPECIAL_OVERRIDES){
        if (special.keywords.some((k)=>normalizedDesc.includes(k))) {
            return {
                foundName: special.title,
                dlCode: special.dlCode || undefined,
                isFee: false,
                reason: `SPECIAL_SL:${special.slCode}`
            };
        }
    }
    const isStrictFee = STRICT_FEE_KEYWORDS.some((k)=>normalizedDesc.includes(k));
    if (isStrictFee && !normalizedDesc.includes("جبران رسوب")) {
        return {
            foundName: "هزینه بانکی",
            isFee: true,
            reason: "Strict Fee Keyword"
        };
    }
    const hasTransferKeyword = TRANSFER_TRIGGERS.some((k)=>normalizedDesc.includes(k));
    if (hasTransferKeyword) {
        const aiBank = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["extractCounterpartyBankWithAI"])(normalizedDesc, hostDLCode);
        if (aiBank) return {
            dlCode: aiBank.dlCode,
            foundName: aiBank.title,
            isFee: false,
            reason: "AI Extracted Bank"
        };
        const recoveredBank = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recoverBankFromDescription"])(normalizedDesc, hostDLCode);
        if (recoveredBank) return {
            dlCode: recoveredBank.code,
            foundName: recoveredBank.title,
            isFee: false,
            reason: "Regex Detected Bank"
        };
    }
    const hasFeeKeywordLegacy = FEE_KEYWORDS.some((k)=>normalizedDesc.includes(k));
    if (hasFeeKeywordLegacy && isSmallAmount) {
        return {
            foundName: "هزینه بانکی",
            isFee: true,
            reason: "Legacy Fee Keyword"
        };
    }
    if (hasTransferKeyword) {
        // تکرار برای اطمینان (اگرچه بالا چک شد، اما در کد اصلی شما دو بار بود)
        const aiBank = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["extractCounterpartyBankWithAI"])(normalizedDesc, hostDLCode);
        if (aiBank) return {
            dlCode: aiBank.dlCode,
            foundName: aiBank.title,
            isFee: false,
            reason: "AI Extracted Bank"
        };
        const recoveredBank = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recoverBankFromDescription"])(normalizedDesc, hostDLCode);
        if (recoveredBank) return {
            dlCode: recoveredBank.code,
            foundName: recoveredBank.title,
            isFee: false,
            reason: "Regex Detected Bank"
        };
    }
    // --- استخراج نام شرکت/شخص از متن (بخش جدید و مهم) ---
    const personMatch = normalizedDesc.match(/توسط\s+([\u0600-\u06FF\s]+)/);
    let candidates = [];
    if (personMatch && personMatch[1]) {
        const extractedName = personMatch[1].trim().split(" ").slice(0, 3).join(" ");
        if (extractedName.length > 3) {
            const acc = await findAccountCode(extractedName);
            if (acc.dlCode) candidates.push({
                Code: acc.dlCode,
                Title: acc.foundName,
                DLTypeRef: acc.dlType,
                source: "Extracted Person Name"
            });
        }
    }
    if (cleanName.length > 2) {
        const acc = await findAccountCode(cleanName);
        if (acc.dlCode) candidates.push({
            Code: acc.dlCode,
            Title: acc.foundName,
            DLTypeRef: acc.dlType,
            source: "Name Match"
        });
    }
    // AI Decision Logic (عیناً از کد شما)
    const uniqueCandidates = Array.from(new Map(candidates.map((item)=>[
            item.Code || item.dl_code,
            item
        ])).values());
    const prompt = `
  You are an expert Chief Accountant in Iran. Map this transaction to the correct DL Code.
  Transaction:
  - Type: ${mode}
  - Amount: ${amount} IRR
  - Input Name: "${partyName}"
  - Description: "${normalizedDesc}"
  Candidates: ${JSON.stringify(uniqueCandidates.map((c)=>({
            code: c.Code || c.dl_code,
            name: c.Title || c.title,
            source: c.source
        })), null, 2)}
  Rules:
  1. PETTY CASH PRIORITY: If the description or name matches any employee (like امین امین نیا), you MUST select the Petty Cash SL (111003).
  2. Self Transfer ("آذر یورد", "خودم", "جبران رسوب") -> If no bank candidate found, return UNKNOWN.
  3. Name Match -> Select Candidate.
  Output JSON: { "decision": "SELECTED_CODE" | "IS_FEE" | "UNKNOWN", "code": "...", "name": "...", "reason": "..." }
  `;
    try {
        const aiResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5,
            messages: [
                {
                    role: "system",
                    content: "Output JSON only."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.0,
            response_format: {
                type: "json_object"
            } // camelCase اصلاح شد
        });
        const content = aiResponse.choices[0].message.content;
        console.log(`🤖 AI Decision: ${content}`);
        const result = JSON.parse(content || "{}");
        if (result.decision === "IS_FEE") return {
            foundName: "هزینه بانکی",
            isFee: true,
            reason: result.reason
        };
        if (result.decision === "SELECTED_CODE" && result.code) {
            const selectedCandidate = uniqueCandidates.find((c)=>(c.Code || c.dl_code) == result.code);
            return {
                dlCode: result.code,
                dlType: selectedCandidate?.DLTypeRef,
                foundName: result.name,
                isFee: false,
                reason: result.reason
            };
        }
    } catch (e) {}
    return {
        foundName: "نامشخص",
        isFee: false,
        reason: "عدم تشخیص قطعی"
    };
}
// ---------------------------------------------------------
// 🚀 بخش جدید: توابع بهینه‌سازی شده (Batch Processing)
// ---------------------------------------------------------
// ۱. تابع کمکی برای آماده‌سازی داده‌های هر تراکنش (جستجوی دیتابیس و استخراج نام)
async function prepareTransactionData(item, mode, hostDLCode) {
    const amount = item.amount || 0;
    const rawDesc = item.desc || "";
    const partyName = item.partyName || "نامشخص";
    const cleanName = partyName.replace(/Unknown|نامشخص/gi, "").trim();
    const normalizedDesc = normalizePersianNumbers(rawDesc);
    const isDeposit = mode === "deposit";
    // ✅ گام 0: استفاده از هوش متمرکز BankIntelligence (این خط حیاتی است!)
    // این تابع قوانین مالیات، بیمه، حقوق و دیتابیس هوشمند را چک می‌کند
    const smartRule = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findSmartRule"])(normalizedDesc, cleanName);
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
        const matchedProject = PROJECT_MAPPING.find((p)=>p.keywords.some((k)=>searchStr.includes(k.toLowerCase())));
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
    for (const special of SPECIAL_OVERRIDES){
        if (special.keywords.some((k)=>normalizedDesc.includes(k))) {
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
    const isStrictFee = STRICT_FEE_KEYWORDS.some((k)=>normalizedDesc.includes(k));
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
    const matchingPettyCash = PETTY_CASH_HOLDERS.find((h)=>cleanName.includes(h) || normalizedDesc.includes(h));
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
    const hasTransferKeyword = TRANSFER_TRIGGERS.some((k)=>normalizedDesc.includes(k));
    if (hasTransferKeyword) {
        const recoveredBank = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recoverBankFromDescription"])(normalizedDesc, hostDLCode);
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
    const hasFeeKeywordLegacy = FEE_KEYWORDS.some((k)=>normalizedDesc.includes(k));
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
async function batchDecisionAI(items, mode) {
    if (items.length === 0) return {};
    console.log(`🤖 Batch AI Processing for ${items.length} items...`);
    // خلاصه‌سازی آیتم‌ها برای کاهش توکن
    const promptList = items.map((item, index)=>{
        return `ID: ${item.id}
    Desc: "${item.description}"
    Party: "${item.partyName}"
    Amt: ${item.amount}
    Candidates: ${JSON.stringify(item.candidates.map((c)=>`${c.code}:${c.name}`))}`;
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
        const aiResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "system",
                    content: "Output valid JSON object only."
                },
                {
                    role: "user",
                    content: prompt + "\n\nData List:\n" + promptList
                }
            ],
            temperature: 0.0,
            response_format: {
                type: "json_object"
            }
        });
        const content = aiResponse.choices[0].message.content;
        const result = JSON.parse(content || "{}");
        const decisions = result.decisions || {};
        // تبدیل خروجی AI به فرمت استاندارد ما
        const mappedResults = {};
        items.forEach((item)=>{
            const dec = decisions[item.id];
            if (!dec) return;
            if (dec.decision === "IS_FEE") {
                mappedResults[item.id] = {
                    foundName: "هزینه بانکی",
                    isFee: true,
                    reason: dec.reason
                };
            } else if (dec.decision === "SELECTED_CODE" && dec.code) {
                // پیدا کردن آبجکت کامل کاندیدا برای گرفتن dlType
                const selectedCand = item.candidates.find((c)=>c.code == dec.code);
                mappedResults[item.id] = {
                    dlCode: dec.code,
                    dlType: selectedCand?.dlType,
                    foundName: selectedCand?.name || "AI Selected",
                    isFee: false,
                    reason: dec.reason
                };
            } else {
                mappedResults[item.id] = {
                    foundName: "نامشخص",
                    isFee: false,
                    reason: "AI Unknown"
                };
            }
        });
        return mappedResults;
    } catch (e) {
        console.error("Batch AI Failed:", e);
        return {};
    }
}
async function syncToRahkaranSystem(payload) {
    try {
        console.log("\n---------------------------------------------------");
        console.log("🚀 STARTING PIPELINE (PARALLEL FAST MODE)");
        console.log("---------------------------------------------------");
        const { mode, items, bankDLCode, branchId } = payload;
        const isDeposit = mode === "deposit";
        const FIXED_BANK_DL = bankDLCode;
        const FIXED_BANK_SL = "111005";
        const DEPOSIT_SL_CODE = "211002";
        const WITHDRAWAL_SL_CODE = "111901";
        const successfulTrackingCodes = [];
        const debugDecisions = [];
        const safeDate = payload.date; // تاریخ شمسی
        const jalaliDate = payload.description?.match(/\d{4}\/\d{2}\/\d{2}/)?.[0] || safeDate;
        // هدر سند (تک بار)
        const headernormalizedDesc = await generateHumanHeader(jalaliDate);
        console.log("✅ Header:", headernormalizedDesc);
        const safeHeaderDesc = escapeSql(headernormalizedDesc);
        // =========================================================
        // ⚡ تابع پردازش تکی (Logic Unit)
        // =========================================================
        const processSingleItem = async (item)=>{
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
                finalDLCode: undefined,
                finalFoundName: "نامشخص",
                // پیش‌فرض معین را فعلاً خالی می‌گذاریم تا پایین تصمیم بگیریم
                finalSL: undefined,
                finalIsFee: false,
                finalReason: ""
            };
            // --- شروع تشخیص ---
            // 1. کارمزد (Strict Fee)
            const isStrictFee = STRICT_FEE_KEYWORDS.some((k)=>rawDesc.includes(k));
            if (isStrictFee && !rawDesc.includes("جبران رسوب")) {
                res.finalIsFee = true;
                res.finalFoundName = "هزینه کارمزد بانکی";
                res.finalSL = "621105";
                res.finalReason = "Strict Fee";
                return res;
            }
            // 2. تنخواه (Petty Cash)
            const isPettyCashHolder = PETTY_CASH_HOLDERS.some((h)=>cleanName.includes(h) || rawDesc.includes(h));
            if (isPettyCashHolder) {
                let targetName = PETTY_CASH_HOLDERS.find((h)=>cleanName.includes(h) || rawDesc.includes(h)) || cleanName;
                const personAcc = await findAccountCode(targetName);
                if (personAcc.dlCode) {
                    res.finalDLCode = personAcc.dlCode;
                    res.finalFoundName = personAcc.foundName;
                    res.finalSL = "111003";
                    res.finalReason = "Petty Cash";
                    return res;
                }
            }
            // 3. قوانین هوشمند (Smart Rule - بیمه، مالیات، ...)
            const smartMatch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findSmartRule"])(rawDesc, partyName);
            if (smartMatch) {
                // اگر کد عمومی بانک را برگرداند، نادیده بگیر و ادامه بده
                if (![
                    "111005",
                    "111003"
                ].includes(smartMatch.code)) {
                    res.finalFoundName = smartMatch.title;
                    res.finalReason = `SMART:${smartMatch.code}`;
                    if (smartMatch.type === "SL" || [
                        "211003",
                        "211004",
                        "621105"
                    ].includes(smartMatch.code)) {
                        res.finalSL = smartMatch.code;
                    } else {
                        res.finalDLCode = smartMatch.code;
                    }
                    return res;
                }
            }
            // 4. جستجوی پیشرفته (Smart Finder)
            const decision = await smartAccountFinder(partyName, rawDesc, item.amount, mode, bankDLCode);
            if (decision.dlCode || decision.isFee) {
                res.finalDLCode = decision.dlCode;
                res.finalFoundName = decision.foundName;
                res.finalIsFee = decision.isFee || false;
                res.finalReason = decision.reason || "Smart Finder";
                if (decision.reason?.startsWith("SPECIAL_SL:")) res.finalSL = decision.reason.split(":")[1];
            }
            // --- اصلاحات نهایی ---
            // اصلاح شرکت‌هایی که اشتباهی معین بانک (111005) گرفته‌اند
            if (res.finalSL === "111005" && res.finalDLCode && (!res.finalDLCode.startsWith("200") || res.finalDLCode === "200000")) {
                res.finalSL = isDeposit ? DEPOSIT_SL_CODE : WITHDRAWAL_SL_CODE;
            }
            // اصلاح کارمزد
            if (res.finalDLCode === "FEE" || res.finalIsFee) {
                res.finalSL = "621105";
                res.finalDLCode = undefined;
                res.finalFoundName = "هزینه کارمزد بانکی";
            }
            // اصلاح کد معین تنخواه در جای تفصیلی
            if (res.finalDLCode === "111003") {
                res.finalSL = "111003";
                const retryPerson = await findAccountCode(cleanName);
                res.finalDLCode = retryPerson.dlCode || undefined;
                if (retryPerson.foundName !== "نامشخص") res.finalFoundName = retryPerson.foundName;
            }
            return res;
        };
        // =========================================================
        // 🔥 اجرای همزمان (Parallel Execution)
        // =========================================================
        console.log(`⚡ Processing ${items.length} items simultaneously...`);
        const processedResults = await Promise.all(items.map(processSingleItem));
        const validItems = processedResults.filter((i)=>i !== null);
        // =========================================================
        // ⚡ تولید شرح‌ها (Batch Generation) - رفع مشکل شرح چرت و پرت
        // =========================================================
        const finalItems = await Promise.all(validItems.map(async (item)=>{
            // اولویت نام: 1. نام پیدا شده در دیتابیس 2. نام تمیز شده 3. نام خام
            let displayName = item.finalFoundName;
            if (!displayName || displayName === "نامشخص" || displayName.includes("موجودی بانک")) {
                displayName = item.cleanName && item.cleanName.length > 2 ? item.cleanName : item.partyName;
            }
            // تولید شرح با نام نهایی
            const humanDesc = await humanizenormalizedDesc(item.rawDesc, displayName, mode);
            return {
                ...item,
                humanDesc
            };
        }));
        // =========================================================
        // ساخت SQL
        // =========================================================
        let sqlItemsBuffer = "";
        let currentRowIndex = 1;
        for (const item of finalItems){
            const safeDesc = escapeSql(item.humanDesc);
            debugDecisions.push({
                Name: item.partyName,
                Decision: item.finalDLCode || item.finalSL,
                Mapped: item.finalFoundName,
                Desc: item.humanDesc
            });
            successfulTrackingCodes.push(item.tracking || "");
            const dlValue = item.finalDLCode ? `N'${item.finalDLCode}'` : "NULL";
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
            console.log("📋 DECISION REPORT:", JSON.stringify(debugDecisions, null, 2));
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
            const sqlRes = await executeSql(finalSql);
            if (sqlRes && sqlRes[0]?.Status === "Success") {
                return {
                    success: true,
                    docId: sqlRes[0].VoucherNum.toString(),
                    message: "OK",
                    processedTrackingCodes: successfulTrackingCodes
                };
            } else {
                throw new Error(sqlRes?.[0]?.ErrMsg || "Unknown SQL Error");
            }
        }
        return {
            success: true,
            message: "No items"
        };
    } catch (error) {
        console.error("🔥 FATAL:", error);
        return {
            success: false,
            error: error.message
        };
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/Desktop/rhyno-iran/lib/sms-service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sendAssignmentSMS",
    ()=>sendAssignmentSMS,
    "sendCompletionSMS",
    ()=>sendCompletionSMS,
    "sendReminderSMS",
    ()=>sendReminderSMS,
    "sendSMS",
    ()=>sendSMS
]);
// lib/sms-service.ts
const SMS_API_KEY = process.env.SMSIR_API_KEY;
// 📌 ۱. شناسه قالب‌ها (Template IDs)
// قالبی که ساختید: "لطفا نسبت به اخذ فاکتور #SUPPLIER# اقدامات لازم را مبذول فرمایید."
const TEMPLATE_ID_ASSIGNMENT = 615139;
// اگر برای "تکمیل" یا "یادآوری" هم قالب ساختید، آیدی آن‌ها را اینجا بگذارید
// فعلاً اگر ندارید، صفر بگذارید تا ارسال نشود
const TEMPLATE_ID_COMPLETION = 0;
const TEMPLATE_ID_REMINDER = 734950;
// 📌 تابع کمکی برای استانداردسازی شماره موبایل
const toE164 = (phone)=>{
    if (!phone) return "";
    if (phone.startsWith("0")) {
        return `+98${phone.slice(1)}`;
    }
    if (!phone.startsWith("+")) {
        return `+98${phone}`;
    }
    return phone;
};
// 📌 تابع اصلی ارسال سریع (Verify)
async function sendSmsVerify(phone, templateId, parameters) {
    if (!SMS_API_KEY) {
        console.error("❌ SMSIR_API_KEY is missing in .env");
        return {
            success: false,
            error: "API Key missing"
        };
    }
    if (!templateId || templateId === 0) {
        console.warn("⚠️ Template ID is not defined, skipping SMS.");
        return {
            success: false,
            error: "No Template ID"
        };
    }
    const phoneE164 = toE164(phone);
    try {
        const response = await fetch("https://api.sms.ir/v1/send/verify", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": SMS_API_KEY
            },
            body: JSON.stringify({
                mobile: phoneE164,
                templateId: templateId,
                parameters: parameters
            })
        });
        const result = await response.json();
        if (result.status === 1) {
            console.log(`✅ Verify SMS sent to ${phoneE164} (Template: ${templateId})`);
            return {
                success: true,
                data: result
            };
        } else {
            console.error(`❌ SMS API Error: ${result.message}`, result);
            return {
                success: false,
                error: result.message
            };
        }
    } catch (error) {
        console.error("❌ Network Error sending SMS:", error);
        return {
            success: false,
            error: error.message
        };
    }
}
async function sendAssignmentSMS(phone, supplierName) {
    return sendSmsVerify(phone, TEMPLATE_ID_ASSIGNMENT, [
        {
            name: "SUPPLIER",
            value: supplierName
        } // مقدار متغیر #SUPPLIER#
    ]);
}
async function sendCompletionSMS(phone, supplierName) {
    // مثال قالب پیشنهادی: "پرونده پرداخت #SUPPLIER# تکمیل شد."
    return sendSmsVerify(phone, TEMPLATE_ID_COMPLETION, [
        {
            name: "SUPPLIER",
            value: supplierName
        }
    ]);
}
async function sendReminderSMS(phone, supplierName, daysPassed) {
    return sendSmsVerify(phone, TEMPLATE_ID_REMINDER, [
        {
            name: "SUPPLIER",
            value: supplierName
        },
        {
            name: "DATE",
            value: daysPassed
        } // ✅ مقدار متغیر #DATE#
    ]);
}
async function sendSMS(phone, text) {
    console.warn("⚠️ sendSMS (custom text) is not supported in Verify mode.");
    return {
        success: false
    };
}
}),
"[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"00078ddb44675235ecee8d92fd98ee09fe2f0de5b2":"getRahkaranSLs","0077737d5156e6802636a8b5a86e8bb2ba9b6c37ef":"getRahkaranAccounts","00ae815dea7f8b7d28bdd3aaea582b30d4469ae79f":"getRahkaranDLs","4058deab4842832787b844ea7305172efb7e2ce004":"savePaymentRequestAction","408724b116b5c085be2e8a6374177cead6c533de55":"analyzeInvoice","603ac8bd1778c998b0490ba68d3c6d410a7706e579":"addRequestNote","60b0c664308dfe157fd1348c7a481a17879677b01f":"submitGroupedTransactions","7053530715135b52af97b443d78856c46469b9ebab":"submitDayComplete","70d06ac5665fe7b32eb66f67ea9aebb8478adf5268":"analyzeSinglePage","781de5fea500017fa4af791f171953694497511c66":"submitDailyVoucher","7856b5731c3d71f207b6802254955abfcf07bef66c":"verifyAndSettleRequest","78674aa9784c4254f4855f69dc38b0dc97d5f47b7e":"completeRequestDocs","7c3bb8003b42e5d141ad17809ca53baf7e4740f6b5":"approveUnspecifiedDocument"},"",""] */ __turbopack_context__.s([
    "addRequestNote",
    ()=>addRequestNote,
    "analyzeInvoice",
    ()=>analyzeInvoice,
    "analyzeSinglePage",
    ()=>analyzeSinglePage,
    "approveUnspecifiedDocument",
    ()=>approveUnspecifiedDocument,
    "completeRequestDocs",
    ()=>completeRequestDocs,
    "getRahkaranAccounts",
    ()=>getRahkaranAccounts,
    "getRahkaranDLs",
    ()=>getRahkaranDLs,
    "getRahkaranSLs",
    ()=>getRahkaranSLs,
    "savePaymentRequestAction",
    ()=>savePaymentRequestAction,
    "submitDailyVoucher",
    ()=>submitDailyVoucher,
    "submitDayComplete",
    ()=>submitDayComplete,
    "submitGroupedTransactions",
    ()=>submitGroupedTransactions,
    "verifyAndSettleRequest",
    ()=>verifyAndSettleRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__ = __turbopack_context__.i("[externals]/@xenova/transformers [external] (@xenova/transformers, esm_import, [project]/Desktop/rhyno-iran/node_modules/@xenova/transformers)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/react-date-object/dist/index.module.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$calendars$2f$persian$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/react-date-object/calendars/persian.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$calendars$2f$gregorian$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/react-date-object/calendars/gregorian.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/services/rahkaran.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/sms-service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/services/bankIntelligence.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/lib/arvanapi.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
// اصلاح تنظیمات برای جلوگیری از کرش در ویندوز
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__["env"].allowLocalModels = true;
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__["env"].useBrowserCache = false;
    // این خط بسیار حیاتی است:
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__["env"].backends.onnx.wasm.proxy = false;
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__["env"].backends.onnx.wasm.numThreads = 1;
    // اضافه کردن این خط برای جلوگیری از ساخت ورکر جدید
    __TURBOPACK__imported__module__$5b$externals$5d2f40$xenova$2f$transformers__$5b$external$5d$__$2840$xenova$2f$transformers$2c$__esm_import$2c$__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f40$xenova$2f$transformers$29$__["env"].allowRemoteModels = true;
}
;
;
;
;
;
;
;
;
;
// const WINDOWS_SERVER_URL = "http://185.226.119.248:8005/ocr";
const PROXY_URL = process.env.RAHKARAN_PROXY_URL;
const PROXY_KEY = process.env.RAHKARAN_PROXY_KEY;
// ------------------------------------------------------------------
// 1. OCR Function
// ------------------------------------------------------------------
async function withRetry(fn, retries = 3, delay = 1000) {
    try {
        return await fn();
    } catch (error) {
        if (retries <= 0) throw error;
        console.warn(`⚠️ Retrying... attempts left: ${retries}`);
        await new Promise((res)=>setTimeout(res, delay));
        return withRetry(fn, retries - 1, delay);
    }
}
function toEnglishDigits(str) {
    if (!str) return "";
    return str.toString().replace(/[۰-۹]/g, (d)=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString()).replace(/[٠-٩]/g, (d)=>"٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}
async function analyzeSinglePage(fileUrl, pageNumber, pageText = "") {
    // مدل AI_MODEL باید قبلاً در فایل شما تعریف شده باشد
    try {
        console.log(`📡 Analyzing Bank Statement directly with AI (Conditional Logic)...`);
        // 1. دانلود فایل
        const fileRes = await fetch(fileUrl, {
            cache: "no-store"
        });
        if (!fileRes.ok) throw new Error("دانلود فایل ناموفق بود");
        const fileBuffer = await fileRes.arrayBuffer();
        const base64Data = Buffer.from(fileBuffer).toString("base64");
        const mimeType = fileUrl.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg";
        // 2. ارسال به هوش مصنوعی با دستورالعمل شرطی و مقتدر
        const aiResponse = await withRetry(async ()=>{
            return await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["geminiClient"].chat.completions.create({
                model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GEMINI_PRO,
                messages: [
                    {
                        role: "system",
                        content: `You are an expert Bank Statement Auditor and Data Extractor for Persian Documents.

           

            YOUR TASK: Extract ALL transactions from the table and header information.



            CRITICAL COLUMN AUTHORITY RULES:

           

            1. **COLUMN CHECK (CONDITIONAL LOGIC):**

               a. **IF** you see separate columns named "بدهکار" (Debit) AND "بستانکار" (Credit):

                  - Use them strictly. Put amount from "بدهکار" into 'withdrawal' and "بستانکار" into 'deposit'.

               b. **IF** you see only ONE amount column (e.g., "مبلغ تراکنش"):

                  - Amounts with a MINUS sign (-) must be put into 'withdrawal'.

                  - Amounts without a minus sign (positive) must be put into 'deposit'.

           

            2. **VETO RULE (مانده):** You MUST ignore the "مانده" (Balance) column. Do NOT extract its value as a transaction amount under any circumstance.

           

            3. **HANDWRITING & METADATA:** Look closely for handwritten notes (متن‌های دست‌نویس) and faint text (e.g., payer/payee names or transfer reasons). You MUST append any such found text to the 'description' field.

           

            4. **Data Quality:** Extract "شماره سند/پیگیری" as tracking_code. Remove all separators (commas, dots, etc.) from numbers. Ensure no transaction amount is 0 unless the row is truly empty.

          CRITICAL NEW RULE (HANDWRITING):
- Look specifically for HANDWRITTEN notes on the statement row (usually describing the nature of transaction).
- Extract this text into a separate field called "handwritten_text".
- Set "is_handwritten": true if such text exists.

            OUTPUT JSON FORMAT:

            {

              "header": { "account_number": "string (digits only)", "owner_name": "string" },

              "transactions": [

                {

                 "date": "YYYY/MM/DD (Extract exactly as printed on the doc. If it is Jalali e.g. 1403/09/29, keep it as 1403. Do NOT convert year to Gregorian)",

                  "time": "HH:MM",

                  "description": "string (full description + appended handwritten text)",
                  "handwritten_text": "string (extracted handwriting)", 
                  "is_handwritten": boolean,

                  "tracking_code": "string (from 'شماره سند/پیگیری', digits only)",

                  "withdrawal": number (amount from Bedekhar column, or negative amount from single column),

                  "deposit": number (amount from Bestankar column, or positive amount from single column)

                }

              ]

            }`
                    },
                    {
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: "Extract table data accurately. Trust the column position and the conditional logic."
                            },
                            {
                                type: "image_url",
                                // اصلاح شده: به جای imageUrl باید از image_url (با underscore) استفاده کنید
                                image_url: {
                                    url: `data:${mimeType};base64,${base64Data}`
                                }
                            }
                        ]
                    }
                ],
                response_format: {
                    type: "json_object"
                },
                temperature: 0
            });
        }, 2, 2000);
        const content = aiResponse.choices[0].message.content;
        const aiJson = JSON.parse(content || "{}");
        if (!aiJson.transactions) {
            throw new Error("AI could not extract transactions structure.");
        }
        // 3. پردازش هدر و تشخیص بانک میزبان
        const headerFromAI = aiJson.header || {};
        const extractedAccNum = headerFromAI.account_number ? headerFromAI.account_number.replace(/[^0-9]/g, "") : "";
        console.log(`🔍 AI Detected Header Account: ${extractedAccNum}`);
        // تشخیص بانک میزبان (نیاز به detectBankInfoByNumber در bankIntelligence.ts)
        let bankDetails = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["detectBankInfoByNumber"])(extractedAccNum);
        if (bankDetails.dlCode !== "200001") {
            console.log(`🎯 Host Bank Resolved: ${bankDetails.bankName} (DL: ${bankDetails.dlCode})`);
        } else {
            console.warn(`⚠️ Host Bank NOT resolved from header: ${extractedAccNum}`);
        }
        const rawTransactions = aiJson.transactions || [];
        console.log(`✅ AI Extracted ${rawTransactions.length} items.`);
        // 4. حلقه غنی‌سازی (فقط از خروجی AI استفاده می‌کند)
        const enrichedTransactions = await Promise.all(rawTransactions.map(async (tx)=>{
            // ادغام دست‌نویس با شرح (دست‌نویس اولویت دارد و اول می‌آید)
            let fullDescription = tx.description || "";
            if (tx.is_handwritten && tx.handwritten_text) {
                fullDescription = `${tx.handwritten_text} - ${fullDescription}`;
            }
            // منطق تعیین نوع و مبلغ دقیق
            let type = "withdrawal";
            let amount = 0;
            // چون AI حالا تمام حالت‌ها را در دو فیلد deposit و withdrawal جمع‌آوری کرده، فقط کافی است یکی را انتخاب کنیم
            if (tx.deposit && Number(tx.deposit) > 0) {
                type = "deposit";
                amount = Number(tx.deposit);
            } else if (tx.withdrawal && Number(tx.withdrawal) > 0) {
                type = "withdrawal";
                // نکته: اگر خروجی AI منفی بود (برای ستون تک‌مقداری)، اینجا آن را مثبت می‌کنیم
                amount = Math.abs(Number(tx.withdrawal));
            }
            const safeDate = toEnglishDigits(tx.date);
            const safeTrack = toEnglishDigits(tx.tracking_code);
            const currentTx = {
                date: safeDate,
                time: tx.time || "00:00",
                type: type,
                amount: amount,
                description: fullDescription,
                partyName: "نامشخص",
                tracking_code: safeTrack,
                dl_code: null,
                dl_type: null,
                sl_code: null,
                ai_verification_status: "pending"
            };
            // الف: قوانین هوشمند
            // الف: قوانین هوشمند (شامل قوانین ثابت و هوش مصنوعی دیتابیس)
            const smartMatch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findSmartRule"])(tx.description, currentTx.partyName || "");
            if (smartMatch) {
                // تعیین کد معین یا تفصیلی بر اساس نوع بازگشتی
                if (smartMatch.type === "DL") {
                    currentTx.dl_code = smartMatch.code;
                } else if (smartMatch.type === "SL") {
                    currentTx.sl_code = smartMatch.code;
                }
                currentTx.partyName = smartMatch.title;
                // ✅ تغییر مهم: وضعیت را "verified" می‌زنیم تا در پنل سبز شود
                currentTx.ai_verification_status = "verified";
                // چون قانون هوشمند پیدا شد، دیگر جستجوهای بعدی را انجام نده و برگرد
                return currentTx;
            }
            // ب: استخراج نام
            const extractedName = extractNameFromDesc(tx.description);
            if (extractedName) currentTx.partyName = extractedName;
            // ج: جستجوی در راهکاران
            if (currentTx.partyName !== "نامشخص") {
                try {
                    const matchedEntity = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findAccountCode"])(currentTx.partyName);
                    if (matchedEntity && matchedEntity.dlCode) {
                        currentTx.dl_code = matchedEntity.dlCode;
                        currentTx.dl_type = matchedEntity.dlType || null;
                        currentTx.partyName = matchedEntity.foundName;
                    }
                } catch (e) {
                    console.error(`Search failed for ${currentTx.partyName}`, e);
                }
            }
            return currentTx;
        }));
        return {
            success: true,
            data: {
                header_info: {
                    ...headerFromAI,
                    number: extractedAccNum
                },
                bank_details: bankDetails,
                transactions: enrichedTransactions
            }
        };
    } catch (e) {
        console.error("AI Bridge Failed:", e);
        return {
            success: false,
            error: e.message
        };
    }
}
// تابع کمکی برای استخراج نام (همان که قبلا دادم)
function extractNameFromDesc(desc) {
    if (!desc) return null;
    const keywords = [
        "فرستنده:",
        "گیرنده:",
        "به نام",
        "شرکت",
        "فروشگاه",
        "آقای",
        "خانم",
        "در وجه"
    ];
    for (const key of keywords){
        if (desc.includes(key)) {
            const parts = desc.split(key);
            if (parts.length > 1) {
                let nameCandidate = parts[1].trim().split(" ").slice(0, 5).join(" ");
                nameCandidate = nameCandidate.split(/[\-\/]/)[0].trim();
                if (nameCandidate.length > 2) return nameCandidate;
            }
        }
    }
    return null;
}
function getSafeDate(inputDate) {
    const today = new Date().toISOString().split("T")[0];
    if (!inputDate) return today;
    try {
        let cleanStr = toEnglishDigits(inputDate).replace(/\//g, "-");
        const parts = cleanStr.split("-");
        const yearPart = parseInt(parts[0]);
        // اگر سال شمسی است (بین 1300 تا 1500)
        if (yearPart >= 1300 && yearPart <= 1500) {
            const dateObj = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]({
                date: cleanStr,
                format: "YYYY-MM-DD",
                calendar: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$calendars$2f$persian$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
            });
            if (dateObj.isValid) {
                return dateObj.convert(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$react$2d$date$2d$object$2f$calendars$2f$gregorian$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]).format("YYYY-MM-DD");
            }
        }
        // اگر سال میلادی است (مثلا 2025)
        if (yearPart > 1900 && yearPart < 2100) {
            return cleanStr;
        }
    } catch (e) {
        console.error("Date Parse Error:", e);
    }
    return today;
}
async function submitDayComplete(date, workspaceId, hostBankDL) {
    console.log(`🚀 STARTING FULL PROCESS FOR DATE: ${date} | BankDL: ${hostBankDL}`);
    const results = {
        deposit: null,
        withdrawal: null
    };
    // ✅ تابع کمکی داخلی برای مدیریت تلاش مجدد (Retry Loop)
    const processWithRetry = async (type)=>{
        const maxAttempts = 5 // ۵ بار تلاش
        ;
        const delayMs = 10000 // ۱۰ ثانیه وقفه
        ;
        for(let attempt = 1; attempt <= maxAttempts; attempt++){
            try {
                if (attempt > 1) {
                    console.log(`🔄 [${type}] Retrying... Attempt ${attempt}/${maxAttempts}`);
                }
                // فراخوانی تابع اصلی
                const result = await submitDailyVoucher(date, workspaceId, type, hostBankDL);
                // ۱. اگر موفق بود، سریع برگردان
                if (result.success) {
                    return result;
                }
                // ۲. اگر ارور "تراکنشی یافت نشد" بود، تلاش مجدد لازم نیست (چون دیتایی نیست)
                if (result.error && result.error.includes("تراکنشی برای تاریخ")) {
                    console.warn(`⚠️ [${type}] No transactions found. Skipping retry.`);
                    return result;
                }
                // ۳. اگر ارور دیگری بود (مثل خطای شبکه یا SQL)، پرتاب کن تا برود در catch و دوباره تلاش شود
                throw new Error(result.error || "Unknown Error");
            } catch (error) {
                console.error(`❌ [${type}] Error on attempt ${attempt}:`, error.message);
                // اگر آخرین تلاش هم شکست خورد، ارور نهایی را برگردان
                if (attempt === maxAttempts) {
                    console.error(`🔥 [${type}] Failed after ${maxAttempts} attempts.`);
                    return {
                        success: false,
                        error: error.message
                    };
                }
                // وقفه قبل از تلاش بعدی
                console.log(`⏳ Waiting ${delayMs / 1000}s before next retry...`);
                await new Promise((resolve)=>setTimeout(resolve, delayMs));
            }
        }
    };
    // 1. پردازش واریزها (با مکانیزم تلاش مجدد)
    results.deposit = await processWithRetry("deposit");
    // 2. پردازش برداشت‌ها (با مکانیزم تلاش مجدد)
    results.withdrawal = await processWithRetry("withdrawal");
    return results;
}
async function submitGroupedTransactions(workspaceId, groupedData) {
    console.log(`🔄 [ARVAN_DB_ACTION] Starting submission for ${groupedData?.length} groups...`);
    if (!groupedData || !Array.isArray(groupedData)) {
        return {
            success: false,
            error: "داده نامعتبر"
        };
    }
    let successCount = 0;
    let errors = [];
    let insertedIds = [];
    // زمان حال برای ددلاین (مثلاً ۲ روز بعد)
    const twoDaysLater = new Date();
    twoDaysLater.setDate(twoDaysLater.getDate() + 2);
    for (const group of groupedData){
        const transactions = Array.isArray(group.transactions) ? group.transactions : [];
        // مدیریت URL فایل (پشتیبانی از آرایه یا رشته تک)
        let finalFileUrl = "";
        if (Array.isArray(group.fileUrl)) {
            finalFileUrl = group.fileUrl.length > 0 ? group.fileUrl[0] : "";
        } else {
            finalFileUrl = group.fileUrl || "";
        }
        for (const tx of transactions){
            try {
                // ۱. نرمال‌سازی مبلغ
                let safeAmount = typeof tx.amount === "string" ? parseFloat(toEnglishDigits(tx.amount).replace(/,/g, "").replace(/[^0-9.]/g, "")) || 0 : tx.amount;
                // ۲. اصلاح نام طرف حساب
                let finalSupplierName = (tx.partyName || tx.counterparty || "تراکنش بدون نام").replace(/خانم|آقای|فروشگاه|شرکت/g, "").trim();
                if (finalSupplierName.length < 2) finalSupplierName = tx.description || "تراکنش بدون نام";
                // ۳. تولید کد رهگیری هوشمند برای جلوگیری از تکرار
                let finalTrackingCode = tx.tracking_code;
                if (!finalTrackingCode || finalTrackingCode.includes("نامشخص") || finalTrackingCode.length < 3) {
                    const datePart = (tx.date || "").replace(/[\/\-]/g, "");
                    const namePart = finalSupplierName.replace(/\s/g, "").substring(0, 8);
                    const uniqueSuffix = Math.random().toString(36).substring(2, 7);
                    finalTrackingCode = `NO-REF-${safeAmount}-${datePart}-${namePart}-${uniqueSuffix}`;
                } else {
                    // چسباندن مبلغ به کد رهگیری واقعی برای تفکیک تراکنش‌های هم‌زمان (مثل کارمزد)
                    finalTrackingCode = `${finalTrackingCode}-${safeAmount}`;
                }
                // ۴. اجرای کوئری در PostgreSQL آروان (استفاده از pool.query)
                const query = `
                    INSERT INTO public.payment_requests (
                        workspace_id, 
                        supplier_name, 
                        amount, 
                        payment_date, 
                        tracking_code, 
                        receipt_image_url, 
                        description, 
                        type, 
                        counterparty, 
                        status, 
                        deadline,
                        ai_verification_status, 
                        created_at
                    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
                    ON CONFLICT (tracking_code) 
                    DO UPDATE SET 
                        description = EXCLUDED.description,
                        ai_verification_status = EXCLUDED.ai_verification_status
                    RETURNING id;
                `;
                const values = [
                    workspaceId,
                    finalSupplierName,
                    safeAmount,
                    getSafeDate(tx.date),
                    finalTrackingCode,
                    finalFileUrl,
                    tx.description || "",
                    tx.type === "deposit" || tx.type === "واریز" ? "deposit" : "withdrawal",
                    finalSupplierName,
                    'pending_docs',
                    twoDaysLater,
                    tx.ai_verification_status || "pending"
                ];
                const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(query, values);
                if (rows.length > 0) {
                    insertedIds.push(rows[0].id);
                    successCount++;
                }
            } catch (err) {
                console.error(`❌ Transaction Error (${tx.tracking_code}):`, err.message);
                errors.push(err.message);
            }
        }
    }
    return {
        success: true,
        count: successCount,
        ids: insertedIds,
        error: errors.length > 0 ? errors[0] : undefined
    };
}
async function submitDailyVoucher(date, workspaceId, type, hostBankDL) {
    console.log(`🔄 [ARVAN_DB_ACTION] submitDailyVoucher. Date: ${date}, Type: ${type}`);
    const finalBankDL = hostBankDL;
    try {
        // ۱. تبدیل تاریخ شمسی به میلادی برای کوئری
        const searchDate = getSafeDate(date);
        console.log(`📅 Search Date: ${searchDate}`);
        // ۲. دریافت داده‌ها از دیتابیس آروان (جایگزین Supabase Select)
        const selectQuery = `
            SELECT * FROM public.payment_requests 
            WHERE workspace_id = $1 
              AND payment_date = $2 
              AND type = $3 
              AND rahkaran_doc_id IS NULL;
        `;
        const { rows: requests } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(selectQuery, [
            workspaceId,
            searchDate,
            type
        ]);
        if (!requests || requests.length === 0) {
            console.warn(`⚠️ No requests found for ${searchDate}`);
            return {
                success: false,
                error: `تراکنشی برای تاریخ ${date} یافت نشد.`
            };
        }
        // ۳. فیلتر کردن و آماده‌سازی داده‌ها (منطق قبلی شما حفظ شده)
        const validRequests = requests.filter((r)=>Number(r.amount) > 0);
        if (validRequests.length === 0) {
            return {
                success: false,
                error: `تراکنش معتبری (با مبلغ) یافت نشد.`
            };
        }
        const totalAmount = validRequests.reduce((sum, r)=>sum + Number(r.amount), 0);
        const typeFarsi = type === "deposit" ? "واریز" : "برداشت";
        const payload = {
            description: `سند تجمیعی ${typeFarsi} - مورخ ${date}`,
            mode: type,
            totalAmount: totalAmount,
            date: searchDate,
            workspaceId: workspaceId,
            bankDLCode: finalBankDL,
            items: validRequests.map((r)=>({
                    partyName: r.counterparty || r.supplier_name || "نامشخص",
                    amount: Number(r.amount),
                    desc: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$bankIntelligence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateCleanDescription"])(r.description || "", r.counterparty || r.supplier_name || "", type),
                    tracking: r.tracking_code || ""
                }))
        };
        console.log("📤 Sending to Rahkaran Sync System...");
        // ۴. ارسال به سیستم راهکاران
        const rahkaranRes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["syncToRahkaranSystem"])(payload);
        if (!rahkaranRes.success) throw new Error(rahkaranRes.error);
        // ۵. آپدیت دیتابیس آروان (جایگزین Supabase Update)
        const requestIds = validRequests.map((r)=>r.id);
        const updateQuery = `
            UPDATE public.payment_requests 
            SET status = $1, 
                rahkaran_doc_id = $2, 
                ai_verification_reason = $3 
            WHERE id = ANY($4::uuid[]);
        `;
        // نکته: اگر IDهای شما UUID نیستند، ::uuid[] را به ::int[] یا متناسب با نوع داده تغییر دهید
        await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(updateQuery, [
            "completed",
            rahkaranRes.docId,
            `سند تجمیعی: ${rahkaranRes.docId}`,
            requestIds
        ]);
        return {
            success: true,
            docId: rahkaranRes.docId,
            count: validRequests.length,
            totalAmount: totalAmount,
            party: "سند تجمیعی",
            sl: "---"
        };
    } catch (e) {
        console.error("❌ [DAILY VOUCHER ERROR]:", e.message);
        return {
            success: false,
            error: e.message
        };
    }
}
async function verifyAndSettleRequest(requestId, workspaceId, invoiceUrl, warehouseUrl) {
    console.log(`🔄 [ARVAN_DB_ACTION] verifyAndSettleRequest for ID: ${requestId}`);
    try {
        // ۱. دریافت اطلاعات درخواست از دیتابیس آروان
        const selectQuery = `SELECT * FROM public.payment_requests WHERE id = $1 LIMIT 1;`;
        const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(selectQuery, [
            requestId
        ]);
        const request = rows[0];
        if (!request) throw new Error("رکورد پیدا نشد");
        // ۲. تحلیل فاکتور با هوش مصنوعی (AI Audit)
        console.log("🔍 AI Checking Invoice...");
        const aiResult = await analyzeInvoice(invoiceUrl);
        if (aiResult.success) {
            const invoiceAmount = Number(aiResult.data.total_amount) || 0;
            const dbAmount = Number(request.amount) || 0;
            const diff = Math.abs(invoiceAmount - dbAmount);
            // تلورانس ۵۰ هزار تومان برای اختلاف فاکتور و واریزی
            if (invoiceAmount > 0 && diff > 50000) {
                return {
                    success: false,
                    approved: false,
                    reason: `مبلغ فاکتور (${invoiceAmount.toLocaleString()}) با مبلغ واریزی (${dbAmount.toLocaleString()}) همخوانی ندارد.`
                };
            }
        }
        // ۳. آماده‌سازی داده‌ها برای ارسال به راهکاران
        const partyName = request.counterparty || request.supplier_name || "نامشخص";
        const safeAmount = Number(request.amount) || 0;
        const typeFarsi = request.type === "deposit" ? "واریز" : "برداشت";
        const docDescription = `سند سیستمی ${typeFarsi} وجه - کد رهگیری: ${request.tracking_code || "---"}`;
        const safeDate = request.payment_date || new Date().toISOString().split("T")[0];
        const rawItems = [
            {
                partyName: partyName,
                amount: safeAmount,
                desc: request.description || "",
                tracking: request.tracking_code || ""
            }
        ];
        // ۴. ارسال به سیستم راهکاران با قابلیت تلاش مجدد
        const rahkaranRes = await withRetry(async ()=>{
            return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$services$2f$rahkaran$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["syncToRahkaranSystem"])({
                mode: request.type === "deposit" ? "deposit" : "withdrawal",
                description: docDescription,
                totalAmount: safeAmount,
                items: rawItems,
                date: safeDate,
                workspaceId: workspaceId
            });
        }, 3, 2000);
        if (!rahkaranRes.success) throw new Error(`Rahkaran Proxy Error: ${rahkaranRes.error}`);
        // ۵. آپدیت وضعیت درخواست در دیتابیس آروان
        const updateQuery = `
            UPDATE public.payment_requests 
            SET invoice_url = $1, 
                warehouse_receipt_url = $2, 
                ai_verification_status = $3, 
                status = $4, 
                rahkaran_doc_id = $5, 
                ai_verification_reason = $6 
            WHERE id = $7;
        `;
        await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(updateQuery, [
            invoiceUrl,
            warehouseUrl,
            "approved",
            "completed",
            rahkaranRes.docId,
            `ثبت شد: ${rahkaranRes.docId}`,
            requestId
        ]);
        // ۶. اطلاع‌رسانی پیامکی به کارشناس مربوطه
        if (request.assigned_user_id) {
            const profileQuery = `SELECT phone FROM public.profiles WHERE user_id = $1 LIMIT 1;`;
            const { rows: profiles } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(profileQuery, [
                request.assigned_user_id
            ]);
            if (profiles[0]?.phone) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendCompletionSMS"])(profiles[0].phone, partyName);
            }
        }
        return {
            success: true,
            approved: true,
            reason: rahkaranRes.docId,
            docId: rahkaranRes.docId,
            party: rahkaranRes.party,
            sl: rahkaranRes.sl
        };
    } catch (error) {
        console.error("❌ [FINANCE_ACTION] Verify/Settle Error:", error.message);
        return {
            success: false,
            error: error.message
        };
    }
}
async function completeRequestDocs(id, workspaceId, invoiceUrl, warehouseUrl) {
    // در نسخه جدید نیازی به cookieStore و supabase نیست
    console.log(`📝 [ARVAN_DB_ACTION] Completing docs for request: ${id}`);
    try {
        const query = `
            UPDATE public.payment_requests 
            SET 
                status = $1, 
                invoice_url = $2, 
                warehouse_receipt_url = $3, 
                ai_verification_status = $4
            WHERE 
                id = $5 
                AND workspace_id = $6
            RETURNING id;
        `;
        const values = [
            "completed",
            invoiceUrl,
            warehouseUrl,
            "approved",
            id,
            workspaceId
        ];
        const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(query, values);
        if (rows.length === 0) {
            return {
                success: false,
                error: "رکوردی یافت نشد یا دسترسی غیرمجاز است."
            };
        }
        return {
            success: true
        };
    } catch (error) {
        console.error("❌ Manual Completion Error (Arvan):", error.message);
        return {
            success: false,
            error: error.message
        };
    }
}
async function addRequestNote(requestId, noteText) {
    const proxyUrl = process.env.RAHKARAN_PROXY_URL;
    const proxyKey = process.env.RAHKARAN_PROXY_KEY;
    const sqlQuery = `
        INSERT INTO RequestNotes (
            RequestId, 
            NoteText, 
            DateAdded
        )
        VALUES (
            '${requestId}', 
            N'${noteText}', 
            GETDATE()
        )
    `;
    if (!proxyUrl || !proxyKey) {
        return {
            success: false,
            error: "Proxy configuration is missing."
        };
    }
    try {
        const response = await withRetry(async ()=>{
            return await fetch(proxyUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-proxy-key": proxyKey
                },
                body: JSON.stringify({
                    query: sqlQuery
                })
            });
        });
        const data = await response.json();
        if (response.ok && data.success === true) return {
            success: true,
            message: "Saved."
        };
        return {
            success: false,
            error: data.error
        };
    } catch (error) {
        return {
            success: false,
            error: "Connection failed."
        };
    }
}
async function getRahkaranSLs() {
    if (!PROXY_URL || !PROXY_KEY) return [];
    const sqlQuery = `
    SELECT TOP 2000 Code, Title 
    FROM [FIN3].[SL] 
    WHERE Code NOT LIKE '111005%' 
    ORDER BY Code ASC
  `;
    try {
        const res = await fetch(PROXY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-proxy-key": PROXY_KEY
            },
            body: JSON.stringify({
                query: sqlQuery
            }),
            cache: "no-store"
        });
        const data = await res.json();
        if (data.recordset) {
            return data.recordset.map((row)=>({
                    code: row.Code,
                    title: row.Title,
                    fullLabel: `${row.Code} - ${row.Title}`
                }));
        }
        return [];
    } catch (e) {
        console.error("Fetch SL Error:", e);
        return [];
    }
}
async function getRahkaranAccounts() {
    const proxyUrl = process.env.RAHKARAN_PROXY_URL;
    const proxyKey = process.env.RAHKARAN_PROXY_KEY;
    if (!proxyUrl || !proxyKey) return [];
    // ✅ کوئری ترکیبی: هم معین (SL) و هم تفصیلی (DL)
    // ما یک ستون مجازی 'Type' اضافه می‌کنیم تا در فرانت بتوانیم آیکون متفاوت نشان دهیم
    const sqlQuery = `
    SELECT TOP 2000 
        Code, 
        Title, 
        'SL' as Type, 
        CAST(Code AS NVARCHAR(50)) + ' - ' + Title as FullLabel
    FROM [FIN3].[SL] 
    WHERE Code NOT LIKE '111005%' -- حذف بانک‌ها
    
    UNION ALL
    
    SELECT TOP 2000 
        Code, 
        Title, 
        'DL' as Type, 
        Title + ' (' + CAST(Code AS NVARCHAR(50)) + ')' as FullLabel
    FROM [FIN3].[DL]
    WHERE Status = 1 -- فقط فعال‌ها
    ORDER BY Type DESC, Code ASC -- معین‌ها اول بیایند
  `;
    try {
        const res = await fetch(proxyUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-proxy-key": proxyKey
            },
            body: JSON.stringify({
                query: sqlQuery
            }),
            cache: "no-store"
        });
        const data = await res.json();
        if (data.recordset) {
            return data.recordset.map((row)=>({
                    code: row.Code,
                    title: row.Title,
                    type: row.Type,
                    // افزودن ایموجی برای تشخیص چشمی راحت‌تر
                    fullLabel: row.Type === "SL" ? `📘 ${row.FullLabel}` : `👤 ${row.FullLabel}`
                }));
        }
        return [];
    } catch (e) {
        console.error("Fetch Accounts Error:", e);
        return [];
    }
}
async function approveUnspecifiedDocument(id, slCode, dlCode, description, workspaceId) {
    console.log(`🛠 [ARVAN_DB_ACTION] Manual Approval for ID: ${id}`);
    try {
        // ۱. دریافت اطلاعات سند از دیتابیس آروان
        const selectQuery = `SELECT * FROM public.payment_requests WHERE id = $1 LIMIT 1;`;
        const { rows } = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(selectQuery, [
            id
        ]);
        const request = rows[0];
        if (!request) throw new Error("سند یافت نشد");
        const amount = Number(request.amount) || 0;
        const isDeposit = request.type === "deposit" || request.type === "واریز";
        const finalDesc = description ? `${description}` : request.description || "ثبت دستی از داشبورد";
        // ۲. ارسال به وب‌سرویس راهکاران (این تابع داخلی شماست)
        const rahkaranResult = await insertVoucherWithDL({
            slCode: slCode,
            dlCode: dlCode,
            amount: amount,
            description: finalDesc,
            isDeposit: isDeposit,
            date: request.payment_date || new Date().toISOString().split("T")[0]
        });
        if (!rahkaranResult.success) {
            throw new Error(rahkaranResult.error);
        }
        // ۳. آپدیت دیتابیس آروان
        const updateQuery = `
            UPDATE public.payment_requests 
            SET 
                status = $1, 
                ai_verification_status = $2, 
                description = $3, 
                rahkaran_doc_id = $4, 
                ai_verification_reason = $5 
            WHERE id = $6;
        `;
        await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(updateQuery, [
            "completed",
            "manual_verified",
            finalDesc,
            rahkaranResult.docNumber?.toString(),
            `معین: ${slCode} / تفصیلی: ${dlCode || "ندارد"}`,
            id
        ]);
        // ۴. بروزرسانی کش Next.js (در صورت استفاده از App Router)
        // revalidatePath(`/enterprise/${workspaceId}/finance/dashboard`, "page");
        return {
            success: true
        };
    } catch (err) {
        console.error("❌ Manual Approval Error:", err.message);
        return {
            success: false,
            error: err.message
        };
    }
}
// app/actions/finance-actions.ts
function sanitizeSql(text) {
    if (!text) return "";
    // تبدیل ' به '' (استاندارد SQL Server)
    return text.replace(/'/g, "''");
}
// ------------------------------------------------------------------
// تابع هوشمند SQL (نسخه با قابلیت ساخت خودکار تفصیلی + رفع باگ‌ها)
// ------------------------------------------------------------------
async function insertVoucherWithDL(params) {
    if (!PROXY_URL || !PROXY_KEY) return {
        success: false,
        error: "تنظیمات پروکسی موجود نیست"
    };
    const bankSL = "111005";
    const safeDesc = sanitizeSql(params.description);
    // اگر DL انتخاب نشده بود، NULL بفرست
    const dlCodeValue = params.dlCode ? `'${params.dlCode}'` : "NULL";
    const sql = `
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;

        DECLARE @Date NVARCHAR(20) = '${params.date}';
        DECLARE @Desc NVARCHAR(MAX) = N'${safeDesc}';
        DECLARE @SLCode NVARCHAR(50) = '${params.slCode}';
        
        DECLARE @VoucherID BIGINT, @VoucherNumber BIGINT, @VoucherLockID BIGINT;
        DECLARE @DailyNumber INT; -- متغیر جدید برای شماره روزانه
        DECLARE @SLRef BIGINT, @GLRef BIGINT, @AccountGroupRef BIGINT;
        
        -- متغیرهای تفصیلی
        DECLARE @DLRef BIGINT = NULL, @DLTypeRef BIGINT = NULL;

        -- 1. پیدا کردن معین
        SELECT TOP 1 @SLRef = SLID, @GLRef = GLRef, @AccountGroupRef = (SELECT TOP 1 AccountGroupRef FROM [FIN3].[GL] WHERE GLID = SL.GLRef)
        FROM [FIN3].[SL] SL WHERE Code = @SLCode;

        IF @SLRef IS NULL THROW 51000, 'کد معین یافت نشد', 1;

        -- 2. پیدا کردن تفصیلی
        IF ${dlCodeValue} IS NOT NULL
        BEGIN
            SELECT TOP 1 @DLRef = DLID, @DLTypeRef = DLTypeRef 
            FROM [FIN3].[DL] WHERE Code = ${dlCodeValue};
            
            IF @DLRef IS NULL THROW 51000, 'کد تفصیلی انتخاب شده نامعتبر است', 1;
        END

        -- 3. هدر سند
        DECLARE @BranchRef BIGINT = 1, @LedgerRef BIGINT = 1, @UserRef INT = 1;
        DECLARE @VoucherTypeRef BIGINT = 30;
        DECLARE @FiscalYearRef BIGINT;
        SELECT TOP 1 @FiscalYearRef = FiscalYearRef FROM [GNR3].[LedgerFiscalYear] WHERE LedgerRef = @LedgerRef ORDER BY EndDate DESC;

        -- دریافت ID جدید
        EXEC [Sys3].[spGetNextId] 'FIN3.Voucher', @Id = @VoucherID OUTPUT;
        
        -- محاسبه شماره سند (کلی در سال)
        SELECT @VoucherNumber = ISNULL(MAX(Number), 0) + 1 
        FROM [FIN3].[Voucher] WITH (UPDLOCK, HOLDLOCK) 
        WHERE FiscalYearRef = @FiscalYearRef 
          AND LedgerRef = @LedgerRef 
          AND VoucherTypeRef = @VoucherTypeRef;

        -- ✅ محاسبه صحیح شماره روزانه (مخصوص همان روز)
        SELECT @DailyNumber = ISNULL(MAX(DailyNumber), 0) + 1 
        FROM [FIN3].[Voucher] WITH (UPDLOCK, HOLDLOCK) 
        WHERE FiscalYearRef = @FiscalYearRef 
          AND LedgerRef = @LedgerRef 
          AND BranchRef = @BranchRef
          AND Date = @Date;

       INSERT INTO [FIN3].[Voucher] (
            VoucherID, LedgerRef, FiscalYearRef, BranchRef, Number, Date, VoucherTypeRef,
            Creator, CreationDate, LastModifier, LastModificationDate, IsExternal,
            Description, State, IsTemporary, IsCurrencyBased, ShowCurrencyFields, DailyNumber, Sequence
        ) VALUES (
            @VoucherID, @LedgerRef, @FiscalYearRef, @BranchRef, @VoucherNumber,
            @Date, @VoucherTypeRef, @UserRef, GETDATE(), @UserRef, GETDATE(), 0,
            @Desc, 0, 0, 0, 0, @DailyNumber, @VoucherNumber
        );
        -- نکته: DailyNumber اصلاح شد (قبلاً @VoucherNumber بود)

        EXEC [Sys3].[spGetNextId] 'FIN3.VoucherLock', @Id = @VoucherLockID OUTPUT;
        INSERT INTO [FIN3].[VoucherLock] (VoucherLockID, VoucherRef, UserRef, LastModificationDate) 
        VALUES (@VoucherLockID, @VoucherID, @UserRef, GETDATE());

        -- 4. آیتم طرف حساب
        DECLARE @ItemID1 BIGINT;
        EXEC [Sys3].[spGetNextId] 'FIN3.VoucherItem', @Id = @ItemID1 OUTPUT;
        
        INSERT INTO [FIN3].[VoucherItem] (
            VoucherItemID, VoucherRef, BranchRef, SLRef, SLCode, GLRef, AccountGroupRef,
            Debit, Credit, Description, RowNumber, IsCurrencyBased,
            DLLevel4, DLTypeRef4
        ) VALUES (
            @ItemID1, @VoucherID, @BranchRef, @SLRef, @SLCode, @GLRef, @AccountGroupRef,
            ${params.isDeposit ? 0 : params.amount}, ${params.isDeposit ? params.amount : 0}, 
            @Desc, 1, 0,
            CASE WHEN @DLRef IS NOT NULL THEN ${dlCodeValue} ELSE NULL END, 
            CASE WHEN @DLRef IS NOT NULL THEN @DLTypeRef ELSE NULL END
        );

        -- 5. آیتم بانک
        DECLARE @BankSLRef BIGINT, @BankGLRef BIGINT, @BankAG BIGINT, @ItemID2 BIGINT;
        SELECT TOP 1 @BankSLRef = SLID, @BankGLRef = GLRef, @BankAG = (SELECT TOP 1 AccountGroupRef FROM [FIN3].[GL] WHERE GLID = SL.GLRef) 
        FROM [FIN3].[SL] WHERE Code = '${bankSL}';

        EXEC [Sys3].[spGetNextId] 'FIN3.VoucherItem', @Id = @ItemID2 OUTPUT;
        INSERT INTO [FIN3].[VoucherItem] (
            VoucherItemID, VoucherRef, BranchRef, SLRef, SLCode, GLRef, AccountGroupRef,
            Debit, Credit, Description, RowNumber, IsCurrencyBased
        ) VALUES (
            @ItemID2, @VoucherID, @BranchRef, @BankSLRef, '${bankSL}', @BankGLRef, @BankAG,
            ${params.isDeposit ? params.amount : 0}, ${params.isDeposit ? 0 : params.amount},
            N'بانک - ' + @Desc, 2, 0
        );

        UPDATE [FIN3].[Voucher] SET State = 1 WHERE VoucherID = @VoucherID;
        COMMIT TRANSACTION;
        SELECT 'Success' as Status, @VoucherNumber as VoucherNum;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        SELECT 'Error' as Status, ERROR_MESSAGE() as ErrMsg;
    END CATCH
  `;
    try {
        const res = await fetch(PROXY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-proxy-key": PROXY_KEY
            },
            body: JSON.stringify({
                query: sql
            }),
            cache: "no-store"
        });
        const json = await res.json();
        const resultRow = json.recordset ? json.recordset[0] : null;
        if (resultRow && resultRow.Status === "Success") {
            return {
                success: true,
                docNumber: resultRow.VoucherNum
            };
        } else {
            return {
                success: false,
                error: resultRow ? resultRow.ErrMsg : "خطای SQL"
            };
        }
    } catch (e) {
        return {
            success: false,
            error: e.message
        };
    }
}
async function getRahkaranDLs() {
    if (!process.env.RAHKARAN_PROXY_URL) return [];
    // ⚠️ تغییر: حذف شرط Status = 1 برای تست
    // ⚠️ تغییر: فقط ۱۰ تا رکورد بگیر تا ببینیم اصلا جدول را می‌شناسد یا نه
    const sqlQuery = `
    SELECT TOP 5000 Code, Title 
    FROM [FIN3].[DL] 
    ORDER BY Code DESC
  `;
    try {
        const res = await fetch(process.env.RAHKARAN_PROXY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-proxy-key": process.env.RAHKARAN_PROXY_KEY
            },
            body: JSON.stringify({
                query: sqlQuery
            }),
            cache: "no-store"
        });
        const data = await res.json();
        // لاگ کردن نتیجه برای فهمیدن مشکل
        console.log("DL Query Result:", JSON.stringify(data).substring(0, 200)); // فقط ۲۰۰ کاراکتر اول
        if (data.recordset) {
            return data.recordset.map((row)=>({
                    code: row.Code,
                    title: row.Title,
                    fullLabel: `👤 ${row.Title} (${row.Code})`
                }));
        }
        // اگر ارور SQL باشد اینجا چاپ می‌شود
        if (data.error) {
            console.error("❌ SQL Error on DL:", data.error);
        }
        return [];
    } catch (e) {
        console.error("Fetch DL Error:", e);
        return [];
    }
}
async function analyzeInvoice(fileUrl) {
    try {
        const fileRes = await fetch(fileUrl, {
            cache: "no-store"
        });
        if (!fileRes.ok) throw new Error("دانلود فایل ناموفق بود");
        const fileBuffer = await fileRes.arrayBuffer();
        const base64Data = Buffer.from(fileBuffer).toString("base64");
        const mimeType = fileUrl.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg";
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gpt5Client"].chat.completions.create({
            model: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$arvanapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AI_MODELS"].GPT5_MINI,
            messages: [
                {
                    role: "system",
                    content: "You are an expert accountant AI. Extract the 'Total Amount' (مبلغ قابل پرداخت/جمع کل) and 'Seller Name' (فروشنده) from this invoice image/pdf. Return JSON only."
                },
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: `Extract data. Return JSON: { "total_amount": 123000, "seller_name": "string", "invoice_date": "YYYY/MM/DD" }. Ignore commas in numbers.`
                        },
                        {
                            type: "image_url",
                            // اصلاح شده: به جای imageUrl باید از image_url (با underscore) استفاده کنید
                            image_url: {
                                url: `data:${mimeType};base64,${base64Data}`
                            }
                        }
                    ]
                }
            ],
            response_format: {
                type: "json_object"
            }
        });
        const content = response.choices[0].message.content;
        const data = JSON.parse(content || "{}");
        return {
            success: true,
            data
        };
    } catch (error) {
        console.error("Invoice OCR Error:", error);
        return {
            success: false,
            error: error.message
        };
    }
}
async function savePaymentRequestAction(data) {
    const query = `
    INSERT INTO payment_requests 
    (workspace_id, receipt_image_url, supplier_name, description, amount, status, payment_date, type)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
  `;
    const values = [
        data.workspaceId,
        data.fileUrl,
        data.supplierName,
        data.description,
        data.amount,
        data.status,
        data.paymentDate,
        data.type
    ];
    await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pool"].query(query, values);
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    analyzeSinglePage,
    submitDayComplete,
    submitGroupedTransactions,
    submitDailyVoucher,
    verifyAndSettleRequest,
    completeRequestDocs,
    addRequestNote,
    getRahkaranSLs,
    getRahkaranAccounts,
    approveUnspecifiedDocument,
    getRahkaranDLs,
    analyzeInvoice,
    savePaymentRequestAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(analyzeSinglePage, "70d06ac5665fe7b32eb66f67ea9aebb8478adf5268", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitDayComplete, "7053530715135b52af97b443d78856c46469b9ebab", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitGroupedTransactions, "60b0c664308dfe157fd1348c7a481a17879677b01f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitDailyVoucher, "781de5fea500017fa4af791f171953694497511c66", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(verifyAndSettleRequest, "7856b5731c3d71f207b6802254955abfcf07bef66c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(completeRequestDocs, "78674aa9784c4254f4855f69dc38b0dc97d5f47b7e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addRequestNote, "603ac8bd1778c998b0490ba68d3c6d410a7706e579", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRahkaranSLs, "00078ddb44675235ecee8d92fd98ee09fe2f0de5b2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRahkaranAccounts, "0077737d5156e6802636a8b5a86e8bb2ba9b6c37ef", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(approveUnspecifiedDocument, "7c3bb8003b42e5d141ad17809ca53baf7e4740f6b5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRahkaranDLs, "00ae815dea7f8b7d28bdd3aaea582b30d4469ae79f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(analyzeInvoice, "408724b116b5c085be2e8a6374177cead6c533de55", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(savePaymentRequestAction, "4058deab4842832787b844ea7305172efb7e2ce004", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/Desktop/rhyno-iran/.next-internal/server/app/enterprise/[workspaceid]/finance/upload/page/actions.js { ACTIONS_MODULE0 => \"[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/Desktop/rhyno-iran/.next-internal/server/app/enterprise/[workspaceid]/finance/upload/page/actions.js { ACTIONS_MODULE0 => \"[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "4058deab4842832787b844ea7305172efb7e2ce004",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["savePaymentRequestAction"],
    "60b0c664308dfe157fd1348c7a481a17879677b01f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["submitGroupedTransactions"],
    "7053530715135b52af97b443d78856c46469b9ebab",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["submitDayComplete"],
    "70d06ac5665fe7b32eb66f67ea9aebb8478adf5268",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["analyzeSinglePage"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f2e$next$2d$internal$2f$server$2f$app$2f$enterprise$2f5b$workspaceid$5d2f$finance$2f$upload$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/Desktop/rhyno-iran/.next-internal/server/app/enterprise/[workspaceid]/finance/upload/page/actions.js { ACTIONS_MODULE0 => "[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/rhyno-iran/app/actions/finance-actions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f2e$next$2d$internal$2f$server$2f$app$2f$enterprise$2f5b$workspaceid$5d2f$finance$2f$upload$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f2e$next$2d$internal$2f$server$2f$app$2f$enterprise$2f5b$workspaceid$5d2f$finance$2f$upload$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$rhyno$2d$iran$2f$app$2f$actions$2f$finance$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=Desktop_rhyno-iran_1a7c7328._.js.map