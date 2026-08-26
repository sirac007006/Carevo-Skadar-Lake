// Renders the Kayak Rental section content from window.KAYAK_I18N
// based on the data-kayak-lang attribute on <html>.
(function () {
    var lang = document.documentElement.getAttribute('data-kayak-lang') || 'en';
    var t = window.KAYAK_I18N && window.KAYAK_I18N[lang];
    if (!t) return;

    document.title = t.metaTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (typeof t[key] === 'string') el.innerHTML = t[key];
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
        var parts = el.getAttribute('data-i18n-attr').split(':');
        var attr = parts[0], key = parts[1];
        if (typeof t[key] === 'string') el.setAttribute(attr, t[key]);
    });

    var featuresEl = document.getElementById('kayakFeatures');
    if (featuresEl && Array.isArray(t.features)) {
        featuresEl.innerHTML = '';
        t.features.forEach(function (f) {
            var li = document.createElement('li');
            li.innerHTML = '<i class="fa-solid fa-check"></i> ' + f;
            featuresEl.appendChild(li);
        });
    }

    var priceListEl = document.getElementById('kayakPriceList');
    if (priceListEl && Array.isArray(t.priceList)) {
        priceListEl.innerHTML = '';
        t.priceList.forEach(function (p) {
            var li = document.createElement('li');
            li.className = 'price-list-item' + (p.best ? ' best-value' : '');
            li.innerHTML =
                (p.best ? '<span class="best-value-badge">' + t.bestValueLabel + '</span>' : '') +
                '<span class="price-duration">' + p.duration + '</span>' +
                '<span class="price-amount">' + p.price + '</span>';
            priceListEl.appendChild(li);
        });
    }

    var galleryImgs = document.querySelectorAll('.kayak-gallery .gallery-item img');
    if (galleryImgs.length && Array.isArray(t.galleryAlt)) {
        galleryImgs.forEach(function (img, i) {
            if (t.galleryAlt[i]) img.alt = t.galleryAlt[i];
        });
    }

    document.querySelectorAll('[data-whatsapp-link]').forEach(function (a) {
        a.href = t.whatsappHref;
    });

    var jsonLdEl = document.getElementById('kayakJsonLd');
    if (jsonLdEl && t.jsonLd) jsonLdEl.textContent = JSON.stringify(t.jsonLd);
})();
