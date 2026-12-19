# AL-Azher IT Hub

منصة تعليمية لطلبة تكنولوجيا المعلومات في جامعة الأزهر بغزة، تجمع المحاضرات والمصادر والأدوات الأكاديمية في واجهة واحدة تدعم العربية والإنجليزية واتجاهي RTL وLTR.

**Live application:** https://al-azher-it-hub.vercel.app/  
**Repository:** https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub

> **حالة البنية الحالية:** هذا المستودع يحتوي على واجهة React متصلة حاليًا بـ Supabase. الانتقال إلى Laravel/PHP وقاعدة بيانات مستقلة هو عمل مخطط له، لكنه **غير منفّذ بعد** في الشيفرة الموجودة هنا. لا تفترض وجود Laravel API حاليًا.

## نظرة عامة

يوفّر المشروع مساحة موحّدة للوظائف الأكاديمية وأدوات الدراسة، وتشمل الشيفرة الحالية:

- المحاضرات وصفحات تفاصيل المحاضرات ومشغّل الفيديو والنصوص المصاحبة.
- المصادر والملفات والإضافات والملخصات.
- الخطة الدراسية، الجدول الأسبوعي، وحاسبة المعدل.
- خارطة المسار الأكاديمي والتحليلات والملف الشخصي.
- الاختبارات والبطاقات التعليمية وحلول الامتحانات.
- أدوات البرمجة والتدريب ومتابعة المهام والتركيز.
- لوحة الإدارة والإشعارات والمساعد والبحث العام.
- واجهة عربية/إنجليزية، دعم RTL/LTR، وميزات PWA الأساسية.

وجود الصفحة أو الأداة في الواجهة لا يعني بالضرورة أن كل بياناتها محفوظة في قاعدة البيانات؛ بعض الوظائف الحالية تعتمد على التخزين المحلي أو بيانات تجريبية. راجع تنفيذ الخدمة المعنية قبل الاعتماد على سلوك التخزين.

## التقنيات

| المجال | التقنية |
| --- | --- |
| واجهة المستخدم | React 18 |
| أداة البناء وخادم التطوير | Vite 7 |
| التنسيق | Tailwind CSS 3 |
| التوجيه | React Router |
| الحركة | Framer Motion |
| الرسوم ثلاثية الأبعاد | Three.js و React Three Fiber |
| خدمات البيانات والمصادقة الحالية | Supabase JS |
| اختبارات الوحدات | Vitest و Testing Library |
| اختبارات المتصفح | Playwright |

## المتطلبات

- Node.js: `>=20.19.0` أو `>=22.12.0`
- npm: `>=9`

الإصدار الافتراضي المقترح للمطورين محدد في ملف `.nvmrc`.

## التشغيل المحلي

1. استنسخ المستودع:

   ```bash
   git clone https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub.git
   cd al-azher-it-hub
   ```

2. ثبّت الحزم:

   ```bash
   npm ci
   ```

3. أنشئ ملف البيئة المحلي:

   **Windows PowerShell**
   ```powershell
   Copy-Item .env.example .env.local
   ```

   **macOS / Linux**
   ```bash
   cp .env.example .env.local
   ```

4. أضف إعدادات مشروع Supabase إلى `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```

5. شغّل خادم التطوير:

   ```bash
   npm run dev
   ```

افتح الرابط الذي يعرضه Vite (الإعداد الافتراضي في هذا المشروع هو `http://localhost:3000`).

### متغيرات البيئة والأسرار

- ملف `.env.example` يوضح المتغيرات المطلوبة للواجهة الحالية.
- متغيرات `VITE_*` تُضمّن في ملفات المتصفح؛ لا تضع فيها مفاتيح إدارية أو أسرارًا خاصة.
- لا ترفع `.env` أو `.env.local` أو مفاتيح الخدمات إلى Git.
- يجب أن تعتمد صلاحيات البيانات على سياسات الخادم وقواعد RLS، لا على إخفاء عناصر الواجهة فقط.
- أي مفتاح API خاص يجب أن يُستخدم عبر طبقة خادم موثوقة، لا أن يُكشف في حزمة المتصفح.

## أوامر التطوير والجودة

