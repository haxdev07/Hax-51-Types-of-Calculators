const C=[];
const f=(k,l,v,t='number',o)=>({k,l,v,t,o});
const add=(cat,icon,name,fields,fn,keys)=>C.push({cat,icon,name,fields,fn,keys});
const N=(n,d=2)=>isFinite(n)?(+n).toLocaleString('en-IN',{maximumFractionDigits:d}):'—';
const R=n=>isFinite(n)?'₹'+N(n):'—';
const P=n=>N(n)+'%';
const ymd=(a,b)=>{let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth(),d=b.getDate()-a.getDate();if(d<0){m--;d+=new Date(b.getFullYear(),b.getMonth(),0).getDate()}if(m<0){y--;m+=12}return[y,m,d]};
const today=()=>new Date().toISOString().slice(0,10);
const pow=Math.pow;

/* ---------- FINANCE ---------- */
const emi=(p,r,y)=>{const m=r/1200,n=y*12;return m?p*m*pow(1+m,n)/(pow(1+m,n)-1):p/n};
add('Finance','🏦','EMI / Loan',[f('p','Loan amount (₹)',1000000),f('r','Interest rate (% per year)',9),f('y','Tenure (years)',5)],v=>{const e=emi(v.p,v.r,v.y),t=e*v.y*12;return[['Monthly EMI',R(e)],['Total interest',R(t-v.p)],['Total payment',R(t)]]});
add('Finance','💳','True cost of a loan',[f('p','Loan amount (₹)',500000),f('r','Interest rate (%)',11),f('y','Years',3),f('fee','Processing fee (%)',2),f('ins','Insurance / other charges (₹)',5000)],v=>{const e=emi(v.p,v.r,v.y),t=e*v.y*12,fee=v.p*v.fee/100,all=t+fee+v.ins;return[['Total cost over loan',R(all)],['Monthly EMI',R(e)],['Interest',R(t-v.p)],['Fees + charges',R(fee+v.ins)],['Extra paid vs borrowed',P((all-v.p)/v.p*100)]]});
add('Finance','🏠','Home buying total cost',[f('p','Property price (₹)',3000000),f('sd','Stamp duty (%)',5),f('rg','Registration (%)',1),f('br','Brokerage (%)',1),f('o','Other (legal, society) (₹)',20000)],v=>{const s=v.p*v.sd/100,r=v.p*v.rg/100,b=v.p*v.br/100,t=v.p+s+r+b+v.o;return[['Total cost',R(t)],['Stamp duty',R(s)],['Registration',R(r)],['Brokerage',R(b)],['Extra over price',R(t-v.p)]]});
add('Finance','📈','SIP / Mutual fund',[f('p','Monthly investment (₹)',5000),f('r','Expected return (% per year)',12),f('y','Years',10)],v=>{const m=v.r/1200,n=v.y*12,fv=m?v.p*((pow(1+m,n)-1)/m)*(1+m):v.p*n,i=v.p*n;return[['Future value',R(fv)],['Amount invested',R(i)],['Estimated gains',R(fv-i)]]});
add('Finance','💰','Compound interest / Lumpsum',[f('p','Amount (₹)',100000),f('r','Rate (% per year)',8),f('y','Years',10),f('n','Compounded per year',1)],v=>{const a=v.p*pow(1+v.r/100/v.n,v.n*v.y);return[['Final amount',R(a)],['Interest earned',R(a-v.p)]]});
add('Finance','🧮','Simple interest',[f('p','Principal (₹)',100000),f('r','Rate (% per year)',7),f('t','Years',3)],v=>{const i=v.p*v.r*v.t/100;return[['Interest',R(i)],['Total',R(v.p+i)]]});
add('Finance','🔒','Fixed deposit (FD)',[f('p','Deposit (₹)',100000),f('r','Rate (%)',7),f('y','Years',5)],v=>{const a=v.p*pow(1+v.r/400,4*v.y);return[['Maturity amount',R(a)],['Interest',R(a-v.p)]]});
add('Finance','📅','Recurring deposit (RD)',[f('p','Monthly deposit (₹)',5000),f('r','Rate (%)',6.5),f('m','Months',24)],v=>{let a=0;for(let i=1;i<=v.m;i++)a+=v.p*pow(1+v.r/400,4*(v.m-i+1)/12);return[['Maturity amount',R(a)],['Deposited',R(v.p*v.m)],['Interest',R(a-v.p*v.m)]]});
add('Finance','🧾','GST / VAT',[f('a','Amount (₹)',1000),f('r','GST rate (%)',18),f('m','Mode',0,'select',['Add GST','Remove GST (amount includes GST)'])],v=>{const net=v.m?v.a/(1+v.r/100):v.a,g=net*v.r/100;return[['Final price',R(net+g)],['Price without GST',R(net)],['GST amount',R(g)]]});
add('Finance','🎈','Inflation',[f('a','Amount today (₹)',100000),f('r','Inflation (% per year)',6),f('y','Years',10)],v=>{const c=v.a*pow(1+v.r/100,v.y);return[['Same thing costs then',R(c)],['Today’s money will buy only',R(v.a/pow(1+v.r/100,v.y))+' worth']]});
add('Finance','📊','ROI',[f('i','Invested (₹)',100000),f('r','Returned (₹)',150000),f('y','Years',3)],v=>{const x=(v.r-v.i)/v.i*100;return[['Total ROI',P(x)],['Yearly (CAGR)',P((pow(v.r/v.i,1/v.y)-1)*100)],['Profit',R(v.r-v.i)]]});
add('Finance','⚖️','Break-even',[f('fx','Fixed costs (₹)',50000),f('p','Selling price per unit (₹)',200),f('c','Cost per unit (₹)',120)],v=>{const u=v.p>v.c?v.fx/(v.p-v.c):NaN;return[['Units to break even',isFinite(u)?N(Math.ceil(u),0):'Price must exceed cost'],['Revenue needed',R(u*v.p)]]});
add('Finance','🎯','Savings goal timeline',[f('g','Goal (₹)',500000),f('c','Saved so far (₹)',20000),f('m','Save per month (₹)',10000),f('r','Return (% per year)',6)],v=>{let b=v.c,n=0;while(b<v.g&&n<1200){b=b*(1+v.r/1200)+v.m;n++}return n>=1200?[['Result','Not reachable, raise monthly saving']]:[['Time needed',Math.floor(n/12)+' yr '+n%12+' mo'],['Months',N(n,0)]]});
add('Finance','🔥','Debt payoff',[f('b','Debt balance (₹)',200000),f('r','Interest (% per year)',18),f('p','Monthly payment (₹)',10000)],v=>{const m=v.r/1200;if(v.p<=v.b*m)return[['Result','Payment is below monthly interest. Raise it.']];let b=v.b,n=0,i=0;while(b>0&&n<1200){const x=b*m;i+=x;b=b+x-v.p;n++}return[['Months to be debt-free',N(n,0)],['Total interest',R(i)],['Total paid',R(v.b+i)]]});
add('Finance','🛟','Emergency fund',[f('e','Monthly expenses (₹)',30000),f('m','Months to cover',6)],v=>[['Target fund',R(v.e*v.m)],['Save per month for 12 months',R(v.e*v.m/12)]]);
add('Finance','🏖️','Retirement corpus',[f('a','Current age',28),f('ra','Retire at',60),f('e','Monthly expense today (₹)',40000),f('i','Inflation (%)',6),f('r','Return after retiring (%)',8),f('l','Live till age',85)],v=>{const e=v.e*pow(1+v.i/100,v.ra-v.a)*12,g=(1+v.r/100)/(1+v.i/100)-1,n=v.l-v.ra,c=g?e*(1-pow(1+g,-n))/g*(1+g):e*n;return[['Corpus needed',R(c)],['Yearly expense at retirement',R(e)]]});
add('Finance','💼','Salary in-hand',[f('g','Monthly gross (₹)',60000),f('b','Basic (% of gross)',50),f('t','Tax / other deductions per month (₹)',3000)],v=>{const pf=Math.min(v.g*v.b/100*.12,1800);return[['In-hand salary',R(v.g-pf-v.t)],['PF (12%, capped ₹1,800)',R(pf)],['Yearly in-hand',R((v.g-pf-v.t)*12)]]});
add('Finance','⏱️','Hourly to monthly pay',[f('h','Hourly rate (₹)',500),f('w','Hours per week',40)],v=>[['Monthly',R(v.h*v.w*52/12)],['Yearly',R(v.h*v.w*52)],['Weekly',R(v.h*v.w)]]);
add('Finance','🧑‍💻','Freelance rate',[f('i','Income you want per month (₹)',80000),f('e','Business expenses per month (₹)',8000),f('h','Billable hours per month',100),f('t','Tax reserve (%)',15)],v=>{const x=(v.i+v.e)/(1-v.t/100)/v.h;return[['Charge per hour',R(x)],['Per 8-hour day',R(x*8)]]});
add('Finance','🔄','Subscription cost over time',[f('p','Price per month (₹)',299),f('y','Years',5)],v=>[['Total over period',R(v.p*12*v.y)],['Per year',R(v.p*12)]]);

