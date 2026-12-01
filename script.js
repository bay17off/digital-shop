var tabButtons = document.querySelectorAll('.tab-switch');
var tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        var target = btn.getAttribute('data-tab');
        tabButtons.forEach(function(b) { b.classList.remove('active'); });
        tabPanels.forEach(function(p) { p.classList.remove('active'); });
        btn.classList.add('active');
        document.getElementById('tab-' + target).classList.add('active');
    });
});

var sitePrice = 1500;
var siteName = 'Сайт под ключ (1 500 ₽)';
var slidesCount = 0;

var siteChips = document.querySelectorAll('#siteOptions .calc-chip');
var slidesRange = document.getElementById('slidesRange');
var slidesCountLabel = document.getElementById('slidesCount');
var calcTotalPrice = document.getElementById('calcTotalPrice');
var calcSummaryText = document.getElementById('calcSummaryText');
var calcOrderBtn = document.getElementById('calcOrderBtn');

function updateCalculator() {
    var slidesTotal = slidesCount * 500;
    var total = sitePrice + slidesTotal;
    calcTotalPrice.textContent = total.toLocaleString('ru-RU') + ' ₽';

    var parts = [];
    if (sitePrice > 0) parts.push(siteName);
    if (slidesCount > 0) parts.push('Инфографика: ' + slidesCount + ' слайд(ов)');
    if (parts.length === 0) parts.push('Ничего не выбрано');

    var summary = parts.join(' + ');
    calcSummaryText.textContent = 'Выбрано: ' + summary;

    var tgMessage = encodeURIComponent('Здравствуйте! Рассчитал заказ на сайте: ' + summary + '. Итого: ' + total.toLocaleString('ru-RU') + ' ₽');
    calcOrderBtn.href = 'https://t.me/Pr1m3r55?text=' + tgMessage;
}

siteChips.forEach(function(chip) {
    chip.addEventListener('click', function() {
        siteChips.forEach(function(c) { c.classList.remove('active'); });
        chip.classList.add('active');
        sitePrice = Number(chip.getAttribute('data-price'));
        siteName = chip.getAttribute('data-name');
        updateCalculator();
    });
});

slidesRange.addEventListener('input', function() {
    slidesCount = Number(slidesRange.value);
    slidesCountLabel.textContent = slidesCount + ' шт.';
    updateCalculator();
});

document.querySelectorAll('.faq-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        btn.parentElement.classList.toggle('open');
    });
});

var lightboxModal = document.getElementById('lightboxModal');
var lightboxImage = document.getElementById('lightboxImage');
var lightboxTitle = document.getElementById('lightboxTitle');
var closeLightboxBtn = document.getElementById('closeLightboxBtn');

function openLightbox(src, title) {
    lightboxImage.src = src;
    lightboxTitle.textContent = title;
    lightboxModal.classList.add('open');
}

function closeLightbox() {
    lightboxModal.classList.remove('open');
}

closeLightboxBtn.addEventListener('click', closeLightbox);
lightboxModal.addEventListener('click', function(e) {
    if (e.target === lightboxModal) closeLightbox();
});