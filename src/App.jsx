import { useState } from "react";

// ─── LANGUAGE STRINGS ────────────────────────────────────────────────────────
const T = {
  en: {
    title: "PepsiCo Co-Man Operations Mastery",
    subtitle: "Complete Field Guide + Manufacturing Training Platform",
    tagline: "Daily Tasks · Field Guide · Manufacturing Mastery — All in One",
    roadmapTitle: "Learning Roadmap",
    selectModule: "Select a Training Module",
    back: "← Back",
    week: "Week",
    toggle: "العربية",
    searchPlaceholder: "Search any topic...",
    noResults: "No results found.",
  },
  ar: {
    title: "إتقان عمليات التصنيع المشترك — بيبسيكو",
    subtitle: "الدليل الميداني الشامل + منصة التدريب التصنيعي",
    tagline: "المهام اليومية · الدليل الميداني · إتقان التصنيع — كل شيء في مكان واحد",
    roadmapTitle: "خارطة طريق التعلم",
    selectModule: "اختر وحدة تدريبية",
    back: "← رجوع",
    week: "الأسبوع",
    toggle: "English",
    searchPlaceholder: "ابحث عن أي موضوع...",
    noResults: "لا توجد نتائج.",
  },
};

// ─── ALL MODULES DATA ─────────────────────────────────────────────────────────
const MODULES = [
  // ═══════════════════════════════════════════════════════════════════════════
  // GROUP A — DAILY TASKS GUIDE (from CoMan_Daily_Tasks_Guide.docx)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "A1",
    group: "A",
    groupLabelEn: "Daily Tasks Guide",
    groupLabelAr: "دليل المهام اليومية",
    week: 1,
    icon: "📋",
    color: "#f59e0b",
    titleEn: "Abbreviations & Key Terms",
    titleAr: "المختصرات والمصطلحات الأساسية",
    levelEn: "Foundational",
    levelAr: "أساسي",
    sections: [
      {
        hEn: "Complete Glossary — Every Term You Need",
        hAr: "المسرد الكامل — كل مصطلح تحتاجه",
        cEn: `OPERATIONAL TERMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Attainment      → Actual production achievement vs target plan (%)
RM              → Raw Material — potato, oil, salt, seasonings
PM              → Packaging Material — films, cartons, labels
FG WH           → Finished Goods Warehouse
PP              → Production Plan — weekly/monthly from SP&L
Master File     → Excel tracking downtimes, stoppages, line events
AU              → Asset Utilization — % machine time actually running
TE              → True Efficiency — overall line output vs design capacity
NE              → Net Efficiency — output vs capacity WHEN running
SKU             → Stock Keeping Unit — individual product code
Line Balance    → Distribution of production plan across packaging machines
Line Mix        → % of each pack size in total production tonnage

FINANCIAL TERMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PPV             → Purchase Price Variance: (Invoice Price − PO Price) × Qty received
CN              → Credit Note — deduction issued to CoMan for over-consumption or errors
DN              → Debit Note — additional charge on CoMan
IBM / Aqulla    → PepsiCo internal invoice approval and finance system
MUV             → Material Usage Variance — actual vs BOM standard consumption
BOM             → Bill of Materials — standard recipe per 1 unit FG
Waste Refund    → Amount refunded to CoMan for waste within allowed threshold
عجز / Shortage  → RM consumed more than BOM standard
Gold SKU        → Phase-in/phase-out product (grammage phasing, special pricing)

SYSTEM TERMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SAP             → ERP system (Systems, Applications & Products)
MIGO            → SAP goods movement transaction (GRs, returns, transfers)
MB52            → SAP warehouse stock report — current stock all materials
MB51            → SAP material document list — all movements last N days
MB59            → SAP movement type document list
ME2M            → Purchase orders by material — shows open POs
GR              → Goods Receipt — SAP posting when RM delivered
PO              → Purchase Order
SP&L            → Supply Planning & Logistics team
DC              → Distribution Centre
CoMan           → Contract Manufacturer / Co-Manufacturing partner

QUALITY & AUDIT TERMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HACCP           → Hazard Analysis & Critical Control Points
FSSC            → Food Safety System Certificate
AIB             → American Institute of Baking (audit standard)
GFSI            → Global Food Safety Initiative
GCS             → Global Control Standard (PepsiCo corporate audit)
CAPA            → Corrective Action & Preventive Action
Mock Recall     → Simulated product recall test (forward/backward traceability)
DM%             → Dry Matter Percentage — potato quality test
PQMD            → Plant Quality Monitoring by Degree — inter-factory comparison
ASHA            → Analytical Safety Health Audit
IPS (Quality)   → Improvement Product Specs
IPS (Mfg)       → International PepsiCo Standard for machine setup
Power BI        → Microsoft KPI dashboard and data visualization tool
Scorecard       → Daily/weekly performance summary for management
Action Plan     → Agreed improvement actions tracked with CoMan`,
        cAr: `المصطلحات التشغيلية:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Attainment      → نسبة تحقيق الإنتاج الفعلي مقابل الخطة المستهدفة (%)
RM              → المواد الخام — بطاطس، زيت، ملح، بهارات
PM              → مواد التغليف — أفلام، كراتين، ملصقات
FG WH           → مستودع المنتج النهائي
PP              → خطة الإنتاج — الجدول الأسبوعي/الشهري من SP&L
Master File     → ملف Excel لتتبع التوقفات والعطلات وأحداث الخط
AU              → معدل استغلال الأصول — % وقت تشغيل الآلات فعلياً
TE              → الكفاءة الحقيقية — ناتج الخط الكلي مقابل الطاقة التصميمية
NE              → الكفاءة الصافية — الناتج مقابل الطاقة عند التشغيل فقط
SKU             → وحدة إدارة المخزون — كود المنتج الفردي
Line Balance    → توزيع خطة الإنتاج على ماكينات التعبئة
Line Mix        → نسبة كل حجم عبوة في خطة الإنتاج بالطن

المصطلحات المالية:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PPV             → انحراف سعر الشراء: (سعر الفاتورة − سعر PO) × الكمية المستلمة
CN              → مذكرة دائنة — خصم يُصدَر على CoMan للاستهلاك الزائد أو الأخطاء
DN              → مذكرة مدينة — تحميل إضافي على CoMan
IBM / Aqulla    → نظام بيبسيكو الداخلي لاعتماد الفواتير والمالية
MUV             → انحراف استهلاك المواد — الفعلي مقابل المعيار في BOM
BOM             → قائمة المكونات — الوصفة المعيارية لكل وحدة منتج نهائي
Waste Refund    → المبلغ الذي يُرد للـ CoMan مقابل الهالك ضمن الحد المسموح
عجز / Shortage  → الكمية التي استُهلكت زيادة عن المعيار في BOM
Gold SKU        → منتج ذهبي — تسعير متدرج خاص (phase-in/out)

مصطلحات الأنظمة:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SAP             → نظام تخطيط موارد المؤسسة
MIGO            → كود SAP لحركات المواد (GRs، إرجاع، تحويلات)
MB52            → تقرير SAP لمخزون المستودع — المخزون الحالي لجميع المواد
MB51            → قائمة مستندات المواد — جميع الحركات في آخر N أيام
ME2M            → أوامر الشراء حسب المادة — يُظهر الـ POs المفتوحة
GR              → استلام البضاعة — ترحيل SAP عند تسليم المواد الخام`,
      },
    ],
  },
  {
    id: "A2",
    group: "A",
    groupLabelEn: "Daily Tasks Guide",
    groupLabelAr: "دليل المهام اليومية",
    week: 1,
    icon: "☀️",
    color: "#f59e0b",
    titleEn: "Daily Work Routine — Step by Step",
    titleAr: "الروتين اليومي — خطوة بخطوة",
    levelEn: "Operational",
    levelAr: "تشغيلي",
    sections: [
      {
        hEn: "Daily Tasks — What to Do Every Day",
        hAr: "المهام اليومية — ما تفعله كل يوم",
        cEn: `YOUR 8 DAILY NON-NEGOTIABLES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Track Attainment daily — production vs target
2. Monitor RM Stock levels — flag any critical lows
3. Track FG Warehouse Utilization %
4. Review PP (Production Plan) and confirm alignment
5. Follow up Shipping Plan — trucks, DCs, deployment
6. Update Master File — downtimes and operational data
7. Submit Quality Daily Report — QC codes per shift
8. Track Spare Parts & Consumables consumption

HOW TO TRACK ATTAINMENT — STEP BY STEP:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: Open Production Plan (PP) → get today's target qty per SKU
Step 2: Go to floor or check SAP GRs → get actual FG produced today
Step 3: Attainment % = (Actual produced ÷ Target) × 100
Step 4: If Attainment < 90% → INVESTIGATE:
         → Stoppage? RM shortage? Quality hold? Changeover overrun?
Step 5: Log reason in Master File → report in daily Scorecard

WHAT GOES IN THE MASTER FILE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Production output per line per shift
• Downtime events (start time, end time, reason code)
• RM stock snapshot (opening, receipts, closing)
• FG WH utilization %
• Any quality holds (hold qty, reason, resolution time)
• Spare parts consumed

DAILY HOUR-BY-HOUR RHYTHM:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
07:30–08:30  Open SAP MB52. Validate stock vs CoMan report.
              Review scorecard: AU, TE, NE vs target.
08:30–09:00  Check delivery dock — any RM arriving?
              Inspect potato quality (DM%, defects, SG).
09:00–11:00  Post GRs in SAP (MIGO).
              Run stock reconciliation.
              Send stock report to SP&L by 10 AM.
11:00–13:00  FG quality sampling every 2 hrs:
              check weight, seasoning, colour, seal, nitrogen %.
13:00–15:00  FG deployment: check ready stock vs deployment plan.
              Coordinate trucks. Verify SAP GRs match actual loading.
15:00–17:00  Enter AU, TE, NE, downtime, waste on dashboard.
              Send scorecard. Log unusual events in writing.`,
        cAr: `المهام اليومية الـ8 غير القابلة للتفاوض:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. متابعة Attainment يومياً — الإنتاج الفعلي مقابل الهدف
2. متابعة مستويات مخزون الخامات — الإشارة لأي مستويات حرجة
3. متابعة نسبة استغلال مستودع المنتج النهائي %
4. مراجعة خطة الإنتاج (PP) والتأكد من التطابق مع الواقع
5. متابعة خطة الشحن — عدد الشاحنات والتوزيع على المراكز
6. تحديث الـ Master File — التوقفات والعطلات والبيانات التشغيلية
7. رفع تقرير الجودة اليومي — أكواد الجودة لكل وردية
8. متابعة قطع الغيار والمستهلكات — الاستهلاك اليومي

كيف تتابع الـ Attainment — خطوة بخطوة:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الخطوة 1: افتح خطة الإنتاج (PP) — خذ الكمية المستهدفة لكل SKU اليوم
الخطوة 2: روح خط الإنتاج أو افحص GRs في SAP — خذ الكمية الفعلية
الخطوة 3: نسبة الإنجاز = (الإنتاج الفعلي ÷ الهدف) × 100
الخطوة 4: لو الإنجاز أقل من 90% → حقق:
            → توقف؟ نقص خامات؟ وقف جودة؟ تجاوز في التغيير؟
الخطوة 5: سجّل السبب في Master File وارفعه في السكوركارد اليومي

الإيقاع اليومي ساعة بساعة:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
07:30–08:30  افتح SAP MB52. طابق المخزون مع تقرير CoMan.
              راجع السكوركارد: AU وTE وNE.
08:30–09:00  فحص رصيف الاستلام — هل في مواد خام اليوم؟
09:00–11:00  ارحّل GRs في SAP (MIGO). أجرِ مطابقة المخزون.
              أرسل تقرير المخزون لـ SP&L قبل 10ص.
11:00–13:00  عينات جودة MN كل ساعتين: وزن، توابل، لون، لحام، نيتروجين.
13:00–15:00  توزيع MN: تحقق من الجاهز مقابل الخطة. نسّق الشاحنات.
15:00–17:00  أدخل AU وTE وNE والتوقف في لوحة السكوركارد. أرسل التقرير.`,
      },
      {
        hEn: "Daily Checklist — Print & Use Every Day",
        hAr: "قائمة المراجعة اليومية — اطبعها واستخدمها كل يوم",
        cEn: `MORNING (before 10 AM):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  Check SAP MB52 — validate stock vs CoMan report
☐  Review overnight GRs posted (MIGO)
☐  Check delivery schedule — any arrivals today?
☐  Review production scorecard AU, TE, NE vs target
☐  Send morning stock update to SP&L by 10 AM

AFTERNOON:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  Check Attainment vs daily production target
☐  Monitor RM stock — any critical low levels?
☐  Check FG WH Utilization — space available for today?
☐  Review Production Plan (PP) vs actual output
☐  Follow up Shipping Plan — trucks dispatched vs plan
☐  Update Master File — log any stoppages or downtimes
☐  Submit Quality Daily Report — QC codes for the shift
☐  Attend raw material receiving if delivery arrives
☐  Post receiving GRs on SAP MIGO
☐  Conduct FG quality sampling (every 2 hrs)
☐  Check FG production output vs plan
☐  Coordinate FG deployment — confirm truck loading
☐  Verify waste generated — log on SAP

END OF DAY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  Log Spare Parts & Consumables used today
☐  Upload KPI data to Power BI / send Scorecard
☐  Follow up Action Plan items with CoMan team
☐  Check SAP MB52 stock vs CoMan closing report
☐  Post GRs for any RM received today (SAP MIGO)
☐  Enter AU, TE, NE, downtime on dashboard
☐  Confirm all GRs for the day are posted in SAP
☐  Send daily scorecard to manager and stakeholders
☐  Document any unusual events or variances in writing`,
        cAr: `الصباح (قبل 10 صباحاً):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  فحص SAP MB52 — مطابقة المخزون مع تقرير CoMan
☐  مراجعة GRs المرحّلة بالليل (MIGO)
☐  فحص جدول التسليمات — هل في تسليمات اليوم؟
☐  مراجعة سكوركارد الإنتاج — AU وTE وNE مقابل الهدف
☐  إرسال تقرير المخزون الصباحي لـ SP&L قبل 10ص

بعد الظهر:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  تحقق من Attainment مقابل هدف الإنتاج اليومي
☐  راجع مخزون الخامات (RM) — هل في مواد منخفضة بشكل حرج؟
☐  تحقق من نسبة استغلال مستودع المنتج النهائي — هل في مساحة؟
☐  راجع خطة الإنتاج (PP) مقابل الإنتاج الفعلي
☐  تابع خطة الشحن — الشاحنات المُرسَلة مقابل الخطة
☐  حدّث الـ Master File — سجّل أي توقفات أو عطلات
☐  ارفع تقرير الجودة اليومي — أكواد الجودة للوردية
☐  حضور استلام المواد الخام لو في تسليم
☐  ترحيل GRs الاستلام في SAP (MIGO)
☐  أخذ عينات جودة المنتج النهائي كل ساعتين

نهاية اليوم:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  سجّل قطع الغيار والمستهلكات المستخدمة اليوم
☐  ارفع بيانات الـ KPIs على Power BI / أرسل الـ Scorecard
☐  تابع بنود خطة العمل (Action Plan) مع فريق CoMan
☐  أدخل AU وTE وNE والتوقف في لوحة السكوركارد
☐  تأكد من ترحيل جميع GRs اليومية في SAP
☐  أرسل السكوركارد اليومي لمديرك وأصحاب المصلحة
☐  وثّق أي أحداث أو انحرافات غير عادية كتابياً`,
      },
    ],
  },
  {
    id: "A3",
    group: "A",
    groupLabelEn: "Daily Tasks Guide",
    groupLabelAr: "دليل المهام اليومية",
    week: 2,
    icon: "🔢",
    color: "#f59e0b",
    titleEn: "MUV — Material Usage Variance (Full Process)",
    titleAr: "MUV — انحراف استهلاك المواد (العملية الكاملة)",
    levelEn: "Advanced",
    levelAr: "إتقان",
    sections: [
      {
        hEn: "MUV Calculation — Step by Step with Worked Example",
        hAr: "حساب MUV — خطوة بخطوة مع مثال عملي",
        cEn: `WHAT IS MUV?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MUV = difference between actual material consumed vs what SAP BOM says
       should have been used for the FG produced.

Positive (over-consumption) → Charge CoMan via Credit Note
Negative (under-consumption) → INVESTIGATE. CoMan may be hiding material.

CORE FORMULAS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Actual Consumption   = Opening Stock + All Deliveries (SAP GRs) − Physical Closing Count
Standard Consumption = BOM Rate per unit × Actual FG Qty Produced
MUV Variance (kg)    = Actual Consumption − Standard Consumption
MUV Value (EGP)      = MUV Variance (kg) × Standard Cost per kg

WORKED EXAMPLE — Potato Chips:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FG Produced:            100 cartons = 1,000 kg chips
BOM Standard Rate:      3.5 kg raw potato per 1 kg chips
Standard Consumption:   1,000 × 3.5 = 3,500 kg
Actual Consumption:     3,750 kg (from physical count)
MUV Variance:           +250 kg OVER-consumption
Standard Cost:          15 EGP/kg
Credit Note to CoMan:   250 × 15 = 3,750 EGP

PPV FORMULA (Price Variance):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PPV = (Invoice Price − PO Price) × Qty Received
When invoice price > PO price → raise CN for the difference

MUV FULL PROCESS — 9 STEPS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. After physical count: calculate RM shortage
   Formula: Shortage = Opening + Deliveries − Actual Closing Count
2. Pull BOM from SAP. Calc: Standard Consumption = BOM rate × FG qty
3. Compare: Actual SAP consumption vs BOM standard. Note variance.
4. Match: received (GRs) + returned + in-transit vs SAP records
5. Cross-check calculated shortage vs SAP-computed shortage.
   Any gap → STOP. Investigate before proceeding.
6. Share all calcs with Control team. Explain mismatches. Get sign-off.
7. Send final approved MUV to CoMan for review and confirmation.
8. After CoMan confirms → issue CN via Aqulla.
   VERIFY: CN amount matches your calculation exactly.
9. FILE everything: count sheets, SAP reports, emails, CN copies.
   Keep everything. Forever.

RED LINE RULE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Variance consistently above 2–3% = INVESTIGATE IMMEDIATELY
CoMan may be: diverting material, using below-spec inputs, or manipulating counts.
Never accept "system error" as a final explanation without evidence.

WASTE REFUND CALCULATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Waste above threshold = Actual Waste − Allowed Waste (per contract %)
Amount to refund CoMan = (Actual Waste − Allowed Waste) × Standard Cost/kg`,
        cAr: `ما هو MUV؟
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MUV = الفرق بين ما استهلكه CoMan فعلاً مقابل ما يقول BOM في SAP إنه يجب أن يُستهلك.

موجب (استهلاك زائد) → حمّل CoMan بـ Credit Note
سالب (استهلاك ناقص) → حقق فوراً. CoMan ممكن يكون خبّى مواد.

المعادلات الأساسية:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الاستهلاك الفعلي    = مخزون افتتاح + كل التسليمات (SAP GRs) − جرد الإغلاق المادي
الاستهلاك المعياري = معدل BOM × كمية المنتج النهائي المُنتَج
انحراف MUV (كجم)   = الاستهلاك الفعلي − الاستهلاك المعياري
قيمة MUV (جنيه)    = انحراف MUV (كجم) × التكلفة المعيارية للكجم

مثال عملي — رقائق بطاطس:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المنتج النهائي:       100 كرتون = 1,000 كجم شيبس
معدل BOM المعياري:    3.5 كجم بطاطس خام لكل 1 كجم شيبس
الاستهلاك المعياري:   1,000 × 3.5 = 3,500 كجم
الاستهلاك الفعلي:     3,750 كجم (من الجرد المادي)
انحراف MUV:           +250 كجم استهلاك زائد
التكلفة المعيارية:    15 جنيه/كجم
CN على CoMan:          250 × 15 = 3,750 جنيه

عملية MUV الكاملة — 9 خطوات:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. بعد الجرد: احسب عجز الخامات
   المعادلة: العجز = افتتاح + تسليمات − جرد الإغلاق الفعلي
2. اسحب BOM من SAP. احسب: الاستهلاك المعياري = معدل BOM × كمية MN
3. قارن: استهلاك SAP الفعلي مقابل الاستهلاك المعياري في BOM. لاحظ أي فرق.
4. طابق: المستلمة (GRs) + المرتجعة + العابرة مقابل سجلات SAP
5. قارن العجز المحسوب يدوياً مع العجز المحسوب في SAP.
   أي فرق → قف. حقق قبل المتابعة.
6. شارك جميع الحسابات مع الكنترول. اشرح أي تباينات. احصل على الموافقة.
7. أرسل حسابات MUV النهائية المعتمدة للـ CoMan للمراجعة والتأكيد.
8. بعد تأكيد CoMan → أصدر CN عبر Aqulla.
   تحقق: مبلغ CN يطابق حسابك تماماً.
9. احتفظ بكل شيء: أوراق الجرد، تقارير SAP، الإيميلات، نسخ CN. للأبد.`,
      },
      {
        hEn: "Quick Reference Formulas Card",
        hAr: "بطاقة المعادلات السريعة",
        cEn: `KEY FORMULAS — MEMORIZE THESE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Attainment %          = (Actual FG produced ÷ Target from PP) × 100

MUV Actual Consumption= Opening Stock + Deliveries − Physical Closing Count

Standard Consumption  = BOM Rate per unit × FG Qty produced

MUV Variance          = Actual Consumption − Standard Consumption

MUV Charge to CoMan   = MUV Variance (kg) × Standard Cost (EGP/kg)

PPV                   = (Invoice Price − PO Price) × Qty Received

FG WH Utilization %   = (FG Qty in WH ÷ WH Total Capacity) × 100

Waste above threshold = Actual Waste − Allowed Waste (per contract %)

YOUR JOB = CONTROL + DOCUMENTATION + COMMUNICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Control:         Verify every number. Never accept verbal.
• Documentation:   Everything in writing. Photos with timestamps.
• Communication:   Escalate early. Never sit on a problem alone.`,
        cAr: `المعادلات الأساسية — احفظها:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
نسبة الإنجاز %        = (الإنتاج الفعلي ÷ الهدف من PP) × 100

الاستهلاك الفعلي MUV  = مخزون افتتاح + تسليمات − جرد الإغلاق المادي

الاستهلاك المعياري    = معدل BOM × كمية المنتج النهائي المُنتَج

انحراف MUV            = الاستهلاك الفعلي − الاستهلاك المعياري

تحميل CoMan بـ MUV    = انحراف MUV (كجم) × التكلفة المعيارية (جنيه/كجم)

PPV                   = (سعر الفاتورة − سعر PO) × الكمية المستلمة

% استغلال مستودع MN   = (كمية MN في المستودع ÷ السعة الكلية) × 100

الهالك فوق الحد       = الهالك الفعلي − الهالك المسموح حسب العقد

مهمتك = رقابة + توثيق + تواصل
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• الرقابة:    تحقق من كل رقم. لا تقبل أي شيء شفهياً أبداً.
• التوثيق:   كل شيء كتابياً. صور بتوقيت زمني.
• التواصل:   تصعيد مبكر. لا تجلس على مشكلة بمفردك.`,
      },
    ],
  },
  {
    id: "A4",
    group: "A",
    groupLabelEn: "Daily Tasks Guide",
    groupLabelAr: "دليل المهام اليومية",
    week: 2,
    icon: "🗓️",
    color: "#f59e0b",
    titleEn: "Monthly Tasks — Full Checklist",
    titleAr: "المهام الشهرية — قائمة مراجعة كاملة",
    levelEn: "Operational",
    levelAr: "تشغيلي",
    sections: [
      {
        hEn: "Monthly Checklist — All Tasks in Order",
        hAr: "القائمة الشهرية — جميع المهام بالترتيب",
        cEn: `ALL MONTHLY TASKS — EXECUTE IN THIS ORDER:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHYSICAL COUNT (Lead this — it's your foundation):
☐  Lead monthly physical count — coordinate date with CoMan & Control
☐  Count ALL RM physically — every material, every location, no exceptions
☐  Validate count vs Control team figures — sign count form
☐  Calculate consumables (spare parts) consumption — send to Control

MUV (After count):
☐  Calculate RM shortage (عجز الخامات) after count
☐  Match BOM consumption vs SAP actual consumption
☐  Cross-check all MUV with Control — resolve any gaps
☐  Send final MUV to Control then to CoMan
☐  Issue CN after CoMan confirmation — file ALL documents

INVOICES:
☐  Review invoices (qty & price) — run IBM / Aqulla procedure
☐  Calculate and review PPV — issue CN if needed
☐  Follow up payment — ensure no outstanding delayed amounts
☐  Reconcile all invoices in Aqulla vs SAP GRs

WASTE REFUND:
☐  Follow up Waste Refund calculation for CoMan
☐  Calculate waste above allowed threshold
☐  Prepare refund documentation

BOM & CONTRACT:
☐  Review BOM updates — send updated BOM to CoMan before next run
☐  Validate all BOM codes vs SKU codes in SAP
☐  Review contract clauses relevant to operations

QUALITY & COMPLIANCE:
☐  Conduct lab proficiency / witness session at CoMan lab
☐  Conduct Mock Recall check (forward or backward)
☐  Review audit status — AIB / GFSI open findings

REPORTING:
☐  Upload Operations data to Power BI
☐  Compile monthly KPI report for management
☐  Review Gold pricing phasing — any pending changes?
☐  Calculate stoppage claims for the period

WEEKLY (Every Week — Never Skip):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  Full stock reconciliation — CoMan vs SAP vs physical
☐  Consumables reconciliation — actual vs standard rate
☐  Weekly MUV tracking — variances within range?
☐  BOM validation — check at least 2 SKUs
☐  Quality KPI update — complaints, failed samples, holds
☐  FG deployment reconciliation — shipped vs SAP GRs
☐  Send weekly summary report to manager
☐  Review near-expiry raw materials at CoMan`,
        cAr: `جميع المهام الشهرية — نفّذها بهذا الترتيب:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الجرد المادي (قُد هذا — هو أساسك):
☐  قُد الجرد الشهري — نسّق الموعد مع CoMan والكنترول
☐  عدّ جميع الخامات جسدياً — كل مادة في كل موقع، بدون استثناءات
☐  طابق أرقام الجرد مع الكنترول — وقّع على نموذج الجرد
☐  احسب استهلاك المستهلكات (قطع الغيار) وأرسله للكنترول

MUV (بعد الجرد):
☐  احسب عجز الخامات بعد الجرد
☐  طابق استهلاك BOM مقابل الاستهلاك الفعلي في SAP
☐  طابق جميع حسابات MUV مع الكنترول وسوّي أي فروقات
☐  أرسل حسابات MUV النهائية للكنترول ثم للـ CoMan
☐  أصدر CN بعد تأكيد CoMan — احتفظ بجميع المستندات

الفواتير:
☐  راجع الفواتير (كميات وأسعار) — ابدأ إجراءات IBM/Aqulla
☐  احسب وراجع PPV — أصدر CN إن لزم
☐  تابع السداد — تأكد من عدم وجود مبالغ متأخرة
☐  طابق جميع الفواتير في Aqulla مقابل GRs

الجودة والامتثال:
☐  إجراء جلسة كفاءة مختبر CoMan
☐  إجراء فحص Mock Recall (أمامي أو خلفي)
☐  مراجعة حالة التدقيق — نتائج AIB/GFSI المفتوحة

التقارير:
☐  رفع بيانات العمليات على Power BI
☐  إعداد تقرير KPI الشهري للإدارة
☐  مراجعة التدرج السعري للـ Gold — تغييرات معلقة؟
☐  حساب مطالبات التوقف عن الإنتاج للفترة`,
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // GROUP B — FIELD GUIDE (from CoMan_Field_Guide.docx)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "B1",
    group: "B",
    groupLabelEn: "Field Guide",
    groupLabelAr: "الدليل الميداني",
    week: 1,
    icon: "🏁",
    color: "#10b981",
    titleEn: "First Day & First Week — Hour by Hour",
    titleAr: "اليوم الأول والأسبوع الأول — ساعة بساعة",
    levelEn: "Foundational",
    levelAr: "أساسي",
    sections: [
      {
        hEn: "Before You Walk In — Access Checklist",
        hAr: "قبل ما تدخل — قائمة الصلاحيات",
        cEn: `CONFIRM BEFORE DAY 1:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  SAP access: MB52, MB51, MIGO, ME2M, MB1B
☐  Aqulla / NGDI (invoice system) access
☐  CoMan automation dashboard access
☐  Power BI access (KPI dashboards)
☐  Email distribution lists: SP&L, Control/Finance, Quality, CoMan contacts

If any access not ready → ESCALATE to manager on Day 1. Don't wait.
No access = blind operations = risk.`,
        cAr: `تأكد قبل اليوم الأول:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐  صلاحيات SAP: MB52، MB51، MIGO، ME2M، MB1B
☐  Aqulla / NGDI (نظام الفواتير)
☐  لوحة تحكم CoMan الآلية
☐  Power BI (لوحات KPI)
☐  قوائم توزيع الإيميل: SP&L، الكنترول/المالية، الجودة، جهات CoMan

لو أي صلاحية غير جاهزة → ارفع الأمر لمديرك في اليوم الأول. لا تنتظر.
بدون صلاحيات = عمليات عمياء = خطر.`,
      },
      {
        hEn: "Day 1 — Hour by Hour",
        hAr: "اليوم الأول — ساعة بساعة",
        cEn: `8:00 AM  Meet CoMan site supervisor & WH team lead.
          Request full site walkthrough (production floor, warehouse, lab).
          KEY: Observe, don't judge yet. Take notes on everything.

9:00 AM  Visit SP&L team — collect:
          • Production plan (PP) for current period
          • RM delivery schedule and open POs
          • Last scorecard / performance report
          • Shipping plan and DC deployment schedule

10:00 AM Sit with outgoing person or Quality rep — obtain:
          • Handover file with all open issues
          • Pending claims (MUV, PPV, CN)
          • Last 3 MUV reports
          • Open audit findings (AIB/GFSI/GCS)

11:00 AM Open SAP:
          • MB52 → current stock (screenshot and save)
          • MIGO → check open/recent GRs
          • MB51 → all movements last 7 days (look for anomalies)

2:00 PM  Physical spot-check — count 3 materials yourself:
          Potato, oil, salt.
          Compare vs SAP MB52.
          Document any gap with timestamp and photo.
          IF GAP EXISTS → Ask CoMan supervisor for explanation.
          IF EXPLANATION UNSATISFACTORY → Log and escalate.

4:00 PM  Send Day 1 Summary Email to manager:
          Subject: Day 1 Observations — [Site Name] CoMan
          Contents:
          • What you observed
          • Access status (what's ready, what's not)
          • Inherited open issues (MUV, claims, audit)
          • Any immediate risks you identified
          • Your Week 1 plan

KEY QUESTIONS TO ASK ON DAY 1:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• What is the current MUV deviation and has it been charged?
• Any pending material rejections not yet returned?
• When were BOMs last validated against actual recipes?
• Is Mock Recall schedule current?
• Top 3 open customer complaints and their status?
• Any outstanding supplier deductions not yet processed?`,
        cAr: `8:00 ص  قابل مشرف CoMan ومسؤول المستودع.
          اطلب جولة كاملة على الموقع (خط الإنتاج، المستودع، المختبر).
          الأهم: راقب، لا تحكم بعد. دوّن ملاحظات على كل شيء.

9:00 ص  زر فريق SP&L — اجمع:
          • خطة الإنتاج (PP) للفترة الحالية
          • جدول تسليمات المواد الخام والـ POs المفتوحة
          • آخر سكوركارد / تقرير أداء
          • خطة الشحن وجدول التوزيع على المراكز

10:00 ص  اجلس مع من سبقك أو مسؤول الجودة — احصل على:
          • ملف التسليم بجميع المشاكل المفتوحة
          • المطالبات المعلقة (MUV، PPV، CN)
          • آخر 3 تقارير MUV
          • نتائج التدقيق المفتوحة (AIB/GFSI/GCS)

11:00 ص  افتح SAP:
          • MB52 → المخزون الحالي (خذ لقطة شاشة واحفظها)
          • MIGO → فحص GRs المفتوحة/الحديثة
          • MB51 → جميع الحركات في آخر 7 أيام (ابحث عن شذوذات)

2:00 م   جرد عشوائي — عدّ 3 مواد بنفسك:
          بطاطس، زيت، ملح.
          قارن مع SAP MB52.
          وثّق أي فرق بتوقيت زمني وصورة.
          إذا وجد فرق → اسأل مشرف CoMan عن التفسير.
          إذا كان التفسير غير مقنع → سجّل وصعّد.

4:00 م   أرسل ملخص اليوم الأول لمديرك:
          الموضوع: ملاحظات اليوم الأول — [اسم الموقع] CoMan
          المحتويات:
          • ما لاحظته
          • حالة الصلاحيات
          • المشاكل الموروثة المفتوحة
          • أي مخاطر فورية رصدتها
          • خطتك للأسبوع الأول`,
      },
    ],
  },
  {
    id: "B2",
    group: "B",
    groupLabelEn: "Field Guide",
    groupLabelAr: "الدليل الميداني",
    week: 1,
    icon: "⚠️",
    color: "#10b981",
    titleEn: "Red Flags & CoMan Manipulation — Detection Guide",
    titleAr: "التحذيرات والتلاعب المحتمل — دليل الكشف",
    levelEn: "Advanced",
    levelAr: "إتقان",
    sections: [
      {
        hEn: "What CoMan Might Do — And How You Detect It",
        hAr: "ما قد يفعله CoMan — وكيف تكتشفه",
        cEn: `RISK 1 — SELECTIVE RECEIVING:
What CoMan does: Accepts best potatoes, rejects rest, then reclaims
                 'rejected' qty later as used.
How you detect it: Be physically present at EVERY receiving session.
                   Conduct your own random spot test on the same batch.
                   Compare: CoMan acceptance record vs your own test results.

RISK 2 — STOCK INFLATION / HIDDEN MATERIAL:
What CoMan does: Over-reports consumption to justify low closing stock.
                 Physically hides material to use in non-PepsiCo production.
How you detect it: Surprise physical counts at IRREGULAR times (not just end of month).
                   Pattern: CoMan stock always < SAP = RED FLAG. Investigate pattern.
                   Check MB51 for any unusual write-offs or transfers.

RISK 3 — WASTE OVER-REPORTING:
What CoMan does: Reports more waste than occurred to explain missing material.
How you detect it: Attend ALL waste collections personally.
                   WEIGH waste before pickup. Keep your own waste log.
                   Compare: reported waste vs production volume ratio. Does it make sense?

RISK 4 — FG UNDER-REPORTING:
What CoMan does: Declares less FG produced to avoid accountability for missing output.
How you detect it: Cross-check FG GRs vs physical FG count.
                   Check raw material in vs chips out ratio — does yield make sense?
                   Compare across shifts: is output inconsistently low on specific shifts?

RISK 5 — SAP ENTRY MANIPULATION:
What CoMan does: Posts GRs at unusual hours (nights/weekends) without your knowledge.
How you detect it: Review MIGO history DAILY.
                   Flag any postings you did not authorize or were not present for.
                   Set SAP alerts where possible.

HOW TO RESPOND TO ANY MISMATCH:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Do NOT accept CoMan's verbal explanation. Go physically.
2. Count the specific material yourself. Photo with timestamp.
3. Pull SAP MB51 — all movements for that material last 7 days.
4. If unexplained: FREEZE stock in SAP (quarantine). Inform manager SAME DAY.
5. Document root cause formally. Close issue in writing.

YOUR MINDSET: You are PepsiCo's eyes and ears at the CoMan site.
              You are responsible for every gram of material.
              Trust but verify. Always verify.`,
        cAr: `الخطر 1 — الاستلام الانتقائي:
ما يفعله CoMan: يقبل أفضل البطاطس، يرفض الباقي، ثم يطالب لاحقاً
                 بالكميات "المرفوضة" باعتبارها مستخدمة.
كيف تكتشفه:  كن حاضراً جسدياً في كل جلسة استلام.
               أجرِ اختبارك العشوائي الخاص على نفس الدفعة.
               قارن: سجل قبول CoMan مقابل نتائج اختبارك الخاص.

الخطر 2 — تضخيم المخزون / إخفاء المواد:
ما يفعله CoMan: يبالغ في الإبلاغ عن الاستهلاك لتبرير انخفاض مخزون الإغلاق.
                 يخفي المواد فعلياً لاستخدامها في إنتاج غير PepsiCo.
كيف تكتشفه:  جرد مفاجئ في أوقات غير منتظمة (ليس فقط نهاية الشهر).
               نمط: مخزون CoMan دائماً < SAP = علامة حمراء. حقق في النمط.
               فحص MB51 لأي إلغاءات أو تحويلات غير معتادة.

الخطر 3 — المبالغة في الإبلاغ عن الهالك:
ما يفعله CoMan: يُبلّغ عن هالك أكثر مما حدث لتفسير المواد المفقودة.
كيف تكتشفه:  احضر شخصياً جميع عمليات جمع الهالك.
               زن الهالك قبل الاستلام. احتفظ بسجل هالك خاص بك.
               قارن: الهالك المُبلَّغ عنه مقابل نسبة حجم الإنتاج. هل يبدو منطقياً؟

الخطر 5 — التلاعب في إدخالات SAP:
ما يفعله CoMan: يُرحّل GRs في أوقات غير عادية (ليلاً/عطل نهاية الأسبوع) دون علمك.
كيف تكتشفه:  راجع سجل MIGO يومياً.
               أشِر إلى أي ترحيلات لم تأذن بها أو لم تكن حاضراً لها.

كيف تتصرف إزاء أي تناقض:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. لا تقبل تفسير CoMan الشفهي. اذهب جسدياً.
2. عدّ المادة المحددة بنفسك. صور بتوقيت زمني.
3. اسحب SAP MB51 — جميع حركات تلك المادة في آخر 7 أيام.
4. إذا كان الفرق غير مُفسَّر: جمّد المخزون في SAP. أبلغ مديرك في نفس اليوم.
5. وثّق السبب الجذري رسمياً. أغلق الموضوع كتابياً.`,
      },
      {
        hEn: "Real Problem Scenarios — How to Handle",
        hAr: "سيناريوهات مشاكل حقيقية — كيف تتعامل",
        cEn: `SCENARIO 1 — STOCK MISMATCH (CoMan report vs SAP):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Symptom: CoMan's stock report shows 4,200 kg potato. SAP MB52 shows 4,500 kg.
Gap: 300 kg unexplained.
Action:
1. Do NOT accept verbal explanation. Go to warehouse.
2. Count potato physically. Take timestamped photo.
3. Pull MB51 — all potato movements last 7 days.
4. If no explanation: quarantine in SAP. Inform manager TODAY.
5. Document root cause in writing. Close formally.

SCENARIO 2 — POTATO BATCH REJECTED AT RECEIVING:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Action:
1. Quarantine immediately. Physical tag on batch. CoMan cannot move it.
2. Conduct DOUBLE testing yourself — DM%, defects, bruising.
   Do NOT rely only on CoMan lab. Do your own test.
3. Call SP&L immediately: batch quarantined, need replacement urgently.
4. Do NOT post GR in SAP for rejected qty.
5. Coordinate return. Log Debit Note in Aqulla.

SCENARIO 3 — CUSTOMER COMPLAINT (Foreign Body in Product):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Action:
1. Get full details: batch code, best-before, purchase location, FB description.
2. Trace batch to production date → pull production records for that shift.
   Identify: line, operator, RM lot used.
3. Is same batch still at CoMan or deployed?
   • If deployed → initiate Mock Recall procedure.
   • If at CoMan → quarantine immediately.
4. Visit CoMan lab → review metal detector records for that shift.
   Missing records = MAJOR FINDING → escalate to QA manager immediately.
5. Issue CAR to CoMan: root cause + CAPA within 5 business days.
   Track on complaint tracker. Don't close until evidence received.`,
        cAr: `السيناريو 1 — تناقض المخزون (تقرير CoMan مقابل SAP):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الأعراض: تقرير CoMan يُظهر 4,200 كجم بطاطس. SAP MB52 يُظهر 4,500 كجم.
الفجوة: 300 كجم غير مُفسَّرة.
الإجراء:
1. لا تقبل أي تفسير شفهي. اذهب للمستودع.
2. عدّ البطاطس جسدياً. التقط صورة بتوقيت زمني.
3. اسحب MB51 — جميع حركات البطاطس في آخر 7 أيام.
4. إذا لم يكن هناك تفسير: جمّد في SAP. أبلغ مديرك اليوم.
5. وثّق السبب الجذري كتابياً. أغلق رسمياً.

السيناريو 2 — رفض دفعة بطاطس عند الاستلام:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الإجراء:
1. عزّل فوراً. علامة جسدية على الدفعة. CoMan لا يستطيع تحريكها.
2. أجرِ اختباراً مزدوجاً بنفسك — DM%، عيوب، كدمات.
   لا تعتمد فقط على مختبر CoMan. أجرِ اختبارك الخاص.
3. اتصل بـ SP&L فوراً: الدفعة معزولة، نحتاج بديلاً عاجلاً.
4. لا تُدرج GR في SAP للكمية المرفوضة.
5. نسّق الإرجاع. أدرج Debit Note في Aqulla.

السيناريو 3 — شكوى عميل (جسم غريب في المنتج):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الإجراء:
1. اجمع كل التفاصيل: كود الدفعة، تاريخ الصلاحية، مكان الشراء، وصف الجسم.
2. تتبع الدفعة لتاريخ الإنتاج → اسحب سجلات تلك الوردية.
   حدد: الخط، المشغّل، كود المواد المستخدمة.
3. هل الدفعة لا زالت في CoMan أم وُزِّعت؟
   • إذا وُزِّعت → ابدأ إجراء Mock Recall.
   • إذا في CoMan → عزّل فوراً.
4. زر مختبر CoMan → راجع سجلات كاشف المعادن لتلك الوردية.
   سجلات مفقودة = نتيجة خطيرة جداً → صعّد لمدير QA فوراً.`,
      },
    ],
  },
  {
    id: "B3",
    group: "B",
    groupLabelEn: "Field Guide",
    groupLabelAr: "الدليل الميداني",
    week: 2,
    icon: "✉️",
    color: "#10b981",
    titleEn: "Communication Templates — Professional Emails",
    titleAr: "نماذج التواصل — إيميلات احترافية",
    levelEn: "Operational",
    levelAr: "تشغيلي",
    sections: [
      {
        hEn: "Ready-to-Use Email Templates",
        hAr: "نماذج إيميل جاهزة للاستخدام",
        cEn: `EMAIL 1 — TO CoMan: STOCK DISCREPANCY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Subject: Stock Variance — [Material Name] — Action Required

Hi [CoMan Contact Name],

Following our discussion today regarding the [material] stock variance of
[X] kg between your report and our SAP records:

SAP (MB52):        [X,XXX] kg
CoMan report:      [X,XXX] kg
Unexplained gap:   [XXX] kg

Please provide a written explanation with supporting evidence by EOD today.

If unexplained, this will be:
• Escalated to management
• Reflected in this month's reconciliation report
• Investigated for root cause

Thanks,
[Your Name] — PepsiCo Co-Manufacturing Controller

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EMAIL 2 — TO MANAGER: ESCALATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Subject: [URGENT] Raw Material Stock Discrepancy at CoMan — Action Required

Hi [Manager Name],

During today's reconciliation, I identified a [XXX] kg variance in
[material] stock at CoMan:
  • SAP MB52:        [X,XXX] kg
  • Physical count:  [X,XXX] kg
  • Gap:             [XXX] kg

CoMan has not provided a satisfactory explanation.

Financial impact: If unresolved, this will affect MUV accuracy for this
period and may indicate material diversion.

Recommended action: Joint physical count tomorrow morning with CoMan WH
supervisor and Finance rep.

Please advise on next steps.

[Your Name]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EMAIL 3 — TO CoMan: MUV NOTIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Subject: MUV Calculation — [Month/Period] — Confirmation Required

Hi [CoMan Name],

Please find attached the MUV calculation for [period]:

Material       | Standard Consumption | Actual Consumption | Variance | Value
[Potato]       | [X,XXX] kg          | [X,XXX] kg         | [+XXX]   | [EGP]
[Oil]          | [X,XXX] kg          | [X,XXX] kg         | [+XXX]   | [EGP]
TOTAL MUV      |                     |                    |          | [EGP]

A Credit Note of [EGP XXXXX] will be issued via Aqulla.

Please confirm your agreement within 3 business days.

[Your Name]`,
        cAr: `الإيميل 1 — إلى CoMan: تناقض المخزون
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الموضوع: تناقض في المخزون — [اسم المادة] — إجراء مطلوب

عزيزي [اسم جهة CoMan]،

بناءً على نقاشنا اليوم بخصوص تناقض مخزون [المادة] بمقدار [X] كجم
بين تقريركم وسجلات SAP الخاصة بنا:

SAP (MB52):       [X,XXX] كجم
تقرير CoMan:      [X,XXX] كجم
الفرق غير المُفسَّر: [XXX] كجم

يرجى تقديم تفسير كتابي مع الأدلة الداعمة قبل نهاية العمل اليوم.

في حال عدم التفسير، سيتم:
• تصعيد الأمر للإدارة
• إدراجه في تقرير المطابقة الشهري
• التحقيق في السبب الجذري

مع تحياتي،
[اسمك] — مراقب التصنيع المشترك PepsiCo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الإيميل 2 — إلى المدير: تصعيد
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الموضوع: [عاجل] تناقض في مخزون المواد الخام في CoMan — إجراء مطلوب

عزيزي [اسم المدير]،

خلال مطابقة اليوم، رصدت تناقضاً بمقدار [XXX] كجم في
مخزون [المادة] في CoMan:
  • SAP MB52:      [X,XXX] كجم
  • الجرد المادي:  [X,XXX] كجم
  • الفرق:         [XXX] كجم

لم يقدم CoMan تفسيراً مقنعاً.

الأثر المالي: في حال عدم الحل، سيؤثر على دقة MUV للفترة
وقد يشير إلى تحويل مواد.

الإجراء الموصى به: جرد مشترك غداً صباحاً مع مشرف مستودع CoMan وممثل المالية.

يرجى إرشادي بالخطوات التالية.

[اسمك]`,
      },
    ],
  },
  {
    id: "B4",
    group: "B",
    groupLabelEn: "Field Guide",
    groupLabelAr: "الدليل الميداني",
    week: 2,
    icon: "🗺️",
    color: "#10b981",
    titleEn: "30-Day Execution Plan",
    titleAr: "خطة التنفيذ لأول 30 يوم",
    levelEn: "Foundational",
    levelAr: "أساسي",
    sections: [
      {
        hEn: "Week-by-Week Plan for Your First Month",
        hAr: "خطة أسبوع بأسبوع لشهرك الأول",
        cEn: `WEEK 1 — OBSERVE (المراقبة):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theme: Learn before you act. Understand before you change.
• Shadow all processes — receiving, production, packing, dispatch
• Get ALL system access. Map key contacts (CoMan, SP&L, Finance, QA).
• Run MB52 daily (read only — observe patterns)
• Review last 3 MUV reports and understand what was charged
• Read all open audit findings (AIB/GFSI/GCS)
• Attend EVERY receiving session — don't trust secondhand info
• Document EVERYTHING you observe

Week 1 deliverable: Send "State of Play" report to manager.
                    What's working, what's broken, what needs attention.

WEEK 2 — SUPPORT (الدعم):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theme: Start doing. Still learning.
• Start posting GRs yourself in SAP
• Build daily stock tracker in Excel
• Attend FG quality checks every shift (2-hour sampling)
• Do first physical spot-count (3 materials) — compare vs SAP
• Send first daily stock report to SP&L
• Review 2 invoices in Aqulla — verify qty and price
• Validate 5 BOMs in SAP vs actual recipes at CoMan

Week 2 deliverable: First daily stock report sent. Stock tracker live.

WEEK 3 — OWN (التملّك):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theme: Take full ownership. No longer just supporting.
• Own daily reconciliation fully — no one checks it for you
• Run first weekly recon report
• Conduct lab proficiency test at CoMan lab (witness sampling)
• Process 1 invoice end-to-end in Aqulla
• Calculate partial MUV draft for the period
• Inspect waste handling process — are they weighing accurately?
• Confirm deployment plan execution vs dispatch records

Week 3 deliverable: Weekly reconciliation report submitted. MUV draft.

WEEK 4 — CONTROL (السيطرة):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theme: You are now the controller. You set the standard.
• Full period MUV calculation — all materials, all lines
• Close period reconciliation — sign off with Control
• Issue CN for any deviation (after CoMan confirmation)
• Conduct internal mini-audit of 3 processes
• Present findings to manager: what you found, what you fixed
• Identify 2–3 process gaps (document, propose fix)
• Propose 1 formal improvement action

Week 4 deliverable: Full MUV submitted. CN issued. Manager presentation done.
                    You now own this site.`,
        cAr: `الأسبوع 1 — المراقبة:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المحور: تعلّم قبل أن تتصرف. افهم قبل أن تغيّر.
• تابع جميع العمليات — الاستلام، الإنتاج، التعبئة، التوزيع
• احصل على جميع صلاحيات الأنظمة. حدد جهات الاتصال الرئيسية.
• شغّل MB52 يومياً (قراءة فقط — راقب الأنماط)
• راجع آخر 3 تقارير MUV وافهم ما تم تحميله
• اقرأ جميع نتائج التدقيق المفتوحة
• احضر كل جلسة استلام — لا تثق بالمعلومات غير المباشرة
• وثّق كل ما تلاحظه

الأسبوع 2 — الدعم:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المحور: ابدأ في التنفيذ. لا تزال تتعلم.
• ابدأ ترحيل GRs بنفسك في SAP
• أنشئ متتبع مخزون يومي في Excel
• احضر فحوصات جودة المنتج النهائي كل وردية
• أجرِ أول جرد عشوائي (3 مواد) — قارن مع SAP
• أرسل أول تقرير مخزون يومي لـ SP&L
• راجع فاتورتين في Aqulla — تحقق من الكمية والسعر

الأسبوع 3 — التملّك:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المحور: تملّك المسؤولية الكاملة.
• امتلك المطابقة اليومية بالكامل
• شغّل أول تقرير مطابقة أسبوعي
• أجرِ اختبار كفاءة مختبر CoMan
• عالج فاتورة كاملة في Aqulla
• احسب مسودة MUV جزئية للفترة

الأسبوع 4 — السيطرة:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المحور: أنت الآن المراقب. أنت تحدد المعيار.
• احسب MUV الكامل للفترة — جميع المواد، جميع الخطوط
• أغلق مطابقة الفترة — وقّع مع الكنترول
• أصدر CN لأي انحراف (بعد تأكيد CoMan)
• أجرِ تدقيقاً داخلياً مصغراً لـ 3 عمليات
• قدّم النتائج لمديرك: ما وجدته، ما أصلحته
• حدد 2-3 فجوات في العمليات وأقترح إصلاحاً`,
      },
    ],
  },
  {
    id: "B5",
    group: "B",
    groupLabelEn: "Field Guide",
    groupLabelAr: "الدليل الميداني",
    week: 1,
    icon: "💻",
    color: "#10b981",
    titleEn: "SAP Quick Reference — All T-Codes",
    titleAr: "مرجع SAP السريع — جميع الأكواد",
    levelEn: "Operational",
    levelAr: "تشغيلي",
    sections: [
      {
        hEn: "SAP Transaction Codes — What They Do and When to Use",
        hAr: "أكواد معاملات SAP — ماذا تفعل ومتى تستخدمها",
        cEn: `DAILY USE — MEMORIZE THESE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MB52   → Warehouse stock report — current stock for ALL materials at plant
         USE: Every morning first thing. Your baseline.
         What to look for: Any material below safety stock level?

MB51   → Material document list — ALL material movements (receipts, issues, transfers)
         USE: When investigating discrepancies. Pull last 7–30 days.
         What to look for: Unusual transfers, write-offs, timing anomalies.

MIGO   → Goods Movement — post GRs, returns, stock transfers
         USE: When RM is delivered → post Goods Receipt
              When material is returned → post return movement
         CRITICAL: Never post a GR without physically verifying receipt.

ME2M   → Purchase orders by material — shows all open POs
         USE: Check what's been ordered and when it's due to arrive.
         What to look for: Any overdue POs? Any quantities not yet received?

MB1B   → Transfer posting — move material between storage locations
         USE: When moving material from quarantine to production, etc.

MM60   → Inventory turnover and slow-moving stock report
         USE: Monthly review. Identify materials at risk of expiry.

MOVEMENT TYPES TO KNOW:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
101    → Goods Receipt against PO (standard receiving)
122    → Return to vendor
501    → Receipt without PO (use with caution — needs approval)
261    → Goods Issue to production order
311    → Transfer between storage locations

RECONCILIATION WORKFLOW IN SAP:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: MB52 → Get current stock snapshot
Step 2: MB51 → Pull all movements since last count
Step 3: Calculate: Opening + Receipts (101) − Issues (261) = Theoretical closing
Step 4: Compare vs physical count → variance = investigate

YOUR RULE: Never sign off on any reconciliation without running these 3.
           Never trust a CoMan stock report without cross-checking MB52.`,
        cAr: `للاستخدام اليومي — احفظها:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MB52   → تقرير مخزون المستودع — المخزون الحالي لجميع المواد في المنشأة
         استخدمه: أول شيء كل صباح. هو خط أساسك.
         ما تبحث عنه: أي مادة أقل من مستوى المخزون الاحتياطي؟

MB51   → قائمة مستندات المواد — جميع حركات المواد (استلام، إصدار، تحويل)
         استخدمه: عند التحقيق في التناقضات. اسحب آخر 7-30 يوم.
         ما تبحث عنه: تحويلات غير عادية، إلغاءات، شذوذات في التوقيت.

MIGO   → حركات البضائع — ترحيل GRs، الإرجاع، تحويلات المخزون
         استخدمه: عند تسليم الخامات → رحّل استلام البضاعة
                  عند إرجاع مادة → رحّل حركة الإرجاع
         حرج: لا تُرحّل GR دون التحقق المادي من الاستلام.

ME2M   → أوامر الشراء حسب المادة — يُظهر جميع الـ POs المفتوحة
         استخدمه: تحقق مما تم طلبه ومتى سيصل.

أنواع الحركات التي يجب معرفتها:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
101    → استلام بضاعة مقابل PO (الاستلام القياسي)
122    → إرجاع للمورد
501    → استلام بدون PO (استخدم بحذر — يحتاج موافقة)
261    → إصدار بضاعة لأمر الإنتاج
311    → تحويل بين مواقع التخزين

سير عمل المطابقة في SAP:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الخطوة 1: MB52 → احصل على لقطة المخزون الحالي
الخطوة 2: MB51 → اسحب جميع الحركات منذ آخر جرد
الخطوة 3: احسب: افتتاح + مستلمات (101) − إصدارات (261) = إغلاق نظري
الخطوة 4: قارن مع الجرد المادي → الفرق = تحقق

قاعدتك: لا توقّع على أي مطابقة دون تشغيل هذه الثلاثة.`,
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // GROUP C — MANUFACTURING MASTERY (from original platform)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "C1",
    group: "C",
    groupLabelEn: "Manufacturing Mastery",
    groupLabelAr: "إتقان التصنيع",
    week: 3,
    icon: "🥔",
    color: "#8b5cf6",
    titleEn: "Potato Chips Process Flow — Full Line",
    titleAr: "تدفق عملية رقائق البطاطس — الخط الكامل",
    levelEn: "Foundational",
    levelAr: "أساسي",
    sections: [
      {
        hEn: "Receiving → Storage → Washing → Peeling",
        hAr: "الاستلام → التخزين → الغسيل → التقشير",
        cEn: `RECEIVING (Critical — Yield Story Starts Here):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Dry Matter (DM) target: 20–23%. Every 1% DM drop = ~3–4% more oil absorbed.
Specific Gravity (SG): Target ≥1.080. Proxy for DM.
Reducing Sugars: Target <0.2%. High sugars → dark chips → consumer complaint.
Temperature on receipt: 8–12°C. Cold potato needs conditioning before use.

Formula: DM% = (Dry weight / Fresh weight) × 100
Formula: SG = Weight in air / (Weight in air − Weight in water)

Financial Impact Example:
Truck arrives: SG = 1.072 vs spec 1.080.
1% DM shortfall on 20-ton truck = ~600 kg extra oil absorbed in production
At $1.20/kg oil = $720 extra cost per truck. On 5 trucks/day = $3,600/day extra.

STORAGE & COLD SWEETENING (The Silent Yield Killer):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Target: 8–12°C, 90–95% RH, strict FIFO
NEVER store below 7°C → cold sweetening activates sugars → dark chips
Weight loss: ambient 0.8–1.2%/week, cold 0.2–0.4%/week
Every 1% weight loss on 100 tons = 1 ton you paid for but cannot process

PEELING (Yield Critical):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Target peel loss: 3–6%. Over-peeling = cutting into potato = yield loss.
Formula: Peel Loss% = (Weight In − Weight Out) / Weight In × 100

Example: 100 kg in → 94 kg out = 6% peel loss vs 4.5% spec = 1.5% excess
On 100 tons/day = 1.5 tons wasted. At $200/ton = $300/day = $110,000/year

SLICING:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Target thickness: 1.2–1.7mm. Measure every 30 min (20 slices, digital micrometer).
Fines target: <2% of total slice weight.
Dull blade → ragged edges → uneven frying → dark spots → quality complaint.`,
        cAr: `الاستلام (حرج — قصة المردود تبدأ هنا):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
هدف المادة الجافة (DM): 20–23%. كل 1% انخفاض = امتصاص ~3–4% زيت إضافي.
الكثافة النوعية (SG): الهدف ≥1.080. مؤشر بديل للمادة الجافة.
السكريات المختزلة: الهدف <0.2%. السكر العالي → رقائق داكنة → شكوى مستهلك.
درجة الحرارة عند الاستلام: 8–12°م.

المعادلة: DM% = (الوزن الجاف / الوزن الطازج) × 100

التخزين والتحلية الباردة (قاتل المردود الصامت):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الهدف: 8–12°م، رطوبة نسبية 90–95%، FIFO صارم
لا تخزن أبداً أقل من 7°م → التحلية الباردة تنشط السكريات → رقائق داكنة
فقدان الوزن: تخزين طبيعي 0.8–1.2%/أسبوع، بارد 0.2–0.4%/أسبوع

التقشير:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
هدف فقدان التقشير: 3–6%. الإفراط في التقشير = القطع في البطاطسة = فقدان مردود.
المعادلة: % فقدان التقشير = (الوزن الداخل − الوزن الخارج) / الوزن الداخل × 100
مثال: 100 كجم داخل → 94 كجم خارج = 6% مقابل 4.5% مواصفة = 1.5% زائد
على 100 طن/يوم = 1.5 طن هدر. بـ $200/طن = $300/يوم = $110,000/سنة`,
      },
      {
        hEn: "Frying → Seasoning → Packaging → KPIs",
        hAr: "القلي → التتبيل → التعبئة → المؤشرات",
        cEn: `FRYING (Heart of the Operation — Direct P&L Impact):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Oil cost = 15–25% of total product cost. Every parameter = a P&L line.

Critical Parameters:
• Inlet oil temp: 160–175°C
• Outlet oil temp: 175–185°C
• Chip moisture target: 1.5–2.0%
• Oil content in chip: 28–35%
• Oil quality: FFA <0.5%, TPC <24%

Chip Yield % = (Chips Out kg / Potatoes In kg) × 100
• Potato with 22% DM → chip yield ~28–30%
• Potato with 19% DM → chip yield ~24–26%

Oil Consumption Financial Model:
Standard: 0.6 kg oil per kg chips
10 tons/day at $1.20/kg oil: standard cost = $7,200/day
If actual = 0.8 kg/kg: $9,600/day = $2,400/day excess = $876,000/year
THIS is why every oil parameter matters.

SEASONING (Giveaway = Hidden Cost):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Target: 12.0% application rate. Chips must be hot (>50°C) for adhesion.
Giveaway at 13.5% vs 12.0% = 1.5% over
On 10 tons chips/day at $4/kg seasoning = $600/day = $219,000/year wasted

PACKAGING (Giveaway + Seal Quality):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Fill weight giveaway: Best in class <1%
Nitrogen headspace O2 target: <2% (prevents rancidity = short shelf life)
Seal temperature: 140–170°C

Giveaway% = (Average Fill − Nominal Weight) / Nominal Weight × 100
Example: 30g nominal, avg 30.8g → 2.67% giveaway
On 1M bags/day at $0.10/bag = $2,670/day given away free.

FINAL KPI SUMMARY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Chip Yield %:          27–32% (target based on DM)
Oil Consumption:       0.5–0.7 kg/kg chip
Seasoning Giveaway:    <1%
Fill Weight Giveaway:  <1%
Line OEE:              65–85%
Reject Rate:           <0.5%`,
        cAr: `القلي (قلب العملية — أثر مباشر على الأرباح والخسائر):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
تكلفة الزيت = 15–25% من إجمالي تكلفة المنتج. كل معامل = خط في الأرباح والخسائر.

المعاملات الحرجة:
• درجة حرارة الزيت عند المدخل: 160–175°م
• درجة حرارة الزيت عند المخرج: 175–185°م
• الرطوبة المستهدفة في الرقيقة: 1.5–2.0%
• محتوى الزيت في الرقيقة: 28–35%

% مردود الرقائق = (وزن الرقائق الخارجة / وزن البطاطس الداخلة) × 100

النموذج المالي لاستهلاك الزيت:
المعياري: 0.6 كجم زيت لكل كجم رقائق
10 أطنان/يوم بـ $1.20/كجم زيت: تكلفة معيارية = $7,200/يوم
إذا كان الفعلي 0.8 كجم/كجم: $9,600/يوم = زيادة $2,400/يوم = $876,000/سنة

التتبيل (Giveaway = تكلفة مخفية):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
الهدف: 12.0% معدل تطبيق. الرقائق يجب أن تكون ساخنة (>50°م) للالتصاق.
Giveaway عند 13.5% مقابل 12.0% = 1.5% زيادة
على 10 أطنان/يوم بـ $4/كجم تتبيل = $600/يوم = $219,000/سنة هدر`,
      },
    ],
  },
  {
    id: "C2",
    group: "C",
    groupLabelEn: "Manufacturing Mastery",
    groupLabelAr: "إتقان التصنيع",
    week: 3,
    icon: "📊",
    color: "#8b5cf6",
    titleEn: "OEE + Production KPIs",
    titleAr: "OEE + مؤشرات الأداء التشغيلية",
    levelEn: "Operational",
    levelAr: "تشغيلي",
    sections: [
      {
        hEn: "OEE — The Manufacturing Report Card",
        hAr: "OEE — بطاقة تقرير التصنيع",
        cEn: `OEE = Availability × Performance × Quality
The single most important manufacturing KPI.

AVAILABILITY = (Planned Time − Unplanned Downtime) / Planned Time × 100
PERFORMANCE  = Actual Output / (Theoretical Rate × Run Time) × 100
QUALITY RATE = Good Units / Total Units Started × 100

WORKED EXAMPLE:
Planned time: 420 min. Unplanned downtime: 63 min.
Availability = (420−63)/420 × 100 = 85%

Actual run time: 357 min. Actual output: 3,200 kg.
Theoretical rate: 10 kg/min.
Performance = 3200/(10×357) × 100 = 89.6%

Total produced: 3,200 kg. Rejects: 96 kg. Good: 3,104 kg.
Quality = 3104/3200 × 100 = 97%

OEE = 85% × 89.6% × 97% = 73.8%

WORLD CLASS BENCHMARKS:
World Class: ≥85%    Good: 65–85%
Typical FMCG: 55–75%   Below 55%: Major opportunity

HIDDEN FACTORY:
If OEE = 73.8% on 600 kg/hr line, 20hr planned day:
Hidden capacity = (100% − 73.8%) × 600 × 20 = 3,144 kg/day hidden
At $2.50/kg = $7,860/day = $2.87M/year in hidden value

KEY EFFICIENCY DEFINITIONS:
AU (Asset Utilization) = Actual Production Time / Total Calendar Time × 100
TE (True Efficiency)   = Actual Output / (Design Capacity × Planned Time) × 100
NE (Net Efficiency)    = Actual Output / (Design Capacity × Run Time) × 100
Attainment             = Actual Output / Planned Output × 100`,
        cAr: `OEE = التوافر × الأداء × الجودة
أهم مؤشر أداء تصنيعي على الإطلاق.

التوافر = (الوقت المخطط − وقت التوقف غير المخطط) / الوقت المخطط × 100
الأداء  = الإنتاج الفعلي / (المعدل النظري × وقت التشغيل) × 100
معدل الجودة = الوحدات الجيدة / إجمالي الوحدات المبدوءة × 100

مثال عملي:
الوقت المخطط: 420 دقيقة. وقت توقف غير مخطط: 63 دقيقة.
التوافر = (420−63)/420 × 100 = 85%

وقت التشغيل: 357 دقيقة. الإنتاج الفعلي: 3,200 كجم. المعدل النظري: 10 كجم/دقيقة.
الأداء = 3200/(10×357) × 100 = 89.6%

الإنتاج الكلي: 3,200 كجم. المرفوض: 96 كجم. الجيد: 3,104 كجم.
الجودة = 3104/3200 × 100 = 97%

OEE = 85% × 89.6% × 97% = 73.8%

المعايير العالمية:
عالمي المستوى: ≥85%    جيد: 65–85%
FMCG نموذجي: 55–75%   أقل من 55%: فرصة تحسين كبرى`,
      },
    ],
  },
  {
    id: "C3",
    group: "C",
    groupLabelEn: "Manufacturing Mastery",
    groupLabelAr: "إتقان التصنيع",
    week: 4,
    icon: "💰",
    color: "#8b5cf6",
    titleEn: "Manufacturing Finance — BOM, Variances & Costing",
    titleAr: "التمويل التصنيعي — BOM والانحرافات والتكلفة",
    levelEn: "Advanced",
    levelAr: "إتقان",
    sections: [
      {
        hEn: "BOM, Standard Cost & Variance Analysis",
        hAr: "BOM والتكلفة المعيارية وتحليل الانحرافات",
        cEn: `BILL OF MATERIALS (BOM) — 1 Tonne Plain Salted Chips:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Material         | Std Qty (kg) | Price ($/kg) | Std Cost ($)
Potatoes         | 3,600        | 0.22         | 792.00
Sunflower Oil    | 380          | 1.20         | 456.00
Salt/Seasoning   | 120          | 3.50         | 420.00
Packaging Film   | 25           | 4.00         | 100.00
Cartons          | 8            | 1.50         | 12.00
Nitrogen Gas     | 5            | 0.80         | 4.00
TOTAL RM COST    |              |              | 1,784.00

+ Conversion Cost (Labor + Overhead + Energy): $420/tonne
+ Depreciation: $80/tonne
TOTAL STANDARD COST = $2,284/tonne

MATERIAL USAGE VARIANCE (MUV):
MUV = (Standard Qty for Actual Output − Actual Qty Used) × Standard Price

Example:
Produced 100 tonnes chips
Standard potato: 3,600 × 100 = 360,000 kg
Actual potato used: 372,000 kg
MUV = (360,000 − 372,000) × $0.22 = −$2,640 UNFAVORABLE

Investigate: Was DM low? Fryer parameters off? Slicer fines up?

YIELD FINANCIAL MODEL:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Standard yield: 28.5%. Plant: 100 tonnes chips/day. Potato cost: $220/tonne.

At 28.5%: potatoes needed = 100/0.285 = 350.9t → cost = $77,193/day
At 27.0%: potatoes needed = 100/0.270 = 370.4t → cost = $81,481/day
Difference = $4,288/day = $1.56M/year from 1.5% yield drop

FIXED COST ABSORPTION:
If budget = 1,000 tonnes/month at $200 fixed cost/tonne (= $200K fixed)
If only 800 tonnes produced: actual fixed cost = $200K/800 = $250/tonne
Underabsorption = ($200−$250) × 800 = $40,000 UNFAVORABLE

This is why attainment drives financial results.
Low production = higher cost per unit = budget overrun.`,
        cAr: `قائمة المواد (BOM) — 1 طن رقائق مملحة عادية:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المادة           | الكمية المعيارية (كجم) | السعر ($/كجم) | التكلفة المعيارية ($)
بطاطس           | 3,600                 | 0.22          | 792.00
زيت عباد الشمس  | 380                   | 1.20          | 456.00
ملح/تتبيل        | 120                   | 3.50          | 420.00
فيلم تعبئة       | 25                    | 4.00          | 100.00
كراتين           | 8                     | 1.50          | 12.00
إجمالي تكلفة MR  |                       |               | 1,784.00

+ تكلفة التحويل (عمالة + عموميات + طاقة): $420/طن
إجمالي التكلفة المعيارية = $2,284/طن

تباين استخدام المواد (MUV):
MUV = (الكمية المعيارية للإنتاج الفعلي − الكمية المستخدمة الفعلية) × السعر المعياري

مثال: أنتجنا 100 طن رقائق
بطاطس معيارية: 3,600 × 100 = 360,000 كجم
بطاطس فعلية مستخدمة: 372,000 كجم
MUV = (360,000 − 372,000) × $0.22 = −$2,640 غير ملائم`,
      },
    ],
  },
  {
    id: "C4",
    group: "C",
    groupLabelEn: "Manufacturing Mastery",
    groupLabelAr: "إتقان التصنيع",
    week: 5,
    icon: "🔧",
    color: "#8b5cf6",
    titleEn: "Lean, CI & 5-Why Problem Solving",
    titleAr: "الرشاقة والتحسين المستمر وتحليل 5 لماذا",
    levelEn: "Advanced",
    levelAr: "إتقان",
    sections: [
      {
        hEn: "The 8 Wastes + 5-Why + SMED Applied to Chips",
        hAr: "الـ8 هدر + 5 لماذا + SMED مطبقة على رقائق البطاطس",
        cEn: `THE 8 WASTES (TIMWOODS) — Applied to Potato Chips:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
T — Transport:    Long conveyors, unnecessary pallet moves
I — Inventory:    Excess potato stock (aging, weight loss, space cost)
M — Motion:       Operator walking 50m for tools (shadow board solution)
W — Waiting:      Packaging line waiting for fryer after shutdown
O — Overproduction: Making 11t when demand is 10t (expiry risk)
O — Over-processing: Double-checking already-verified parameters
D — Defects:      Dark chips, underweight bags, seal failures, greening
S — Skills waste: Expert operator doing data entry instead of CI

5-WHY EXAMPLE — Seasoning Over-Application:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Problem: Seasoning rate 14.2% vs 12.0% target

Why 1: Auger speed set too high
Why 2: Operator used old settings sheet after changeover
Why 3: Updated settings not posted on machine
Why 4: No change management process for parameter updates
Why 5: No SOC (Standard Operating Condition) document management system

Root Cause: Missing change management for operating parameters

CAPA:
Immediate: Reset auger. Reprint correct settings card now.
Short term: Laminated SOC card per product, mounted at machine.
Long term: SOC integrated into SCADA/recipe system (auto-recall on changeover).

SMED — CHANGEOVER REDUCTION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Current flavor changeover: 55 minutes
Video it. List every task. Separate internal vs external.
Internal (line must stop): 35 min
External (can do while running): 20 min → move to pre-changeover prep
Parallel internal tasks: 2 people → reduce to 25 min

Result: 55 min → 25 min
Savings: 30 min × 2 changeovers/day × 250 days = 150 hrs/year recovered
At 600 kg/hr × $2.50/kg = $225,000/year additional margin`,
        cAr: `الـ8 هدر (TIMWOODS) — مطبقة على رقائق البطاطس:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
T — النقل:           ناقلات طويلة، تحريك بالات غير ضروري
I — المخزون:          مخزون بطاطس زائد (تقادم، فقدان وزن، تكلفة مساحة)
M — الحركة:           المشغّل يمشي 50 متر للأدوات (حل: لوحة الظل)
W — الانتظار:         خط التعبئة ينتظر المقلاة بعد التوقف
O — الإفراط بالإنتاج: إنتاج 11 طن عندما الطلب 10 أطنان
D — العيوب:           رقائق داكنة، أكياس ناقصة، أعطال ختم
S — هدر المهارات:     مشغّل خبير يُدخل بيانات بدلاً من التحسين

مثال 5 لماذا — زيادة تطبيق التتبيل:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
المشكلة: معدل التتبيل 14.2% مقابل هدف 12.0%

لماذا 1: سرعة المسمار الحلزوني مرتفعة جداً
لماذا 2: المشغّل استخدم ورقة إعدادات قديمة بعد التغيير
لماذا 3: الإعدادات المحدّثة لم تُنشر على الآلة
لماذا 4: لا توجد عملية إدارة تغيير لتحديثات المعاملات
لماذا 5: لا يوجد نظام لإدارة وثائق ظروف التشغيل المعيارية

السبب الجذري: غياب إدارة التغيير لمعاملات التشغيل

SMED — تقليل وقت التغيير:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
تغيير النكهة الحالي: 55 دقيقة
سجّله بالفيديو. افصل المهام الداخلية عن الخارجية.
مهام داخلية (الخط يتوقف): 35 دقيقة
مهام خارجية (أثناء التشغيل): 20 دقيقة → انقلها لما قبل التغيير
مهام داخلية متوازية: شخصان → تخفيض إلى 25 دقيقة

النتيجة: 55 دقيقة → 25 دقيقة
الوفورات: 30 دقيقة × 2 تغيير/يوم × 250 يوم = 150 ساعة/سنة هامش مسترد`,
      },
    ],
  },
];

// ─── ROADMAP DATA ─────────────────────────────────────────────────────────────
const ROADMAP = [
  { week: 1, en: "Orientation + Glossary + First Day", ar: "التوجيه + المصطلحات + اليوم الأول", color: "#f59e0b" },
  { week: 2, en: "Daily Tasks + MUV + Reconciliation", ar: "المهام اليومية + MUV + المطابقة", color: "#10b981" },
  { week: 3, en: "Process Flow + Manufacturing Basics", ar: "تدفق العملية + أساسيات التصنيع", color: "#8b5cf6" },
  { week: 4, en: "Finance + BOM + Variance Analysis", ar: "المالية + BOM + تحليل الانحرافات", color: "#ef4444" },
  { week: 5, en: "Lean + CI + Problem Solving", ar: "الرشاقة + التحسين المستمر", color: "#3b82f6" },
];

const GROUP_META = {
  A: { color: "#f59e0b", labelEn: "Daily Tasks Guide", labelAr: "دليل المهام اليومية", emoji: "📋" },
  B: { color: "#10b981", labelEn: "Field Guide", labelAr: "الدليل الميداني", emoji: "🗺️" },
  C: { color: "#8b5cf6", labelEn: "Manufacturing Mastery", labelAr: "إتقان التصنيع", emoji: "🏭" },
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const [selectedId, setSelectedId] = useState(null);
  const [openSection, setOpenSection] = useState(0);
  const [search, setSearch] = useState("");
  const [filterGroup, setFilterGroup] = useState("ALL");
  const t = T[lang];
  const isAr = lang === "ar";

  const filtered = MODULES.filter((m) => {
    const matchGroup = filterGroup === "ALL" || m.group === filterGroup;
    if (!matchGroup) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      m.titleEn.toLowerCase().includes(q) ||
      m.titleAr.includes(q) ||
      m.sections.some(
        (s) =>
          s.hEn.toLowerCase().includes(q) ||
          s.hAr.includes(q) ||
          s.cEn.toLowerCase().includes(q) ||
          s.cAr.includes(q)
      )
    );
  });

  const selectedMod = MODULES.find((m) => m.id === selectedId);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      style={{
        minHeight: "100vh",
        background: "#0a0e1a",
        fontFamily: isAr ? "'Cairo','Segoe UI',sans-serif" : "'IBM Plex Sans','Segoe UI',sans-serif",
        color: "#e2e8f0",
      }}
    >
      {/* ── HEADER ── */}
      <div style={{ background: "linear-gradient(135deg,#111827,#0f2040)", borderBottom: "1px solid #1e3a5f", padding: "20px 28px", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 4px 24px rgba(0,0,0,.6)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 26 }}>🏭</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#f59e0b" }}>{t.title}</span>
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{t.subtitle}</div>
            <div style={{ fontSize: 11, color: "#f59e0b", opacity: .7, marginTop: 2 }}>{t.tagline}</div>
          </div>
          <button onClick={() => { setLang(lang === "en" ? "ar" : "en"); setSelectedId(null); }} style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0e1a", border: "none", borderRadius: 8, padding: "9px 18px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
            {t.toggle}
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px" }}>
        {!selectedId ? (
          <>
            {/* ── ROADMAP ── */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b", marginBottom: 14, letterSpacing: 2, textTransform: "uppercase" }}>{t.roadmapTitle}</h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {ROADMAP.map((r) => (
                  <div key={r.week} style={{ flex: 1, minWidth: 140, background: `${r.color}14`, border: `1px solid ${r.color}35`, borderRadius: 10, padding: "12px 14px" }}>
                    <div style={{ fontSize: 10, color: r.color, fontWeight: 700, marginBottom: 4, textTransform: "uppercase" }}>{t.week} {r.week}</div>
                    <div style={{ fontSize: 12, color: "#e2e8f0", fontWeight: 600, lineHeight: 1.4 }}>{isAr ? r.ar : r.en}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── GROUP LEGEND ── */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              {["ALL", "A", "B", "C"].map((g) => {
                const meta = g === "ALL" ? { color: "#64748b", labelEn: "All Modules", labelAr: "جميع الوحدات", emoji: "📚" } : GROUP_META[g];
                const active = filterGroup === g;
                return (
                  <button key={g} onClick={() => setFilterGroup(g)} style={{ background: active ? `${meta.color}30` : "#111827", border: `1px solid ${active ? meta.color : "#1e3a5f"}`, borderRadius: 20, padding: "7px 16px", fontSize: 12, fontWeight: 700, color: active ? meta.color : "#64748b", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{meta.emoji}</span> {isAr ? meta.labelAr : meta.labelEn}
                  </button>
                );
              })}
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                style={{ flex: 1, minWidth: 200, background: "#111827", border: "1px solid #1e3a5f", borderRadius: 20, padding: "7px 16px", fontSize: 12, color: "#e2e8f0", outline: "none", fontFamily: "inherit" }}
              />
            </div>

            {/* ── MODULE GRID ── */}
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", color: "#475569", padding: 60 }}>{t.noResults}</div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
                {filtered.map((m) => (
                  <div key={m.id} onClick={() => { setSelectedId(m.id); setOpenSection(0); }}
                    style={{ background: `linear-gradient(135deg,${m.color}12,#161d2d)`, border: `1px solid ${m.color}25`, borderRadius: 14, padding: 20, cursor: "pointer", transition: "all .2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = m.color + "55"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = m.color + "25"; }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ fontSize: 32 }}>{m.icon}</span>
                      <div style={{ textAlign: isAr ? "left" : "right" }}>
                        <span style={{ background: GROUP_META[m.group].color + "25", color: GROUP_META[m.group].color, fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>
                          {isAr ? GROUP_META[m.group].labelAr : GROUP_META[m.group].labelEn}
                        </span>
                        <div style={{ fontSize: 10, color: "#475569", marginTop: 3 }}>{t.week} {m.week} · {isAr ? m.levelAr : m.levelEn}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9", marginBottom: 6, lineHeight: 1.3 }}>{isAr ? m.titleAr : m.titleEn}</div>
                    <div style={{ fontSize: 11, color: "#475569" }}>{m.sections.length} {isAr ? "أقسام" : "sections"}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : selectedMod ? (
          /* ── MODULE DETAIL ── */
          <div>
            <button onClick={() => setSelectedId(null)} style={{ background: "transparent", border: "1px solid #334155", color: "#94a3b8", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 12, marginBottom: 20, fontFamily: "inherit" }}>
              {t.back}
            </button>

            {/* Module header */}
            <div style={{ background: `linear-gradient(135deg,${selectedMod.color}20,#161d2d)`, border: `1px solid ${selectedMod.color}40`, borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 44 }}>{selectedMod.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: GROUP_META[selectedMod.group].color, fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>
                    {isAr ? GROUP_META[selectedMod.group].labelAr : GROUP_META[selectedMod.group].labelEn}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>{isAr ? selectedMod.titleAr : selectedMod.titleEn}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{t.week} {selectedMod.week} · {isAr ? selectedMod.levelAr : selectedMod.levelEn}</div>
                </div>
              </div>
            </div>

            {/* Sections */}
            {selectedMod.sections.map((sec, idx) => (
              <div key={idx} style={{ marginBottom: 10 }}>
                <button onClick={() => setOpenSection(openSection === idx ? null : idx)}
                  style={{ width: "100%", background: openSection === idx ? `${selectedMod.color}18` : "#111827", border: `1px solid ${openSection === idx ? selectedMod.color + "50" : "#1e3a5f"}`, borderRadius: openSection === idx ? "10px 10px 0 0" : 10, padding: "14px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: isAr ? "right" : "left" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: openSection === idx ? selectedMod.color : "#e2e8f0", fontFamily: "inherit" }}>
                    {isAr ? sec.hAr : sec.hEn}
                  </span>
                  <span style={{ color: selectedMod.color, fontSize: 16, marginRight: isAr ? 0 : 0 }}>{openSection === idx ? "▲" : "▼"}</span>
                </button>

                {openSection === idx && (
                  <div style={{ background: "#0d1525", border: `1px solid ${selectedMod.color}28`, borderTop: "none", borderRadius: "0 0 10px 10px", padding: 20 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                      {/* English */}
                      <div style={{ background: "#0f172a", borderRadius: 10, padding: 18, border: "1px solid #1e3a5f" }}>
                        <div style={{ fontSize: 10, color: "#3b82f6", fontWeight: 700, marginBottom: 10, letterSpacing: 2, textTransform: "uppercase" }}>🇬🇧 ENGLISH</div>
                        <pre style={{ margin: 0, whiteSpace: "pre-wrap", fontSize: 12.5, lineHeight: 1.85, color: "#cbd5e1", fontFamily: "'IBM Plex Mono','Courier New',monospace" }}>{sec.cEn}</pre>
                      </div>
                      {/* Arabic */}
                      <div style={{ background: "#0f172a", borderRadius: 10, padding: 18, border: "1px solid #1e3a5f", direction: "rtl", textAlign: "right" }}>
                        <div style={{ fontSize: 10, color: "#f59e0b", fontWeight: 700, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase", direction: "ltr", textAlign: "left" }}>🇸🇦 العربية</div>
                        <pre style={{ margin: 0, whiteSpace: "pre-wrap", fontSize: 13, lineHeight: 2.1, color: "#cbd5e1", fontFamily: "'Cairo','Segoe UI',sans-serif" }}>{sec.cAr}</pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : null}

        {/* Footer */}
        <div style={{ marginTop: 50, paddingTop: 20, borderTop: "1px solid #1e3a5f", textAlign: "center", color: "#334155", fontSize: 11 }}>
          PepsiCo Co-Manufacturing Operations Platform · Daily Tasks Guide + Field Guide + Manufacturing Mastery · Confidential Internal Use
        </div>
      </div>
    </div>
  );
}
