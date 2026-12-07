import locales from './locales.json';
let language='es';
try{const saved=localStorage.getItem('estrella-lectora-language');if(saved==='zh')language='zh';}catch{}
export const getLanguage=()=>language;
export const getPages=()=>locales[language].pages;
export function setLanguage(next){if(!['es','zh'].includes(next)||next===language)return false;language=next;try{localStorage.setItem('estrella-lectora-language',language);}catch{}return true;}
const patterns=[
 [/^Releer páginas (\d+) y (\d+)$/,(_,a,b)=>`重读第 ${a}—${b} 页`],
 [/^Leer páginas (\d+) y (\d+)$/,(_,a,b)=>`阅读第 ${a}—${b} 页`],
 [/^Página (\d+) de (\d+)$/,(_,a,b)=>`第 ${a} 页，共 ${b} 页`],
 [/^(\d+) de (\d+) páginas leídas$/,(_,a,b)=>`已读 ${a}/${b} 页`],
 [/^(\d+) de (\d+) escenas exploradas$/,(_,a,b)=>`已体验 ${a}/${b} 个场景`],
 [/^Última página: (\d+)$/,(_,a)=>`上次阅读：第 ${a} 页`],
 [/^Demo AR · (\d+\/\d+)$/,(_,n)=>`AR 演示 · ${n}`],
 [/^(\d+\/\d+) · Muestra$/,(_,n)=>`${n} · 示例`],
 [/^Narración de la página (\d+)$/,(_,n)=>`第 ${n} 页中文朗读`]
];
export function t(message){if(language==='es')return message;const direct=locales.zh.ui[message];if(direct)return direct;for(const [pattern,render] of patterns)if(pattern.test(message))return message.replace(pattern,render);return message;}
export function localize(root){
 document.documentElement.lang=language==='zh'?'zh-Hans':'es';document.title=t('Estrella Lectora');
 if(language==='es')return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){const trimmed=node.nodeValue.trim();if(trimmed)node.nodeValue=node.nodeValue.replace(trimmed,t(trimmed));}
 for(const el of root.querySelectorAll('[aria-label],[title],[placeholder]'))for(const attr of ['aria-label','title','placeholder']){const value=el.getAttribute(attr);if(value)el.setAttribute(attr,t(value));}
}
const starPath='M0-10 2.94-4.05 9.51-3.09 4.76 1.55 5.88 8.09 0 5 -5.88 8.09 -4.76 1.55 -9.51-3.09 -2.94-4.05Z';
const flags={
 es:`<svg class="flag" viewBox="0 0 42 30" aria-hidden="true"><path fill="#fffdf6" d="M0 0h42v30H0Z"/><path fill="#208768" d="M0 0h14v30H0Z"/><path fill="#df5966" d="M28 0h14v30H28Z"/><path d="M17 18q4 5 8 0" stroke="#69a67a" stroke-width="1.8" fill="none"/><path d="m18 16 3-7 1 5 3 2-4 3Z" fill="#a98758"/></svg>`,
 zh:`<svg class="flag" viewBox="0 0 42 30" aria-hidden="true"><path fill="#e85d65" d="M0 0h42v30H0Z"/><g fill="#ffe58b"><path d="${starPath}" transform="translate(9 9) scale(.46)"/><path d="${starPath}" transform="translate(17 4) rotate(25) scale(.16)"/><path d="${starPath}" transform="translate(20 8) rotate(45) scale(.16)"/><path d="${starPath}" transform="translate(20 13) rotate(10) scale(.16)"/><path d="${starPath}" transform="translate(17 17) rotate(40) scale(.16)"/></g></svg>`
};
export function languageSwitch(){return `<div class="language-switch" role="group" aria-label="${t('Idioma')}"><button type="button" class="language-option" data-action="language:es" aria-label="Español (México)" title="Español (México)" aria-pressed="${language==='es'}">${flags.es}</button><button type="button" class="language-option" data-action="language:zh" aria-label="中文（简体）" title="中文（简体）" aria-pressed="${language==='zh'}">${flags.zh}</button></div>`;}
