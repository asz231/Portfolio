const fs = require('fs');
const path = require('path');

const sourceDir = 'C:\\Users\\majed\\.gemini\\antigravity\\brain\\8ff074a2-e784-48db-bcdc-1e5f60d1aeb0';
const destDir = __dirname;

const filesToCopy = {
    'media__1775595777050.png': 'social.png',
    'fashion_thumb_1775599532149.png': 'fashion.png',
    'booking_thumb_1775599547224.png': 'booking.png',
    'pm_thumb_1775599564910.png': 'pm.png',
    'edu_thumb_1775599574051.png': 'edu.png'
};

console.log('🔄 جاري بدء نقل الصور إلى المجلد...');

Object.keys(filesToCopy).forEach(sourceFile => {
    const srcPath = path.join(sourceDir, sourceFile);
    const destPath = path.join(destDir, filesToCopy[sourceFile]);

    try {
        if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, destPath);
            console.log(`✅ تمت إضافة: ${filesToCopy[sourceFile]}`);
        } else {
            console.log(`❌ الصورة غير موجودة في المصدر: ${sourceFile}`);
        }
    } catch (err) {
        console.error(`❌ حدث خطأ أثناء النقل: ${err.message}`);
    }
});

console.log('🎉 تمت عملية النقل بنجاح! الآن الصور ستظهر في الموقع.');
