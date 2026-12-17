# كيف تعدّلين نصوص الموقع

كل نصوص الموقع في ملف واحد فقط:

```
content/site.json
```

داخل الملف كل جملة مكتوبة مرتين:

```json
"title": {
  "ar": "نحوّل الأفكار إلى حلول رقمية مؤثرة.",
  "en": "Turning ideas into digital solutions that matter."
}
```

- `"ar"` هي العربية، و`"en"` هي الإنجليزية.
- غيّري النص **بين علامتي التنصيص فقط**.

## الخطوات من الهاتف أو الكمبيوتر

1. افتحي الرابط: `https://github.com/nourhanmatwally/nourhan-digital-solutions`
2. اضغطي على مجلد `content` ثم على الملف `site.json`.
3. اضغطي أيقونة القلم ✏️ في أعلى يمين الملف (Edit this file).
4. ابحثي عن الجملة التي تريدين تغييرها، وعدّلي النص بين علامتي التنصيص.
5. اضغطي الزر الأخضر **Commit changes**، ثم **Commit changes** مرة أخرى في النافذة التي تظهر.
6. انتظري دقيقة، ثم افتحي الموقع وحدّثي الصفحة (اسحبي الصفحة للأسفل للتحديث).

## قواعد بسيطة تحمي الملف

- لا تحذفي علامات التنصيص `"` ولا الفواصل `,` ولا الأقواس `{ }`.
- لا تحذفي `"ar"` أو `"en"`: الموقع يحتاج الاثنين.
- إذا أردتِ كتابة علامة تنصيص داخل النص، اكتبيها `\"` أو استخدمي « » بدلًا منها.
- إذا ظهر الموقع فارغًا بعد الحفظ، فالسبب عادةً فاصلة أو قوس ناقص. ارجعي إلى الملف واضغطي **History** لاستعادة النسخة السابقة.

## أشياء لا تُعدَّل من هنا

- الألوان والخطوط: في `assets/css/styles.css`.
- الشعار: في `assets/brand/`.
- مكان الصورة الشخصية: `assets/img/portrait-placeholder.svg`، ويُستبدل في المرحلة الثانية بصورة حقيقية.

## عند إضافة نموذج جديد للمعرض

انسخي بطاقة موجودة داخل `"items"` في قسم `"portfolio"`، والصقيها بعدها، وغيّري `id` (مثل `p7`) والعنوان والوصف والتصنيف `cat` (واحد من: `instructional` أو `digital` أو `research` أو `solutions`)، واسم ملف الصورة في `cover`.

## ما زال ناقصًا ويحتاج قرارًا منك

- رابط LinkedIn.
- صورة شخصية احترافية.
- روابط التواصل الاجتماعي الأخرى إن أردتِها (واتساب أو Behance مثلًا).

## Pages and where their text lives (Phase 2)

The site is now several pages. Each page's text sits in `content/site.json` under a
section with a matching name, so you never edit HTML.

| Page | File | Text lives in |
| --- | --- | --- |
| Home | `index.html` | `hero`, `services`, `portfolio`, `about`, `skills`, `why`, `contact` |
| Services | `services.html` | `servicesPage` (four units, each with `deliverables`) |
| Portfolio | `portfolio.html` | `portfolioPage`, `projects` |
| SKIP case study | `work/skip.html` | `projects` entry with `"slug": "skip"` |
| Digital guide | `work/e-guide.html` | `projects` entry with `"slug": "e-guide"` |
| About | `about.html` | `aboutPage` |
| Request | `request.html` | `requestPage`, and `form` for the endpoint |

### Filling a content slot

Where the SKIP or guide page shows a dashed box, that section has no text yet. Put your
text between the quotes in that field (for example `"problem": { "ar": "...", "en": "..." }`)
and the box disappears. `results` stays empty until there is something real to say.

### The request form

Requests arrive in a Google Sheet and by email. The connection is the `form` block in
`content/site.json`; see `form/README.md` if it ever needs to change.
