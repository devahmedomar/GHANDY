const $ = id => document.getElementById(id);
let timer;

function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').classList.remove('show'), 2000);
}

async function copy(text, done) {
  try {
    await navigator.clipboard.writeText(text);
    toast(done);
  } catch {
    prompt('انسخ من هنا:', text);
  }
}

$('copyPay').onclick = () => copy('ahmedghandy22@instapay', 'تم نسخ العنوان');

$('copyVodafone').onclick = e => {
  e.preventDefault();
  copy('01065423260', 'تم نسخ رقم فودافون كاش: 01065423260');
};

$('toggleQr').onclick = e => {
  const qr = $('qr');
  qr.hidden = !qr.hidden;
  e.target.textContent = qr.hidden ? 'عرض كود QR' : 'إخفاء كود QR';
  e.target.setAttribute('aria-expanded', !qr.hidden);
};

$('saveContact').onclick = () => {
  const vcard = [
    'BEGIN:VCARD', 'VERSION:3.0',
    'N:;غاندى كوليكشن;;;', 'FN:غاندى كوليكشن',
    'TEL;TYPE=CELL:+201065423260',
    'URL:https://www.facebook.com/profile.php?id=100076263275896',
    'END:VCARD'
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([vcard], { type: 'text/vcard;charset=utf-8' }));
  a.download = 'andy-collection.vcf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

$('share').onclick = () => {
  if (navigator.share) {
    navigator.share({ title: document.title, url: location.href }).catch(() => {});
  } else {
    copy(location.href, 'تم نسخ رابط الصفحة');
  }
};
