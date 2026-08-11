const $=s=>document.querySelector(s);
const amount=$('#amount'), duration=$('#duration');
const fmt=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
  const a=+amount.value,d=+duration.value;
  // Demo calculation: 2.5% simple monthly rate, matching the visual concept.
  const payment=(a*(1+0.025*d))/d;
  $('#heroAmount').textContent=fmt(a);
  $('#amountDisplay').textContent='$'+a.toLocaleString();
  $('#durationDisplay').textContent=d+' month'+(d===1?'':'s');
  $('#heroDuration').textContent=d+' month'+(d===1?'':'s');
  $('#paymentDisplay').textContent=fmt(payment);
  $('#heroPayment').textContent=fmt(payment)+'/month';
  return {a,d,payment,total:payment*d};
}
amount.addEventListener('input',calc);duration.addEventListener('input',calc);calc();

function open(id){$(id).classList.add('open')}
function closeAll(){document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))}
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeAll));

$('#checkBtn').addEventListener('click',()=>{
  const first=$('#firstName').value.trim(), last=$('#lastName').value.trim(), phone=$('#phone').value.trim();
  if(!first||!last||phone.length<8){alert('Please enter a first name, name and an 8-digit demo phone number.');return}
  const c=calc();
  $('#sumName').textContent=first+' '+last;
  $('#sumPhone').textContent='+253 '+phone.slice(0,2)+'****'+phone.slice(-2);
  $('#sumAmount').textContent=fmt(c.a);
  $('#sumDuration').textContent=c.d+' months';
  $('#sumTotal').textContent=fmt(c.total);
  $('#sumPayment').textContent=fmt(c.payment);
  open('#summaryModal');
});

$('#continueBtn').addEventListener('click',()=>{closeAll();open('#verifyModal')});

$('#submitDemo').addEventListener('click',()=>{
  const c=calc();
  $('#okAmount').textContent=fmt(c.a);
  $('#okDuration').textContent=c.d+' months';
  $('#okTotal').textContent=fmt(c.total);
  closeAll();open('#successModal');
});

document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{
  if(e.target===m)closeAll();
}));