/* ---------- DAILY ---------- */
add('Daily','％','Percentage',[f('m','Type',0,'select',['X% of Y','X is what % of Y','% change from X to Y']),f('x','X',20),f('y','Y',500)],v=>v.m==0?[[v.x+'% of '+v.y,N(v.x*v.y/100,4)]]:v.m==1?[['Percent',P(v.x/v.y*100)]]:[['Change',P((v.y-v.x)/v.x*100)]]);
add('Daily','🏷️','Discount / sale price',[f('p','Price (₹)',2000),f('d','Discount (%)',30),f('e','Extra discount (%)',10)],v=>{const a=v.p*(1-v.d/100)*(1-v.e/100);return[['You pay',R(a)],['You save',R(v.p-a)],['Total off',P((v.p-a)/v.p*100)]]});
add('Daily','🍽️','Tip and bill split',[f('b','Bill (₹)',2400),f('t','Tip (%)',10),f('n','People',4)],v=>{const t=v.b*(1+v.t/100);return[['Each person pays',R(t/v.n)],['Total with tip',R(t)],['Tip',R(t-v.b)]]});
add('Daily','🎂','Age',[f('d','Date of birth','2000-01-01','date')],v=>{const b=new Date(v.d),n=new Date(),[y,m,d]=ymd(b,n),days=Math.floor((n-b)/864e5);let nx=new Date(n.getFullYear(),b.getMonth(),b.getDate());if(nx<=n)nx.setFullYear(n.getFullYear()+1);return[['Age',y+' y '+m+' m '+d+' d'],['Days lived',N(days,0)],['Next birthday in',Math.ceil((nx-n)/864e5)+' days']]});
add('Daily','📆','Date difference',[f('a','From',today(),'date'),f('b','To','2027-01-01','date')],v=>{const a=new Date(v.a),b=new Date(v.b),[y,m,d]=ymd(a<b?a:b,a<b?b:a);return[['Days',N(Math.abs(Math.round((b-a)/864e5)),0)],['Weeks',N(Math.abs((b-a)/864e5/7),1)],['Years/months/days',y+' y '+m+' m '+d+' d']]});
add('Daily','⛽','Fuel cost',[f('d','Distance (km)',300),f('m','Mileage (km/litre)',18),f('p','Fuel price per litre (₹)',100)],v=>{const l=v.d/v.m;return[['Fuel cost',R(l*v.p)],['Fuel needed',N(l)+' L'],['Cost per km',R(v.p/v.m)]]});
const U=[['km → miles',x=>x*.621371],['miles → km',x=>x/.621371],['kg → pounds',x=>x*2.20462],['pounds → kg',x=>x/2.20462],['°C → °F',x=>x*9/5+32],['°F → °C',x=>(x-32)*5/9],['cm → inches',x=>x/2.54],['inches → cm',x=>x*2.54],['metres → feet',x=>x*3.28084],['feet → metres',x=>x/3.28084],['litres → gallons (US)',x=>x*.264172],['gallons (US) → litres',x=>x/.264172],['km/h → m/s',x=>x/3.6],['GB → MB',x=>x*1024]];
add('Daily','📏','Unit converter',[f('c','Convert',0,'select',U.map(u=>u[0])),f('x','Value',1)],v=>[['Result',N(U[v.c][1](v.x),6)]]);
add('Daily','🛒','Price per unit compare',[f('a','Pack A price (₹)',120),f('q','Pack A quantity',500),f('b','Pack B price (₹)',210),f('r','Pack B quantity',1000)],v=>{const x=v.a/v.q,y=v.b/v.r;return[['Better deal',x<y?'Pack A':x>y?'Pack B':'Same'],['A per unit',R(x)],['B per unit',R(y)],['You save',P(Math.abs(x-y)/Math.max(x,y)*100)]]});
add('Daily','💡','Appliance electricity',[f('w','Power (watts)',1500),f('h','Hours per day',3),f('r','Rate per unit (₹/kWh)',8)],v=>{const k=v.w*v.h*30/1000;return[['Monthly cost',R(k*v.r)],['Units per month',N(k)+' kWh'],['Yearly cost',R(k*v.r*12)]]});
add('Daily','🧳','Trip cost splitter',[f('t','Total trip cost (₹)',24000),f('n','People',6)],v=>[['Each person pays',R(v.t/v.n)]]);
add('Daily','🚲','Commute cost',[f('d','One-way distance (km)',12),f('n','Working days per month',24),f('bm','Bike mileage (km/L)',45),f('cm','Car mileage (km/L)',15),f('p','Petrol price (₹/L)',100),f('t','Transit fare per trip (₹)',30)],v=>{const km=v.d*2*v.n;return[['Bike per month',R(km/v.bm*v.p)],['Car per month',R(km/v.cm*v.p)],['Transit per month',R(v.t*2*v.n)]]});
add('Daily','⏳','How long will it last',[f('t','Total quantity (kg, L, units)',14.2),f('d','Used per day',0.5)],v=>[['Lasts',N(v.t/v.d,1)+' days'],['Finishes on',new Date(Date.now()+v.t/v.d*864e5).toDateString()]]);

