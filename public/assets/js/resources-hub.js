(function () {
    'use strict';

    var input = document.getElementById('resources-search');
    var grid = document.querySelector('[data-resources-grid]');
    if (!input || !grid) {
        return;
    }

    var cards = grid.querySelectorAll('[data-resource-card]');
    var emptyFiltered = document.querySelector('[data-resources-empty-filtered]');
    var debounceTimer = null;
    var debounceMs = 275;

    function normalizeQuery(value) {
        return String(value || '').trim().toLowerCase();
    }

    function applyFilter() {
        var query = normalizeQuery(input.value);
        var visible = 0;

        cards.forEach(function (card) {
            var title = card.getAttribute('data-resource-title') || '';
            var excerpt = card.getAttribute('data-resource-excerpt') || '';
            var blob = card.getAttribute('data-resource-search') || title + ' ' + excerpt;
            var match = query === '' || blob.indexOf(query) !== -1;
            card.hidden = !match;
            if (match) {
                visible += 1;
            }
        });

        if (emptyFiltered) {
            var showEmpty = query !== '' && cards.length > 0 && visible === 0;
            emptyFiltered.hidden = !showEmpty;
            emptyFiltered.classList.toggle('is-hidden', !showEmpty);
        }
    }

    input.addEventListener('input', function () {
        if (debounceTimer !== null) {
            window.clearTimeout(debounceTimer);
        }
        debounceTimer = window.setTimeout(function () {
            debounceTimer = null;
            applyFilter();
        }, debounceMs);
    });
})();