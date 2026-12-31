/* ==========================================================================
   Full work library — every project from the portfolio, in one place.
   Data recovered from the original Portfolio site (data/projects.json).
   ========================================================================== */

window.PORTFOLIO_FILTERS = [
    {
        "id": "all",
        "en": "All work",
        "ar": "كل الأعمال"
    },
    {
        "id": "tool:excel",
        "en": "Excel",
        "ar": "Excel"
    },
    {
        "id": "tool:powerbi",
        "en": "Power BI",
        "ar": "Power BI"
    },
    {
        "id": "tool:looker",
        "en": "Looker Studio",
        "ar": "Looker Studio"
    },
    {
        "id": "sector:finance",
        "en": "Finance",
        "ar": "المالية"
    },
    {
        "id": "sector:sales",
        "en": "Sales",
        "ar": "المبيعات"
    },
    {
        "id": "sector:realestate",
        "en": "Real estate",
        "ar": "العقارات"
    },
    {
        "id": "sector:projects",
        "en": "Project management",
        "ar": "إدارة المشاريع"
    },
    {
        "id": "sector:hr",
        "en": "Human resources",
        "ar": "الموارد البشرية"
    },
    {
        "id": "sector:other",
        "en": "Other",
        "ar": "أخرى"
    }
];

window.PORTFOLIO_DATA = [
    {
        "id": "financial-collections",
        "featured": true,
        "titleEn": "Financial and collections dashboard",
        "titleAr": "لوحة التحصيل والمالية",
        "shortEn": "A collections dashboard for a company working in Excel, bringing collected, outstanding and overdue amounts into one view.",
        "shortAr": "لوحة تحصيل لشركة تعمل على ملفات ⁨Excel⁩، تجمع المحصّل والمستحق والمتأخر في شاشة واحدة.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "finance",
        "sectorEn": "Finance",
        "sectorAr": "المالية",
        "img": "assets/portfolio/projects/financial-collections.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/financial-collections.jpg",
                "capEn": "Collections and finance dashboard: collected amount, target and shortfall KPIs",
                "capAr": "لوحة التحصيل والمالية: مؤشرات المحصّل والمستهدف والمتأخرات"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Collected amounts, outstanding balances and overdue payments across periods, with collection efficiency, payment patterns and financial KPIs.",
                "vAr": "المبالغ المحصّلة والأرصدة المستحقة والمتأخرات عبر الفترات، مع كفاءة التحصيل وأنماط السداد ومؤشرات الأداء المالي."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "A record of client balances, collected amounts, due dates and payment dates exported from the accounting files.",
                "vAr": "سجل بأرصدة العملاء والمبالغ المحصّلة وتواريخ الاستحقاق والسداد، مصدّر من ملفات الحسابات."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with Power Query, PivotTables and PivotCharts.",
                "vAr": "⁨Excel⁩، ⁨Power Query⁩، ⁨PivotTables⁩، ⁨PivotCharts⁩."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which accounts to follow up first, and comparing collection across periods before the finance meeting.",
                "vAr": "أي الحسابات تُتابع أولًا، ومقارنة التحصيل بين الفترات قبل اجتماع المالية."
            }
        ]
    },
    {
        "id": "sales-performance",
        "featured": true,
        "titleEn": "Sales performance and business analytics dashboard",
        "titleAr": "لوحة أداء المبيعات وتحليلات الأعمال",
        "shortEn": "One dashboard for revenue, team performance and ad channels instead of separate reports.",
        "shortAr": "لوحة واحدة تجمع الإيراد وأداء الفريق وقنوات الإعلان بدل تقارير منفصلة.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/sales-performance.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/sales-performance.jpg",
                "capEn": "Sales performance and analytics dashboard with revenue and consultant rankings",
                "capAr": "لوحة أداء المبيعات والتحليلات: الإيراد وأداء المستشارين وقنوات الإعلان"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Revenue, sales performance, consultant rankings, payment status, advertising channels and training activity.",
                "vAr": "الإيرادات وأداء المبيعات وترتيب المستشارين وحالة السداد وقنوات الإعلان ونشاط التدريب."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "Sales records per consultant, payment status, and where clients came from across ad channels.",
                "vAr": "سجلات المبيعات لكل مستشار وحالة السداد ومصادر العملاء من قنوات الإعلان."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with interactive filters, animated charts and KPI indicators.",
                "vAr": "⁨Excel⁩ مع مرشّحات تفاعلية ورسوم متحركة ومؤشرات أداء."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Comparing team performance, seeing which channel brings sales, and following monthly trends.",
                "vAr": "مقارنة أداء الفريق، ومعرفة القناة التي تأتي منها المبيعات، ومتابعة الاتجاهات الشهرية."
            }
        ]
    },
    {
        "id": "real-estate-occupancy",
        "featured": true,
        "titleEn": "Occupancy and property management dashboard",
        "titleAr": "لوحة الإشغال وإدارة العقارات",
        "shortEn": "An analytics dashboard for a residential compound of 640 units, tracking occupancy, revenue and contracts.",
        "shortAr": "لوحة تحليلية لمجمع سكني يضم 640 وحدة عقارية، تتابع الإشغال والإيراد والعقود.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "realestate",
        "sectorEn": "Real estate",
        "sectorAr": "العقارات",
        "img": "assets/portfolio/projects/real-estate-occupancy.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/real-estate-occupancy.jpg",
                "capEn": "Occupancy and property management dashboard: occupancy rates, rental revenue and contract performance",
                "capAr": "لوحة الإشغال وإدارة العقارات: نسب الإشغال وإيرادات الإيجار وأداء العقود"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Occupancy rates, unit distribution, rental revenue and contract performance, with yearly income, unit categories, customer data and contract periods.",
                "vAr": "نسب الإشغال وتوزيع الوحدات وإيرادات الإيجار وأداء العقود، مع الإيراد السنوي وفئات الوحدات وبيانات العملاء وفترات العقود."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The unit list with categories, rental contracts with their dates, and tenant details.",
                "vAr": "قائمة الوحدات وفئاتها، وعقود الإيجار وتواريخها، وبيانات المستأجرين."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with PivotTables and charts for unit distribution and yearly income.",
                "vAr": "⁨Excel⁩، ⁨PivotTables⁩ ومخططات لتوزيع الوحدات والإيراد السنوي."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which vacant units need marketing, which unit categories earn most, and which contracts end soon.",
                "vAr": "الوحدات الشاغرة التي تحتاج تسويقًا، وفئات الوحدات الأعلى إيرادًا، والعقود التي تنتهي قريبًا."
            }
        ]
    },
    {
        "id": "project-risk",
        "featured": false,
        "titleEn": "Project risk register and risk analysis dashboard",
        "titleAr": "لوحة سجل المخاطر وتحليل المخاطر",
        "shortEn": "A project risk register in a form that reads quickly, instead of a long sheet opened only when needed.",
        "shortAr": "سجل مخاطر المشاريع في صورة تُقرأ سريعًا، بدل جدول طويل يُفتح عند الحاجة فقط.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "projects",
        "sectorEn": "Project management",
        "sectorAr": "إدارة المشاريع",
        "img": "assets/portfolio/projects/project-risk.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/project-risk.jpg",
                "capEn": "Risk register dashboard: risk distribution, severity levels and project phases",
                "capAr": "لوحة سجل المخاطر وتحليل المخاطر: توزيع المخاطر ومستوياتها ومراحل المشروع"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Risk distribution, severity levels, project phases, risk owners, response strategies and each risk status, with risk trends over time.",
                "vAr": "توزيع المخاطر ومستويات خطورتها ومراحل المشروع ومالكو المخاطر واستراتيجيات الاستجابة وحالة كل خطر، مع اتجاه المخاطر عبر الزمن."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The risk register: each risk description, its phase, owner, likelihood, impact, response strategy and status.",
                "vAr": "سجل المخاطر: وصف كل خطر ومرحلته ومالكه واحتماله وأثره واستراتيجية الاستجابة وحالته."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with PivotTables and charts for risk distribution and trend.",
                "vAr": "⁨Excel⁩، ⁨PivotTables⁩ ومخططات لتوزيع المخاطر واتجاهها."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which risks need attention first, and which project phase concentrates the risk.",
                "vAr": "أي المخاطر تحتاج تدخلًا أولًا، وأي مرحلة في المشروع تتركّز فيها المخاطر."
            }
        ]
    },
    {
        "id": "real-estate-sales",
        "featured": false,
        "titleEn": "Real estate sales and collections analysis dashboard",
        "titleAr": "لوحة تحليل المبيعات والتحصيل العقاري",
        "shortEn": "A dashboard for sales and collections at a real estate company, with filters for project, year, month and quarter.",
        "shortAr": "لوحة لإدارة المبيعات والتحصيل في شركة عقارية، بمرشّحات حسب المشروع والسنة والشهر والربع.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "realestate",
        "sectorEn": "Real estate",
        "sectorAr": "العقارات",
        "img": "assets/portfolio/projects/real-estate-sales.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/real-estate-sales.jpg",
                "capEn": "Real estate sales and collections dashboard: sales, commissions and unit statuses",
                "capAr": "لوحة تحليل المبيعات والتحصيل العقاري: المبيعات والعمولات وحالة الوحدات"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Total sales, commissions, collected and outstanding amounts, unit statuses, project performance and broker rankings.",
                "vAr": "إجمالي المبيعات والعمولات والمبالغ المحصّلة والمستحقة وحالة الوحدات وأداء المشاريع وترتيب الوسطاء."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "Unit, sales, broker and commission records, with amounts collected month by month.",
                "vAr": "سجلات الوحدات والمبيعات والوسطاء والعمولات والمبالغ المحصّلة شهريًا."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with filters for project, year, month and quarter, and monthly trend analysis.",
                "vAr": "⁨Excel⁩ مع مرشّحات للمشروع والسنة والشهر والربع، وتحليل الاتجاهات الشهرية."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which project or broker needs follow-up, and reading the collection trend before the next sales decision.",
                "vAr": "أي مشروع أو وسيط يحتاج متابعة، وقراءة اتجاه التحصيل قبل قرار البيع التالي."
            }
        ]
    },
    {
        "id": "training-impact-dashboard",
        "featured": false,
        "titleEn": "Employee performance dashboard for a training initiative",
        "titleAr": "لوحة متابعة أثر التدريب على أداء الموظفين",
        "shortEn": "A training initiative covering 274 employees in eight groups, and one dashboard that brings their scores before and after training together and measures how much each group improved.",
        "shortAr": "مبادرة تدريب شملت 274 موظفًا في ثماني مجموعات، ولوحة واحدة تجمع درجاتهم قبل التدريب وبعده وتقيس نسبة التحسن لكل مجموعة.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "hr",
        "sectorEn": "Human resources",
        "sectorAr": "الموارد البشرية",
        "img": "assets/portfolio/projects/training-impact-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/training-impact-dashboard.jpg",
                "capEn": "Training impact dashboard: targets, scores before and after training, the improvement and each group ranked",
                "capAr": "لوحة متابعة أثر التدريب: المستهدفون والدرجات قبل التدريب وبعده ونسبة التحسن، وترتيب المجموعات"
            },
            {
                "src": "assets/portfolio/projects/training-impact-groups.jpg",
                "capEn": "The data behind the dashboard: one row per group with the date, beneficiaries, total marks and the before and after scores",
                "capAr": "البيانات خلف اللوحة: صف لكل مجموعة بالتاريخ وعدد المستفيدين وإجمالي الدرجات ودرجات ما قبل التدريب وما بعده"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of people targeted and the total marks, the scores before and after training with the overall improvement, each group ranked on all three, and the relationship between the number of beneficiaries and the improvement.",
                "vAr": "عدد المستهدفين وإجمالي الدرجات، ودرجات ما قبل التدريب وما بعده ونسبة التحسن الإجمالية، وترتيب المجموعات في الثلاثة، والعلاقة بين عدد المستفيدين ونسبة التحسن."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "One row per group: the date, the number of beneficiaries, the total marks, and the marks before and after training.",
                "vAr": "سجل لكل مجموعة: التاريخ، وعدد المستفيدين، وإجمالي الدرجات، ودرجات ما قبل التدريب وما بعده."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with one data table, conditional formatting with up and down arrows, ranked bar charts and a scatter chart.",
                "vAr": "⁨Excel⁩: جدول واحد للبيانات، تنسيق شرطي بأسهم للصعود والهبوط، ورسوم بيانية مرتبة ومخطط تشتت."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which group needs another session, where the training had the weakest effect, and comparing groups before the next one.",
                "vAr": "أي مجموعة تحتاج جلسة إضافية، وأين كان أثر التدريب أضعف، ومقارنة المجموعات قبل الجلسة التالية."
            }
        ]
    },
    {
        "id": "esnad-transaction-followup",
        "featured": false,
        "titleEn": "Daily transaction follow-up system",
        "titleAr": "نظام متابعة المعاملات اليومية",
        "shortEn": "An Excel system for a client in Saudi Arabia: a daily log for every transaction, a follow-up card generated for each one, and a dashboard that brings status, priority, confidentiality and origin together.",
        "shortAr": "نظام على ⁨Excel⁩ لعميل في السعودية: سجل يومي لكل معاملة، وتذكرة متابعة تُنشأ لكل واحدة، ولوحة تجمع الحالة والأهمية ودرجة السريّة وجهة الورود.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Other",
        "sectorAr": "أخرى",
        "img": "assets/portfolio/projects/esnad-followup-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/esnad-followup-dashboard.jpg",
                "capEn": "The daily transaction dashboard: the total and how it splits by confidentiality, origin, priority and completion status",
                "capAr": "لوحة بيانات المعاملات اليومية: العدد الإجمالي وتوزيعه على درجة السريّة والجهة والأهمية وحالة الإنجاز"
            },
            {
                "src": "assets/portfolio/projects/esnad-followup-log.jpg",
                "capEn": "The daily follow-up log: one row per transaction with origin, subject, priority, confidentiality, owner and dates",
                "capAr": "ملف المتابعة اليومي: صف لكل معاملة بالجهة والموضوع والأهمية ودرجة السريّة والمسؤول والتواريخ"
            },
            {
                "src": "assets/portfolio/projects/esnad-followup-menu.jpg",
                "capEn": "The system home page: the daily log, the dashboard, the follow-up card and settings",
                "capAr": "الصفحة الرئيسية للنظام: الملف اليومي واللوحة والتذكرة والإعدادات"
            },
            {
                "src": "assets/portfolio/projects/esnad-followup-ticket.jpg",
                "capEn": "A follow-up card for a single transaction: number, subject, priority, confidentiality, date and origin",
                "capAr": "تذكرة متابعة لمعاملة واحدة: الرقم والموضوع والأهمية ودرجة السريّة والتاريخ وجهة الورود"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "How many transactions there are and how they split by confidentiality, priority, completion status and origin, with a date index for quick reference.",
                "vAr": "عدد المعاملات وتوزيعها على درجة السريّة والأهمية وحالة الإنجاز وجهة الورود، مع فهرس بالتواريخ للرجوع السريع."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "A daily log with one row per transaction: number, subject, origin, priority, confidentiality, who follows it up, dates and notes.",
                "vAr": "سجل يومي لكل معاملة: الرقم والموضوع وجهة الورود والأهمية ودرجة السريّة والمسؤول عن المتابعة والتواريخ والملاحظات."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with a colour-coded follow-up log, a follow-up card page filled from the log, and a dashboard.",
                "vAr": "⁨Excel⁩: جدول متابعة بتنسيق شرطي بالألوان، وصفحة تذكرة متابعة تُملأ من السجل، ولوحة بيانات."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which transaction is late and needs escalation, who owns each one, and which confidential transactions need closer handling.",
                "vAr": "أي معاملة متأخرة تحتاج تصعيدًا، ومن المسؤول عن كل واحدة، وأي المعاملات السرية تحتاج متابعة خاصة."
            }
        ]
    },
    {
        "id": "yamam-sales-dashboard",
        "featured": false,
        "titleEn": "Sales dashboard for a coffee-shop chain",
        "titleAr": "لوحة مبيعات سلسلة مقاهٍ",
        "shortEn": "Fifty stores across Saudi Arabia, and one dashboard that brings revenue, expenses and profit together by region, alongside stock, expiry, maintenance requests and periodic visits.",
        "shortAr": "خمسون فرعًا في السعودية، ولوحة واحدة تجمع الإيراد والمصروف والربح وتوزّعه على المناطق، مع المخزون والصلاحية وطلبات الصيانة والزيارات الدورية.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/yamam-sales-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/yamam-sales-dashboard.jpg",
                "capEn": "The chain sales dashboard: profit, revenue, expenses and stores, with profit by region and by month",
                "capAr": "لوحة مبيعات السلسلة: الربح والإيراد والمصروف وعدد المتاجر، وتوزيع الربح على المناطق والشهور"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Profit, revenue, expenses and the number of stores, profit by region, the monthly average with the best and worst month, stock and expiry, maintenance requests, periodic-visit rates and payment systems.",
                "vAr": "الربح والإيراد والمصروف وعدد المتاجر، وتوزيع الربح على المناطق، والمتوسط الشهري وأعلى شهر وأقله، ومنتجات المخزون والصلاحية، وطلبات الصيانة، ونسب الزيارات الدورية، وأنظمة الدفع."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "Store, sales and expense records by month, the product list with quantities and expiry dates, maintenance requests, and visit and payment records.",
                "vAr": "سجل المتاجر والمبيعات والمصروفات شهريًا، وقائمة المنتجات وكمياتها وتواريخ صلاحيتها، وطلبات الصيانة، وسجلات الزيارات والمدفوعات."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with PivotTables, PivotCharts, KPI cards across the top and a year and month filter.",
                "vAr": "⁨Excel⁩: ⁨PivotTables⁩ و⁨PivotCharts⁩ ومؤشرات أعلى الصفحة، ومرشّح بالسنة والشهر."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which regions earn the most, which products to reorder before they run out or expire, and where maintenance requests keep coming back.",
                "vAr": "أي المناطق تحقق أعلى ربح، وما المنتجات التي تُطلب قبل نفادها أو انتهاء صلاحيتها، وأين تتكرر طلبات الصيانة."
            }
        ]
    },
    {
        "id": "food-import-decisions-dashboard",
        "featured": false,
        "titleEn": "Food import decisions dashboard",
        "titleAr": "لوحة قرارات استيراد المنتجات الغذائية",
        "shortEn": "A Looker Studio dashboard that reads twenty years of import decisions: the causes, the products, which body issued each decision, and the countries, with a world map shaded by volume.",
        "shortAr": "لوحة على ⁨Looker Studio⁩ تقرأ عشرين سنة من قرارات الاستيراد: الأسباب، والمنتجات، والجهة التي أصدرت القرار، والدول، مع خريطة عالمية بحجم القرارات.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "other",
        "sectorEn": "Other",
        "sectorAr": "أخرى",
        "img": "assets/portfolio/projects/food-import-decisions-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/food-import-decisions-dashboard.jpg",
                "capEn": "The import decisions dashboard: causes, products, the issuing body, decisions by year and the country map",
                "capAr": "لوحة قرارات الاستيراد: الأسباب والمنتجات والجهة المصدرة والقرارات بحسب السنة وخريطة الدول"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The total decisions with how many were bans and how many were lifted, the split by cause and by product, the share each issuing body holds, decisions by year, and a world map shaded by volume.",
                "vAr": "عدد القرارات الكلية والمقيَّدة والمرفوعة، وتوزيع الأسباب والمنتجات، ونسبة القرارات لكل جهة، وعدد القرارات بحسب السنة، وخريطة الدول بحجم القرارات."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The import decision record: country, region, year, month, status, cause, product and the body that issued the decision.",
                "vAr": "سجل قرارات الاستيراد: الدولة والمنطقة والسنة والشهر والحالة والسبب والمنتج والجهة التي أصدرت القرار."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio with country, year, month, status and product filters, summary tables and a map.",
                "vAr": "⁨Looker Studio⁩ مع مرشّحات الدولة والسنة والشهر والحالة والمنتجات، وجداول ملخّص وخريطة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which causes and products keep recurring, which countries need following up, and how the volume of decisions moved year by year.",
                "vAr": "أي الأسباب والمنتجات تتكرر في القرارات، وأي الدول تحتاج متابعة، وكيف تغيّر حجم القرارات سنة بعد سنة."
            }
        ]
    },
    {
        "id": "financial-sales-report-powerbi",
        "featured": false,
        "titleEn": "Financial and sales report in Power BI",
        "titleAr": "تقرير مالي ومبيعات على ⁨Power BI⁩",
        "shortEn": "A financial report in Power BI that brings sales, cost and profit onto one screen, alongside products, segments, discounts and how the month moved.",
        "shortAr": "تقرير مالي على ⁨Power BI⁩ يجمع المبيعات والتكلفة والربح في شاشة واحدة، مع المنتجات والقطاعات والخصومات وحركة الشهر.",
        "tool": "powerbi",
        "toolEn": "Power BI",
        "toolAr": "Power BI",
        "sector": "finance",
        "sectorEn": "Finance",
        "sectorAr": "المالية",
        "img": "assets/portfolio/projects/powerbi-financial-sales-report.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/powerbi-financial-sales-report.jpg",
                "capEn": "The financial and sales report: units, sales, cost and profit, discounts, sales by product and segment, and the monthly movement",
                "capAr": "تقرير مالي ومبيعات: الوحدات والمبيعات والتكلفة والربح، والخصومات، والمبيعات بحسب المنتج والقطاع، والحركة الشهرية"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Units sold, sales, cost, profit and gross sales, units by product and by segment, discounts across three bands, sales by product and by segment, a map, and monthly sales, cost and profit.",
                "vAr": "الوحدات المبيعة والمبيعات والتكلفة والربح وإجمالي المبيعات، والوحدات بحسب المنتج والقطاع، والخصومات على ثلاث درجات، والمبيعات بحسب المنتج والقطاع، والخريطة، والمبيعات والتكلفة والربح شهريًا."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The sales record: product, segment, country, month, units, sale price, cost and discount.",
                "vAr": "سجل المبيعات: المنتج والقطاع والبلد والشهر والوحدات وسعر البيع والتكلفة والخصم."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Power BI with year and country filters, KPI cards across the top, bars, lines and a map.",
                "vAr": "⁨Power BI⁩ مع مرشّحات السنة والبلد، ومؤشرات أعلى الصفحة، ورسوم أعمدة وخطوط وخريطة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which products and segments sell the most, where the discounts pile up, and which month profit rises or slips.",
                "vAr": "أي المنتجات والقطاعات تحقق أعلى مبيعات، وأين تتكدّس الخصومات، وأي شهر يرتفع فيه الربح أو يتراجع."
            }
        ]
    },
    {
        "id": "laundry-sales-report",
        "featured": false,
        "titleEn": "Sales report for a laundry service",
        "titleAr": "تقرير مبيعات خدمة غسيل",
        "shortEn": "A Looker Studio report that reads a laundry service's sales: requests, revenue and quantity for each service, and how requests fall across days, months and years.",
        "shortAr": "تقرير على ⁨Looker Studio⁩ يقرأ مبيعات خدمة غسيل: الطلبات والإيراد والكمية لكل خدمة، وتوزيع الطلبات على الأيام والشهور والسنوات.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/laundry-sales-report.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/laundry-sales-report.jpg",
                "capEn": "The laundry sales report: the service table with quantity and revenue, requests by day, month and year, and the revenue trend",
                "capAr": "تقرير مبيعات خدمة غسيل: جدول الخدمات والكمية والإيراد، والطلبات بحسب اليوم والشهر والسنة، واتجاه الإيراد"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Revenue, quantity, the number of requests, services and items, a table with each service quantity, revenue and average, requests by weekday, quarter, year and month, and the revenue trend since 2020.",
                "vAr": "الإيراد والكمية وعدد الطلبات وعدد الخدمات والأصناف، وجدول لكل خدمة بكميتها وإيرادها ومتوسطها، والطلبات بحسب يوم الأسبوع والربع والسنة والشهر، واتجاه الإيراد من 2020."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The request record: service, item, quantity, revenue and date.",
                "vAr": "سجل الطلبات: الخدمة والصنف والكمية والإيراد والتاريخ."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio with day, month, year, service and date-range filters, plus tables, bars and lines.",
                "vAr": "⁨Looker Studio⁩ مع مرشّحات اليوم والشهر والسنة والخدمة والفترة، وجداول وأعمدة وخطوط."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which services carry the most revenue, which days and months concentrate the requests, and how revenue moves year after year.",
                "vAr": "أي الخدمات تحمل الإيراد الأكبر، وأي الأيام والشهور تتركّز فيها الطلبات، وكيف يتغيّر الإيراد سنة بعد سنة."
            }
        ]
    },
    {
        "id": "maintenance-orders-dashboard",
        "featured": false,
        "titleEn": "Maintenance orders dashboard",
        "titleAr": "لوحة متابعة أوامر الصيانة",
        "shortEn": "A Looker Studio dashboard for maintenance orders: the orders in play, the technician responsible, the maintenance type and zone, completion percentage, and actual time against the expected time.",
        "shortAr": "لوحة على ⁨Looker Studio⁩ لمتابعة أوامر الصيانة: الأوامر المفتوحة والفني المسؤول ونوع الصيانة والموقع، ونسبة الإنجاز، والزمن الفعلي مقابل الزمن المتوقع.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "other",
        "sectorEn": "Operations",
        "sectorAr": "العمليات",
        "img": "assets/portfolio/projects/maintenance-orders-overview.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/maintenance-orders-overview.jpg",
                "capEn": "The overview: orders, technicians, maintenance types and visits, the actual and expected time indicators, orders per technician and per zone, and the April lines",
                "capAr": "نظرة عامة: عدد الأوامر والفنيين وأنواع الصيانة والزيارات، ومؤشرات الزمن الفعلي والمتوقع، والأوامر لكل فني ومنطقة، وخطوط أبريل"
            },
            {
                "src": "assets/portfolio/projects/maintenance-orders-table.jpg",
                "capEn": "The orders table: receiving employee, responsible technician, report date, location, maintenance type, item, visits, completion percentage, time status and report status",
                "capAr": "جدول الأوامر: الموظف المستلم والفني المسؤول وتاريخ البلاغ والموقع ونوع الصيانة والبند وعدد الزيارات ونسبة الإنجاز وحالة الوقت وحالة البلاغ"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of orders, technicians, maintenance types and visits, four time indicators (readiness and execution, actual and expected), orders per technician, the split by maintenance type and by status, orders per zone, three lines comparing actual with expected from April 1 to 8, and two ranked tables with each item’s completion percentage.",
                "vAr": "عدد الأوامر والفنيين وأنواع الصيانة والزيارات، وأربعة مؤشرات للزمن (الجاهزية والتنفيذ، الفعلي والمتوقع)، والأوامر لكل فني، وتوزيعها على نوع الصيانة والحالة، والأوامر في كل منطقة، وثلاثة خطوط تقارن الفعلي بالمتوقع من 1 إلى 8 أبريل، وجدولان بترتيب الأصناف ونسبة إنجازها."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The maintenance order record: receiving employee, responsible technician, report date, location, maintenance type, item, number of visits, completion percentage, time status and report status.",
                "vAr": "سجل أوامر الصيانة: الموظف المستلم والفني المسؤول وتاريخ البلاغ والموقع ونوع الصيانة والبند وعدد الزيارات ونسبة الإنجاز وحالة الوقت وحالة البلاغ."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio with four tabs (overview, pending orders, search orders, cleaning plan), filters for zone, maintenance type, report date and date range, and search by report number or technician name.",
                "vAr": "⁨Looker Studio⁩ بأربعة تبويبات (نظرة عامة، الأوامر المعلّقة، البحث في الأوامر، خطة التنظيف)، مع مرشّحات المنطقة ونوع الصيانة وتاريخ البلاغ والفترة، وبحث برقم البلاغ واسم الفني."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which technicians and zones the orders pile up on, which maintenance types consume the time, and where execution runs past the expected time.",
                "vAr": "أي الفنيين والمناطق تتراكم عندها الأوامر، وأي أنواع الصيانة تستهلك الوقت، وأين يتأخر التنفيذ عن الزمن المتوقع."
            }
        ]
    },
    {
        "id": "excel-shipments-dashboard",
        "featured": false,
        "titleEn": "Shipments and sales dashboard in Excel",
        "titleAr": "لوحة شحنات ومبيعات على ⁨Excel⁩",
        "shortEn": "An Excel dashboard for a shipping company: this month against last in sales, cash on delivery and shipments, with client records and their cost, the payment and status split, and the shipment cost day by day.",
        "shortAr": "لوحة على ⁨Excel⁩ لشركة شحن: الشهر الحالي مقابل السابق في المبيعات والدفع عند الاستلام والشحنات، مع سجلات العملاء وتكاليفهم، وتوزيع الدفع والحالة، وتكلفة الشحنة يومًا بيوم.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/excel-shipments-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-shipments-dashboard.jpg",
                "capEn": "The shipments and sales dashboard: this month against last, the indicators, client records and their cost, the payment and status split, and shipment cost day by day",
                "capAr": "لوحة الشحنات والمبيعات: الشهر الحالي مقابل السابق، والمؤشرات، وسجلات العملاء وتكاليفهم، وتوزيع الدفع والحالة، وتكلفة الشحنة يومًا بيوم"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Sales, cash on delivery and shipments this month against last, the number of shipments, sales and total sales cost, new and unique clients, client records and their cost, the share of cash on delivery against prepaid, delivered against cancelled, and the shipment cost day by day with its trend line from June 18 to July 7.",
                "vAr": "المبيعات والدفع عند الاستلام والشحنات في الشهر الحالي مقابل الشهر السابق، وعدد الشحنات والمبيعات وإجمالي تكلفة المبيعات، والعملاء الجدد والعملاء الفريدون، وسجلات العملاء وتكاليفهم، ونسبة الدفع عند الاستلام إلى المدفوع مقدمًا، ونسبة المسلَّم إلى الملغي، وتكلفة الشحنة يومًا بيوم مع خط الاتجاه من 18 يونيو إلى 7 يوليو."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The shipment record: date, client, status, payment method, cost and shipped quantity.",
                "vAr": "سجل الشحنات: التاريخ والعميل والحالة وطريقة الدفع والتكلفة والكمية المشحونة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with year, quarter, month, status, payment and client filters, KPI cards, bars, donuts and a line with a trend line.",
                "vAr": "⁨Excel⁩ مع مرشّحات السنة والربع والشهر والحالة وطريقة الدفع والعميل، وبطاقات مؤشرات، وأعمدة ودونات وخط مع خط اتجاه."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which clients carry the most cost and the most sales, where shipments fall month after month, whether cash on delivery dominates, and what a shipment costs day by day.",
                "vAr": "أي العملاء يحملون أعلى تكلفة وأعلى مبيعات، وأين تتراجع الشحنات شهرًا بعد شهر، وهل يغلب الدفع عند الاستلام، وكم تكلّف الشحنة يومًا بيوم."
            }
        ]
    },
    {
        "id": "excel-monthly-sales-dashboard",
        "featured": false,
        "titleEn": "Monthly sales dashboard in Excel",
        "titleAr": "لوحة مبيعات شهرية على ⁨Excel⁩",
        "shortEn": "An Excel dashboard that reads a store's sales month by month: sales, quantities, visits and average basket, this year against last, with growth at every level.",
        "shortAr": "لوحة على ⁨Excel⁩ تقرأ مبيعات متجر شهرًا بشهر: المبيعات والكميات والزيارات ومتوسط السلة، هذا العام مقابل العام الماضي، مع النمو على كل مستوى.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/excel-monthly-sales-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-monthly-sales-dashboard.jpg",
                "capEn": "The dashboard: sales, quantities, visits and average basket month by month, the growth comparison, and the summary rail for this year against last",
                "capAr": "اللوحة: المبيعات والكميات والزيارات ومتوسط السلة شهريًا، ومقارنة النمو، وشريط الملخص لهذا العام مقابل العام الماضي"
            },
            {
                "src": "assets/portfolio/projects/excel-monthly-sales-cards.jpg",
                "capEn": "The cards sheet: total sales, quantities, visits and average basket, each with this year, last year and the growth percentage",
                "capAr": "ورقة البطاقات: إجمالي المبيعات والكميات والزيارات ومتوسط السلة، ولكل منها هذا العام والعام الماضي ونسبة النمو"
            },
            {
                "src": "assets/portfolio/projects/excel-monthly-sales-months.jpg",
                "capEn": "A monthly table: sales, quantities, visits and average basket for every month from January 2022 to December 2023",
                "capAr": "جدول شهري: المبيعات والكميات والزيارات ومتوسط السلة لكل شهر من يناير 2022 إلى ديسمبر 2023"
            },
            {
                "src": "assets/portfolio/projects/excel-monthly-sales-compare.jpg",
                "capEn": "The comparison table: the same month this year and last, with the difference and its percentage",
                "capAr": "جدول المقارنة: الشهر نفسه في هذا العام والعام الماضي، والفرق ونسبته"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Sales month by month with a growth line, the month-by-month growth comparison, quantities, visits and average basket per month, and a summary rail with total sales, quantities, visits and average basket for this year against last, each with its growth.",
                "vAr": "المبيعات شهريًا مع خط النمو، ومقارنة النمو شهرًا بشهر، والكميات والزيارات ومتوسط السلة شهريًا، وشريط ملخص بإجمالي المبيعات والكميات والزيارات ومتوسط السلة لهذا العام مقابل العام الماضي مع نسبة النمو."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The monthly sales record: month, sales, quantities, visits and average basket, from January 2022 to December 2023.",
                "vAr": "سجل المبيعات الشهري: الشهر والمبيعات والكميات والزيارات ومتوسط السلة، من يناير 2022 إلى ديسمبر 2023."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with bars and growth lines, a cards sheet, and two monthly tables comparing this year with last, with the difference and its percentage.",
                "vAr": "⁨Excel⁩ مع أعمدة وخطوط نمو، وورقة بطاقات، وجدولين شهريين يقارنان هذا العام بالعام الماضي مع فرق ونسبة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which months carry the growth and which slip, whether the rise in sales comes from quantities or from the average basket, and where the gap between this year and last widens.",
                "vAr": "أي الشهور تحمل النمو وأيها تتراجع، وهل جاءت الزيادة في المبيعات من الكميات أم من متوسط السلة، وأين تتسع الفجوة بين هذا العام والعام الماضي."
            }
        ]
    },
    {
        "id": "excel-ovr-dashboard",
        "featured": false,
        "titleEn": "Occurrence variance reports dashboard in Excel",
        "titleAr": "لوحة تقارير الحوادث والانحرافات على ⁨Excel⁩",
        "shortEn": "An Excel dashboard with Power Pivot for Al-Noor Medical Complex that reads occurrence variance reports: how many there are, the harm type, the risk status, the departments reporting, each report's status and category, and the target against what was achieved.",
        "shortAr": "لوحة على ⁨Excel⁩ مع ⁨Power Pivot⁩ لمجمع النور الطبي تقرأ تقارير الحوادث والانحرافات: عددها ونوع الضرر وحالة الخطر والأقسام المبلّغة، وحالة كل تقرير وتصنيفه، والمستهدف مقابل المتحقق.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Quality and safety",
        "sectorAr": "الجودة والسلامة",
        "img": "assets/portfolio/projects/excel-ovr-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-ovr-dashboard.jpg",
                "capEn": "The main dashboard: the remaining target for 2023-2025 against what was achieved, the average risk rating per sub-section, the count by risk grade month by month, the reports by reporting job, and the number of achieved reports across the months",
                "capAr": "اللوحة الرئيسية: المستهدف المتبقي للسنوات 2023-2025 مقابل المتحقق، ومتوسط تقييم الخطر لكل قسم فرعي، والعدد حسب درجة الخطورة شهرًا بشهر، والتقارير بحسب الوظيفة المُبلِّغة، وعدد التقارير المتحققة على الشهور"
            },
            {
                "src": "assets/portfolio/projects/excel-ovr-overview.jpg",
                "capEn": "The overview: total reports (1017), reporting departments (44), jobs (7) and incident locations (473), the reports by reporting job, by harm type, by risk status, the top five reporting departments, and the count by date",
                "capAr": "نظرة عامة: إجمالي التقارير (1017) والأقسام المُبلِّغة (44) والوظائف (7) ومواقع الحوادث (473)، والتقارير بحسب الوظيفة المُبلِّغة، وبحسب نوع الضرر، وبحسب درجة الخطورة، وأعلى خمسة أقسام، والعدد على التواريخ"
            },
            {
                "src": "assets/portfolio/projects/excel-ovr-breakdown.jpg",
                "capEn": "The breakdown: each report’s status (closed, final reply, new, received, rejected, under process), the reports by category, sub-category and detail, the medication error categories, and the count by month",
                "capAr": "التفصيل: حالة كل تقرير (مغلق، رد نهائي، جديد، مستلم، مرفوض، تحت الإجراء)، والتقارير بحسب التصنيف والتصنيف الفرعي والتفاصيل، وفئات أخطاء الأدوية، والعدد شهريًا"
            },
            {
                "src": "assets/portfolio/projects/excel-ovr-workbook-incidents.jpg",
                "capEn": "The workbook: the incident log, one row per incident with the reporting department, job, incident type, status and dates",
                "capAr": "ملف العمل: سجل الحوادث، صف لكل حادثة مع القسم المُبلِّغ والوظيفة ونوع الحادثة وحالتها وتواريخها"
            },
            {
                "src": "assets/portfolio/projects/excel-ovr-workbook-classification.jpg",
                "capEn": "The workbook: the incident classification, with the level of harm, risk grade and sub-category for each incident",
                "capAr": "ملف العمل: تصنيف الحوادث، مستوى الضرر ودرجة الخطورة والتصنيف الفرعي لكل حادثة"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of reports, reporting departments, reporting jobs and incident locations; reports by reporting job, by harm type, by risk status and by near-miss category; the top five departments; the daily count across the year; each report status, category, sub-category and detail; medication-error categories; the rest-year target for 2023-2025 against what was achieved; the risk-rating distribution and the average rating by sub-section; the rating by month and the monthly achievement.",
                "vAr": "عدد التقارير والأقسام المبلّغة والوظائف المبلّغة ومواقع الحوادث، والتقارير بحسب الوظيفة المبلّغة، وبنوع الضرر وحالة الخطر وفئات الاقتراب من الخطأ، وأعلى خمسة أقسام، والعدد اليومي على مدار السنة، وحالة كل تقرير وتصنيفه وتصنيفه الفرعي وتفاصيله، وأخطاء الأدوية، والمستهدف المتبقي للسنوات 2023-2025 مقابل المتحقق، وتوزيع تقييم الخطر ومتوسطه لكل قسم فرعي، والتقييم شهريًا، والمتحقق شهريًا."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The report record: department, reporting job, incident location, month, report status, closing date, harm type, harm level, risk status, incident category, sub-category, detail and rating.",
                "vAr": "سجل التقارير: القسم والوظيفة المبلّغة وموقع الحادث والشهر وحالة التقرير وتاريخ الإغلاق ونوع الضرر ومستوى الضرر وحالة الخطر وتصنيف الحادث وتصنيفه الفرعي وتفاصيله والتقييم."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with Power Pivot and pivot tables, filters for year, quarter, month, risk status, reporting job and department, and a stacked bar, a treemap, a line and a stacked area.",
                "vAr": "⁨Excel⁩ مع ⁨Power Pivot⁩ وجداول محورية، ومرشّحات السنة والربع والشهر وحالة الخطر والوظيفة المبلّغة والقسم، وشريط مقسّم ونسبة مساحية وخط ومنطقة مكدّسة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which departments and jobs carry the most reports, where high and extreme risk concentrate, which harm types and medication errors repeat, and whether the monthly target is met or falls behind.",
                "vAr": "أي الأقسام والوظائف تحمل العدد الأكبر من التقارير، وأين يتركّز الخطر العالي والمتطرف، وأي أنواع الضرر وأخطاء الأدوية تتكرر، وهل يتحقق المستهدف الشهري أم يتأخر."
            }
        ]
    },
    {
        "id": "excel-curriculum-dashboard",
        "featured": false,
        "titleEn": "Primary-stage curriculum guides dashboard in Excel",
        "titleAr": "لوحة أدلة التركيز للمرحلة الابتدائية على ⁨Excel⁩",
        "shortEn": "An Excel dashboard that reads a primary-stage curriculum model: how many courses, units, lessons, class hours and objectives, and how they fall across grades, semesters and subjects.",
        "shortAr": "لوحة على ⁨Excel⁩ تقرأ نموذج أدلة التركيز للمرحلة الابتدائية: عدد المقررات والوحدات والدروس والحصص والأهداف، وتوزيعها على الصفوف والفصول الدراسية والمواد.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Education",
        "sectorAr": "التعليم",
        "img": "assets/portfolio/projects/excel-curriculum-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-curriculum-dashboard.jpg",
                "capEn": "The curriculum dashboard: courses, units, lessons, class hours and objectives, the totals by grade, semester and course, and the split of class hours across subjects",
                "capAr": "لوحة أدلة التركيز: عدد المقررات والوحدات والدروس والحصص والأهداف، والعدد بحسب الصف والفصل الدراسي والمقرر، وتوزيع الحصص على المواد"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of courses, units, lessons, class hours and objectives; totals by grade from first to sixth, by semester and by course; the split of class hours across subjects; the share of each semester; and class hours by grade and by semester.",
                "vAr": "عدد المقررات والوحدات والدروس والحصص والأهداف، والعدد الإجمالي بحسب الصف من الأول إلى السادس، وبحسب الفصل الدراسي، والعدد بحسب المقرر، وتوزيع الحصص على المواد، ونصيب كل فصل دراسي، وتوزيع الحصص بحسب الصف والفصل الدراسي."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The curriculum model: course, unit, lesson, objective, number of class hours, grade, semester and subject.",
                "vAr": "نموذج أدلة التركيز: المقرر والوحدة والدرس والهدف وعدد الحصص والصف والفصل الدراسي والمادة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with grade, semester, class-plan and course filters, plus bars, donuts and stacked areas.",
                "vAr": "⁨Excel⁩ مع مرشّحات الصف والفصل الدراسي وخطة الحصص والمقرر، وأعمدة ودونات ومساحات مكدّسة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which grades and subjects carry the heaviest load of class hours, how the objectives sit across courses, and whether the three semesters balance out in hours.",
                "vAr": "أي الصفوف والمواد تحمل العبء الأكبر من الحصص، وكيف تتوزع الأهداف على المقررات، وهل الفصول الدراسية الثلاثة متوازنة في الحصص."
            }
        ]
    },
    {
        "id": "excel-feasibility-dashboard",
        "featured": false,
        "titleEn": "Financial feasibility dashboard for a mobile app in Excel",
        "titleAr": "لوحة جدوى مالية لتطبيق جوال على ⁨Excel⁩",
        "shortEn": "An Excel dashboard that reads the feasibility of a mobile app venture: fixed capital, costs and salaries, the revenue expected over the first three years, the payback period and the return on investment.",
        "shortAr": "لوحة على ⁨Excel⁩ تقرأ جدوى مشروع تطبيق جوال: رأس المال الثابت والتكاليف والرواتب، والإيراد المتوقع للسنوات الثلاث الأولى، وفترة الاسترداد والعائد على الاستثمار.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "finance",
        "sectorEn": "Finance",
        "sectorAr": "المالية",
        "img": "assets/portfolio/projects/excel-feasibility-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-feasibility-dashboard.jpg",
                "capEn": "The feasibility dashboard: capital, costs, salaries and the team plan, the revenue expected over three years, the payback and return, the cost breakdown and the marketing spend",
                "capAr": "لوحة الجدوى: رأس المال والتكاليف والرواتب وخطة الفريق، والإيراد المتوقع للسنوات الثلاث، وفترة الاسترداد والعائد، وتوزيع التكلفة والتسويق"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Fixed capital and total costs, monthly and annual salaries, the team plan by role, technology and telecom costs by service, the revenue and volume expected over three years, annual and cumulative operating cost, the average invested capital, the payback period, the return on investment, the cost breakdown and the marketing spend per platform.",
                "vAr": "رأس المال الثابت وإجمالي التكاليف، والرواتب الشهرية والسنوية، وخطة الفريق لكل دور، وتكاليف التقنية والاتصالات بحسب الخدمة، والإيراد والعدد المتوقع للسنوات الثلاث، والتكاليف التشغيلية السنوية والتراكمية، ومتوسط رأس المال المستثمر، وفترة الاسترداد، والعائد على الاستثمار، وتوزيع التكلفة، والإنفاق على التسويق لكل منصة."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The setup and running lines: assets, salaries, subscriptions, insurance, training and marketing, with the expected users and subscription price for each year.",
                "vAr": "بنود التأسيس والتشغيل: الأصول والرواتب والاشتراكات والتأمين والتدريب والتسويق، وعدد المستخدمين المتوقع وسعر الاشتراك لكل سنة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with KPI cards, bars and donuts, a team plan with percentages, and a written scenario setting out the assumptions.",
                "vAr": "⁨Excel⁩ مع بطاقات مؤشرات وأعمدة ودونات، وخطة فريق بنسب، وسيناريو مكتوب يشرح افتراضات المشروع."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "How much capital the venture needs before its first revenue, when that comes back, which cost lines weigh the most, and which platforms take the largest share of the marketing spend.",
                "vAr": "كم يحتاج المشروع من رأس مال قبل أول إيراد، ومتى يُسترد، وأي بنود التكلفة الأثقل، وأي المنصات تأخذ أكبر نصيب من التسويق."
            }
        ]
    },
    {
        "id": "looker-virtual-consultations",
        "featured": false,
        "titleEn": "Virtual specialist consultations dashboard in Looker Studio",
        "titleAr": "لوحة استشارات تخصصية افتراضية على ⁨Looker Studio⁩",
        "shortEn": "A Looker Studio dashboard for a virtual specialist-consultation service at a health cluster: consultants, doctors served, centres and hours granted, the case mix by diagnosis and specialty, cases by nationality, age group and gender, and the centres and sectors with the most demand.",
        "shortAr": "لوحة على ⁨Looker Studio⁩ لخدمة استشارات تخصصية افتراضية في تجمع صحي: عدد الاستشاريين والأطباء والمراكز والساعات الممنوحة، وتصنيف الحالات بالتشخيص والتخصص، وتوزيعها على الجنسية والفئة العمرية والجنس، وأكثر المراكز والقطاعات طلبًا.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "other",
        "sectorEn": "Health",
        "sectorAr": "الصحة",
        "img": "assets/portfolio/projects/looker-virtual-consultations.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/looker-virtual-consultations.jpg",
                "capEn": "The dashboard: consultants, doctors, centres and hours granted, the case mix by diagnosis and specialty, cases by nationality, age and gender and type of intervention, and the centres and sectors with the most demand",
                "capAr": "اللوحة: عدد الاستشاريين والأطباء والمراكز والساعات الممنوحة، وتصنيف الحالات بالتشخيص والتخصص، والحالات بحسب الجنسية والعمر والجنس ونوع التدخل، وأكثر المراكز والقطاعات طلبًا"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Consultants, doctors served, centres served and hours granted, the case mix by main diagnosis, sub-diagnosis and specialty, cases by nationality, age group and gender, cases by type of intervention, the centres and sectors with the most demand, and the daily case count.",
                "vAr": "عدد الاستشاريين والأطباء المستفيدين والمراكز المستفيدة والساعات الممنوحة، وتصنيف الحالات بحسب التشخيص العام والفرعي والتخصص، وعدد الحالات بحسب الجنسية والفئة العمرية والجنس، والحالات بحسب نوع التدخل، وأكثر المراكز والقطاعات طلبًا، والعدد اليومي للحالات."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The case record: date, centre, sector, diagnosis, specialty, age, nationality, type of intervention and consultation hours.",
                "vAr": "سجل الحالات: التاريخ والمركز والقطاع والتشخيص والتخصص والعمر والجنسية ونوع التدخل وساعات الاستشارة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio with donuts, bars and a daily line, and the case mix at three levels: main diagnosis, sub-diagnosis and specialty.",
                "vAr": "⁨Looker Studio⁩ مع دونات وأعمدة وخط يومي، وتصنيف على ثلاثة مستويات: التشخيص العام والفرعي والتخصص."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which specialties and diagnoses take the largest share of cases, which centres and sectors ask the most, and whether demand balances across the days.",
                "vAr": "أي التخصصات والتشخيصات تستهلك أكبر عدد من الحالات، وأي المراكز والقطاعات تطلب أكثر، وهل يتوازن الطلب على الأيام."
            }
        ]
    },
    {
        "id": "excel-msq-sales-performance",
        "featured": false,
        "titleEn": "Sales performance report in Excel",
        "titleAr": "تقرير قياس أداء المبيعات على ⁨Excel⁩",
        "shortEn": "An Excel report that measures sales performance: total sales, profit and project count, the top companies and cities, project status, and collected against outstanding, in both a light and a dark theme.",
        "shortAr": "تقرير على ⁨Excel⁩ لقياس أداء المبيعات: إجمالي المبيعات والأرباح وعدد المشاريع، وأعلى الشركات والمدن، وحالة المشاريع، والتحصيل مقابل المتأخر، بنسختين من التصميم، فاتحة وداكنة.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/excel-msq-sales-dark.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-msq-sales-dark.jpg",
                "capEn": "The dark version: total sales, profit and project count, the top companies and cities, the participation status, with the quarter and month filter panel",
                "capAr": "النسخة الداكنة: إجمالي المبيعات والأرباح وعدد المشاريع، وأعلى الشركات والمدن، وحالة المشاركات، مع لوحة المرشّحات للربع والشهر"
            },
            {
                "src": "assets/portfolio/projects/excel-msq-sales-light.jpg",
                "capEn": "The light version: the same dashboard with the same data and the same filters",
                "capAr": "النسخة الفاتحة: اللوحة نفسها بالبيانات ذاتها والمرشّحات ذاتها"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Total sales, total and average profit and the number of projects, the lowest, average and highest month, the top five companies, projects by status, sales and project count by the company that submitted each project, sales by city, customers and loyal customers, collected against outstanding, projects by service type, and a radar of projects by city.",
                "vAr": "إجمالي المبيعات وإجمالي الأرباح ومتوسطها وعدد المشاريع، وأقل مبيعات شهرية ومتوسطها وأعلاها، وأعلى خمس شركات، والمشاريع بحسب الحالة، والمبيعات وعدد المشاريع بحسب الجهة، والمبيعات بحسب المدينة، وعدد العملاء والعملاء الدائمين، والتحصيل مقابل المتأخر، والمشاريع بحسب نوع الخدمة، ورادار المشاريع بحسب المدينة."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The project record: client, city, service, value, date, status and the amount collected.",
                "vAr": "سجل المشاريع: العميل والمدينة والخدمة والقيمة والتاريخ والحالة والمبلغ المحصّل."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with a quarter and month filter panel from 2024 to 2026, KPI cards, lines, bars, a radar and donuts, in a light and a dark theme.",
                "vAr": "⁨Excel⁩ مع لوحة مرشّحات للربع والشهر من 2024 إلى 2026، وبطاقات مؤشرات وخطوط وأعمدة ورادار ودونات، بنسختين فاتحة وداكنة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which companies and cities carry the most sales, where undelivered projects pile up, how much stays uncollected, and which services sell the most.",
                "vAr": "أي الشركات والمدن تحمل أكبر مبيعات، وأين تتكدس المشاريع غير المسلّمة، وكم يبقى غير محصّل، وأي الخدمات تبيع أكثر."
            }
        ]
    },
    {
        "id": "excel-ncmc-complaints",
        "featured": false,
        "titleEn": "Customer service complaints report in Excel",
        "titleAr": "تقرير شكاوى خدمة العملاء على ⁨Excel⁩",
        "shortEn": "An Excel report for customer service complaints: total tickets and cost per region, complaint and satisfaction ratios, resolution days, and the top ten complaint categories.",
        "shortAr": "تقرير على ⁨Excel⁩ لشكاوى خدمة العملاء: إجمالي الشكاوى والتكاليف لكل منطقة، ونسبة الشكاوى وأيام الحل ونسبة الرضا، وأكثر عشر فئات للشكاوى.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Customer service",
        "sectorAr": "خدمة العملاء",
        "img": "assets/portfolio/projects/excel-ncmc-complaints.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-ncmc-complaints.jpg",
                "capEn": "The dashboard: total costs and tickets, the region table with ticket counts, satisfaction, complaints ratio, repair cost and average, the year, month and region filters, the top ten complaint categories, and the bottom ten area and branch managers",
                "capAr": "اللوحة: إجمالي التكاليف والتذاكر، وجدول المناطق بعدد التذاكر ونسبة الرضا ونسبة الشكاوى وتكلفة الإصلاح والمتوسط، ومرشّح السنة والشهر والمنطقة، وأعلى عشر فئات للشكاوى، وأدنى عشر مديري مناطق ومديري فروع"
            },
            {
                "src": "assets/portfolio/projects/excel-ncmc-tickets.jpg",
                "capEn": "The ticket log: one row per complaint with the category, sub-category, fault detail, region, city, make, model, year and the owner at each level",
                "capAr": "سجل التذاكر: صف لكل شكوى مع التصنيف والفئة الفرعية وتفاصيل العطل والمنطقة والمدينة والماركة والموديل والسنة والمسؤول عن كل مستوى"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Total tickets and costs, and for each region the ticket count, resolution days, satisfaction ratio, complaints ratio, repair cost and its average, plus the top ten complaint categories and a month and year filter.",
                "vAr": "إجمالي الشكاوى والتكاليف، ولكل منطقة عدد الشكاوى وأيام الحل ونسبة الرضا ونسبة الشكاوى وتكلفة الإصلاح ومتوسطها، وأكثر عشر فئات للشكاوى، ومرشّح للشهر والسنة."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The ticket record: region, branch, category, sub-category, creation and closing dates, ticket status and repair cost.",
                "vAr": "سجل الشكاوى: المنطقة والفرع والفئة والتصنيف الفرعي وتاريخ الإنشاء والإغلاق وحالة التذكرة وتكلفة الإصلاح."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with a table per region, bars for the categories, and a month and year filter.",
                "vAr": "⁨Excel⁩ مع جدول لكل منطقة، وأعمدة للفئات، ومرشّح للشهر والسنة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which regions carry the most tickets and the highest repair cost, which categories repeat, and where resolution takes longest.",
                "vAr": "أي المناطق تحمل أكبر عدد من الشكاوى وأعلى تكلفة إصلاح، وأي الفئات تتكرر أكثر، وأين يطول الحل."
            }
        ]
    },
    {
        "id": "excel-eserve-sales-performance",
        "featured": false,
        "titleEn": "Sales performance dashboard in Excel",
        "titleAr": "لوحة أداء مبيعات على ⁨Excel⁩",
        "shortEn": "An Excel dashboard for service sales: total sales, profit, commission and the number of services, the best and worst month, requests and profit by source and by service type, and the average completion days.",
        "shortAr": "لوحة على ⁨Excel⁩ لأداء مبيعات خدمات: إجمالي المبيعات والأرباح والعمولة وعدد الخدمات، وأفضل شهر وأقل شهر، والطلبات والأرباح بحسب المصدر ونوع الخدمة، ومتوسط أيام الإنجاز.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "sales",
        "sectorEn": "Sales",
        "sectorAr": "المبيعات",
        "img": "assets/portfolio/projects/excel-eserve-sales-performance.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-eserve-sales-performance.jpg",
                "capEn": "The dashboard: total sales, profit, commission and services, the best and worst month, requests and profit by source and service type, and the average completion days",
                "capAr": "اللوحة: إجمالي المبيعات والأرباح والعمولة وعدد الخدمات، وأفضل شهر وأقل شهر، والطلبات والأرباح بحسب المصدر ونوع الخدمة، ومتوسط أيام الإنجاز"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Total sales, profit and its share of sales, commission and its share, the number of services, the best and worst month and the monthly average, requests and profit by source, requests and profit by service type, and the average completion days for each service.",
                "vAr": "إجمالي المبيعات والأرباح ونسبتها من المبيعات والعمولة ونسبتها، وعدد الخدمات، وأفضل شهر وأقل شهر والمتوسط الشهري، والطلبات والأرباح بحسب المصدر، والطلبات والأرباح بحسب نوع الخدمة، ومتوسط أيام الإنجاز لكل خدمة."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The request record: date, source, service type, value, commission and completion days.",
                "vAr": "سجل الطلبات: التاريخ والمصدر ونوع الخدمة والقيمة والعمولة وأيام الإنجاز."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with a monthly line, a radar, bars and an area chart, and filters for month and source.",
                "vAr": "⁨Excel⁩ مع خط شهري ورادار وأعمدة ومخطط مساحي، ومرشّحات للشهر والمصدر."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which sources and service types bring the most profit, how much of the sales the commission takes, and which service takes longest to deliver.",
                "vAr": "أي المصادر وأنواع الخدمات تحقق أعلى ربح، وكم تبقى العمولة من المبيعات، وأي خدمة تستغرق أطول وقت في الإنجاز."
            }
        ]
    },
    {
        "id": "excel-tasks-dashboard",
        "featured": false,
        "titleEn": "Tasks dashboard in Excel",
        "titleAr": "لوحة متابعة مهام على ⁨Excel⁩",
        "shortEn": "An Excel dashboard for tracking a team's tasks: how many are completed, in progress and not started, how they spread across departments, and the status mix inside each department.",
        "shortAr": "لوحة على ⁨Excel⁩ لمتابعة مهام فريق: عدد المهام المكتملة وقيد التنفيذ ولم تبدأ، وتوزيعها على الأقسام، وحالة المهام داخل كل قسم.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "projects",
        "sectorEn": "Project management",
        "sectorAr": "إدارة المشاريع",
        "img": "assets/portfolio/projects/excel-tasks-dashboard.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-tasks-dashboard.jpg",
                "capEn": "The dashboard: total tasks and how many are completed, in progress and not started with their shares, tasks per department, and the status mix inside each department",
                "capAr": "اللوحة: عدد المهام والمكتملة وقيد التنفيذ ولم تبدأ بنسبها، وعدد المهام لكل قسم، وحالة المهام داخل كل قسم"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of tasks, and how many are completed, in progress and not started with their shares, the tasks per department, and the status mix inside each department.",
                "vAr": "عدد المهام، والمكتملة وقيد التنفيذ ولم تبدأ بنسبها، وعدد المهام لكل قسم، وحالة المهام داخل كل قسم."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The task record: department, entry date, deadline and status.",
                "vAr": "سجل المهام: القسم وتاريخ الإدخال والموعد النهائي والحالة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with KPI cards, bars and a stacked bar for each department.",
                "vAr": "⁨Excel⁩ مع بطاقات مؤشرات وأعمدة وأشرطة مكدّسة لكل قسم."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which departments carry the most tasks, where the not-started work piles up, and whether the status balances across departments.",
                "vAr": "أي الأقسام تحمل أكبر عدد من المهام، وأين تتكدس المهام التي لم تبدأ، وهل تتوازن الحالة بين الأقسام."
            }
        ]
    },
    {
        "id": "excel-raw-materials-followup",
        "featured": false,
        "titleEn": "Raw materials follow-up dashboard in Excel",
        "titleAr": "لوحة متابعة المواد الخام على ⁨Excel⁩",
        "shortEn": "An Excel dashboard for following raw materials: the number of records and each shipment's deviation status, incoming against arrived quantities, available stock, records by type and status, and shipments by destination, supplier and shipping line.",
        "shortAr": "لوحة على ⁨Excel⁩ لمتابعة المواد الخام: عدد السجلات وحالة الانحراف لكل شحنة، والكميات الواردة والمستلمة والمتاحة، والسجلات بحسب النوع والحالة، والشحنات بحسب الوجهة والمورد وخط الشحن.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Supply chain",
        "sectorAr": "سلسلة التوريد",
        "img": "assets/portfolio/projects/excel-raw-materials-followup.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-raw-materials-followup.jpg",
                "capEn": "The dashboard: records and deviation status, incoming and arrived quantities, available stock, records by type and status, and shipments by destination, supplier and shipping line",
                "capAr": "اللوحة: عدد السجلات وحالة الانحراف، والكميات الواردة والمستلمة، والمخزون المتاح، والسجلات بحسب النوع والحالة، والشحنات بحسب الوجهة والمورد وخط الشحن"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The number of records and each record’s deviation status (on time, not defined yet, delay), a year and quarter filter, incoming, arrived and available quantities, records by raw type and by status, shipments by destination, the top five suppliers, the top five shipping lines and the cut quantities by type.",
                "vAr": "عدد السجلات، وحالة الانحراف لكل سجل (في الموعد، لم تُحدد بعد، متأخر)، ومرشّح السنة والربع، والكميات الواردة والمستلمة والمتاحة، والسجلات بحسب النوع والحالة، والشحنات بحسب الوجهة، وأعلى خمسة موردين، وأعلى خمسة خطوط شحن، وكميات القطع بحسب النوع."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The shipment record: supplier, destination, shipping line, material type, incoming and arrived quantities, shipment status and expected arrival date.",
                "vAr": "سجل الشحنات: المورد والوجهة وخط الشحن ونوع المادة والكمية الواردة والمستلمة وحالة الشحنة وتاريخ الوصول المتوقع."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with year and quarter filters, KPI cards, donuts, bars and columns.",
                "vAr": "⁨Excel⁩ مع مرشّحات السنة والربع، وبطاقات مؤشرات، ودونات وأعمدة وأشرطة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which shipments are late or not yet defined, which suppliers and shipping lines recur, and where the available stock sits.",
                "vAr": "أي الشحنات متأخرة أو لم تُحدد بعد، وأي الموردين وخطوط الشحن تتكرر، وأين يتركّز المخزون المتاح."
            }
        ]
    },
    {
        "id": "excel-annual-report-2023",
        "featured": false,
        "titleEn": "Annual report for a government department in Excel",
        "titleAr": "التقرير السنوي لإدارة عامة على ⁨Excel⁩",
        "shortEn": "An Excel annual report for a government department: achievements and projects with their completion, the electronic systems and the requests they take, development programmes and initiatives, customers, scientific output and events.",
        "shortAr": "تقرير سنوي على ⁨Excel⁩ لإدارة عامة: الإنجازات والمشاريع ونسب إنجازها، والأنظمة الإلكترونية وعدد الطلبات عليها، والبرامج التطويرية والمبادرات، والمتعاملون والمخرجات العلمية والمناسبات.",
        "tool": "excel",
        "toolEn": "Excel",
        "toolAr": "Excel",
        "sector": "other",
        "sectorEn": "Public sector",
        "sectorAr": "القطاع العام",
        "img": "assets/portfolio/projects/excel-annual-report-2023.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/excel-annual-report-2023.jpg",
                "capEn": "The report: achievements and projects with completion, the electronic systems and requests, programmes and initiatives, customers, scientific output and events",
                "capAr": "التقرير: الإنجازات والمشاريع ونسب الإنجاز، والأنظمة الإلكترونية والطلبات، والبرامج والمبادرات، والمتعاملون والمخرجات العلمية والمناسبات"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "Achievements and projects with their completion, the electronic systems and the request count per service, development programmes and their workshops, initiatives and their share, customers by category and body, scientific output by degree, local and international events, and awards.",
                "vAr": "الإنجازات والمشاريع ونسبة إنجازها، والأنظمة الإلكترونية وعدد الطلبات لكل خدمة، والبرامج التطويرية وعدد الورش، والمبادرات ونسبتها، والمتعاملون بحسب الفئة والجهة، والمخرجات العلمية بحسب الدرجة، والمناسبات المحلية والدولية، والمسابقات."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The department’s figures for the year: projects, systems, services, requests, programmes, initiatives, customers, output and events.",
                "vAr": "بيانات الإدارة العامة للسنة: المشاريع والأنظمة والخدمات والطلبات والبرامج والمبادرات والمتعاملون والمخرجات والمناسبات."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Excel with KPI cards, bars and donuts, each theme in its own card.",
                "vAr": "⁨Excel⁩ مع بطاقات مؤشرات وأعمدة ودونات، وكل محور في بطاقة مستقلة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which systems and services take the most requests, where completion lags, and how customers and scientific output are distributed.",
                "vAr": "أي الأنظمة والخدمات تحمل أكبر عدد من الطلبات، وأين تتأخر نسب الإنجاز، وكيف يتوزع المتعاملون والمخرجات العلمية."
            }
        ]
    },
    {
        "id": "powerbi-kont-operations",
        "featured": false,
        "titleEn": "Rider operations dashboard in Power BI",
        "titleAr": "لوحة عمليات مندوبي التوصيل على ⁨Power BI⁩",
        "shortEn": "A Power BI dashboard for rider operations: the acceptance rate and delivered against undelivered orders, operating profit against riders' cost, bonuses and target payments, and how orders and payments move across the months.",
        "shortAr": "لوحة على ⁨Power BI⁩ لعمليات مندوبي توصيل: نسبة القبول والطلبات المسلّمة وغير المسلّمة، وأرباح التشغيل مقابل تكلفة المندوبين، والمكافآت والمدفوعات المستهدفة، وحركة الطلبات والمدفوعات على الشهور.",
        "tool": "powerbi",
        "toolEn": "Power BI",
        "toolAr": "Power BI",
        "sector": "other",
        "sectorEn": "Operations",
        "sectorAr": "العمليات",
        "img": "assets/portfolio/projects/powerbi-kont-1.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/powerbi-kont-1.jpg",
                "capEn": "Page one: the acceptance rate, total orders, delivered and undelivered, the rider table with names, pay and bonuses, delivered against undelivered across the months, and the best and worst riders by deliveries",
                "capAr": "الصفحة الأولى: نسبة القبول وإجمالي الطلبات والمسلّمة وغير المسلّمة، وجدول المندوبين بأسمائهم ومدفوعاتهم ومكافآتهم، والطلبات المسلّمة مقابل غير المسلّمة على الشهور، وأعلى وأدنى المندوبين في التسليم"
            },
            {
                "src": "assets/portfolio/projects/powerbi-kont-2.jpg",
                "capEn": "Page two: delivered orders, total payment, target and bonus, the rider table, all payments by date, and the delivery-to-payment relationship",
                "capAr": "الصفحة الثانية: الطلبات المسلّمة وإجمالي المدفوعات والمستهدف والمكافأة، وجدول المندوبين، وكل المدفوعات على التواريخ، وعلاقة التسليم بالدفع"
            },
            {
                "src": "assets/portfolio/projects/powerbi-kont-3.jpg",
                "capEn": "Page three: the operating profit percentage, platform bonus, riders cost and orders profit, the rider table, the platform bonus against the riders cost, the cost share of profit, and the top riders by profit",
                "capAr": "الصفحة الثالثة: نسبة ربح التشغيل ومكافأة المنصة وتكلفة المندوبين وأرباح الطلبات، وجدول المندوبين، ومكافأة المنصة مقابل تكلفة المندوبين، ونصيب التكلفة من الربح، وأعلى المندوبين في الأرباح"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The acceptance rate, total orders and delivered against undelivered, the operating profit percentage, the platform bonus, the riders’ cost and the orders profit, the basic, target and bonus payments, delivered against undelivered across the months, the platform bonus against the riders’ cost, and the cost share of profit.",
                "vAr": "نسبة القبول وإجمالي الطلبات والمسلّمة وغير المسلّمة، ونسبة ربح التشغيل ومكافأة المنصة وتكلفة المندوبين وأرباح الطلبات، والمدفوعات الأساسية والمستهدفة والمكافأة، والطلبات المسلّمة مقابل غير المسلّمة على الشهور، ومكافأة المنصة مقابل تكلفة المندوبين، ونصيب التكلفة من الربح."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The order and payment record per rider and month, with bonuses, costs and delivery status.",
                "vAr": "سجل الطلبات والمدفوعات لكل مندوب وشهر، مع المكافآت والتكاليف وحالة التسليم."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Power BI with KPI cards, lines, stacked columns and donuts, and a year filter.",
                "vAr": "⁨Power BI⁩ مع بطاقات مؤشرات، وخطوط وأعمدة مكدّسة ودونات، ومرشّح للسنة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Whether acceptance and delivery hold steady or slip, whether the riders’ cost leaves room for profit, and where payments drift from the target.",
                "vAr": "هل نسبة القبول والتسليم مستقرة أم تتراجع، وهل تكلفة المندوبين تترك مساحة للربح، وأين تبتعد المدفوعات عن المستهدف."
            }
        ]
    },
    {
        "id": "powerbi-ajwal-compliance",
        "featured": false,
        "titleEn": "Rider compliance dashboard in Power BI",
        "titleAr": "لوحة التزام مندوبي التوصيل على ⁨Power BI⁩",
        "shortEn": "A Power BI dashboard for rider compliance: acceptance rate, working hours and delivery time, accepted, completed and declined orders, the conversion from notified to completed, and compliance cases by type and date.",
        "shortAr": "لوحة على ⁨Power BI⁩ لمتابعة التزام مندوبي توصيل: نسبة القبول وساعات العمل وزمن التوصيل، والطلبات المقبولة والمكتملة والمرفوضة، ومعدل التحويل من الإشعار إلى الإكمال، ومخالفات الالتزام بحسب نوعها وتاريخها.",
        "tool": "powerbi",
        "toolEn": "Power BI",
        "toolAr": "Power BI",
        "sector": "other",
        "sectorEn": "Operations",
        "sectorAr": "العمليات",
        "img": "assets/portfolio/projects/powerbi-ajwal-1.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/powerbi-ajwal-1.jpg",
                "capEn": "Page one: the acceptance rate, working hours and delivery time, accepted and declined orders, active against inactive riders day by day, the conversion from notified to completed, the order status mix, notified against accepted, and the rider table",
                "capAr": "الصفحة الأولى: نسبة القبول وساعات العمل وزمن التوصيل والطلبات المقبولة والمرفوضة، والمندوبون النشطون وغير النشطون يومًا بيوم، ومعدل التحويل من الإشعار إلى الإكمال، وحالة الطلبات، والطلبات المسلّمة مقابل المقبولة، وجدول المندوبين"
            },
            {
                "src": "assets/portfolio/projects/powerbi-ajwal-2.jpg",
                "capEn": "Page two: the compliance count and its types (no show, fake delivery, equipment issue, car problems), riders average working hours, compliance cases by date, and each case in detail",
                "capAr": "الصفحة الثانية: عدد مخالفات الالتزام وأنواعها (عدم الحضور، تسليم وهمي، مشكلة معدات، مشكلة سيارة)، ومتوسط ساعات عمل المندوبين، وعدد المخالفات بحسب التاريخ، وتفصيل كل مخالفة"
            },
            {
                "src": "assets/portfolio/projects/powerbi-ajwal-3.jpg",
                "capEn": "Page three: the acceptance rate, the platform payment, completed orders, stacked orders and the riders who delivered them, the frequency levels, normal against stacked orders, the rider table, and the top riders by stacked orders and by reward",
                "capAr": "الصفحة الثالثة: نسبة القبول ومدفوعات المنصة والمكتملة والطلبات المكدّسة والمندوبين الذين سلّموها، ومستويات التكرار، والطلبات العادية مقابل المكدّسة، وجدول المندوبين وأعلى المندوبين في الطلبات المكدّسة والمكافآت"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The acceptance rate, working hours and delivery time, accepted, completed and declined orders, the conversion from notified to accepted to completed, the order status mix, normal against stacked orders, and compliance cases by type, count and date.",
                "vAr": "نسبة القبول وساعات العمل وزمن التوصيل، والطلبات المقبولة والمكتملة والمرفوضة، ومعدل التحويل من الإشعار إلى القبول إلى الإكمال، وحالة الطلبات، والطلبات العادية والمكدّسة، ومخالفات الالتزام بحسب النوع والعدد والتاريخ."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The daily order record: notified, accepted, completed and declined, working hours and delivery time, and the compliance cases with their type and date.",
                "vAr": "سجل الطلبات اليومي: الإشعار والقبول والإكمال والرفض، وساعات العمل وزمن التوصيل، ومخالفات الالتزام ونوعها وتاريخها."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Power BI with KPI cards, lines, bars and donuts, and a date-range filter.",
                "vAr": "⁨Power BI⁩ مع بطاقات مؤشرات، وخطوط وأعمدة ودونات، ومرشّح للفترة."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Where acceptance or completion slips, which days delivery runs long, and which compliance types repeat.",
                "vAr": "أين تتراجع نسبة القبول أو الإكمال، وأي الأيام يطول فيها التوصيل، وأي أنواع المخالفات تتكرر."
            }
        ]
    },
    {
        "id": "looker-innovation-strategy",
        "featured": false,
        "titleEn": "Innovation and partnership strategy in Looker Studio",
        "titleAr": "لوحة استراتيجية الابتكار والشراكة على ⁨Looker Studio⁩",
        "shortEn": "A three-page Looker Studio report for an innovation and partnership strategy department: the staff survey on the innovation environment, a map of the strategy’s tracks, and project follow-up with counts, expected against actual completion, status, and distribution across hospitals and zones.",
        "shortAr": "تقرير على ⁨Looker Studio⁩ في ثلاث صفحات لإدارة استراتيجية الابتكار والشراكة: نتائج استبيان الموظفين حول بيئة الابتكار، وخريطة محاور الاستراتيجية، ومتابعة المشاريع بعددها ونسب الإنجاز المتوقعة والفعلية وحالتها وتوزيعها على المستشفيات والمناطق.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "other",
        "sectorEn": "Health",
        "sectorAr": "الصحة",
        "img": "assets/portfolio/projects/looker-innovation-strategy-projects.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/looker-innovation-strategy-projects.jpg",
                "capEn": "The projects page: the count, average expected and actual completion, the eight paths, project status, the split by hospital and zone, and the monthly project line",
                "capAr": "صفحة المشاريع: العدد ومتوسط الإنجاز المتوقع والفعلي، وجدول المسارات الثمانية، وحالة المشاريع، والتوزيع على المستشفيات والمناطق، وخط المشاريع على الشهور"
            },
            {
                "src": "assets/portfolio/projects/looker-innovation-strategy-map.jpg",
                "capEn": "The strategy map: the department at the centre, with entrepreneurship, partnership strategy, the business incubator and intellectual property around it",
                "capAr": "خريطة الاستراتيجية: الإدارة ومركزها، ومسارات ريادة الأعمال واستراتيجية الشراكة وحاضنة الأعمال والملكية الفكرية"
            },
            {
                "src": "assets/portfolio/projects/looker-innovation-strategy-survey.jpg",
                "capEn": "The survey page: each statement’s result (agree, neutral, disagree), and the breakdown by job category and qualification level",
                "capAr": "صفحة الاستبيان: نتيجة كل عبارة (موافق، محايد، غير موافق)، والتوزيع بحسب الفئة الوظيفية والمستوى التعليمي"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The project count (59) and average expected completion (75%) against actual (64%), a table of the eight paths with each one’s project count and both percentages, project status (on progress, need attention, delayed, completed), projects by hospital and by zone, the monthly project line, the survey result for each statement (agree, neutral, disagree) with the breakdown by job category and qualification level, and the map of the four tracks.",
                "vAr": "عدد المشاريع (59) ومتوسط الإنجاز المتوقع (75%) مقابل الفعلي (64%)، وجدول المسارات الثمانية بعدد مشاريع كل مسار ونسبتيه، وحالة المشاريع (قيد التنفيذ، تحتاج متابعة، متأخرة، مكتملة)، والمشاريع بحسب المستشفى والمنطقة، وخط المشاريع على الشهور، ونتائج الاستبيان لكل عبارة (موافق، محايد، غير موافق) مع التوزيع بحسب الفئة الوظيفية والمستوى التعليمي، وخريطة المحاور الأربعة."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The project record: path, hospital, zone, project status, expected and actual completion and date, plus the survey responses per statement with job category and qualification level.",
                "vAr": "سجل المشاريع: المسار والمستشفى والمنطقة وحالة المشروع ونسبة الإنجاز المتوقعة والفعلية وتاريخه، وردود الاستبيان لكل عبارة مع الفئة الوظيفية والمستوى التعليمي."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio across three linked pages, with owner and project-manager filters, bars, donuts, lines and KPI cards.",
                "vAr": "⁨Looker Studio⁩ بثلاث صفحات مترابطة، مع مرشّحات لمالك المشروع ومديره، وأعمدة ودونات وخطوط وبطاقات مؤشرات."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which paths fall behind their expected completion, which hospitals and zones carry the most projects, and where the innovation environment stands in staff opinion.",
                "vAr": "أي المسارات تتأخر عن نسبتها المتوقعة، وأي المستشفيات والمناطق تحمل العدد الأكبر، وأين تقف البيئة الداعمة للابتكار من رأي الموظفين."
            }
        ]
    },
    {
        "id": "looker-online-payments",
        "featured": false,
        "titleEn": "Payments and commission report in Looker Studio",
        "titleAr": "تقرير المدفوعات والعمولات على ⁨Looker Studio⁩",
        "shortEn": "A Looker Studio report for tracking payments and commissions: the record count and totals, each party’s share, a table of the six networks with their record counts, totals, highest, lowest and average values, and the amounts by month, quarter, day and year.",
        "shortAr": "تقرير على ⁨Looker Studio⁩ لمتابعة المدفوعات والعمولات: إجمالي السجلات والمبالغ، ونصيب كل طرف، وجدول الشبكات الست بعدد السجلات وقيمة كل شبكة وأعلى قيمة وأدناها ومتوسطها، والمبالغ على الشهور والأرباع والأيام والسنوات.",
        "tool": "looker",
        "toolEn": "Looker Studio",
        "toolAr": "Looker Studio",
        "sector": "finance",
        "sectorEn": "Payments",
        "sectorAr": "المدفوعات",
        "img": "assets/portfolio/projects/looker-online-payments.jpg",
        "images": [
            {
                "src": "assets/portfolio/projects/looker-online-payments.jpg",
                "capEn": "The report: the record count, totals and each party’s share, the six-network table, the amounts by month, quarter, day and year, and the donuts for commission status and network split",
                "capAr": "التقرير: إجمالي السجلات والمبالغ ونصيب كل طرف، وجدول الشبكات الست، والمبالغ على الشهور والأرباع والأيام والسنوات، ودونات حالة العمولة وتوزيع الشبكات"
            }
        ],
        "caseItems": [
            {
                "lEn": "What the dashboard tracks",
                "lAr": "ما تتابعه اللوحة",
                "vEn": "The record count (177) and the total amount (1.10M) with each party’s share of both, a table of the six networks with each one’s record count, total, highest, lowest and average value and a grand-total row, the amounts across the twelve months, donuts for commission status and the network split, the amounts by quarter and by day with an average line, the amounts by year from 2014 to 2023, and a long monthly trend from 2014 to 2023.",
                "vAr": "إجمالي السجلات (177) وإجمالي المبالغ (1.10M) ونصيب كل طرف منهما، وجدول الشبكات الست بعدد سجلات كل شبكة وقيمتها وأعلى قيمة وأدناها ومتوسطها مع صف إجمالي، والمبالغ على الشهور الاثني عشر، ودونات لحالة العمولة وتوزيع الشبكات، والمبالغ على الأرباع والأيام مع خط المتوسط، والمبالغ على السنوات من 2014 إلى 2023، واتجاه شهري ممتد من 2014 إلى 2023."
            },
            {
                "lEn": "The data it starts from",
                "lAr": "البيانات التي تبدأ منها",
                "vEn": "The payment record: date, network, amount, commission status and each party’s share, with filters for year, month, day, date range, commission status and network name.",
                "vAr": "سجل الدفعات: التاريخ والشبكة والمبلغ وحالة العمولة ونصيب كل طرف، مع مرشّحات للسنة والشهر واليوم والفترة وحالة العمولة واسم الشبكة."
            },
            {
                "lEn": "Tools",
                "lAr": "الأدوات",
                "vEn": "Looker Studio with six filters, KPI cards, a detail table, bars, donuts, lines and an average line.",
                "vAr": "⁨Looker Studio⁩ مع ستة مرشّحات، وبطاقات مؤشرات، وجدول مفصّل، وأعمدة ودونات وخطوط ومتوسط."
            },
            {
                "lEn": "Decisions it supports",
                "lAr": "القرارات التي تدعمها",
                "vEn": "Which networks carry the most and least value, which months and weekdays the payments cluster in, and where commissions lag settlement across the years.",
                "vAr": "أي الشبكات تحمل أكبر قيمة وأيها أقل، وأي الشهور والأيام تتجمّع فيها المدفوعات، وأين تتأخر العمولات عن السداد على مدى السنوات."
            }
        ]
    }
];