/* ---------- HEALTH ---------- */
add('Health','⚕️','BMI',[f('w','Weight (kg)',70),f('h','Height (cm)',170)],v=>{const b=v.w/pow(v.h/100,2);return[['BMI',N(b,1)],['Category',b<18.5?'Underweight':b<25?'Normal':b<30?'Overweight':'Obese'],['Healthy weight range',N(18.5*pow(v.h/100,2),1)+' to '+N(24.9*pow(v.h/100,2),1)+' kg']]});
add('Health','🍎','Calories / BMR',[f('s','Sex',0,'select',['Male','Female']),f('a','Age',25),f('w','Weight (kg)',70),f('h','Height (cm)',170),f('l','Activity',1,'select',['Sedentary','Light exercise','Moderate','Very active'])],v=>{const b=10*v.w+6.25*v.h-5*v.a+(v.s?-161:5),t=b*[1.2,1.375,1.55,1.725][v.l];return[['Daily calories to maintain',N(t,0)+' kcal'],['BMR',N(b,0)+' kcal'],['To lose weight',N(t-500,0)+' kcal'],['To gain weight',N(t+500,0)+' kcal']]});
add('Health','💧','Water intake',[f('w','Weight (kg)',70),f('a','Activity',0,'select',['Normal','Active'])],v=>{const l=v.w*.033+(v.a?.5:0);return[['Per day',N(l,1)+' litres'],['Glasses (250 ml)',N(l*4,0)]]});
add('Health','🤰','Pregnancy due date',[f('d','First day of last period',today(),'date')],v=>{const d=new Date(new Date(v.d).getTime()+280*864e5);return[['Due date',d.toDateString()],['Weeks now',N(Math.floor((Date.now()-new Date(v.d))/864e5/7),0)]]});
add('Health','🏃','Ideal weight',[f('h','Height (cm)',170),f('s','Sex',0,'select',['Male','Female'])],v=>{const i=v.h/2.54-60,w=(v.s?45.5:50)+2.3*Math.max(i,0);return[['Ideal weight',N(w,1)+' kg']]});

