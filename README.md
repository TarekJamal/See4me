# See4Me 👁️

برنامج ويب يساعد المكفوفين وضعاف البصر على "رؤية" الأشياء المحيطة بهم
بوصفها لهم بالصوت. يعمل في المتصفح (Chrome/Edge) على الهاتف أو الحاسوب،
باستخدام الكاميرا + الذكاء الاصطناعي (TensorFlow.js / COCO-SSD) + Web Speech API.

## الميزات
- كشف الأشياء في الوقت الفعلي (80+ فئة من COCO).
- وصف موقع كل كائن (يسار/وسط/يمين) ومسافته (قريب/بعيد).
- نطق صوتي بالعربية (أو الإنجليزية/الفرنسية).
- تنبيه اقتراب (اهتزاز + صوت) عند وجود جسم قريب جداً.
- قراءة النصوص (OCR) عبر Tesseract.js.
- كشف لون الشيء في مركز الإطار (🎨).
- طوارئ (🆘): تحديد موقع GPS + فتح WhatsApp (fallback SMS).
- اتصال طوارئ (📞): طلب مباشر (tel:) + رقم قابل للتعديل (112 default).
- أوامر صوتية (🎤): ابدأ، إيقاف، صف، اقرأ، لون، كتم، طوارئ، إعدادات.
- نص كبير + تباين عالي (accessibility).
- aria-labels بلغة مختارة (TalkBack/VoiceOver).
- بدء تلقائي عند الفتح (خيار).
- أزرار ابدأ/إيقاف الأكبر.
- cache نماذج AI (offline بعد أول زيارة).
- اهتزاز (مع beep احتياطي لـ iOS).
- اختصارات لوحة المفاتيح: Space (ابدأ/إيقاف)، M (كتم)، S (وصف الآن)، R (قراءة نص).
- إعدادات: الدقة (سريع/دقيق)، عتبة الثقة، سرعة النطق.

## التشغيل
1. افتح `index.html` عبر خادم HTTP (الكاميرا تتطلب HTTPS أو localhost):
   ```bash
   npx serve .
   # أو
   node -e "const h=require('http'),f=require('fs'),p=require('path');const r=process.cwd();h.createServer((q,s)=>{let x=p.join(r,q.url.split('?')[0]);if(x.endsWith('/'))x+='index.html';f.readFile(x,(e,d)=>{if(e){s.statusCode=404;s.end('nf');return;}const t={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json'};s.setHeader('Content-Type',t[p.extname(x).toLowerCase()]||'application/octet-stream');s.end(d);});}).listen(8080,()=>console.log('http://localhost:8080'));"
   ```
2. افتح http://localhost:8080 في Chrome/Edge.
3. اضغط "ابدأ" ومنح إذن الكاميرا.

## ما هي "عتبة الثقة"؟
هي الحد الأدنى لدقة كشف جسم. مثلاً 0.55 يعني أن النموذج يقبل فقط الأشياء التي يثق بها بنسبة 55% أو أكثر.
- ارفع القيمة (مثلاً 0.75) لتقليل الأخطاء (قد يفوت بعض الأشياء).
- خفّضها (مثلاً 0.4) للكشف عن المزيد (قد يخطئ).

## تثبيت البرنامج (PWA)
- على Chrome/Edge: افتح القائمة (⋮) → "إضافة إلى الشاشة الرئيسية" / "Install".
- زر "⬇️ تثبيت" يظهر تلقائياً when المتصفح يدعم التثبيت (beforeinstallprompt).
- يعمل دون اتصال after التثبيت (Service Worker + cache).

## نشر (HTTPS)
انشر المجلد على أي مضيف ثابت (GitHub Pages, Netlify, Vercel, Render). الكاميرا تتطلب HTTPS.

## ملاحظات
- الأداء: نموذج Lite (افتراضي) أسرع؛ Full أدق.
- الأصوات العربية تعتمد على voices المتوفرة في النظام.
- Tesseract (OCR) يُحمّل عند أول استخدام (~2 MB).

## الترخيص
MIT