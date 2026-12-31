/* ==========================================================================
   Islam Khattab - Projects & Case Studies Data
   Every entry is a real project from the Portfolio library.
   Fields: id, featured, categories, images, titles, short, problem, objective,
   data, approach, insight, impact (EN/AR), tags.
   ========================================================================== */

window.PROJECTS_DATA = [
{
    "id": "sales-performance",
    "featured": true,
    "categories": [
        "sales"
    ],
    "img": "images/projects/sales-performance.jpg",
    "type": "images",
    "images": [
        "images/projects/sales-performance.jpg"
    ],
    "titleEn": "Sales Performance & Business Analytics",
    "titleAr": "لوحة أداء المبيعات وتحليلات الأعمال",
    "shortEn": "Revenue, team performance and advertising channels in one dashboard instead of separate reports.",
    "shortAr": "الإيراد وأداء الفريق وقنوات الإعلان في لوحة واحدة بدل تقارير منفصلة.",
    "problemEn": "Revenue, consultant performance, payment status and advertising channels each lived in a separate report, so no one could see in one place which consultant or which channel was actually bringing sales.",
    "problemAr": "كان الإيراد وأداء المستشارين وحالة السداد وقنوات الإعلان كل واحد منها في تقرير منفصل، فلم يكن ممكنًا رؤية أي مستشار أو أي قناة تجلب المبيعات فعلاً في مكان واحد.",
    "objEn": "Give sales management one view of revenue, team ranking, payment status and channel performance that supports the monthly review.",
    "objAr": "منح إدارة المبيعات رؤية واحدة للإيراد وترتيب الفريق وحالة السداد وأداء القنوات تدعم المراجعة الشهرية.",
    "dataEn": "Sales records per consultant, payment status per sale, the source of each client across advertising channels, and training activity.",
    "dataAr": "سجلات المبيعات لكل مستشار، وحالة السداد لكل عملية، ومصدر كل عميل عبر قنوات الإعلان، ونشاط التدريب.",
    "approachEn": "Consolidated the sales records with Power Query, built a data model and KPI measures, then an interactive dashboard with filters, animated charts and indicator cards for revenue, ranking and payment status.",
    "approachAr": "تجميع سجلات المبيعات بـ⁦Power Query⁩، وبناء نموذج بيانات ومقاييس مؤشرات، ثم لوحة تفاعلية بفلاتر ورسوم متحركة وكروت مؤشرات للإيراد والترتيب وحالة السداد.",
    "insightEn": "The dashboard ranks consultants on revenue and shows which advertising channel each sale came from, so the monthly trend can be read next to the channel mix instead of in a separate report.",
    "insightAr": "اللوحة ترتّب المستشارين بحسب الإيراد وتوضح من أي قناة إعلانية جاءت كل عملية، فيُقرأ الاتجاه الشهري بجانب مزيج القنوات بدل تقرير منفصل.",
    "impactEn": "The sales review now runs from one screen: who is ahead, where payment is lagging, and which channel deserves the next budget.",
    "impactAr": "أصبح اجتماع المبيعات يُدار من شاشة واحدة: من المتقدم، وأين يتأخر السداد، وأي قناة تستحق الميزانية القادمة.",
    "tags": [
        "Microsoft Excel",
        "Power Query",
        "PivotTables",
        "KPI Dashboard",
        "Sales Analytics"
    ]
},
{
    "id": "coffee-chain-sales",
    "featured": false,
    "categories": [
        "sales"
    ],
    "img": "images/projects/yamam-sales-dashboard.jpg",
    "type": "images",
    "images": [
        "images/projects/yamam-sales-dashboard.jpg"
    ],
    "titleEn": "Coffee Chain Sales & Store Performance",
    "titleAr": "أداء المبيعات والفروع لسلسلة مقاهٍ",
    "shortEn": "Fifty stores across Saudi Arabia on one dashboard: revenue, expenses, profit by region, stock and maintenance.",
    "shortAr": "خمسون فرعًا في السعودية على لوحة واحدة: الإيراد والمصروف والربح بالمنطقة والمخزون والصيانة.",
    "problemEn": "Performance for 50 branches lived in separate sheets, so revenue, cost and stock problems could not be compared in one place.",
    "problemAr": "كان أداء ⁦50⁩ فرعًا موزعًا على ملفات منفصلة، فلم يكن ممكنًا مقارنة الإيراد والمصروف ومشاكل المخزون في مكان واحد.",
    "objEn": "Put store profitability and the operational follow-up that drives it (stock, expiry, maintenance, visits) in one management view.",
    "objAr": "جمع ربحية الفروع والمتابعة التشغيلية التي تحركها (المخزون والصلاحية والصيانة والزيارات) في رؤية إدارية واحدة.",
    "dataEn": "Store, sales and expense records by month, the product list with quantities and expiry dates, maintenance requests, and visit and payment records.",
    "dataAr": "سجلات الفروع والمبيعات والمصروفات شهريًا، وقائمة المنتجات بالكميات وتواريخ الصلاحية، وطلبات الصيانة، وسجلات الزيارات والمدفوعات.",
    "approachEn": "Built an Excel dashboard with PivotTables and PivotCharts, KPI cards across the top, and a year and month filter, covering profit by region, monthly averages, stock and expiry, maintenance and periodic visits.",
    "approachAr": "بناء لوحة على ⁦Excel⁩ بجداول ورسوم محورية وكروت مؤشرات أعلى الشاشة وفلتر للسنة والشهر، تغطي الربح بالمنطقة والمتوسط الشهري والمخزون والصلاحية والصيانة والزيارات الدورية.",
    "insightEn": "The dashboard shows which regions earn most, the best and worst month, which products are close to running out or expiring, and where maintenance requests keep coming back.",
    "insightAr": "اللوحة توضح أكثر المناطق ربحًا، وأفضل وأضعف شهر، والمنتجات القاربة على النفاد أو انتهاء الصلاحية، وأين تتكرر طلبات الصيانة.",
    "impactEn": "Management reads branch, region and month performance from one screen and spots low-margin regions and expiring stock before they turn into a cost.",
    "impactAr": "أصبحت الإدارة تقرأ أداء الفروع والمناطق والشهور من شاشة واحدة، وتلاحظ المناطق ضعيفة الربح والمخزون القارب على الانتهاء قبل أن يتحول إلى تكلفة.",
    "tags": [
        "Microsoft Excel",
        "PivotTables",
        "Inventory",
        "Operations Reporting",
        "Sales Analytics"
    ]
},
{
    "id": "training-impact",
    "featured": true,
    "categories": [
        "hr"
    ],
    "img": "images/projects/training-impact-dashboard.jpg",
    "type": "images",
    "images": [
        "images/projects/training-impact-dashboard.jpg",
        "images/projects/training-impact-groups.jpg"
    ],
    "titleEn": "Employee Performance & Training Impact",
    "titleAr": "أداء الموظفين وأثر التدريب",
    "shortEn": "Before-and-after performance comparison of 274 employees across 8 groups.",
    "shortAr": "مقارنة أداء ⁦274⁩ موظفًا في ⁦8⁩ مجموعات قبل التدريب وبعده.",
    "problemEn": "Training results were recorded as raw pre- and post-training scores, with no view of which groups actually improved.",
    "problemAr": "كانت نتائج التدريب مسجلة كدرجات خام قبل وبعد، دون رؤية واضحة لأي المجموعات تحسنت فعلاً.",
    "objEn": "Measure the training effect on each group and make the comparison between groups visible to HR and management.",
    "objAr": "قياس أثر التدريب على كل مجموعة وإظهار المقارنة بين المجموعات للموارد البشرية والإدارة.",
    "dataEn": "One row per group: the date, the number of beneficiaries, the total marks, and the marks before and after training.",
    "dataAr": "صف واحد لكل مجموعة: التاريخ وعدد المستفيدين وإجمالي الدرجات ودرجات ما قبل التدريب وما بعده.",
    "approachEn": "An Excel model over one data table, conditional formatting with up and down arrows, ranked bar charts and a scatter chart linking the number of beneficiaries to the improvement.",
    "approachAr": "نموذج على ⁦Excel⁩ مبني على جدول بيانات واحد، بتنسيق شرطي بأسهم صعود وهبوط، ورسوم أعمدة مرتّبة، ورسم مبعثر يربط عدد المستفيدين بنسبة التحسن.",
    "insightEn": "Scores rose from 48% before training to 92% after, and the weakest groups became visible for follow-up.",
    "insightAr": "ارتفعت الدرجات من ⁦48⁩% قبل التدريب إلى ⁦92⁩% بعده، وأصبحت المجموعات الأضعف واضحة للمتابعة.",
    "impactEn": "HR can name the group that needs another session and compare groups before the next round instead of reading raw marks.",
    "impactAr": "أصبحت الموارد البشرية تحدد المجموعة التي تحتاج جلسة أخرى وتقارن المجموعات قبل الجولة القادمة بدل قراءة الدرجات الخام.",
    "tags": [
        "Microsoft Excel",
        "HR Analytics",
        "Data Cleaning",
        "Comparison Analysis"
    ]
},
{
    "id": "real-estate-occupancy",
    "featured": true,
    "categories": [
        "realestate"
    ],
    "img": "images/projects/real-estate-occupancy.jpg",
    "type": "images",
    "images": [
        "images/projects/real-estate-occupancy.jpg"
    ],
    "titleEn": "Residential Occupancy & Property Performance",
    "titleAr": "الإشغال والأداء العقاري لمجمع سكني",
    "shortEn": "Occupancy, rental revenue, contracts and unit mix for a 640-unit residential compound.",
    "shortAr": "الإشغال وإيراد الإيجار والعقود ومزيج الوحدات لمجمع سكني يضم ⁦640⁩ وحدة.",
    "problemEn": "Occupancy, contracts and rental revenue sat in separate files, so vacancy and contracts close to expiry were not visible to management in one place.",
    "problemAr": "كان الإشغال والعقود وإيراد الإيجار في ملفات منفصلة، فلم تكن الوحدات الشاغرة والعقود القاربة على الانتهاء واضحة للإدارة في مكان واحد.",
    "objEn": "Give property management a single view of occupancy and rental performance: what is occupied, what earns, and what ends soon.",
    "objAr": "منح إدارة العقارات رؤية واحدة للإشغال وأداء الإيجار: ما هو مشغول، وما يحقق إيرادًا، وما ينتهي قريبًا.",
    "dataEn": "The unit list with categories, rental contracts with their dates, and tenant details.",
    "dataAr": "قائمة الوحدات بفئاتها، وعقود الإيجار بتواريخها، وبيانات المستأجرين.",
    "approachEn": "An Excel dashboard with PivotTables and charts covering occupancy and vacancy rates, unit distribution, yearly income by category, contract status and tenant demographics.",
    "approachAr": "لوحة على ⁦Excel⁩ بجداول ورسوم محورية تغطي نسب الإشغال والإخلاء، وتوزيع الوحدات، والإيراد السنوي بحسب الفئة، وحالة العقود، وبيانات المستأجرين.",
    "insightEn": "The dashboard shows which unit categories earn most, which units are vacant, and which contracts end soon.",
    "insightAr": "اللوحة توضح أكثر فئات الوحدات ربحية، والوحدات الشاغرة، والعقود التي تنتهي قريبًا.",
    "impactEn": "Vacant units can be marketed deliberately and contract renewals can be planned ahead instead of discovered late.",
    "impactAr": "أصبح تسويق الوحدات الشاغرة يتم بقرار، وتجديد العقود يُخطَّط له مسبقًا بدل اكتشافه متأخرًا.",
    "tags": [
        "Microsoft Excel",
        "Power Query",
        "Real Estate Analytics",
        "KPI Dashboard"
    ]
},
{
    "id": "financial-collections",
    "featured": false,
    "categories": [
        "finance"
    ],
    "img": "images/projects/financial-collections.jpg",
    "type": "images",
    "images": [
        "images/projects/financial-collections.jpg"
    ],
    "titleEn": "Financial & Collections Performance",
    "titleAr": "الأداء المالي والتحصيل",
    "shortEn": "Collected, outstanding and overdue amounts in one view, with collection efficiency across periods.",
    "shortAr": "المحصّل والمستحق والمتأخر في شاشة واحدة، مع كفاءة التحصيل عبر الفترات.",
    "problemEn": "Collected amounts, outstanding balances and overdue payments were spread across accounting files, so the collection position had to be assembled by hand before every finance meeting.",
    "problemAr": "كانت المبالغ المحصّلة والأرصدة المستحقة والمتأخرات موزعة على ملفات الحسابات، فكان موقف التحصيل يُجمَّع يدويًا قبل كل اجتماع مالي.",
    "objEn": "Show the collection position, collection efficiency and payment patterns in one report that finance can open and act on.",
    "objAr": "عرض موقف التحصيل وكفاءة التحصيل وأنماط السداد في تقرير واحد تفتحه المالية وتتصرف عليه.",
    "dataEn": "A record of client balances, collected amounts, due dates and payment dates exported from the accounting files.",
    "dataAr": "سجل بأرصدة العملاء والمبالغ المحصّلة وتواريخ الاستحقاق والسداد، مصدّر من ملفات الحسابات.",
    "approachEn": "Excel with Power Query to consolidate the exports, PivotTables and PivotCharts for the period comparison, and KPI cards for collected against target and shortfall.",
    "approachAr": "⁦Excel⁩ مع ⁦Power Query⁩ لتجميع الملفات المصدّرة، وجداول ورسوم محورية لمقارنة الفترات، وكروت مؤشرات للمحصّل مقابل المستهدف والفارق.",
    "insightEn": "The report shows which accounts to follow up first and how collection compares across periods.",
    "insightAr": "التقرير يوضح أي الحسابات تُتابع أولًا، وكيف يقارن التحصيل بين الفترات.",
    "impactEn": "The finance meeting starts from one report instead of a manual assembly, and follow-up is prioritised by balance and overdue days.",
    "impactAr": "أصبح الاجتماع المالي يبدأ من تقرير واحد بدل تجميع يدوي، وتُرتَّب المتابعة بحسب الرصيد وأيام التأخير.",
    "tags": [
        "Microsoft Excel",
        "Power Query",
        "PivotTables",
        "Financial Reporting",
        "KPI Dashboard"
    ]
},
{
    "id": "maintenance-orders",
    "featured": true,
    "categories": [
        "operations"
    ],
    "img": "images/projects/maintenance-orders-overview.jpg",
    "type": "images",
    "images": [
        "images/projects/maintenance-orders-overview.jpg",
        "images/projects/maintenance-orders-table.jpg"
    ],
    "titleEn": "Maintenance Orders & Execution Time",
    "titleAr": "أوامر الصيانة وزمن التنفيذ",
    "shortEn": "Open orders, technician load, completion percentage and actual against expected time in a Looker Studio dashboard.",
    "shortAr": "الأوامر المفتوحة وحِمل الفنيين ونسبة الإنجاز والزمن الفعلي مقابل المتوقع على ⁦Looker Studio⁩.",
    "problemEn": "Maintenance orders were kept in a record that could be read row by row but not reviewed: nobody could see where orders pile up or where execution runs past the expected time.",
    "problemAr": "كانت أوامر الصيانة محفوظة في سجل يُقرأ صفًا بصف ولا يُراجع: لم يكن واضحًا أين تتراكم الأوامر ولا أين يتجاوز التنفيذ الزمن المتوقع.",
    "objEn": "Monitor open orders, technician and zone load, and the gap between actual and expected time in one operational view.",
    "objAr": "متابعة الأوامر المفتوحة وحِمل الفنيين والمناطق والفارق بين الزمن الفعلي والمتوقع في رؤية تشغيلية واحدة.",
    "dataEn": "The maintenance order record: receiving employee, responsible technician, report date, location, maintenance type, item, number of visits, completion percentage, time status and report status.",
    "dataAr": "سجل أمر الصيانة: الموظف المستلم، والفني المسؤول، وتاريخ التقرير، والموقع، ونوع الصيانة، والبند، وعدد الزيارات، ونسبة الإنجاز، وحالة الزمن، وحالة التقرير.",
    "approachEn": "A Looker Studio dashboard with four tabs (overview, pending orders, search orders, cleaning plan), filters for zone, maintenance type and date range, and search by report number or technician name.",
    "approachAr": "لوحة على ⁦Looker Studio⁩ بأربعة تبويبات (نظرة عامة، الأوامر المعلقة، البحث في الأوامر، خطة التنظيف)، وفلاتر بالمنطقة ونوع الصيانة والفترة الزمنية، وبحث برقم التقرير أو اسم الفني.",
    "insightEn": "Four time indicators sit next to the order count: readiness and execution, actual and expected, so the gap shows on the same screen as the volume.",
    "insightAr": "أربعة مؤشرات زمنية بجانب عدد الأوامر: الجاهزية والتنفيذ، والفعلي والمتوقع، فيظهر الفارق على نفس الشاشة مع الحجم.",
    "impactEn": "Supervisors can see which technicians and zones the orders pile up on and where execution runs over, and follow up from the same page.",
    "impactAr": "أصبح المشرفون يرون على أي فنيين ومناطق تتراكم الأوامر وأين يتجاوز التنفيذ الزمن المتوقع، ويتابعون من نفس الصفحة.",
    "tags": [
        "Looker Studio",
        "Operations Reporting",
        "Service Monitoring",
        "KPI Dashboard"
    ]
},
{
    "id": "riders-performance",
    "featured": false,
    "categories": [
        "operations"
    ],
    "img": "images/projects/powerbi-kont-1.jpg",
    "type": "images",
    "images": [
        "images/projects/powerbi-kont-1.jpg",
        "images/projects/powerbi-kont-2.jpg",
        "images/projects/powerbi-kont-3.jpg",
        "images/projects/powerbi-ajwal-1.jpg",
        "images/projects/powerbi-ajwal-2.jpg",
        "images/projects/powerbi-ajwal-3.jpg"
    ],
    "titleEn": "Delivery Riders: Operations & Compliance",
    "titleAr": "مندوبو التوصيل: العمليات والالتزام",
    "shortEn": "Two Power BI dashboards for rider operations and compliance, from acceptance rate to cost against profit.",
    "shortAr": "لوحتان على ⁦Power BI⁩ لعمليات المندوبين والتزامهم، من نسبة القبول إلى التكلفة مقابل الربح.",
    "problemEn": "Rider performance and compliance were reviewed by hand, with acceptance, working hours, delivery time, payments and violations sitting in separate reports.",
    "problemAr": "كان تقييم أداء المندوبين والتزامهم يتم يدويًا، مع تفرق نسب القبول وساعات العمل وزمن التوصيل والمدفوعات والمخالفات في تقارير منفصلة.",
    "objEn": "Build one model that answers two questions: does delivery hold up operationally, and does the rider cost leave room for profit.",
    "objAr": "بناء نموذج واحد يجيب على سؤالين: هل التوصيل متماسك تشغيليًا، وهل تكلفة المندوبين تترك هامش ربح.",
    "dataEn": "The daily order record per rider and month: notified, accepted, completed and declined orders, working hours, delivery time, bonuses, costs, payments and compliance cases by type and date.",
    "dataAr": "سجل الطلبات اليومي لكل مندوب وشهر: المُشعَر والمقبول والمكتمل والمرفوض، وساعات العمل، وزمن التوصيل، والمكافآت، والتكاليف، والمدفوعات، ومخالفات الالتزام بنوعها وتاريخها.",
    "approachEn": "A Power BI data model with DAX measures over the order and payment records, KPI cards, lines, stacked columns and donuts, with a year and date-range filter across both dashboards.",
    "approachAr": "نموذج بيانات على ⁦Power BI⁩ بمقاييس ⁦DAX⁩ فوق سجلات الطلبات والمدفوعات، وكروت مؤشرات وخطوط وأعمدة مكدسة ودوائر، مع فلتر للسنة والفترة الزمنية على اللوحتين.",
    "insightEn": "The dashboards show where acceptance or completion slips, which days delivery runs long, whether the rider cost leaves room for profit, and which compliance types repeat.",
    "insightAr": "اللوحتان توضحان أين تنخفض نسب القبول أو الإكمال، وأي الأيام يطول فيها زمن التوصيل، وهل تترك تكلفة المندوبين هامش ربح، وأي أنواع المخالفات تتكرر.",
    "impactEn": "Operations follows rider compliance and delivery time from one place and acts on violations without rebuilding the report each time.",
    "impactAr": "أصبحت العمليات تتابع التزام المندوبين وزمن التوصيل من مكان واحد، وتتعامل مع المخالفات دون إعادة بناء التقرير كل مرة.",
    "tags": [
        "Power BI",
        "DAX",
        "Data Modeling",
        "Operations Reporting",
        "Power Query"
    ]
},
{
    "id": "virtual-consultations",
    "featured": false,
    "categories": [
        "service"
    ],
    "img": "images/projects/looker-virtual-consultations.jpg",
    "type": "images",
    "images": [
        "images/projects/looker-virtual-consultations.jpg"
    ],
    "titleEn": "Virtual Specialist Consultations: Service Monitoring",
    "titleAr": "الاستشارات التخصصية الافتراضية: متابعة الخدمة",
    "shortEn": "A Looker Studio dashboard for a virtual consultation service: consultants, centres, case mix and daily demand.",
    "shortAr": "لوحة على ⁦Looker Studio⁩ لخدمة استشارات افتراضية: الاستشاريون والمراكز ومزيج الحالات والطلب اليومي.",
    "problemEn": "Consultation activity was spread across consultants, doctors and centres, with no single view of how the service was actually being used.",
    "problemAr": "كان نشاط الاستشارات موزعًا بين الاستشاريين والأطباء والمراكز، دون رؤية واحدة لطريقة استخدام الخدمة فعليًا.",
    "objEn": "Monitor service usage and the case mix so capacity can be planned from evidence rather than from the total count alone.",
    "objAr": "متابعة استخدام الخدمة ومزيج الحالات لتخطيط الطاقة الاستيعابية من واقع البيانات لا من العدد الإجمالي وحده.",
    "dataEn": "The case record: date, centre, sector, diagnosis, specialty, age, nationality, type of intervention and consultation hours.",
    "dataAr": "سجل الحالة: التاريخ، والمركز، والقطاع، والتشخيص، والتخصص، والعمر، والجنسية، ونوع التدخل، وساعات الاستشارة.",
    "approachEn": "A Looker Studio dashboard with donuts, bars and a daily line, and the case mix at three levels: main diagnosis, sub-diagnosis and specialty, plus the centres and sectors with the most demand.",
    "approachAr": "لوحة على ⁦Looker Studio⁩ بدوائر وأعمدة وخط يومي، ومزيج الحالات على ثلاثة مستويات: التشخيص الرئيسي والتشخيص الفرعي والتخصص، مع أكثر المراكز والقطاعات طلبًا.",
    "insightEn": "The dashboard shows which specialties and diagnoses take the largest share of cases, which centres and sectors ask the most, and whether demand balances across the days.",
    "insightAr": "اللوحة توضح أكثر التخصصات والتشخيصات استحواذًا على الحالات، وأكثر المراكز والقطاعات طلبًا، وهل يتوازن الطلب على الأيام.",
    "impactEn": "Service owners can follow consultation volume and how it is distributed, and use that to plan capacity and follow up on the service.",
    "impactAr": "يستطيع القائمون على الخدمة متابعة حجم الاستشارات وتوزيعها، واستخدام ذلك لتخطيط الطاقة الاستيعابية ومتابعة الخدمة.",
    "tags": [
        "Looker Studio",
        "Data Visualization",
        "Service Monitoring",
        "Health Analytics"
    ]
}
,
{
    "id": "powerbi-rider-compliance",
    "featured": false,
    "categories": [
        "operations"
    ],
    "img": "images/projects/powerbi-ajwal-compliance.jpg",
    "type": "images",
    "images": [
        "images/projects/powerbi-ajwal-compliance.jpg"
    ],
    "titleEn": "Rider Compliance Dashboard",
    "titleAr": "لوحة التزام مندوبي التوصيل",
    "shortEn": "Acceptance rate, working hours, delivery time and compliance cases across three report pages.",
    "shortAr": "نسبة القبول وساعات العمل وزمن التوصيل ومخالفات الالتزام على ثلاث صفحات.",
    "problemEn": "The daily rider records carried acceptance, working hours, delivery time and compliance cases, but nothing read them together, so the reasons behind declined or late orders were not visible in one place.",
    "problemAr": "كان سجل المندوبين اليومي يحمل نسبة القبول وساعات العمل وزمن التوصيل ومخالفات الالتزام، لكن لا شيء يقرأها معًا، فلم تكن أسباب رفض الطلبات أو تأخرها واضحة في مكان واحد.",
    "objEn": "Track the acceptance rate, working hours and delivery time, accepted, completed and declined orders, the conversion from notified to accepted to completed, the order status mix, normal against stacked orders, and compliance cases by type, count and date.",
    "objAr": "متابعة نسبة القبول وساعات العمل وزمن التوصيل، والطلبات المقبولة والمكتملة والمرفوضة، ومعدل التحويل من الإشعار إلى القبول إلى الإكمال، وحالة الطلبات، والطلبات العادية والمكدّسة، ومخالفات الالتزام بحسب النوع والعدد والتاريخ.",
    "dataEn": "The daily order record: notified, accepted, completed and declined, working hours and delivery time, and the compliance cases with their type and date.",
    "dataAr": "سجل الطلبات اليومي: الإشعار والقبول والإكمال والرفض، وساعات العمل وزمن التوصيل، ومخالفات الالتزام ونوعها وتاريخها.",
    "approachEn": "Power BI with KPI cards, lines, bars and donuts, and a date-range filter, laid out as three report pages.",
    "approachAr": "Power BI مع بطاقات مؤشرات وخطوط وأعمدة ودونات ومرشّح للفترة، موزّعة على ثلاث صفحات.",
    "insightEn": "Where acceptance or completion slips, which days delivery runs long, and which compliance types repeat.",
    "insightAr": "أين تتراجع نسبة القبول أو الإكمال، وأي الأيام يطول فيها التوصيل، وأي أنواع المخالفات تتكرر.",
    "impactEn": "Delivered as three pages: performance, compliance detail, and stacked-order and payment behaviour per rider.",
    "impactAr": "سُلّمت في ثلاث صفحات: الأداء، وتفصيل المخالفات، وسلوك الطلبات المكدّسة والمدفوعات لكل مندوب.",
    "tags": [
        "Power BI",
        "Operations",
        "Delivery",
        "KPI"
    ]
},
{
    "id": "powerbi-rider-operations",
    "featured": false,
    "categories": [
        "operations"
    ],
    "img": "images/projects/powerbi-kont-operations.jpg",
    "type": "images",
    "images": [
        "images/projects/powerbi-kont-operations.jpg"
    ],
    "titleEn": "Rider Operations Dashboard",
    "titleAr": "لوحة عمليات مندوبي التوصيل",
    "shortEn": "Acceptance and delivery against operating profit, rider cost, bonuses and payments.",
    "shortAr": "القبول والتسليم مقابل ربح التشغيل وتكلفة المندوبين والمكافآت والمدفوعات.",
    "problemEn": "Order volume, rider cost and platform bonuses lived in different files, so operating profit per rider and the room left for cost had to be judged by hand.",
    "problemAr": "كان حجم الطلبات وتكلفة المندوبين ومكافآت المنصة في ملفات مختلفة، فكان ربح التشغيل لكل مندوب والمساحة المتاحة للتكلفة يُقدَّران يدويًا.",
    "objEn": "Track the acceptance rate, total orders and delivered against undelivered, the operating profit percentage, the platform bonus, the riders' cost and the orders profit, the basic, target and bonus payments, and the platform bonus against the riders' cost.",
    "objAr": "متابعة نسبة القبول وإجمالي الطلبات والمسلّمة وغير المسلّمة، ونسبة ربح التشغيل ومكافأة المنصة وتكلفة المندوبين وأرباح الطلبات، ومدفوعات الأساس والمستهدف والمكافأة، ومكافأة المنصة مقابل تكلفة المندوبين.",
    "dataEn": "The order and payment record per rider and month, with bonuses, costs and delivery status.",
    "dataAr": "سجل الطلبات والمدفوعات لكل مندوب ولكل شهر، مع المكافآت والتكاليف وحالة التسليم.",
    "approachEn": "Power BI with KPI cards, lines, stacked columns and donuts, and a year filter, across three report pages.",
    "approachAr": "Power BI مع بطاقات مؤشرات وخطوط وأعمدة مكدّسة ودونات ومرشّح للسنة، على ثلاث صفحات.",
    "insightEn": "Whether acceptance and delivery hold steady or slip, whether the riders' cost leaves room for profit, and where payments drift from the target.",
    "insightAr": "هل يستقر القبول والتسليم أم يتراجع، وهل تترك تكلفة المندوبين مساحة للربح، وأين تنحرف المدفوعات عن المستهدف.",
    "impactEn": "Delivered as three pages: deliveries and payments, profit against cost, and the rider table with the top earners.",
    "impactAr": "سُلّمت في ثلاث صفحات: التسليم والمدفوعات، والربح مقابل التكلفة، وجدول المندوبين وأعلى المحققين للأرباح.",
    "tags": [
        "Power BI",
        "Operations",
        "Profitability",
        "Delivery"
    ]
},
{
    "id": "powerbi-financial-sales-report",
    "featured": false,
    "categories": [
        "finance"
    ],
    "img": "images/projects/powerbi-financial-sales-report.jpg",
    "type": "images",
    "images": [
        "images/projects/powerbi-financial-sales-report.jpg"
    ],
    "titleEn": "Financial & Sales Report",
    "titleAr": "تقرير مالي ومبيعات",
    "shortEn": "Sales, cost and profit on one screen, with products, segments, discounts and monthly movement.",
    "shortAr": "المبيعات والتكلفة والربح في شاشة واحدة، مع المنتجات والقطاعات والخصومات وحركة الشهور.",
    "problemEn": "Sales, cost and discount records were reviewed in separate sheets, so profit by product and by segment had to be worked out by hand before each review.",
    "problemAr": "كانت المبيعات والتكلفة والخصومات تُراجع في جداول منفصلة، فكان الربح بحسب المنتج والقطاع يُحسب يدويًا قبل كل مراجعة.",
    "objEn": "Track units sold, sales, cost, profit and gross sales, units by product and by segment, discounts across three bands, sales by product and segment, a map, and monthly sales, cost and profit.",
    "objAr": "متابعة الوحدات المبيعة والمبيعات والتكلفة والربح وإجمالي المبيعات، والوحدات بحسب المنتج والقطاع، والخصومات على ثلاث درجات، والمبيعات بحسب المنتج والقطاع، والخريطة، والمبيعات والتكلفة والربح شهريًا.",
    "dataEn": "The sales record: product, segment, country, month, units, sale price, cost and discount.",
    "dataAr": "سجل المبيعات: المنتج والقطاع والبلد والشهر والوحدات وسعر البيع والتكلفة والخصم.",
    "approachEn": "Power BI with year and country filters, KPI cards across the top, bars, lines and a map.",
    "approachAr": "Power BI مع مرشّحات السنة والبلد، وبطاقات مؤشرات أعلى الصفحة، وأعمدة وخطوط وخريطة.",
    "insightEn": "Which products and segments sell the most, where the discounts pile up, and which month profit rises or slips.",
    "insightAr": "أي المنتجات والقطاعات تحقق أعلى مبيعات، وأين تتكدّس الخصومات، وأي شهر يرتفع فيه الربح أو يتراجع.",
    "impactEn": "One report replaced the separate sales and cost sheets used in the periodic review.",
    "impactAr": "تقرير واحد حلّ محل جداول المبيعات والتكلفة المنفصلة التي كانت تُستخدم في المراجعة الدورية.",
    "tags": [
        "Power BI",
        "Finance",
        "Sales",
        "Profit"
    ]
},
{
    "id": "food-import-decisions",
    "featured": false,
    "categories": [
        "finance"
    ],
    "img": "images/projects/food-import-decisions.jpg",
    "type": "images",
    "images": [
        "images/projects/food-import-decisions.jpg"
    ],
    "titleEn": "Food Import Decisions Dashboard",
    "titleAr": "لوحة قرارات استيراد المنتجات الغذائية",
    "shortEn": "Twenty years of import decisions: causes, products, issuing bodies and countries on a world map.",
    "shortAr": "عشرون سنة من قرارات الاستيراد: الأسباب والمنتجات والجهات المُصدِرة والدول على خريطة عالمية.",
    "problemEn": "Two decades of import decisions were kept as one long record, with no view of which causes, products or countries kept coming back.",
    "problemAr": "كانت قرارات الاستيراد على مدى عشرين سنة محفوظة في سجل طويل، دون رؤية توضّح أي الأسباب أو المنتجات أو الدول تتكرر.",
    "objEn": "Track the total decisions with how many were bans and how many were lifted, the split by cause and by product, the share each issuing body holds, decisions by year, and a world map shaded by volume.",
    "objAr": "متابعة عدد القرارات الكلية والمقيَّدة والمرفوعة، وتوزيع الأسباب والمنتجات، ونسبة القرارات لكل جهة، وعدد القرارات بحسب السنة، وخريطة الدول بحجم القرارات.",
    "dataEn": "The import decision record: country, region, year, month, status, cause, product and the body that issued the decision.",
    "dataAr": "سجل قرارات الاستيراد: الدولة والمنطقة والسنة والشهر والحالة والسبب والمنتج والجهة التي أصدرت القرار.",
    "approachEn": "Looker Studio with country, year, month, status and product filters, summary tables and a map.",
    "approachAr": "Looker Studio مع مرشّحات الدولة والسنة والشهر والحالة والمنتجات، وجداول ملخّص وخريطة.",
    "insightEn": "Which causes and products keep recurring, which countries need following up, and how the volume of decisions moved year by year.",
    "insightAr": "أي الأسباب والمنتجات تتكرر، وأي الدول تحتاج متابعة، وكيف تغيّر حجم القرارات سنة بعد سنة.",
    "impactEn": "A twenty-year paper trail became one filterable view with a map, instead of a record read by hand.",
    "impactAr": "سجل ورقي لعشرين سنة أصبح رؤية واحدة قابلة للتصفية مع خريطة، بدل قراءة السجل يدويًا.",
    "tags": [
        "Looker Studio",
        "Import",
        "Decisions",
        "Map"
    ]
}
];

/* Filter groups used by projects.html */
window.PROJECT_CATEGORIES = [
    { id: "all", en: "All Projects", ar: "كل المشاريع" },
    { id: "sales", en: "Sales Analytics", ar: "تحليل المبيعات" },
    { id: "hr", en: "HR Analytics", ar: "تحليل الموارد البشرية" },
    { id: "operations", en: "Operations", ar: "العمليات" },
    { id: "realestate", en: "Real Estate", ar: "العقارات" },
    { id: "finance", en: "Business Performance", ar: "أداء الأعمال" },
    { id: "service", en: "Service Monitoring", ar: "متابعة الخدمة" }
];
