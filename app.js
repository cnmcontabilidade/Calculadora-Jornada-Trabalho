
(function(){
"use strict";
/* ---------- datas ---------- */
var EVENTS=[
 {d:"2026-12-15",dt:"15/12/2026",ev:"Último dia para acordo ou convenção coletiva celebrado afastar a regra temporária das 8h24."},
 {d:"2026-12-16",dt:"16/12/2026",ev:"Começam as 42 horas semanais e as 2 folgas. Cláusulas coletivas incompatíveis deixam de valer."},
 {d:"2027-03-16",dt:"16/03/2027",ev:"Fim dos 90 dias para sindicatos e empresas revisarem contrapartidas dos acordos."},
 {d:"2027-12-15",dt:"15/12/2027",ev:"Último dia da regra temporária de até 8h24 por dia."},
 {d:"2027-12-16",dt:"16/12/2027",ev:"Limite cai para 40 horas semanais e 8 horas por dia."}
];
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function parse(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
(function(){
  var t=today(),tl=document.getElementById("tl"),nextIdx=-1;
  EVENTS.forEach(function(e,i){if(nextIdx<0&&parse(e.d)>=t)nextIdx=i});
  EVENTS.forEach(function(e,i){
    var li=document.createElement("li");
    li.className=(i===nextIdx?"next":(parse(e.d)<t?"past":""));
    li.innerHTML='<div class="dt">'+e.dt+'</div><div class="ev">'+e.ev+'</div>'+(i===nextIdx?'<span class="tag">Próxima data</span>':'');
    tl.appendChild(li);
  });
  var start=parse("2026-12-16"),c=document.getElementById("count"),days=Math.round((start-t)/86400000);
  if(days>1)c.innerHTML="<b>"+days+"</b><span>dias para a nova jornada</span>";
  else if(days===1)c.innerHTML="<b>1</b><span>dia para a nova jornada</span>";
  else if(days===0)c.innerHTML="<b>Hoje</b><span>começa a nova jornada</span>";
  else c.innerHTML="<b>42h</b><span>jornada em vigor desde 16/12/2026</span>";
})();

/* ---------- FAQ ---------- */
var CATS=[["prazos","Prazos"],["jornada","Horas por dia e semana"],["folgas","Folgas"],["salario","Salário e folha"],["sindicato","Sindicato e acordos"],["especiais","Casos especiais"],["formal","Como formalizar"]];
var FAQ=[
 {c:"prazos",q:"Quando a nova jornada começa?",a:"<p>Em <strong>16/12/2026</strong>. A partir dessa data, ninguém pode trabalhar mais de <strong>42 horas por semana</strong>, e todos passam a ter <strong>2 folgas remuneradas</strong> semanais, uma delas de preferência no domingo.</p><p>Em <strong>16/12/2027</strong> vem a segunda etapa: o limite cai para <strong>40 horas</strong> semanais. Entidades empresariais pediram mais prazo ao STF, mas as datas foram mantidas.</p>",s:"Emenda Constitucional 141/2026, arts. 1º, 6º e 10; Portaria MTE 2.041/2026, art. 16"},
 {c:"prazos",q:"Quais normas regulam a nova jornada?",a:"<p>Além da Emenda Constitucional 141/2026, já valem:</p><ul><li>a <strong>decisão do STF</strong> de 12/11/2026, que criou a regra temporária das 8h24 e definiu prazos de transição;</li><li>o <strong>Decreto 13.173/2026</strong>, que fixou o novo cálculo do valor da hora;</li><li>a <strong>Portaria MTE 2.041/2026</strong>, que detalhou as regras das folgas, do pagamento do repouso e dos acordos.</li></ul><p>A decisão do STF é provisória e ainda será analisada pelo Plenário. A CNM Contabilidade acompanha e avisa se algo mudar.</p>",s:"Decisão cautelar nas ADIs 8.041 e 8.042; Decreto 13.173/2026; Portaria MTE 2.041/2026"},
 {c:"prazos",q:"Existe prazo mínimo para avisar a equipe da nova escala?",a:"<p>A lei não define um prazo mínimo de aviso para mudança de horário. O que importa é que, em 16/12/2026, a nova jornada já esteja em prática e documentada.</p><p>Nossa recomendação: definir a escala o quanto antes, comunicar a equipe e formalizar a mudança antes de 16/12.</p>",s:"CLT, art. 468"},

 {c:"jornada",q:"Quantas horas por dia o colaborador pode trabalhar?",a:"<p>O limite continua sendo de <strong>8 horas por dia</strong>. Durante a transição, o STF criou uma regra temporária: a empresa sem acordo ou convenção coletiva celebrado até 15/12/2026 pode distribuir as 42 horas em <strong>5 dias de até 8h24</strong>, até 15/12/2027.</p><p>Dias mais curtos são sempre permitidos.</p>",s:"Constituição, art. 7º, XIII; decisão do STF, item I",p:"cinco"},
 {c:"jornada",q:"Preciso pagar hora extra pelos 24 minutos que passam de 8 horas?",a:"<p>Não, desde que a empresa siga o modelo da regra temporária: 5 dias de até 8h24. Esses 24 minutos não têm adicional de hora extra. Eles são horas normais, já pagas pelo salário.</p><p>Se algum dia passar de 8h24, aí sim o excedente é hora extra.</p>",s:"Decisão do STF, item I",p:"tarde"},
 {c:"jornada",q:"Posso fazer 4 dias de 9 horas e folgar mais um dia?",a:"<p>Só com <strong>acordo ou convenção coletiva</strong> com o sindicato. Sem isso, nenhum dia pode passar de 8h24.</p><p>Acordo individual com o colaborador não basta nesse caso. Em <strong>atividades insalubres</strong>, o acordo precisa autorizar a prorrogação da jornada de forma expressa. O caminho é negociar com o sindicato, com o apoio de um advogado trabalhista.</p>",s:"Emenda 141/2026, art. 7º; decisão do STF, item I; Portaria MTE 2.041/2026, art. 15"},
 {c:"jornada",q:"Minha equipe pode trabalhar menos de 42 horas?",a:"<p>Sim. 42 horas é o máximo, não o mínimo. A empresa pode adotar uma jornada menor, sem reduzir o salário. A diferença não vira dívida do colaborador nem saldo negativo de banco de horas.</p><p>Exemplo: 4 dias de 8h24 e um sábado de 4 horas somam 37h36 e estão dentro das regras.</p>",s:"Constituição, art. 7º, XIII",p:"sabado"},
 {c:"jornada",q:"O horário de almoço muda?",a:"<p>Não. Continuam as regras da CLT:</p><ul><li>mais de 6 horas de trabalho: intervalo mínimo de 1 hora (máximo de 2, salvo acordo escrito);</li><li>entre 4 e 6 horas: 15 minutos;</li><li>entre um dia e outro: pelo menos 11 horas de descanso.</li></ul><p>O intervalo não conta como hora trabalhada.</p>",s:"CLT, arts. 66 e 71"},

 {c:"folgas",q:"Como dar as 2 folgas se a empresa abre de segunda a sábado?",a:"<p>A solução mais simples é manter o domingo como folga de todos e <strong>espalhar a segunda folga</strong> ao longo da semana: um colaborador folga na segunda, outro na terça, outro na quarta, e assim por diante.</p><ul><li>Revezem mensalmente quem fica com cada dia de folga.</li><li>Concentrem as folgas nos dias de menor movimento.</li><li>Para horários longos, usem dois turnos, como 8h às 17h24 e 9h36 às 19h.</li></ul>",s:"Constituição, art. 7º, XV",p:"sabado"},
 {c:"folgas",q:"Quanto tempo de descanso cada folga precisa ter?",a:"<p>Cada folga precisa ter <strong>24 horas seguidas</strong>, e as <strong>11 horas</strong> de descanso entre jornadas continuam valendo à parte. Na prática, entre o fim de um dia de trabalho e o início do próximo:</p><ul><li>uma folga: pelo menos <strong>35 horas</strong>;</li><li>duas folgas seguidas: pelo menos <strong>59 horas</strong>.</li></ul><p>Exemplo: quem sai sexta às 20h e volta segunda às 8h descansa 60 horas e está dentro da regra. Se saísse depois das 21h, ficaria abaixo.</p>",s:"Portaria MTE 2.041/2026, art. 4º, § 2º; CLT, art. 66"},
 {c:"folgas",q:"As duas folgas precisam ser seguidas? E no domingo?",a:"<p>Podem ser seguidas ou separadas, como for melhor para a operação. Uma delas deve ser, <strong>de preferência</strong>, no domingo.</p><ul><li>No <strong>comércio</strong>, a folga precisa cair no domingo pelo menos 1 vez a cada 3 semanas.</li><li>Nas <strong>demais atividades</strong>, de preferência 1 vez a cada 4 semanas.</li><li>Quem trabalha aos domingos precisa de <strong>escala de revezamento mensal</strong>, e para as mulheres a escala deve favorecer a folga no domingo a cada 15 dias.</li></ul><p>Ninguém deve trabalhar mais de 6 dias seguidos sem folga.</p>",s:"Portaria MTE 2.041/2026, arts. 4º e 5º"},
 {c:"folgas",q:"Posso juntar folgas para o colaborador tirar depois?",a:"<p>Só com <strong>acordo ou convenção coletiva</strong>. Mesmo assim, é preciso garantir a média de 2 folgas por semana no mês, o que significa pelo menos <strong>9 folgas</strong> em meses de 29, 30 ou 31 dias, e ninguém pode trabalhar mais de <strong>6 dias seguidos</strong>.</p><p>Nos primeiros 90 dias a partir de 16/12/2026, se a negociação com o sindicato for comprovadamente frustrada, o governo pode publicar regras provisórias. As folgas podem ser adiadas, mas <strong>nunca eliminadas</strong>.</p>",s:"Portaria MTE 2.041/2026, art. 4º, §§ 3º e 4º; decisão do STF, item IV"},
 {c:"folgas",q:"E se o colaborador trabalhar no dia de folga ou no feriado?",a:"<p>O feriado não substitui nenhuma das 2 folgas da semana. Se o colaborador trabalhar em dia de folga ou feriado, a empresa deve dar outra folga <strong>na mesma semana</strong> ou pagar o dia <strong>em dobro</strong>.</p>",s:"Portaria MTE 2.041/2026, art. 5º, § 6º; Lei 605/1949"},
 {c:"folgas",q:"As férias podem começar em qualquer dia?",a:"<p>Não. As férias não podem começar nos <strong>2 dias antes de um feriado ou de um dia de folga</strong>. Com duas folgas por semana, sobram menos dias possíveis para o início das férias, então vale conferir a escala do colaborador antes de marcar.</p>",s:"Portaria MTE 2.041/2026, art. 4º, § 5º; CLT, art. 134, § 3º"},

 {c:"salario",q:"Posso reduzir o salário proporcionalmente às horas?",a:"<p>Não. A redução de jornada não permite <strong>nenhum tipo de redução salarial</strong>, nem nominal, nem proporcional, inclusive nos pisos das categorias.</p>",s:"Emenda 141/2026, art. 2º; Portaria MTE 2.041/2026, art. 6º"},
 {c:"salario",q:"O que muda na folha de pagamento?",a:"<p>O salário fica igual, mas o <strong>valor da hora aumenta</strong>. O salário mensal passa a ser dividido por <strong>210</strong> (jornada de 42 horas) e, a partir de 16/12/2027, por <strong>200</strong> (40 horas). Isso afeta horas extras, faltas, adicional noturno e tudo o que é calculado por hora.</p><p>Quem ganha <strong>por hora, dia, tarefa ou comissão</strong> tem o valor ajustado para manter a remuneração mensal, com base na média dos 12 meses anteriores a 16/12/2026. A CNM Contabilidade faz esses ajustes na folha.</p>",s:"Decreto 13.173/2026, art. 5º; Portaria MTE 2.041/2026, art. 10"},
 {c:"salario",q:"A segunda folga aumenta o salário?",a:"<p>Não. As duas folgas da semana, juntas, são remuneradas como um dia de trabalho. Para quem recebe por mês, isso já está incluído no salário.</p>",s:"Portaria MTE 2.041/2026, art. 11"},
 {c:"salario",q:"O que acontece com o repouso quando há falta sem justificativa?",a:"<p>Quem falta sem justificativa na semana (de segunda a domingo) perde a remuneração do repouso, contada como um valor único. Faltas justificadas por lei, como atestado médico, não afetam o repouso.</p>",s:"Portaria MTE 2.041/2026, art. 12"},
 {c:"salario",q:"Quem for contratado depois precisa ganhar o mesmo que os antigos?",a:"<p>Não automaticamente. Manter o salário de quem teve a jornada reduzida não gera, por si só, direito de equiparação para quem for contratado depois em outras condições. Ficam ressalvados os casos de equiparação previstos em lei.</p>",s:"Decisão do STF, item III"},

 {c:"sindicato",q:"Meus acordos de compensação ou banco de horas continuam valendo?",a:"<p>As cláusulas <strong>incompatíveis</strong> com a nova jornada deixam de valer em <strong>16/12/2026</strong>, tanto em convenções e acordos coletivos quanto em acordos individuais de compensação, banco de horas e 12x36. Exemplo: o acordo para trabalhar 8h48 de segunda a sexta e folgar no sábado, feito para 44 horas.</p><p>As demais cláusulas e as condições mais favoráveis ao trabalhador continuam valendo.</p>",s:"Emenda 141/2026, art. 3º; Portaria MTE 2.041/2026, art. 13"},
 {c:"sindicato",q:"E o saldo do banco de horas que já existe?",a:"<p>O saldo acumulado até <strong>15/12/2026</strong> é compensado ou pago conforme as regras do acordo que criou o banco de horas. As horas trabalhadas a partir de 16/12/2026 já seguem os novos limites.</p><p>Vale conferir a convenção da sua categoria: em algumas, o banco de horas só é válido com acordo coletivo.</p>",s:"Portaria MTE 2.041/2026, art. 13, § 5º"},
 {c:"sindicato",q:"O que são os 90 dias que estão falando?",a:"<p>É um prazo, contado de 16/12/2026, para sindicatos e empresas, se quiserem, <strong>renegociarem os benefícios</strong> dados em troca das cláusulas de jornada que caíram.</p><p>Não é carência para manter a jornada antiga. E, mesmo sem renegociação, a empresa não pode cortar esses benefícios por conta própria.</p>",s:"Decisão do STF, item II"},
 {c:"sindicato",q:"Quando preciso de acordo com o sindicato?",a:"<p>Não precisa se a empresa seguir a regra geral: 5 dias de até 8h24 e 2 folgas por semana.</p><p>Precisa de acordo ou convenção coletiva para:</p><ul><li>dias com mais de 8h24;</li><li>adiar ou acumular folgas;</li><li>banco de horas com compensação em mais de 6 meses, ou sempre que a convenção da categoria exigir.</li></ul><p>Em <strong>atividades insalubres</strong>, o acordo precisa autorizar expressamente a prorrogação da jornada. E quem adotar compensação ou prorrogação deve revisar o PGR (programa de gerenciamento de riscos).</p>",s:"Emenda 141/2026, art. 7º; CLT, art. 59; Portaria MTE 2.041/2026, arts. 14 e 15"},

 {c:"especiais",q:"A escala 12x36 continua permitida?",a:"<p>Sim, com previsão em convenção ou acordo coletivo. Quando a média semanal do mês passar do limite (42 horas, e 40 a partir de 16/12/2027), as horas a mais precisam ser <strong>compensadas ou pagas como extras</strong>.</p><p>Na 12x36, a média é de 42 horas por semana, mas em meses de 31 dias podem cair 16 plantões e passar do limite. A partir de 2027, com 40 horas, passa todos os meses. O teste de escala deste guia não avalia esse regime: fale com a CNM Contabilidade.</p>",s:"Decreto 13.173/2026, art. 3º; Portaria MTE 2.041/2026, art. 8º"},
 {c:"especiais",q:"Vale para empregados domésticos?",a:"<p>Sim. As novas regras valem para empregados urbanos, rurais e <strong>domésticos</strong>, inclusive na escala 12x36.</p>",s:"Decreto 13.173/2026, art. 1º; Portaria MTE 2.041/2026, art. 8º"},
 {c:"especiais",q:"E quem trabalha em turnos de revezamento?",a:"<p>Quem trabalha em turnos ininterruptos de revezamento tem jornada de <strong>6 horas por dia</strong>, salvo negociação coletiva. Em qualquer caso, valem o limite semanal e as 2 folgas.</p>",s:"Decreto 13.173/2026, art. 2º; Portaria MTE 2.041/2026, art. 7º"},
 {c:"especiais",q:"Quem já trabalha 40 horas ou menos muda alguma coisa?",a:"<p>A jornada continua a mesma, sem redução proporcional, mas o colaborador passa a ter as <strong>2 folgas</strong> semanais. Se hoje trabalha 6 dias, as horas precisam ser redistribuídas em até 5.</p>",s:"Emenda 141/2026, art. 4º; Portaria MTE 2.041/2026, art. 6º, § 2º"},
 {c:"especiais",q:"E profissões com jornada própria, como técnicos em radiologia?",a:"<p>Continuam com a jornada definida na lei da profissão, que já é menor. Técnicos em radiologia, por exemplo, têm 24 horas semanais e convenção coletiva própria.</p><p>Se for contratar alguém nessas profissões, consulte a CNM Contabilidade antes.</p>",s:"Lei 7.394/1985, art. 14"},
 {c:"especiais",q:"Estagiários entram na nova jornada?",a:"<p>Não. Estagiários não são empregados: seguem a lei do estágio e o termo de compromisso, com limite de 6 horas por dia e 30 por semana.</p>",s:"Lei 11.788/2008, art. 10"},
 {c:"especiais",q:"Gerentes com salário alto têm regra diferente?",a:"<p>Quem tem diploma de nível superior e remuneração de pelo menos 2,5 vezes o teto do INSS fica fora das regras de duração e controle de jornada. Para quem tem remuneração variável, vale a média dos últimos 12 meses.</p><p>Se a empresa controlar a jornada dessas pessoas, as regras se aplicam normalmente. E as <strong>2 folgas continuam obrigatórias</strong> em qualquer caso.</p>",s:"Emenda 141/2026, art. 8º; Portaria MTE 2.041/2026, art. 9º"},
 {c:"especiais",q:"Microempresa e empresa de pequeno porte têm regra especial?",a:"<p>Ainda não. O STF pediu ao Congresso uma lei com tratamento diferenciado em até 180 dias, mas essa lei não poderá reduzir a jornada semanal nem as 2 folgas. Até lá, as regras e datas são as mesmas para todos.</p>",s:"Decisão do STF, item VI"},

 {c:"formal",q:"Preciso refazer os contratos de trabalho?",a:"<p>Não é obrigatório: a nova jornada vale automaticamente para todos os contratos. O que a empresa precisa fazer é <strong>atualizar a jornada no eSocial</strong> e no controle de ponto, e ajustar a folha.</p><p>Mas recomendamos um <strong>aditivo ao contrato</strong> de cada colaborador, principalmente se a escala mudar dias ou horários de trabalho. Ele registra a concordância do colaborador com a nova escala e protege a empresa em caso de questionamento futuro.</p>",s:"Emenda 141/2026, art. 2º; CLT, art. 468; Portaria MTE 2.041/2026, art. 18"},
 {c:"formal",q:"Quem faz o quê nessa mudança?",a:"<ul><li><strong>Sua empresa:</strong> monta a escala, comunica a equipe e colhe as assinaturas.</li><li><strong>CNM Contabilidade:</strong> orienta sobre as regras, elabora os aditivos, atualiza o eSocial e ajusta a folha.</li><li><strong>Advogado trabalhista:</strong> negocia e registra acordo coletivo com o sindicato, quando a empresa quiser um modelo diferente da regra geral.</li></ul>",s:""}
];


function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function strip(h){var d=document.createElement("div");d.innerHTML=h;return d.textContent}
FAQ.forEach(function(f,i){f.id="q"+i;f.txt=norm(f.q+" "+strip(f.a))});
var activeCat="all",query="";
var chipsEl=document.getElementById("chips"),faqEl=document.getElementById("faq"),searchEl=document.getElementById("search");
function buildChips(){
  chipsEl.innerHTML="";
  [["all","Todos"]].concat(CATS).forEach(function(c){
    var n=c[0]==="all"?FAQ.length:FAQ.filter(function(f){return f.c===c[0]}).length;
    var b=document.createElement("button");b.className="chip";b.dataset.cat=c[0];b.setAttribute("aria-pressed",c[0]===activeCat);
    b.innerHTML=c[1]+'<span class="n">'+n+'</span>';
    b.addEventListener("click",function(){activeCat=c[0];buildChips();renderFaq()});
    chipsEl.appendChild(b);
  });
}
function hl(text,q){if(!q)return text;var n=norm(text),i=n.indexOf(q);if(i<0)return text;return text.slice(0,i)+"<mark>"+text.slice(i,i+q.length)+"</mark>"+text.slice(i+q.length)}
function renderFaq(){
  var q=norm(query.trim()),html="",count=0;
  CATS.forEach(function(c){
    if(activeCat!=="all"&&activeCat!==c[0])return;
    var items=FAQ.filter(function(f){return f.c===c[0]&&(!q||f.txt.indexOf(q)>=0)});
    if(!items.length)return;
    html+='<div class="faqgroup"><h3>'+c[1]+'</h3>';
    items.forEach(function(f){
      count++;
      html+='<details class="q" id="'+f.id+'"'+(q?" open":"")+'><summary>'+hl(f.q,q)+'</summary><div class="a">'+f.a+
        (f.p?'<p class="try"><button class="btn solid" data-try="'+f.p+'">Ver exemplo no teste de escala</button></p>':'')+
        (f.s?'<p class="src">Base: '+f.s+'</p>':'')+'</div></details>';
    });
    html+='</div>';
  });
  faqEl.innerHTML=count?html:'<p class="none">Nenhuma pergunta encontrada para “'+query.replace(/[<>&]/g,"")+'”. Tente outra palavra ou fale com a CNM Contabilidade.</p>';
}
searchEl.addEventListener("input",function(){query=searchEl.value;renderFaq()});
document.getElementById("openall").addEventListener("click",function(){
  var all=faqEl.querySelectorAll("details.q"),anyClosed=Array.prototype.some.call(all,function(d){return !d.open});
  all.forEach(function(d){d.open=anyClosed});this.textContent=anyClosed?"Fechar todas":"Abrir todas";
});
faqEl.addEventListener("click",function(e){var b=e.target.closest("[data-try]");if(!b)return;state.days=preset(b.dataset.try);state.acordo="nao";save();fill();showTab("t-sim");window.scrollTo({top:0,behavior:"smooth"})});
buildChips();renderFaq();

/* ---------- abas ---------- */
var TABS=[["t-faq","p-faq"],["t-sim","p-sim"]];
function showTab(id){TABS.forEach(function(p){var on=p[0]===id;document.getElementById(p[0]).setAttribute("aria-selected",on);document.getElementById(p[1]).hidden=!on})}
TABS.forEach(function(p){document.getElementById(p[0]).addEventListener("click",function(){showTab(p[0])})});

/* ---------- simulador ---------- */
var DAYS=[["seg","Segunda"],["ter","Terça"],["qua","Quarta"],["qui","Quinta"],["sex","Sexta"],["sab","Sábado"],["dom","Domingo"]];
var STORE="cnm-escala42h:v2";
function blank(){var d={};DAYS.forEach(function(x){d[x[0]]={work:false,in:"",out:"",brk:0}});return d}
function preset(name){
  var d=blank();function set(keys,i,o,b){keys.forEach(function(k){d[k]={work:true,in:i,out:o,brk:b}})}
  if(name==="cinco")set(["seg","ter","qua","qui","sex"],"08:00","17:24",60);
  else if(name==="tarde")set(["seg","ter","qua","qui","sex"],"08:36","18:00",60);
  else if(name==="sabado"){set(["seg","ter","qui","sex"],"08:00","17:24",60);set(["sab"],"08:00","12:00",0)}
  return d;
}
var state={period:"p1",acordo:"nao",days:preset("cinco")};
try{var sv=JSON.parse(localStorage.getItem(STORE)||"null");if(sv&&sv.days)state=sv}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch(e){}}
function toMin(t){if(!t||!/^\d{2}:\d{2}$/.test(t))return null;var p=t.split(":");return (+p[0])*60+(+p[1])}
function fmt(m){if(m==null||isNaN(m))return "—";var neg=m<0;m=Math.abs(Math.round(m));var h=Math.floor(m/60),mm=m%60;return (neg?"-":"")+h+"h"+(mm<10?"0":"")+mm}
function span(d){var a=toMin(d.in),b=toMin(d.out);if(a==null||b==null)return null;if(b<=a)b+=1440;return {a:a,b:b,worked:(b-a)-(+d.brk||0)}}
function nightMin(a,b){var t=0;for(var m=a;m<b;m++){var h=(m%1440)/60;if(h>=22||h<5)t++}return t}
function evaluate(s){
  var p1=s.period==="p1",acordo=s.acordo==="sim",weekLimit=p1?2520:2400,dayLimit=(p1&&!acordo)?504:480,absMax=600;
  var res={days:{},checks:[],total:0,off:0},missing=[],overBad=[],overWarn=[],over10=[],over10w=[],in824=[],brkBad=[],brkLong=[],night=[],rest=[],restFolga=[];
  DAYS.forEach(function(x){
    var k=x[0],n=x[1],d=s.days[k],r={};
    if(!d.work){res.off++;r.off=true;res.days[k]=r;return}
    var sp=span(d);if(!sp||sp.worked<=0){missing.push(n);r.invalid=true;res.days[k]=r;return}
    r.sp=sp;r.worked=sp.worked;res.total+=sp.worked;
    if(sp.worked>absMax){if(acordo&&sp.worked<=720){over10w.push(n);r.cls="over"}else{over10.push(n);r.cls="bad"}}
    else if(sp.worked>dayLimit){if(acordo){overWarn.push(n);r.cls="over"}else{overBad.push(n);r.cls="bad"}}
    else if(p1&&!acordo&&sp.worked>480)in824.push(n);
    var b=+d.brk||0;
    if(sp.worked>360&&b<60)brkBad.push(n+" (mínimo de 1 hora)");
    else if(sp.worked>240&&sp.worked<=360&&b<15)brkBad.push(n+" (mínimo de 15 minutos)");
    if(b>120)brkLong.push(n);
    if(nightMin(sp.a,sp.b)>0)night.push(n);
    res.days[k]=r;
  });
  /* descanso entre jornadas e descanso das folgas (24h por folga + 11h) */
  for(var i=0;i<7;i++){
    var r1=res.days[DAYS[i][0]];if(!r1||!r1.sp)continue;
    for(var k=1;k<=7;k++){
      var j=(i+k)%7,r2=res.days[DAYS[j][0]];
      if(r2&&r2.invalid)break;
      if(r2&&r2.sp){
        var gap=k*1440+r2.sp.a-r1.sp.b,offs=k-1,need=offs*1440+660;
        if(gap<need){
          var lbl=DAYS[i][1]+" para "+DAYS[j][1].toLowerCase();
          if(offs===0)rest.push(lbl+" ("+fmt(gap)+")");
          else restFolga.push(lbl+": "+fmt(gap)+" de descanso, mínimo de "+fmt(need));
        }
        break;
      }
    }
  }
  var C=res.checks,wl=p1?"42 horas":"40 horas",lim=fmt(dayLimit),folgaAcordo=false;
  if(missing.length)C.push({s:"bad",t:"Horários incompletos",d:"Preencha entrada e saída de: "+missing.join(", ")+"."});
  if(res.total<=weekLimit)C.push({s:"ok",t:"Horas na semana: "+fmt(res.total),d:"Dentro do limite de "+wl+". Trabalhar menos que o limite é permitido, sem redução de salário."});
  else C.push({s:"bad",t:"Horas na semana: "+fmt(res.total),d:"Passa do limite de "+wl+" em "+fmt(res.total-weekLimit)+". Reduza as horas de algum dia."});
  if(res.off>=2)C.push({s:"ok",t:"Folgas na semana: "+res.off,d:"Cumpre as 2 folgas remuneradas obrigatórias."});
  else if(acordo){folgaAcordo=true;C.push({s:"warn",t:"Folgas na semana: "+res.off,d:"Só é possível se o acordo ou a convenção coletiva previr compensação de folgas. Mesmo assim, o mês precisa ter pelo menos 9 folgas (meses de 29 a 31 dias) e ninguém pode trabalhar mais de 6 dias seguidos."})}
  else C.push({s:"bad",t:"Folgas na semana: "+res.off,d:"São obrigatórias 2 folgas por semana. Sem acordo ou convenção coletiva, não é possível adiar folgas."});
  if(restFolga.length)C.push({s:"bad",t:"Descanso das folgas menor que o mínimo",d:restFolga.join("; ")+". Cada folga precisa ter 24 horas seguidas, e as 11 horas de descanso entre jornadas continuam valendo à parte: 35 horas para uma folga, 59 horas para duas folgas seguidas."});
  if(s.days.dom.work)C.push({s:"warn",t:"Trabalho no domingo",d:"Uma das folgas deve ser, de preferência, no domingo: no comércio, pelo menos 1 domingo de folga a cada 3 semanas; nas demais atividades, de preferência 1 a cada 4. Quem trabalha aos domingos precisa de escala de revezamento mensal (quinzenal para as mulheres)."});
  if(over10.length)C.push({s:"bad",t:"Dias com mais de 10 horas",d:over10.join(", ")+". Fora de regimes especiais, a lei não permite mais de 10 horas por dia. A escala 12x36 é permitida com previsão em convenção ou acordo coletivo, mas este teste semanal não avalia esse regime. Fale com a CNM Contabilidade."});
  if(over10w.length)C.push({s:"warn",t:"Dias de até 12 horas",d:over10w.join(", ")+". Só é possível em regime especial previsto no acordo ou na convenção coletiva, como a escala 12x36. Este teste semanal não avalia esse regime: as horas que passarem da média do mês precisam ser compensadas ou pagas como extras. Fale com a CNM Contabilidade."});
  if(overBad.length)C.push({s:"bad",t:"Dias acima de "+lim,d:overBad.join(", ")+". Sem acordo ou convenção coletiva, nenhum dia pode passar de "+lim+". Para dias mais longos é preciso negociar com o sindicato."});
  if(overWarn.length)C.push({s:"warn",t:"Dias acima de 8 horas",d:overWarn.join(", ")+". Só é permitido se o acordo ou a convenção coletiva previr essa distribuição. Em atividade insalubre, o acordo precisa autorizar a prorrogação de forma expressa."});
  if(!over10.length&&!over10w.length&&!overBad.length&&!overWarn.length&&!missing.length)C.push({s:"ok",t:"Limite por dia",d:in824.length?"Nenhum dia passa de 8h24. Os minutos entre 8h e 8h24 seguem a regra temporária do STF e não geram adicional de hora extra.":"Nenhum dia passa de "+lim+"."});
  if(brkBad.length)C.push({s:"bad",t:"Intervalo insuficiente",d:brkBad.join("; ")+". Mais de 6 horas de trabalho exige no mínimo 1 hora de intervalo; entre 4 e 6 horas, 15 minutos."});
  else if(!missing.length)C.push({s:"ok",t:"Intervalos",d:"Os intervalos informados atendem ao mínimo da CLT."});
  if(brkLong.length)C.push({s:"warn",t:"Intervalo acima de 2 horas",d:brkLong.join(", ")+". Intervalo maior que 2 horas só com acordo escrito."});
  if(rest.length)C.push({s:"bad",t:"Descanso entre jornadas menor que 11 horas",d:rest.join("; ")+". Entre o fim de um dia e o início do seguinte são obrigatórias pelo menos 11 horas."});
  if(night.length)C.push({s:"warn",t:"Trabalho entre 22h e 5h",d:night.join(", ")+". Há trabalho noturno, com hora reduzida e adicional. Fale com a CNM Contabilidade para conferir o cálculo."});
  var hasBad=C.some(function(c){return c.s==="bad"}),hasWarn=C.some(function(c){return c.s==="warn"});
  res.verdict=hasBad?{c:"bad",t:"Precisa de ajustes",d:"A escala não atende a pelo menos uma regra geral. Veja os itens em vermelho."}
    :(overWarn.length||over10w.length||folgaAcordo)?{c:"warn",t:"Depende do acordo coletivo",d:"A escala só é válida se o acordo ou a convenção coletiva permitir essa organização."}
    :hasWarn?{c:"warn",t:"Dentro das regras, com pontos de atenção",d:"As regras gerais foram atendidas. Confira os itens em amarelo."}
    :{c:"ok",t:"Dentro das regras gerais",d:"A escala atende às regras gerais. Confira também a convenção coletiva da sua categoria."};
  res.dayLimit=dayLimit;return res;
}
var rowsEl=document.getElementById("rows");
DAYS.forEach(function(x){
  var tr=document.createElement("tr");tr.dataset.k=x[0];
  tr.innerHTML='<td class="dn">'+x[1]+'</td><td><label class="sw"><input type="checkbox" class="w" aria-label="'+x[1]+' é dia de trabalho"> Sim</label></td>'+
   '<td><input type="time" class="i" aria-label="Entrada de '+x[1]+'"></td><td><input type="time" class="o" aria-label="Saída de '+x[1]+'"></td>'+
   '<td><input type="number" class="brk" min="0" step="5" aria-label="Intervalo de '+x[1]+' em minutos"></td><td class="tot">—</td>';
  rowsEl.appendChild(tr);
});
function onEdit(e){
  var tr=e.target.closest("tr");if(!tr)return;var d=state.days[tr.dataset.k];
  d.work=tr.querySelector(".w").checked;d.in=tr.querySelector(".i").value;d.out=tr.querySelector(".o").value;d.brk=Math.max(0,parseInt(tr.querySelector(".brk").value,10)||0);
  if(d.work&&!d.in&&!d.out){d.in="08:00";d.out="17:24";d.brk=60;fill();save();return}
  save();render();
}
rowsEl.addEventListener("input",onEdit);rowsEl.addEventListener("change",onEdit);
function fill(){
  document.getElementById("period").value=state.period;document.getElementById("acordo").value=state.acordo;
  Array.prototype.forEach.call(rowsEl.children,function(tr){var d=state.days[tr.dataset.k];tr.querySelector(".w").checked=d.work;tr.querySelector(".i").value=d.in||"";tr.querySelector(".o").value=d.out||"";tr.querySelector(".brk").value=d.brk||0});
  render();
}
function render(){
  var r=evaluate(state);
  Array.prototype.forEach.call(rowsEl.children,function(tr){var k=tr.dataset.k,dr=r.days[k];tr.classList.toggle("off",!state.days[k].work);tr.querySelector(".tot").textContent=dr.off?"Folga":(dr.invalid?"—":fmt(dr.worked))});
  var h='<div class="axis"><span></span><div class="scale">';for(var t=0;t<=24;t+=4)h+='<span style="left:'+(t/24*100)+'%">'+t+'h</span>';h+='</div><span></span></div>';
  DAYS.forEach(function(x){
    var dr=r.days[x[0]];h+='<div class="lane"><span class="d">'+x[1].slice(0,3)+'</span><div class="t">';
    if(dr.off)h+='<span class="off">folga</span>';
    else if(dr.sp){var segs=dr.sp.b>1440?[[dr.sp.a,1440],[0,dr.sp.b-1440]]:[[dr.sp.a,dr.sp.b]];segs.forEach(function(sg){h+='<i class="'+(dr.cls||"")+'" style="left:'+(sg[0]/1440*100)+'%;width:'+((sg[1]-sg[0])/1440*100)+'%"></i>'})}
    h+='</div><span class="h">'+(dr.off?"":(dr.invalid?"—":fmt(dr.worked)))+'</span></div>';
  });
  h+='<p class="limitnote">Limite por dia neste cenário: '+fmt(r.dayLimit)+(state.acordo==="sim"?" (acima disso, só o que o acordo coletivo permitir)":"")+'.</p>';
  document.getElementById("card").innerHTML=h;
  var v=document.getElementById("verdict");v.className="verdict "+(r.verdict.c==="ok"?"":r.verdict.c);v.innerHTML="";
  var st=document.createElement("strong");st.textContent=r.verdict.t;var sp=document.createElement("span");sp.textContent=r.verdict.d;v.appendChild(st);v.appendChild(sp);
  document.getElementById("sum").innerHTML='<span>Total na semana: <b>'+fmt(r.total)+'</b></span><span>Dias de trabalho: <b>'+(7-r.off)+'</b></span><span>Folgas: <b>'+r.off+'</b></span>';
  var ul=document.getElementById("checks");ul.innerHTML="";
  r.checks.forEach(function(c){
    var li=document.createElement("li"),mk=document.createElement("span");mk.className="mk "+c.s;mk.textContent=c.s==="ok"?"✓":(c.s==="warn"?"!":"×");mk.setAttribute("aria-label",c.s==="ok"?"Atende":(c.s==="warn"?"Atenção":"Não atende"));
    var dv=document.createElement("div"),ti=document.createElement("div"),de=document.createElement("div");ti.className="ti";ti.textContent=c.t;de.className="de";de.textContent=c.d;dv.appendChild(ti);dv.appendChild(de);li.appendChild(mk);li.appendChild(dv);ul.appendChild(li);
  });
}
document.getElementById("period").addEventListener("change",function(e){state.period=e.target.value;save();render()});
document.getElementById("acordo").addEventListener("change",function(e){state.acordo=e.target.value;save();render()});
document.querySelectorAll("[data-preset]").forEach(function(b){b.addEventListener("click",function(){state.days=preset(b.dataset.preset);save();fill()})});
document.getElementById("copy").addEventListener("click",function(){var m=state.days.seg;if(!m.work)return;DAYS.forEach(function(x){var d=state.days[x[0]];if(x[0]!=="seg"&&d.work){d.in=m.in;d.out=m.out;d.brk=m.brk}});save();fill()});
fill();
})();
