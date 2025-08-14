const qrcodeContainer = document.getElementById('qrcode');
const input = document.getElementById('text');
const btnGenerate = document.getElementById('generate');
const btnDownload = document.getElementById('download');
const sizeSelect = document.getElementById('size');

function generateQR() {
  const text = input.value.trim();
  const size = parseInt(sizeSelect.value, 10) || 256;

  if (!text) {
    alert('Please enter text or a URL');
    return;
  }

  qrcodeContainer.innerHTML = ''; 

  new QRCode(qrcodeContainer, {
    text: text,
    width: size,
    height: size,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });

  setTimeout(() => {
    btnDownload.style.display = 'block';
  }, 300);
}

function downloadQR() {
  const img = qrcodeContainer.querySelector('img');
  const canvas = qrcodeContainer.querySelector('canvas');
  let dataUrl = img?.src || canvas?.toDataURL();

  if (!dataUrl) {
    alert('QR not generated!');
    return;
  }

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'qr-code.png';
  link.click();
}

btnGenerate.addEventListener('click', generateQR);
btnDownload.addEventListener('click', downloadQR);
