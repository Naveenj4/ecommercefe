// static-site/js/track.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('track-form');
    const input = document.getElementById('order-id-input');
    const result = document.getElementById('track-result');
    const error = document.getElementById('track-error');

    // Auto-fill if ID in URL
    const urlParams = new URLSearchParams(window.location.search);
    const urlId = urlParams.get('id');
    if (urlId) {
        input.value = urlId;
        trackOrder(urlId);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        trackOrder(input.value);
    });

    function trackOrder(id) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const order = orders.find(o => o.id === id);

        if (!order) {
            result.classList.add('hidden');
            error.classList.remove('hidden');
            return;
        }

        error.classList.add('hidden');
        result.classList.remove('hidden');

        document.getElementById('status-display').innerText = order.status;
        document.getElementById('placed-date').innerText = `${order.date} - 10:30 AM`;

        // Update Steps UI based on status
        const steps = ['Processing', 'Shipped', 'Delivered'];
        const currentIdx = steps.indexOf(order.status);

        steps.forEach((step, idx) => {
            const stepEl = document.getElementById(`step-${step.toLowerCase()}`);
            if (!stepEl) return;

            const icon = stepEl.querySelector('div');
            const title = stepEl.querySelector('h3');
            const desc = stepEl.querySelector('p');

            if (idx <= currentIdx) {
                icon.classList.replace('bg-slate-200', 'bg-brand-600');
                icon.classList.add('border-4', 'border-brand-50');
                title.classList.replace('text-slate-400', 'text-slate-800');
                desc.classList.replace('text-slate-300', 'text-slate-500');
            } else {
                icon.classList.replace('bg-brand-600', 'bg-slate-200');
                icon.classList.remove('border-4', 'border-brand-50');
                title.classList.replace('text-slate-800', 'text-slate-400');
                desc.classList.replace('text-slate-500', 'text-slate-300');
            }
        });
    }
});
