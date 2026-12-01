# See4Me 👁️

برنامج ويب يساعد المكفوفين وضعاف البصر على "رؤية" الأشياء ووصفها بالصوت.
يعمل في المتصفح (Chrome/Edge) على الهاتف أو الحاسوب.

## الميزات
- كشف الأشياء في الوقت الفعلي (80+ فئة من COCO).
- وصف موقع كل كائن (يسار/وسط/يمين) ومسافته (قريب/بعيد).
- نطق صوتي بالعربية/الإنجليزية/الفرنسية.
- تنبيه اقتراب (اهتزاز + سيرين) عند وجود جسم قريب جداً.
- قراءة النصوص (OCR) عبر Tesseract.js (عربي + إنجليزي).
- كشف لون الشيء في مركز الإطار (🎨).
- طوارئ (🆘): GPS + WhatsApp (fallback SMS) + جهات اتصال.
- اتصال طوارئ (📞): طلب مباشر (tel:) + رقم قابل للتعديل.
- مشاركة موقع حي (كل 30s).
- تعرف على شخص (👤): face recognition on-demand (face-api.js).
- أوامر صوتية (🎤): ابدأ، إيقاف، صف، اقرأ، لون، كتم، طوارئ، إعدادات.
- نص كبير + تباين عالي + aria-labels (TalkBack/VoiceOver).
- PWA (offline after first visit, installable).

## التشغيل
1. شغّل خادم HTTP (الكاميرا تتطلب HTTPS أو localhost):
   ```bash
   node server.js  # أو أي خادم ثابت
   ```
2. افتح http://localhost:8080 في Chrome/Edge.
3. اضغط "ابدأ" ومنح إذن الكاميرا.

## نشر (Render)
Static Site → Build Command فارغ → Publish Directory `.` → HTTPS تلقائي.
ملف `render.yaml` موجود.

## إصلاحات مهمة
- إزالة كود مكرر (orphaned) كان يسبب SyntaxError → now clean.
- face-api.js مضمّن محلياً (لا Notneed CDN).
- OCR Arabic (ara+eng) with worker recreation on language change.
- Granular logging for face recognition debugging.

## ملاحظات
- الأداء: نموذج Lite (افتراضي) أسرع؛ Full أدق.
- الأصوات العربية تعتمد على voices المتوفرة في النظام.
- face recognition on-demand (لا يأثر على الأداء).