(function () {
  const WA_NUMBER = '6287829950470';

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  const unitSelect = document.getElementById('unitSelect');
  const checkIn = document.getElementById('checkIn');
  const checkOut = document.getElementById('checkOut');
  const guestCount = document.getElementById('guestCount');
  const guestName = document.getElementById('guestName');
  const notes = document.getElementById('notes');
  const form = document.getElementById('bookingForm');

  const sumUnit = document.getElementById('sumUnit');
  const sumNights = document.getElementById('sumNights');
  const sumTotal = document.getElementById('sumTotal');
  const sumSaving = document.getElementById('sumSaving');

  const fmtDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fmtIDR = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

  const today = new Date();
  const tmr = new Date(today); tmr.setDate(today.getDate() + 1);
  const next = new Date(tmr); next.setDate(tmr.getDate() + 1);
  checkIn.min = fmtDate(today); checkIn.value = fmtDate(tmr);
  checkOut.min = fmtDate(next); checkOut.value = fmtDate(next);

  function calcNights() {
    const diff = Math.round((new Date(checkOut.value) - new Date(checkIn.value)) / 86400000);
    return diff > 0 ? diff : 1;
  }

  function update() {
    const opt = unitSelect.options[unitSelect.selectedIndex];
    const price = Number(opt.dataset.price || 450000);
    const nights = calcNights();
    const total = price * nights;
    const saving = (total / 0.85) - total;
    sumUnit.textContent = opt.value;
    sumNights.textContent = `${nights} malam`;
    sumTotal.textContent = fmtIDR(total);
    sumSaving.textContent = `Estimasi hemat ±${fmtIDR(saving)} dibanding tarif OTA (ilustrasi 15%)`;
  }

  checkIn.addEventListener('change', () => {
    const s = new Date(checkIn.value);
    const m = new Date(s); m.setDate(s.getDate() + 1);
    checkOut.min = fmtDate(m);
    if (new Date(checkOut.value) <= s) checkOut.value = fmtDate(m);
    update();
  });

  [unitSelect, checkOut].forEach((el) => el.addEventListener('change', update));
  document.querySelectorAll('.select-unit').forEach((btn) => {
    btn.addEventListener('click', () => {
      unitSelect.value = btn.dataset.unit;
      update();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const opt = unitSelect.options[unitSelect.selectedIndex];
    const nights = calcNights();
    const total = Number(opt.dataset.price || 450000) * nights;
    const msg = [
      'Halo Sleep House Cirebon,',
      'Saya ingin booking langsung via website:',
      '',
      `Nama: ${guestName.value.trim()}`,
      `Unit: ${opt.value}`,
      `Jumlah Tamu: ${guestCount.value} orang`,
      `Check-in: ${checkIn.value}`,
      `Check-out: ${checkOut.value} (${nights} malam)`,
      `Estimasi Total (demo): ${fmtIDR(total)}`,
      notes.value.trim() ? `Catatan: ${notes.value.trim()}` : '',
      '',
      'Mohon info ketersediaannya ya. Terima kasih!',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  update();
})();

