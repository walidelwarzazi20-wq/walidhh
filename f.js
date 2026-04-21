const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

// الوظيفة اللي كتحرك الزر
function moveButton() {
    // كنحولوه لـ fixed باش يهرب فكامل الشاشة
    noBtn.style.position = 'fixed';

    const yesRect = yesBtn.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    let newX, newY;
    let isSafe = false;

    // كنبقاو نقلبو على بلاصة حتى نلقاو وحدة بعيدة على Yes وما خارجاش على الشاشة
    while (!isSafe) {
        // كنخليو هامش 20px باش ما يخرجش على الجناب
        newX = Math.random() * (window.innerWidth - btnWidth - 40) + 20;
        newY = Math.random() * (window.innerHeight - btnHeight - 40) + 20;

        // كنحسبو واش بعيد على Yes بـ 150px على الأقل
        const distance = Math.sqrt(
            Math.pow(newX - yesRect.left, 2) + 
            Math.pow(newY - yesRect.top, 2)
        );

        if (distance > 150) {
            isSafe = true;
        }
    }

    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
}

// أحداث الماوس والتلفون
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // كيمنع التلفون يدير سكرول
    moveButton();
});

function showCat() {
    document.getElementById('questionArea').classList.add('hidden');
    document.getElementById('catArea').classList.remove('hidden');
}