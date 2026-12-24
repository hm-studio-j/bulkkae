// 은은한 움직임. 카페24 몰과 같은 속도로, 높이는 더 작게.
// 끄려면 각 페이지 맨 아래의 <script src="motion.js"></script> 한 줄만 지우면 됨
{
const css=`
.gnb .ask,.g a,.go a,.shop a,.arr button,.cat button{transition:background .2s,border-color .2s,color .2s}
@media (hover:hover){
  .g a:hover,.go a:hover,.w .shop a:hover{background:var(--red);border-color:var(--red);color:#fff}
}
@media (prefers-reduced-motion:no-preference){
  .mv{opacity:0;transform:translateY(36px)}
  .mv.on{opacity:1;transform:none;transition:opacity .9s ease-out var(--d,0s),transform 1.1s cubic-bezier(.16,1,.3,1) var(--d,0s)}
  .btn svg,button.go svg,.more svg,.back svg,.arr svg{transition:transform .25s}
  .s-menu .items img,.row img,.menu li img,.slot img,.w .c img,.chars img{transition:transform .45s cubic-bezier(.2,.8,.2,1)}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){.mv{transform:translateY(24px)}}
@media (hover:hover) and (prefers-reduced-motion:no-preference){
  .btn.buy:hover svg,.btn.ask:hover svg,button.go:hover svg,.more:hover svg,.arr button:last-child:hover svg{transform:translateX(4px)}
  .back:hover svg,.arr button:first-child:hover svg{transform:translateX(-4px)}
  .s-menu .items div:hover img,.row a:hover img,.menu li:hover img,.w .c li:hover img{transform:scale(1.03)}
  .slot:hover img{transform:scale(1.04)}
  .chars li:hover img{transform:scale(1.05) rotate(-3deg)}
  .row{padding-top:10px;margin-top:-10px}
}
@media print{.mv{opacity:1!important;transform:none!important}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 메인은 PC에서 화면 단위로 넘어가며 이미 떠오르므로, 일반 스크롤이 되는 휴대폰과 태블릿에서만 적용
const small=matchMedia('(max-width:1100px), (max-height:620px)'),home=document.querySelector('main .sec');
if(!calm&&!(home&&!small.matches)){
  // 하나씩 차례로 떠오르는 묶음
  const GROUP='.chars,.grid,.packs,.c,.w ol,.w dl,.menu ul,.do ul,main>div>dl,.s-menu .items,.s-start .path,.s-start .flow';
  const BLOCK='.w>h2,.w>div>*,.b>*,.b>.full>*,.group>*,.menu>*,.do>*,.g,main>.more,main>div>h2,.sec:not(.s-hero):not(.s-ask) .stage>*:not(.sr)';
  const picks=new Set();
  document.querySelectorAll(BLOCK+','+GROUP).forEach(e=>{
    if(e.matches(GROUP))[...e.children].forEach(c=>picks.add(c));
    else if(!e.querySelector(GROUP))picks.add(e);
  });
  // 바깥 상자와 안쪽이 겹쳐 두 번 움직이지 않게 안쪽만 남김
  const list=[...picks].filter(e=>![...picks].some(x=>x!==e&&e.contains(x)));
  const show=e=>{
    e.classList.add('on');
    setTimeout(()=>{e.classList.remove('mv','on');e.style.removeProperty('--d')},1700);
  };
  // 처음부터 보이는 내용은 그대로 두고, 화면 아래쪽 내용만 기다림
  let wait=list.filter(e=>e.getBoundingClientRect().top>innerHeight*.92);
  wait.forEach(e=>e.classList.add('mv'));
  // 화면에 들어왔거나 이미 지나친 내용은 모두 보여 줌. 맨 아래에 닿으면 남은 것도 전부
  const check=()=>{
    if(!wait.length)return;
    const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
    let n=0;
    wait=wait.filter(e=>{
      const r=e.getBoundingClientRect();
      if(!end&&r.top>innerHeight*.96)return true;
      if(r.bottom>0)e.style.setProperty('--d',Math.min(n++,4)*.08+'s');
      show(e);
      return false;
    });
  };
  ['scroll','resize','load'].forEach(k=>addEventListener(k,check,{passive:true}));
  document.addEventListener('focusin',check);
  if(home)small.addEventListener('change',()=>{wait.forEach(e=>e.classList.remove('mv'));wait=[]});
}
}