/* ---------- LAND & HOME ---------- */
const L=[['Square feet',1],['Square metre',10.7639],['Square yard (gaj)',9],['Cent',435.6],['Guntha',1089],['Acre',43560],['Hectare',107639.1],['Bigha (approx 27,000 sq ft, varies by state)',27000]];
add('Land & Home','🌾','Land unit converter',[f('x','Value',1),f('u','From',5,'select',L.map(l=>l[0]))],v=>{const s=v.x*L[v.u][1];return L.map(l=>[l[0].split(' (')[0],N(s/l[1],4)])});
add('Land & Home','📐','Area (rectangle)',[f('l','Length (ft)',40),f('w','Width (ft)',30)],v=>[['Square feet',N(v.l*v.w)],['Square metre',N(v.l*v.w/10.7639)],['Square yards',N(v.l*v.w/9)],['Guntha',N(v.l*v.w/1089,4)]]);
add('Land & Home','🪣','Land price per sq ft',[f('p','Total price (₹)',1500000),f('a','Area',2,'number'),f('u','Area unit',3,'select',L.map(l=>l[0]))],v=>{const s=v.a*L[v.u][1];return[['Price per sq ft',R(v.p/s)],['Price per acre',R(v.p/s*43560)],['Price per guntha',R(v.p/s*1089)]]});
add('Land & Home','🎨','Paint needed',[f('l','Room length (ft)',14),f('w','Room width (ft)',12),f('h','Height (ft)',10),f('o','Doors + windows',3),f('c','Coats',2)],v=>{const a=2*(v.l+v.w)*v.h-v.o*20;return[['Wall area',N(a)+' sq ft'],['Paint needed',N(a*v.c/100,1)+' litres']]});
add('Land & Home','🧱','Tiles needed',[f('l','Room length (ft)',12),f('w','Room width (ft)',10),f('tl','Tile length (inch)',24),f('tw','Tile width (inch)',24),f('x','Wastage (%)',10)],v=>{const n=v.l*v.w*144/(v.tl*v.tw)*(1+v.x/100);return[['Tiles needed',N(Math.ceil(n),0)],['Floor area',N(v.l*v.w)+' sq ft']]});