| الأمر | الغرض |
| --- | --- |
| `npm run dev` | تشغيل Vite للتطوير |
| `npm run build` | إنشاء نسخة الإنتاج في `dist/` |
| `npm run preview` | معاينة نسخة الإنتاج محليًا |
| `npm run lint:check` | فحص ESLint دون تعديل الملفات |
| `npm run lint:fix` | تطبيق إصلاحات ESLint التلقائية |
| `npm test` | تشغيل Vitest بوضع المراقبة |
| `npm run test:run` | تشغيل اختبارات الوحدات مرة واحدة |
| `npm run test:coverage` | تشغيل اختبارات الوحدات مع التغطية |
| `npm run test:e2e` | تشغيل اختبارات Playwright |
| `npm run format` | تنسيق ملفات المصدر باستخدام Prettier |
| `npm run format:check` | التحقق من تنسيق ملفات المصدر |

لتنفيذ فحوصات المشروع الأساسية بالتتابع:

```bash
npm run check
```

### ملاحظات حول الاختبارات

- اختبارات الوحدات موجودة في `src/test/` وإعداداتها وأدواتها في `src/test-utils/`.
- إعداد الاختبارات يستخدم mocks لخدمات البيانات؛ نجاحها لا يُعد اختبار تكامل مباشرًا مع قاعدة بيانات الإنتاج.
- اختبارات المتصفح موجودة في `e2e/` وتستخدم نسخة Vite Preview، ويضبط Playwright المشروع الحالي على Chromium.
- اختبارات E2E الحالية مجهّزة لتكون مجهولة القراءة فقط، ولا ينبغي تحويلها إلى كتابة بيانات حقيقية على حساب الإنتاج.


## Automated quality checks

Pull requests targeting `main` run [.github/workflows/quality.yml](.github/workflows/quality.yml). The workflow installs the locked dependencies, runs `npm run check`, installs Playwright Chromium, and runs `npm run test:e2e`.

The browser tests use the repository Actions secrets `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Configure them in the repository's Actions secrets before relying on E2E results. They are injected only into the ephemeral CI job and are never written to source files.

## بنية المستودع

راجع [دليل بنية المشروع](docs/project-structure.md) لمعرفة مسؤولية كل مجلد ومسار تدفق التطبيق.

أهم المجلدات:

```text
.
├── e2e/                 # اختبارات المتصفح end-to-end
├── public/              # أصول ثابتة وPWA والخطوط
├── src/
│   ├── components/      # مكونات الواجهة
│   ├── context/         # مزودات الحالة العامة
│   ├── data/            # بيانات ثابتة ومساعدة
│   ├── hooks/           # React hooks
│   ├── i18n/             # ترجمات العربية والإنجليزية
│   ├── pages/           # صفحات التطبيق
│   ├── router/          # تعريف المسارات والحماية
│   ├── services/        # الوصول إلى البيانات والخدمات
│   ├── test/            # اختبارات الوحدات
│   └── utils/           # دوال وأدوات عامة
├── supabase/
│   └── migrations/      # ترحيلات قاعدة بيانات Supabase الحالية
└── docs/                # توثيق المطورين وبنية المشروع
```

## النشر

يُبنى المشروع باستخدام `npm run build`، وتُنتج ملفات النشر في `dist/`. يحتوي `vercel.json` على إعدادات إعادة كتابة مسارات SPA ورؤوس الاستجابة. ملفات `public/` تُنسخ كأصول ثابتة، لذلك يجب التعامل مع `public/sw.js` وملفات التسجيل والخطوط بحذر عند تعديلها.

## المساهمة

قبل إرسال تغيير:

1. أنشئ فرعًا مستقلًا من `main`.
2. اجعل التغيير محدودًا وواضحًا، ولا تخلط إعادة التنسيق الشاملة مع إصلاح السلوك.
3. شغّل فحوصات الجودة المناسبة للتغيير.
4. حدّث التوثيق ومتغيرات البيئة عند تغيير إعدادات التشغيل أو البنية.

راجع [CONTRIBUTING.md](CONTRIBUTING.md) لقواعد التسمية والتنسيق والاختبار.

---

# English

AL-Azher IT Hub is a bilingual academic learning platform for IT students at Al-Azhar University in Gaza. It brings lectures, learning resources, and study tools into one Arabic/English interface with RTL and LTR support.

**Important architecture note:** the current codebase still uses Supabase from the React frontend. The planned Laravel/PHP backend migration has not yet been implemented in this repository.

See the sections above for the current stack, local setup, environment requirements, available scripts, testing notes, deployment details, and repository structure. The developer guide is maintained in [docs/project-structure.md](docs/project-structure.md).
