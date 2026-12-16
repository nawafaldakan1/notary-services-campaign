<div dir="rtl">

# صروح الوثاق: حملة إطلاق خدمات التوثيق

حملة رقمية لشركة صروح الوثاق للمحاماة والاستشارات القانونية، تعلن إضافة خدمات التوثيق إلى خدماتها. تضم أربعة تصاميم لمنصات التواصل ومقطع ريلز بتعليق صوتي سعودي، وسُلّمت للمكتب لاستخدامها في التعريف بالخدمة.

| العميل | نوع العمل | المخرجات |
|---|---|---|
| شركة صروح الوثاق للمحاماة | تصميم إعلاني وموشن جرافيك | 3 منشورات، ستوري، ريلز 42 ثانية |

<p align="center"><a href="assets/reel.mp4"><img src="assets/reel-preview.gif" width="300" alt="معاينة متحركة لريلز خدمات التوثيق"></a></p>

المعاينة مسرّعة وبدون صوت. [شاهد الريلز كاملاً بالصوت](assets/reel.mp4) (42 ثانية، 1080×1920).

## نقطة البداية

الإعلان السابق جمع اسم الموثّق وست خدمات وبيانات التواصل فوق خلفية داكنة بتدرجات ذهبية وصور ختم ومكتب، فتنافست العناصر على الانتباه. الهدف من الحملة:

- الالتزام بهوية موقع الشركة.
- تصميم هادئ لا يبدو قالباً جاهزاً.
- مقاسات تناسب المنشورات والستوري والريلز.

## التصاميم الأربعة

| 1. الشريط الكحلي | 2. الوثيقة |
|:---:|:---:|
| <img src="assets/01-brand-band.jpg" width="380" alt="منشور أبيض بشريط كحلي يحمل عنوان خدمات التوثيق"> | <img src="assets/02-certificate.jpg" width="380" alt="منشور بإطار مزدوج يشبه الشهادة الرسمية"> |
| العنوان أولاً، والخدمات بنود تفصلها خطوط رفيعة | إطار مزدوج وتوسيط مستوحى من الوثائق الرسمية |

| 3. العمود الجانبي | 4. الستوري |
|:---:|:---:|
| <img src="assets/03-side-column.jpg" width="380" alt="منشور بعمود كحلي على اليمين وقائمة خدمات على اليسار"> | <img src="assets/04-story.jpg" width="300" alt="تصميم ستوري عمودي بخلفية كحلية"> |
| الهوية في عمود، والخدمات في قائمة سريعة القراءة | مقاس 9:16، ورقم التواصل في شريط أبيض واضح |

## قرارات التصميم

| العنصر | القرار | السبب |
|---|---|---|
| الألوان | كحلي <code dir="ltr">#1F2D5C</code> وبرونزي <code dir="ltr">#988358</code> وأبيض | مستمدة من شعار الشركة وموقعها |
| الخطوط | Alexandria للعناوين وCairo للنصوص | الخطان المستخدمان في الموقع |
| الخدمات | قوائم وجداول بخطوط رفيعة | أقرب إلى بنود الوثيقة من البطاقات المتكررة |
| الختم | رسم برونزي بجانب اسم الموثّق | يربط التصميم بفكرة التوثيق |

## الريلز

![مشاهد الريلز الستة](assets/storyboard.png)

يبدأ المقطع بسؤال يخص المشاهد، ثم يعرض الخدمة والموثّق وقائمة الخدمات، وينتهي بالتواصل عبر واتساب. توقيت المشاهد مضبوط على وقفات التعليق الصوتي.

بعد مراجعة النسخة الأولى عُدّلت ثلاث نقاط:

1. تكبير الشعار لأن تفاصيله لم تكن واضحة على الجوال.
2. رفع شريط التقدم عن أسفل الشاشة حتى لا تغطيه واجهة تيك توك وإنستغرام.
3. تحويل دعوة التواصل إلى واتساب.

## دوري والأدوات

**دوري:** تحديد الفكرة والهوية المطلوبة، وتوجيه التصميم، وتشكيل نص التعليق الصوتي لضبط النطق، ومراجعة النتائج وطلب التعديلات.

**الأدوات:** HTML وCSS وSVG للتصاميم، وJavaScript وPuppeteer وFFmpeg لإنتاج الفيديو، وElevenLabs لتوليد الصوت.

</div>

## Sruhalwthaq Law Firm: notary services launch campaign

A digital campaign announcing the firm's new notary services, delivered to the firm for its own use. It replaces a single crowded ad with four social designs and a 42-second vertical reel with a Saudi Arabic voiceover.

- **Identity:** colours and typefaces taken from the firm's website.
- **Formats:** three 4:5 posts, one 9:16 story and one 9:16 reel.
- **Review round:** larger logo, progress bar moved clear of the TikTok and Instagram interface, and WhatsApp as the contact channel.
- **My role:** concept, art direction, voiceover pronunciation and design review.
- **Tools:** HTML, CSS, SVG, JavaScript, Puppeteer, FFmpeg, and ElevenLabs.

<details>
<summary>Rebuild the reel</summary>

Requires Node.js, Google Chrome and FFmpeg. The pages load fonts and the logo from the web. The voiceover is not included as a separate file; it can be taken from `assets/reel.mp4`.

```bash
npm install
node src/record.mjs "/absolute/path/to/src/reel.html" frames 30
ffmpeg -framerate 30 -i frames/f%05d.jpg -i assets/reel.mp4 -map 0:v -map 1:a \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a copy -t 42.5 reel.mp4
```

Scene timings are in `src/timeline.json`.

</details>

The firm's name, logo and contact details belong to their owner and are shown here only to present the design work.