/* ---------- EDUCATION ---------- */
add('Education','🎓','CGPA to percentage',[f('c','CGPA',8.2),f('m','Multiplier (CBSE 9.5)',9.5)],v=>[['Percentage',P(v.c*v.m)]]);
add('Education','📝','Marks percentage',[f('o','Marks obtained',420),f('t','Total marks',500)],v=>[['Percentage',P(v.o/v.t*100)]]);
add('Education','🗓️','Attendance',[f('a','Classes attended',60),f('t','Total classes',80),f('r','Required (%)',75)],v=>{const p=v.a/v.t*100;return[['Attendance',P(p)],p>=v.r?['Classes you can skip',N(Math.floor(v.a*100/v.r-v.t),0)]:['Classes you must attend',N(Math.ceil((v.r*v.t-100*v.a)/(100-v.r)),0)]]});
add('Education','🏫','GPA (4.0 scale)',[f('g','Grades (4,3.7,3.3...) comma separated','4,3.7,3.3,3','text'),f('c','Credits comma separated','3,3,4,2','text')],v=>{const g=v.g.split(',').map(Number),c=v.c.split(',').map(Number);return[['GPA',N(g.reduce((s,x,i)=>s+x*c[i],0)/c.reduce((s,x)=>s+x,0),2)]]});

/* ---------- MATH & TECH ---------- */
const ID=['sin','cos','tan','sqrt','log','ln','pi','e','abs'];
const ev=s=>{s=s.replace(/\s/g,'').replace(/π/g,'pi').replace(/\^/g,'**').replace(/(\d)%/g,'($1/100)');if(!s)return'';if(!/^[0-9a-z+\-*/().,]*$/i.test(s)||(s.match(/[a-z]+/gi)||[]).some(w=>!ID.includes(w)))throw 0;const D=Math.PI/180;return Function(...ID,'"use strict";return('+s+')')(x=>Math.sin(x*D),x=>Math.cos(x*D),x=>Math.tan(x*D),Math.sqrt,Math.log10,Math.log,Math.PI,Math.E,Math.abs)};
add('Math & Tech','🔢','Basic + scientific calculator',[f('x','Expression (angles in degrees)','12*(3+4)^2','text')],v=>{const r=ev(v.x);return[['Answer',N(r,10)]]},['7','8','9','/','(',')','4','5','6','*','sin(','cos(','1','2','3','-','tan(','sqrt(','0','.','^','+','log(','ln(','π','e','%','C','⌫']);
add('Math & Tech','🔺','Quadratic equation',[f('a','a',1),f('b','b',-3),f('c','c',2)],v=>{const d=v.b*v.b-4*v.a*v.c;if(d<0)return[['Roots','Complex, '+N(-v.b/2/v.a,3)+' ± '+N(Math.sqrt(-d)/2/v.a,3)+'i']];return[['x1',N((-v.b+Math.sqrt(d))/2/v.a,6)],['x2',N((-v.b-Math.sqrt(d))/2/v.a,6)],['Discriminant',N(d)]]});
add('Math & Tech','📉','Average and statistics',[f('x','Numbers separated by commas','4, 8, 15, 16, 23, 42','text')],v=>{const a=v.x.split(',').map(Number).filter(isFinite).sort((p,q)=>p-q),n=a.length,m=a.reduce((s,x)=>s+x,0)/n;return[['Mean',N(m,4)],['Median',N(n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2,4)],['Sum',N(a.reduce((s,x)=>s+x,0),4)],['Min / Max',N(a[0])+' / '+N(a[n-1])],['Std deviation',N(Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/n),4)]]});
add('Math & Tech','🧩','Binary / hex converter',[f('x','Decimal number',255)],v=>{const n=Math.trunc(v.x);return[['Binary',n.toString(2)],['Octal',n.toString(8)],['Hexadecimal',n.toString(16).toUpperCase()]]});
add('Math & Tech','🔟','Fraction to decimal',[f('a','Numerator',3),f('b','Denominator',8)],v=>[['Decimal',N(v.a/v.b,8)],['Percent',P(v.a/v.b*100)]]);

