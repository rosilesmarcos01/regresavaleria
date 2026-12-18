const QR = require('qrcode');
QR.toString(process.argv[2], {type:'svg', errorCorrectionLevel:'Q', margin:0, color:{dark:'#0b0908', light:'#0000'}}, (e,s)=>{ if(e) throw e; require('fs').writeFileSync('assets/qr.svg', s); console.log(s.slice(0,200)); });
