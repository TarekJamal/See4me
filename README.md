# See4Me 👁️

برنامج ويب يساعد المكفوفين وضعاف البصر على "رؤية" الأشياء المحيطة بهم
بوصفها لهم بالصوت. يعمل في المتصفح (Chrome/Edge) على الهاتف أو الحاسوب،
باستخدام الكاميرا + الذكاء الاصطناعي (TensorFlow.js / COCO-SSD) + Web Speech API.

## الميزات
- كشف الأشياء في الوقت الفعلي (80+ فئة من COCO).
- وصف موقع كل كائن (يسار/وسط/يمين) ومسافته (قريب/بعيد).
- نطق صوتي بالعربية (أو الإنجليزية/الفرنسية).
- تنبيه اقتراب (اهتزاز + صوت) عند وجود جسم قريب جداً.
- قراءة النصوص (OCR) عبر Tesseract.js (按需 تحميل).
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

## نشر (HTTPS)
انشر المجلد على أي مضيف ثابت (GitHub Pages, Netlify, Vercel). الكاميرا تتطلب HTTPS.

## ملاحظات
- الأداء: نموذج Lite (افتراضي) أسرع؛ Full أدق.
- الأصوات العربية تعتمد على voices المتوفرة في النظام.
- Tesseract (OCR) يُحمّل عند أول استخدام (~2 MB).

## الترخيص
MIT