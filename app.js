'use strict';
const byId=id=>document.getElementById(id);
const modal=byId('brief'), form=byId('preferences'), summary=byId('summary');
const start=byId('start'), end=byId('end'), budget=byId('budget'), wish=byId('wish'), err=byId('date-error');
const sourceDate=new Intl.DateTimeFormat('ru-RU',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
const rubles=new Intl.NumberFormat('ru-RU');
let trigger;
function open(e){trigger=e.currentTarget;modal.showModal();(summary.hidden?start:byId('edit')).focus();}
function edit(){summary.hidden=true;form.hidden=false;start.focus();}
function close(){modal.close();}
for(const b of document.querySelectorAll('[data-open]'))b.addEventListener('click',open);
modal.querySelector('[data-close]').addEventListener('click',close);
modal.addEventListener('close',()=>trigger?.focus());
modal.addEventListener('click',e=>{if(e.target===modal)close();});
byId('edit').addEventListener('click',edit);
for(const control of [start,end])control.addEventListener('input',()=>{err.hidden=true;end.removeAttribute('aria-invalid');});
budget.addEventListener('input',()=>{const digits=budget.value.replace(/\D/g,'').slice(0,9);budget.value=digits?rubles.format(Number(digits)):'';});
const date=v=>v?sourceDate.format(new Date(v+'T00:00:00Z')):'';
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(start.value&&end.value&&start.value>end.value){err.hidden=false;end.setAttribute('aria-invalid','true');end.focus();return;}
  const d=[date(start.value),date(end.value)].filter(Boolean).join(' — ')||'Не выбраны';
  const w=wish.value.trim()||'Не указаны';const b=budget.value?budget.value+' ₽':'Не указан';
  const list=byId('summary-lines');list.replaceChildren();
  for(const [key,value] of [['Даты',d],['Бюджет',b],['Пожелания',w]]){
    const row=document.createElement('div'), label=document.createElement('dt'), text=document.createElement('dd');
    label.textContent=key;text.textContent=value;row.append(label,text);list.append(row);
  }
  byId('hero-dates').textContent=d;byId('hero-budget').textContent=b;byId('hero-wish').textContent=w;
  form.hidden=true;summary.hidden=false;byId('edit').focus();
});