window.PORTFOLIO_REVIEWS = [
    {
        "name": "معتصم ا",
        "rating": "5.0",
        "text": "اسلام محترف في عمله و يؤدي المطلوب على اكمل وجه",
        "avatar": "assets/portfolio/avatars/01.webp"
    },
    {
        "name": "معتصم ا",
        "rating": "5.0",
        "text": "اسلام محترف في عمله و يؤدي المطلوب على اكمل وجه",
        "avatar": "assets/portfolio/avatars/02.webp"
    },
    {
        "name": "Abdulrhman A",
        "rating": "5.0",
        "text": "ألف شكرا شغل جبار\nودقة وسرعة في العمل",
        "avatar": "assets/portfolio/avatars/03.webp"
    },
    {
        "name": "خالد ج",
        "rating": "5.0",
        "text": "أود أن أعبّر عن شكري وامتناني لمقدم الخدمة على العمل الرائع والاحترافي الذي قدّمه. أنجز مهمة تصميم داشبورد الإكسل بكل كفاءة، وفي وقت قياسي، وبدقة عالية وبدون أي أخطاء. تعامل في غاية الوضوح والمرونة، وخدمة تفوق التوقعات بكل معنى الكلمة. أنصح بالتعامل معه وبشدة، ولن يكون آخر تعامل بإذن الله.",
        "avatar": "assets/portfolio/avatars/04.webp"
    },
    {
        "name": "Mohammed R",
        "rating": "5.0",
        "text": "اسلام شخص محترف في الاكسل وفي اعداد المطلوب بتصميم فريد من نوعه",
        "avatar": "assets/portfolio/avatars/05.webp"
    },
    {
        "name": "محمد ا",
        "rating": "5.0",
        "text": "شكرا اسلام على العمل المتقن",
        "avatar": "assets/portfolio/avatars/06.webp"
    },
    {
        "name": "Venos A",
        "rating": "4.7",
        "text": "Always exceeding the expectations.very professional in delivering the product results in very timely manner thanks islam your are genius",
        "avatar": "assets/portfolio/avatars/07.webp"
    },
    {
        "name": "Venos A",
        "rating": "5.0",
        "text": "بروفشنال بمعنى الكلمه حدا متعاون",
        "avatar": "assets/portfolio/avatars/08.webp"
    },
    {
        "name": "Mahmoud R",
        "rating": "5.0",
        "text": "تعامل راقي بمعني الكلمة الاستاذ اسلام شخصية رائعة جدا\nتعامل احترافي ويجد الحلول\nالملف المستلم كان يفوق التوقعات الحقيقة\nجزيل الشكر لك استاذ اسلام على كل ماقدمته",
        "avatar": "assets/portfolio/avatars/09.webp"
    },
    {
        "name": "ضيف ا",
        "rating": "5.0",
        "text": "شهادة حق ماقصر أخوي إسلام\nسرعه بالعمل وفهم الفكرهه بعد عمل الاجتماع\nواعتذرر منه على التاخيرر لظروف خارجي ارداتي\nوتم الانجاز خلال ٢٤ ساعه\nالف الف شكررر وباذن الله لنا تجربة اكثر من مره",
        "avatar": "assets/portfolio/avatars/10.webp"
    },
    {
        "name": "Faisal A",
        "rating": "5.0",
        "text": "شكرا لتعاونك ودقه العمل",
        "avatar": "assets/portfolio/avatars/11.webp"
    },
    {
        "name": "معديه ر",
        "rating": "5.0",
        "text": "شكرا كثيرا علي تعاملك الراقي و علي دقه العمل و سرعة الإنجاز و أوصي به و بشدة. تحياتي لك.",
        "avatar": "assets/portfolio/avatars/12.webp"
    },
    {
        "name": "Rahaf A",
        "rating": "5.0",
        "text": "خدمة ممتازه وعمل رائع",
        "avatar": "assets/portfolio/avatars/13.webp"
    },
    {
        "name": "ماريا A",
        "rating": "5.0",
        "text": "أنجز المهمه في وقت قياسي في اقل من 12 ساعه بإتقان وتصميم رائع مش اخر تعامل معاه انصح بالعمل معه",
        "avatar": "assets/portfolio/avatars/14.webp"
    },
    {
        "name": "Shefaa S",
        "rating": "5.0",
        "text": "عمل اكثر من رااائع انسان فاهم شغله مضبوط وسريع ودقيق انصح فيه جدا جدا والف شكر",
        "avatar": "assets/portfolio/avatars/15.webp"
    },
    {
        "name": "Khalid F",
        "rating": "5.0",
        "text": "يعطيك العافية إسلام شغل ممتاز للمرة الثانية، شكراً لك",
        "avatar": "assets/portfolio/avatars/16.webp"
    },
    {
        "name": "Khalid F",
        "rating": "5.0",
        "text": "اسلام شخص محترم ومتعاون جداً واحترافي وانصح بالعمل معه، شكراً إسلام والله يعطيك العافية على الشغل.",
        "avatar": "assets/portfolio/avatars/17.webp"
    },
    {
        "name": "يحيى ج",
        "rating": "5.0",
        "text": "اخي المبدع والخلوق إسلام ..\nأتشرف بكتابة هذه الرسالة لتقديم تقييم ممتاز لأدائك الرائع في مهمتك. لقد برزت بإتقان وابداع في كل جوانب العمل، وكنت دائماً ملتزماً بتحقيق الأهداف بكفاءة عالية.\nتميزت بالابتكار والتفاني في كل خطوة، وقمت بتحقيق نتائج استثنائية. كان من دواعي الفخر العمل بجانب شخص ذو إلمام عالي بمهنته، والذي ساهم بشكل كبير في تحسين جودة العمل وتحقيق الأهداف المرسومة.\nأشكرك على التفاني والإلتزام، وأتطلع إلى مزيد من التعاون في المستقبل. أنت فعلاً قدوة ملهمة للجميع.\nبكل امتنان، أبو عبدالكريم",
        "avatar": "assets/portfolio/avatars/18.webp"
    },
    {
        "name": "Mubarek م B",
        "rating": "5.0",
        "text": "يعطيك العافية",
        "avatar": "assets/portfolio/avatars/19.webp"
    },
    {
        "name": "Bandar A",
        "rating": "5.0",
        "text": "انسان محترم جداً، واحترافي بكل ماتعنيه الكلمة.",
        "avatar": "assets/portfolio/avatars/20.webp"
    },
    {
        "name": "رقية ا",
        "rating": "5.0",
        "text": "للمرة الثالثة اطلب خدمة\nممتاز ، متعاون يشارك بالرأي ويطرح السؤال الي يساعدك تعرف كيف تكون فكرتك الي تحتاجها ويشتغل عليها بالتمام\nشكراً",
        "avatar": "assets/portfolio/avatars/21.webp"
    },
    {
        "name": "Hanadi A",
        "rating": "4.7",
        "text": "انصح بالتعامل معه اسلام مبدع جدا وذكي خصوصا في المسائل الرياضيه والمعادلات فك لي ازمه شكرا",
        "avatar": "assets/portfolio/avatars/22.webp"
    },
    {
        "name": "عبير ا",
        "rating": "5.0",
        "text": "شكرا استاذ اسلام مبدع",
        "avatar": "assets/portfolio/avatars/23.webp"
    },
    {
        "name": "ام يوسف B",
        "rating": "5.0",
        "text": "عمل متقن و في وقت قصير جدا. شكرا لتعاونك معي. أنصح به كثيرا و دزن تردد.",
        "avatar": "assets/portfolio/avatars/24.webp"
    },
    {
        "name": "رقية ا",
        "rating": "5.0",
        "text": "للمرة الثانية يتم الطلب\nسرعة في التجاوب واتقان للمطلوب\nبطل الله يبارك علمه وعمله",
        "avatar": "assets/portfolio/avatars/25.webp"
    },
    {
        "name": "Mansoor A",
        "rating": "5.0",
        "text": "انسان عظيم ومحترم وكان دقيق بالوقت وتسليم المشروع بالوقت المطلوب .\nاتشرفت بالتعرف عليه ويستحق كل الاحترام والتقدير",
        "avatar": "assets/portfolio/avatars/26.webp"
    },
    {
        "name": "محمد ا",
        "rating": "5.0",
        "text": "متعاون جدا ويساعدك في اخراج فكرتك بشكل جميل ولديه عدة اقتراحات جميله انصح بالعمل معه",
        "avatar": "assets/portfolio/avatars/27.webp"
    },
    {
        "name": "رقية ا",
        "rating": "5.0",
        "text": "اوصي بالتعامل معه\nقوة ملاحظة وسرعة تجاوب متعاون يشارك أكثر من مقترح\nقدرة عالية أنه يترجم فكرتك واحتياجك بشكل احترافي\nجداً سُعدت بالتعاون معه",
        "avatar": "assets/portfolio/avatars/28.webp"
    },
    {
        "name": "Ayed A",
        "rating": "5.0",
        "text": "عمل احترافي و خدمة عملاء رائعة",
        "avatar": "assets/portfolio/avatars/29.webp"
    },
    {
        "name": "Ahmed A",
        "rating": "5.0",
        "text": "انصح بالتعامل معه جدا فاهم ويساعدك على الحلول اللي تناسب مشروعك",
        "avatar": "assets/portfolio/avatars/30.webp"
    },
    {
        "name": "Haifa A",
        "rating": "5.0",
        "text": "عمله ممتاز و مُتقن وسريع جداً ما شاء الله ، انصح بالتعامل معه لعمل لتقارير مميزة واحترافية",
        "avatar": "assets/portfolio/avatars/31.webp"
    },
    {
        "name": "خالد ذ",
        "rating": "5.0",
        "text": "جميل جميل جميل وسرعة في الاداء وجودة في العمل\nيشكر عليه واتمنى يستمر في العمل الجميل\nوانصح في التعامل معه",
        "avatar": "assets/portfolio/avatars/32.webp"
    },
    {
        "name": "اسامة ا",
        "rating": "5.0",
        "text": "ممتاز للغاية ومتعاون جدا",
        "avatar": "assets/portfolio/avatars/33.webp"
    },
    {
        "name": "Ibrahim A",
        "rating": "5.0",
        "text": "NICE",
        "avatar": "assets/portfolio/avatars/34.webp"
    },
    {
        "name": "Ibrahim A",
        "rating": "5.0",
        "text": "GREAT JOB",
        "avatar": "assets/portfolio/avatars/35.webp"
    },
    {
        "name": "عبدالعزيز ا",
        "rating": "5.0",
        "text": "مميز جدا ومتفهم جدا لاي طلب ويعطيك افضل فكرة ممكن انت تحتاجها في عملك",
        "avatar": "assets/portfolio/avatars/36.webp"
    },
    {
        "name": "حمد ا",
        "rating": "5.0",
        "text": "الله يعطيك الف عافيه والمعذره اذا حصل مني تقصير",
        "avatar": "assets/portfolio/avatars/37.webp"
    },
    {
        "name": "San K",
        "rating": "5.0",
        "text": "الاخ اسلام, ممتاز بالعمل، لانه بالاول يحاول يفهم شنو يريد العميل وبعد ذلك يعمل على المتطلبات.\nوتعامله كثير حلو ومحترم. والي كثير عجبني، يعطي العميل كل الوقت اثناء الاجتماع الاونلاين ويعمل لتقديم شي يرضي العميل.\nانصح بالتعامل معا.",
        "avatar": "assets/portfolio/avatars/38.webp"
    },
    {
        "name": "بيت ا",
        "rating": "5.0",
        "text": "ونعم الرجل السمح وسيع البال ومبتسم ودائما سريع الرد وافادني بخبراته وملاحظاته\nشكرا اخي الغالي",
        "avatar": "assets/portfolio/avatars/39.webp"
    },
    {
        "name": "شهد م",
        "rating": "5.0",
        "text": "تعامل راقي جدًا جدًا وإحترافية عاليه بالعمل شكرا لك اسلام\nفخوره فيك",
        "avatar": "assets/portfolio/avatars/40.webp"
    },
    {
        "name": "نيفين د",
        "rating": "5.0",
        "text": "شكرا لك أخي اسلام على الجهد الجبار و مساعدتي لإتمام المهام الخاصة بي في وقت قياسي سعيدة كتير بعملك و الشكل و التقرير كتير رائع عنجد بكفي رأي الادارة ياللي سمعته عن التقرير مشكور وان شالله ليس أخر تعامل بإذن الله",
        "avatar": "assets/portfolio/avatars/41.webp"
    },
    {
        "name": "نيفين د",
        "rating": "5.0",
        "text": "شكرا لك أخي اسلام على الجهد الجبار و مساعدتي لإتمام المهام الخاصة بي في وقت قياسي\nسعيدة كتير بعملك و الشكل و التقرير كتير رائع عنجد بكفي رأي الادارة ياللي سمعته عن التقرير\nمشكور وان شالله ليس أخر تعامل بإذن الله",
        "avatar": "assets/portfolio/avatars/42.webp"
    },
    {
        "name": "نيفين د",
        "rating": "5.0",
        "text": "شكرا لك أخي اسلام على الجهد الجبار و مساعدتي لإتمام المهام الخاصة بي في وقت قياسي\nسعيدة كتير بعملك و الشكل و التقرير كتير رائع عنجد بكفي رأي الادارة ياللي سمعته عن التقرير\nمشكور وان شالله ليس أخر تعامل بإذن الله",
        "avatar": "assets/portfolio/avatars/43.webp"
    },
    {
        "name": "هاني ح",
        "rating": "5.0",
        "text": "شكرا استاذ. اسلام على كفائتك وسرعتك في الإنجاز. انصحكم بالتعامل",
        "avatar": "assets/portfolio/avatars/44.webp"
    },
    {
        "name": "Sameha A",
        "rating": "5.0",
        "text": "اتمنى من الجميع التعاون معه ، محترف في عمله وقدره عاليه على فهم المطلوب وتنفيذه احسن من الطلب بمراحل .. وعرض التقرير بجودة عالية جداً و افضل مما توقعت وطلبت بمية مرااا متأكده انه اول تعاون لكن مو الاخير .. وفقك الله لما فيه خير للناس ..",
        "avatar": "assets/portfolio/avatars/45.webp"
    },
    {
        "name": "حمد ش",
        "rating": "5.0",
        "text": "إذا كنت صاحب مشروع تبحث عن شخص أمين وفنان في شغله ويعرف يسمع وأخلاقه في العال، مالكش إلا إسلام، احترافية في الشغل، دقة في المواعيد فاهم شغله كويس، يعرف يسأل حتى يجيب لك إلي تحتاجه في شغلك، ودي أكون شاعر حتى أمدحه بس مافيه كلام يسعف، شكرا لك إسلام على المعرفة الطيبة دي، حمد، مطور أعمال بيحاول يعمل حاجة أحسن",
        "avatar": "assets/portfolio/avatars/46.webp"
    },
    {
        "name": "Abdulrhman Q",
        "rating": "5.0",
        "text": "الف شكر للاخ اسلام وشكر له على جهوده",
        "avatar": "assets/portfolio/avatars/47.webp"
    },
    {
        "name": "Ahmed A",
        "rating": "5.0",
        "text": "ممتاز واحترافي ولديه تواصل رائع وجودة متقنه وتسليم على الوقت وايضا قيمة العمل أكثر بمراحل من المبلغ الذي دفعته\nجدا انصح بالتعامل معه وسوف اتعامل معه بشكل دائم\nشكرا اسلام",
        "avatar": "assets/portfolio/avatars/48.webp"
    },
    {
        "name": "Anas S",
        "rating": "5.0",
        "text": "للمرة الثانية متميز ومبدع وخبره في البيانات .. بالتوفيق اسلام وقريبا سأعود لك بمشروع آخر",
        "avatar": "assets/portfolio/avatars/49.webp"
    },
    {
        "name": "Dalal A",
        "rating": "5.0",
        "text": "عمل رائع جداً ومتقن",
        "avatar": "assets/portfolio/avatars/50.webp"
    },
    {
        "name": "Mohamed Deyaa Eldin G",
        "rating": "5.0",
        "text": "وقت قياسي وممتاز",
        "avatar": "assets/portfolio/avatars/51.webp"
    },
    {
        "name": "Abdulaziz A",
        "rating": "5.0",
        "text": "أوصي بالعمل معه وبقوة\nتجربة تفوق التوقعات بصراحة\nسهولة وسرعة التواصل والرد\nتطوير وتحسين مميز\nجودة مخرجات\nبشكل عام أداء استثنائي",
        "avatar": "assets/portfolio/avatars/52.webp"
    },
    {
        "name": "ابوسعد ا",
        "rating": "5.0",
        "text": "سريع ومتعاون وفاهم المطلوب بشكل جيد .. على الرغم من تخوفي كون اختلاف البلد وطبيعة العمل الا انه عمل لي شي افضل من اللي كنت احتاجه .. الف شكر",
        "avatar": "assets/portfolio/avatars/53.webp"
    },
    {
        "name": "Najma A",
        "rating": "5.0",
        "text": "والله العظيـــم إني أوصي به وبشدة\nأردت أن أشكره من كل قلبي على كل المساعدة التي قدمها لي في ملفات Excel. كان تفانيه والتزامه بتعليمي كل شيء من الألف إلى الياء مذهلاً حقًا. وكانت إرشاداته الخبيرة غاية في القيمة.\nأشكره بشكل خاص فعلاً على تواجده الدائم للإجابة على أسئلتي حتى خلال العطلة. كان ع استعداد تام للعمل معي،كان إسلام متفانياً في التأكد من أن لدي كل المعلومات التي أحتاجها ولاستخدامها شكل فعال، وكان صبره ولطفه ملهمين حقًا.\nمعرفته وخبرته في Excel لا مثيل لها، وأشعر بالحظ الوفير لأنني تعلمت من شخص فطور بالمعرفة والدعم مثله.\nأتطلع إلى العمل معه مرة أخرى لا مجال للشك...",
        "avatar": "assets/portfolio/avatars/54.webp"
    },
    {
        "name": "فهد ا",
        "rating": "5.0",
        "text": "متعاون جدا ومميز\nربنا يعطيه الصحة والعافية",
        "avatar": "assets/portfolio/avatars/55.webp"
    },
    {
        "name": "محمد ي",
        "rating": "5.0",
        "text": "بصراحة مستر اسلام ممتاز جدا فى تحليل البيانات وانجز المطلوب فى اسرع وقت ممكن وان شاء الله مش اخر تعامل بينا وربنا يزيدك من فضلة أمين يارب",
        "avatar": "assets/portfolio/avatars/56.webp"
    },
    {
        "name": "Heba S",
        "rating": "5.0",
        "text": "متعاون جدا وخدوم ومحترف ومخلص في عمله.",
        "avatar": "assets/portfolio/avatars/57.webp"
    },
    {
        "name": "خالد ا",
        "rating": "5.0",
        "text": "الأخ إسلام فاهم في تحليل البينات ومتطلبات المشاريع ، اجتمع معي قبل العمل وفهم الاحتياجات، ثم اجتماع آخر بعد إنجاز العمل بنسبة ٨٥% من أجل التأكيد علة النقاط والتعديل ان احتاج الامر .\nحقيقة انسان متعاون وكفؤ",
        "avatar": "assets/portfolio/avatars/58.webp"
    },
    {
        "name": "Khalid A",
        "rating": "5.0",
        "text": "الصراحة عمل رائع واحترافي، تم انجاز المطلوب وأكثر من هذا أبدع من عنده، والصراحة انا استغربت من الوقت القياسي والسرعة التي استلمت فيها المشروع وأيضا عملنا Meeting على ZOOM لمناقشة العمل.\nجزاك الله خيرا على عملك و احترافيتك واتمنى العمل مستقبلا على مشاريع اخرى إنشاء الله.",
        "avatar": "assets/portfolio/avatars/59.webp"
    },
    {
        "name": "Khalid O",
        "rating": "5.0",
        "text": "بارك الله فيك تعامل اكثر من رائع وجودة العمل مميزة جدا شكر اخي اسلام ونتطلع لاستمرار التعامل مع حضرتك",
        "avatar": "assets/portfolio/avatars/60.webp"
    },
    {
        "name": "Khaled A",
        "rating": "5.0",
        "text": "أنصح بالتعامل مع مستر إسلام وبشدة ، من الاشخاص الرائعين وليست اخر مره ان شاء الله.",
        "avatar": "assets/portfolio/avatars/61.webp"
    },
    {
        "name": "Mubark A",
        "rating": "5.0",
        "text": "الف الف الف شكر مهندس اسلام على الدعم والاحتراف\nمن أفضل الخدمات اللي تم شرائها\nتم طلب اعداد داشبورد للأعمال وقدم عمل لم اتوقع الحصول عليه بهذا المستوى..\nموفق لكل خير والتعاون مستمر بإذن الله",
        "avatar": "assets/portfolio/avatars/62.webp"
    },
    {
        "name": "Othman Abdul Hadi O A",
        "rating": "5.0",
        "text": "ألف شكر أستاذ إسلام، خدمة رائعة جدا وفي الوقت المطلوب",
        "avatar": "assets/portfolio/avatars/63.webp"
    },
    {
        "name": "الاء ا",
        "rating": "5.0",
        "text": "السلام عليكم أخ اسلام\nكيف حالك\nاعتذر منك على التأخير بالرد بسبب ظروف شخصية\nاطلعت على الملف ومشكور على المجهود الرائع\nهل فيه إمكانية تعديل بعض الامور البسيطه\nشكراً",
        "avatar": "assets/portfolio/avatars/64.webp"
    },
    {
        "name": "Yaser A",
        "rating": "5.0",
        "text": "إسلام محترف ومتمكن من عمله، متعاون جدا ويهمه تنفيذ المهمة بالشكل المرضي ، وليس مجرد الإنجاز",
        "avatar": "assets/portfolio/avatars/65.webp"
    }
];
