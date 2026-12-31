/* ==========================================================================
   Islam Khattab — Centralized Projects & Case Studies Data
   Adding a new project only requires adding one object to this array!
   ========================================================================== */

window.PROJECTS_DATA = [
    {
        id: "coffee-chain-sales",
        featured: true,
        categories: ["excel"],
        img: "images/projects/coffee-chain-sales.jpg",
        type: "images",
        images: ["images/projects/coffee-chain-sales.jpg"],
        titleEn: "Coffee Chain Sales Performance",
        titleAr: "تحليل أداء سلسلة مقاهٍ",
        shortEn: "One interactive dashboard tracking the performance of 50 branches in a single view.",
        shortAr: "لوحة تفاعلية لمتابعة أداء 50 فرعًا في مكان واحد.",
        probEn: "Performance for 50 branches lived in separate sheets, so revenue, cost and stock problems could not be compared in one place.",
        probAr: "كان أداء 50 فرعًا موزعًا على ملفات منفصلة، فلم يكن ممكنًا مقارنة الإيراد والمصروف ومشاكل المخزون في مكان واحد.",
        solEn: "Built an Excel dashboard covering revenue, expenses and profit, with views by region and month, plus inventory and expiry, maintenance requests and branch visits.",
        solAr: "بناء لوحة على Excel تغطي الإيراد والمصروف والربح، بعرض حسب المنطقة والشهر، مع المخزون والصلاحية وطلبات الصيانة والزيارات.",
        impEn: "Management now reads branch, region and month performance from one screen, and spots low-margin regions and expiring stock before it becomes a cost.",
        impAr: "أصبحت الإدارة تقرأ أداء الفروع والمناطق والشهور من شاشة واحدة، وتلاحظ المناطق ضعيفة الربح والمخزون القارب على الانتهاء قبل أن يتحول إلى تكلفة.",
        tags: ["Microsoft Excel", "Pivot Tables", "KPI Dashboard", "Data Cleaning"]
    },
    {
        id: "virtual-consultations",
        featured: true,
        categories: ["looker"],
        img: "images/projects/virtual-consultations.jpg",
        type: "images",
        images: ["images/projects/virtual-consultations.jpg"],
        titleEn: "Virtual Medical Consultation Analytics",
        titleAr: "تحليلات الاستشارات الطبية الافتراضية",
        shortEn: "A Looker Studio dashboard showing consultation activity and its distribution to support service monitoring.",
        shortAr: "لوحة على Looker Studio تعرض نشاط الاستشارات وتوزيعه لدعم متابعة الخدمة.",
        probEn: "Consultation activity was spread across consultants, doctors and centres, with no single view of how the service was actually being used.",
        probAr: "كان نشاط الاستشارات موزعًا بين الاستشاريين والأطباء والمراكز، دون رؤية واحدة لطريقة استخدام الخدمة فعليًا.",
        solEn: "A Looker Studio dashboard covering consultants, doctors, centres and granted hours, case classification by diagnosis and specialty, and the demographic distribution.",
        solAr: "لوحة على Looker Studio تغطي الاستشاريين والأطباء والمراكز والساعات الممنوحة، وتصنيف الحالات بحسب التشخيص والتخصص، والتوزيع الديموغرافي.",
        impEn: "Service owners can follow consultation volume and how it is distributed, and use that to plan capacity and follow up on the service.",
        impAr: "يستطيع القائمون على الخدمة متابعة حجم الاستشارات وتوزيعها، واستخدام ذلك لتخطيط الطاقة الاستيعابية ومتابعة الخدمة.",
        tags: ["Looker Studio", "Data Visualization", "Service Monitoring"]
    },
    {
        id: "riders-performance",
        featured: true,
        categories: ["powerbi"],
        img: "images/projects/riders-performance-1.jpg",
        type: "images",
        images: [
            "images/projects/riders-performance-1.jpg",
            "images/projects/riders-performance-2.jpg",
            "images/projects/riders-performance-3.jpg"
        ],
        titleEn: "Delivery Riders Performance & Compliance",
        titleAr: "أداء والتزام مندوبي التوصيل",
        shortEn: "A Power BI dashboard monitoring riders' operational performance and compliance indicators.",
        shortAr: "لوحة على Power BI لمتابعة الأداء التشغيلي ومؤشرات الالتزام للمندوبين.",
        probEn: "Rider performance and compliance were reviewed by hand, with acceptance, working hours, delivery time and violations sitting in separate reports.",
        probAr: "كان تقييم أداء المندوبين والتزامهم يتم يدويًا، مع تفرق نسب القبول وساعات العمل وزمن التوصيل والمخالفات في تقارير منفصلة.",
        solEn: "A Power BI model and dashboard covering acceptance rate, working hours and delivery time, order status, conversion and violations.",
        solAr: "بناء نموذج ولوحة على Power BI تغطي نسبة القبول، ساعات العمل وزمن التوصيل، حالة الطلبات، التحويل، والمخالفات.",
        impEn: "Operations can see rider compliance and delivery time in one place and act on violations without rebuilding the report each time.",
        impAr: "أصبحت العمليات ترى التزام المندوبين وزمن التوصيل في مكان واحد، وتتعامل مع المخالفات دون إعادة بناء التقرير كل مرة.",
        tags: ["Power BI", "Power Query", "DAX", "Operations Reporting"]
    },
    {
        id: "training-impact",
        featured: true,
        categories: ["excel"],
        img: "images/projects/training-impact.jpg",
        type: "images",
        images: ["images/projects/training-impact.jpg", "images/projects/training-impact-data.jpg"],
        titleEn: "Employee Training Impact",
        titleAr: "أثر تدريب الموظفين",
        shortEn: "Before-and-after performance comparison of 274 employees across 8 groups.",
        shortAr: "مقارنة أداء 274 موظفًا في 8 مجموعات قبل التدريب وبعده.",
        probEn: "Training results were recorded as raw pre- and post-training scores, with no view of which groups actually improved.",
        probAr: "كانت نتائج التدريب مسجلة كدرجات خام قبل وبعد، دون رؤية واضحة لأي المجموعات تحسنت فعلاً.",
        solEn: "An Excel dashboard comparing pre- and post-training scores for 274 employees across 8 groups, with the improvement rate and a group-by-group comparison.",
        solAr: "لوحة على Excel تقارن الدرجات قبل وبعد التدريب لـ274 موظفًا في 8 مجموعات، مع نسبة التحسن ومقارنة بين المجموعات.",
        impEn: "Scores rose from 48% before training to 92% after, and the weakest groups became visible for follow-up.",
        impAr: "ارتفعت الدرجات من 48% قبل التدريب إلى 92% بعده، وأصبحت المجموعات الأضعف واضحة للمتابعة.",
        tags: ["Microsoft Excel", "Data Cleaning", "Comparison Analysis"]
    }
];