/* ---------- UI ---------- */
const $=s=>document.querySelector(s);
const cats=['All',...new Set(C.map(c=>c.cat))];
let cat='All';
function draw(){
  const q=$('#q').value.toLowerCase().trim();
  const l=C.filter(c=>(cat=='All'||c.cat==cat)&&(c.name+c.cat).toLowerCase().includes(q));
  $('#count').textContent=l.length+' of '+C.length+' calculators';
  $('#list').innerHTML='';
  l.forEach(c=>{const b=document.createElement('button');b.className='card';b.innerHTML='<i>'+c.icon+'</i><b>'+c.name+'</b><small>'+c.cat+'</small>';b.onclick=()=>open(c);$('#list').append(b)});
  if(!l.length)$('#list').innerHTML='<p>Nothing found. Try another word.</p>';
}
$('#chips').innerHTML='';
cats.forEach(c=>{const b=document.createElement('button');b.textContent=c;b.className=c==cat?'on':'';b.onclick=()=>{cat=c;[...$('#chips').children].forEach(x=>x.className=x.textContent==c?'on':'');draw()};$('#chips').append(b)});
$('#q').oninput=draw;
function open(c){
  $('#ptitle').textContent=c.icon+' '+c.name;
  const F=$('#form');F.innerHTML='';
  const els={};
  c.fields.forEach(d=>{
    const l=document.createElement('label');l.textContent=d.l;
    let i;
    if(d.t=='select'){i=document.createElement('select');d.o.forEach((o,k)=>i.add(new Option(o,k)));i.value=d.v}
    else{i=document.createElement('input');i.type=d.t;i.value=d.v;if(d.t=='number'){i.step='any';i.inputMode='decimal'}}
    i.oninput=i.onchange=run;els[d.k]=i;F.append(l,i)});
  if(c.keys){const k=document.createElement('div');k.className='keys';c.keys.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{const i=els.x;i.value=t=='C'?'':t=='⌫'?i.value.slice(0,-1):i.value+t;run()};k.append(b)});F.append(k)}
  function run(){
    const v={};c.fields.forEach(d=>v[d.k]=d.t=='number'||d.t=='select'?parseFloat(els[d.k].value):els[d.k].value);
    let r;try{r=c.fn(v)}catch(e){r=null}
    const o=$('#out');o.innerHTML='';
    if(!r||r.some(x=>x[1]==='NaN'||x[1]==='undefined')){o.innerHTML='<p class="err">Check your numbers and try again.</p>';return}
    r.forEach((x,i)=>{const d=document.createElement('div');d.className=i?'row':'big';d.innerHTML=i?'<small>'+x[0]+'</small><b>'+x[1]+'</b>':'<small>'+x[0]+'</small><strong>'+x[1]+'</strong>';o.append(d)})}
  run();$('#panel').hidden=false;document.body.style.overflow='hidden';
}
const shut=()=>{$('#panel').hidden=true;document.body.style.overflow=''};
$('#close').onclick=shut;
$('#panel').onclick=e=>{if(e.target.id=='panel')shut()};
document.onkeydown=e=>{if(e.key=='Escape')shut()};
draw();

/* ---------- INSTALL (PWA) ---------- */
let dp;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#install').hidden=false});
$('#install').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null;$('#install').hidden=true}};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone){$('#ios').hidden=false;setTimeout(()=>$('#ios').hidden=true,8000)}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
