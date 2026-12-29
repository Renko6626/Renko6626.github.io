import{l as Fe,m as We,n as je,S as oe,q as Y,v as p,d as H,o as h,c as x,x as X,y as Ne,z as P,A as Ve,b as f,B as m,C as $,w,D as Oe,E as De,G as s,H as A,I as ie,J as re,i as Ue,j as q,K as b,L as Ke,M as qe,a as C,_ as de,u as ue,t as _,g as Z,h as ae,F as te,r as Je}from"./index-Bxio1xqJ.js";import{P as Ge}from"./PageHeading-BMlTL3At.js";import{n as S,a as M,u as he,c as fe,r as le,b as Ye,d as Xe,e as Qe,f as eo,g as ne,B as oo}from"./Button-D612sPSI.js";import{u as ro}from"./useLocalized-Cg1O0gFf.js";import{n as ao}from"./notes-BPxTJBQU.js";var to="[object Symbol]";function lo(e){return typeof e=="symbol"||Fe(e)&&We(e)==to}function no(e,r){for(var o=-1,a=e==null?0:e.length,t=Array(a);++o<a;)t[o]=r(e[o],o,e);return t}var se=oe?oe.prototype:void 0,ce=se?se.toString:void 0;function be(e){if(typeof e=="string")return e;if(je(e))return no(e,be)+"";if(lo(e))return ce?ce.call(e):"";var r=e+"";return r=="0"&&1/e==-1/0?"-0":r}function so(e){return e==null?"":be(e)}function co(e,r,o){var a=-1,t=e.length;r<0&&(r=-r>t?0:t+r),o=o>t?t:o,o<0&&(o+=t),t=r>o?0:o-r>>>0,r>>>=0;for(var n=Array(t);++a<t;)n[a]=e[a+r];return n}function io(e,r,o){var a=e.length;return o=o===void 0?a:o,!r&&o>=a?e:co(e,r,o)}var uo="\\ud800-\\udfff",ho="\\u0300-\\u036f",fo="\\ufe20-\\ufe2f",bo="\\u20d0-\\u20ff",go=ho+fo+bo,vo="\\ufe0e\\ufe0f",po="\\u200d",mo=RegExp("["+po+uo+go+vo+"]");function ge(e){return mo.test(e)}function Co(e){return e.split("")}var ve="\\ud800-\\udfff",ko="\\u0300-\\u036f",xo="\\ufe20-\\ufe2f",yo="\\u20d0-\\u20ff",Mo=ko+xo+yo,Ho="\\ufe0e\\ufe0f",_o="["+ve+"]",J="["+Mo+"]",G="\\ud83c[\\udffb-\\udfff]",So="(?:"+J+"|"+G+")",pe="[^"+ve+"]",me="(?:\\ud83c[\\udde6-\\uddff]){2}",Ce="[\\ud800-\\udbff][\\udc00-\\udfff]",zo="\\u200d",ke=So+"?",xe="["+Ho+"]?",Ao="(?:"+zo+"(?:"+[pe,me,Ce].join("|")+")"+xe+ke+")*",Po=xe+ke+Ao,$o="(?:"+[pe+J+"?",J,me,Ce,_o].join("|")+")",Bo=RegExp(G+"(?="+G+")|"+$o+Po,"g");function Io(e){return e.match(Bo)||[]}function wo(e){return ge(e)?Io(e):Co(e)}function Zo(e){return function(r){r=so(r);var o=ge(r)?wo(r):void 0,a=o?o[0]:r.charAt(0),t=o?io(o,1).join(""):r.slice(1);return a[e]()+t}}var Ro=Zo("toUpperCase");function To(e,r){const o=e.trim().split(/\s+/g),a={top:o[0]};switch(o.length){case 1:a.right=o[0],a.bottom=o[0],a.left=o[0];break;case 2:a.right=o[1],a.left=o[1],a.bottom=o[0];break;case 3:a.right=o[1],a.bottom=o[2],a.left=o[1];break;case 4:a.right=o[1],a.bottom=o[2],a.left=o[3];break;default:throw new Error("[seemly/getMargin]:"+e+" is not a valid value.")}return a}var Lo=Y("base-icon",`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`,[p("svg",`
 height: 1em;
 width: 1em;
 `)]);const Eo=["onClick","onMousedown","onMouseup","role","aria-label","aria-hidden","aria-disabled"];var Fo=H({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){he("-base-icon",Lo,X(e,"clsPrefix"))},render(){return h(),x("i",{class:M(`${this.clsPrefix}-base-icon`),onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},[S(()=>{var e,r;return(r=(e=this.$slots).default)==null?void 0:r.call(e)})],42,Eo)}});function Wo(e,r){const o=H({render(){return r()}});return H({name:Ro(e),setup(){var t;const a=(t=Ne(Ve,null))==null?void 0:t.mergedIconsRef;return()=>{var c;const n=(c=a==null?void 0:a.value)==null?void 0:c[e];return n?n():(h(),P(o,{key:1}))}}})}var jo=Wo("close",()=>(()=>{const e=fe("6b30a2290cd08d4");return e[0]||(e[0]=f("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},[f("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},[f("g",{fill:"currentColor","fill-rule":"nonzero"},[f("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"})])])],-1))})()),No=Y("base-close",`
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 background-color: transparent;
 color: var(--n-close-icon-color);
 border-radius: var(--n-close-border-radius);
 height: var(--n-close-size);
 width: var(--n-close-size);
 font-size: var(--n-close-icon-size);
 outline: none;
 border: none;
 position: relative;
 padding: 0;
`,[m("absolute",`
 height: var(--n-close-icon-size);
 width: var(--n-close-icon-size);
 `),p("&::before",`
 content: "";
 position: absolute;
 width: var(--n-close-size);
 height: var(--n-close-size);
 left: 50%;
 top: 50%;
 transform: translateY(-50%) translateX(-50%);
 transition: inherit;
 border-radius: inherit;
 `),$("disabled",[p("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),p("&:hover::before",`
 background-color: var(--n-close-color-hover);
 `),p("&:focus::before",`
 background-color: var(--n-close-color-hover);
 `),p("&:active",`
 color: var(--n-close-icon-color-pressed);
 `),p("&:active::before",`
 background-color: var(--n-close-color-pressed);
 `)]),m("disabled",`
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `),m("round",[p("&::before",`
 border-radius: 50%;
 `)])]),Vo=H({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return he("-base-close",No,X(e,"clsPrefix")),()=>{const{clsPrefix:r,disabled:o,absolute:a,round:t,isButtonTag:n}=e,c=n?"button":"div";return(()=>{const i=fe("b5bdc9fe09f5ae00");return h(),P(c,{type:n?"button":void 0,tabindex:o||!e.focusable?-1:0,"aria-disabled":o,"aria-label":"close",role:n?void 0:"button",disabled:o,class:M([`${r}-base-close`,a&&`${r}-base-close--absolute`,o&&`${r}-base-close--disabled`,t&&`${r}-base-close--round`]),onMousedown:i[0]||(i[0]=u=>{e.focusable||u.preventDefault()}),onClick:e.onClick},{default:w(()=>[(h(),P(Fo,{clsPrefix:r},{default:()=>(h(),P(jo))},1032,["clsPrefix"]))]),_:2},1032,["type","tabindex","aria-disabled","role","disabled","class","onClick"])})()}}});function Oo(e){const{textColor2:r,primaryColorHover:o,primaryColorPressed:a,primaryColor:t,infoColor:n,successColor:c,warningColor:i,errorColor:u,baseColor:g,borderColor:z,opacityDisabled:R,tagColor:T,closeIconColor:B,closeIconColorHover:y,closeIconColorPressed:l,borderRadiusSmall:d,fontSizeMini:k,fontSizeTiny:v,fontSizeSmall:L,fontSizeMedium:E,heightMini:F,heightTiny:W,heightSmall:j,heightMedium:N,closeColorHover:V,closeColorPressed:O,buttonColor2Hover:D,buttonColor2Pressed:U,fontWeightStrong:K}=e;return{...De,closeBorderRadius:d,heightTiny:F,heightSmall:W,heightMedium:j,heightLarge:N,borderRadius:d,opacityDisabled:R,fontSizeTiny:k,fontSizeSmall:v,fontSizeMedium:L,fontSizeLarge:E,fontWeightStrong:K,textColorCheckable:r,textColorHoverCheckable:r,textColorPressedCheckable:r,textColorChecked:g,colorCheckable:"#0000",colorHoverCheckable:D,colorPressedCheckable:U,colorChecked:t,colorCheckedHover:o,colorCheckedPressed:a,border:`1px solid ${z}`,textColor:r,color:T,colorBordered:"rgb(250, 250, 252)",closeIconColor:B,closeIconColorHover:y,closeIconColorPressed:l,closeColorHover:V,closeColorPressed:O,borderPrimary:`1px solid ${s(t,{alpha:.3})}`,textColorPrimary:t,colorPrimary:s(t,{alpha:.12}),colorBorderedPrimary:s(t,{alpha:.1}),closeIconColorPrimary:t,closeIconColorHoverPrimary:t,closeIconColorPressedPrimary:t,closeColorHoverPrimary:s(t,{alpha:.12}),closeColorPressedPrimary:s(t,{alpha:.18}),borderInfo:`1px solid ${s(n,{alpha:.3})}`,textColorInfo:n,colorInfo:s(n,{alpha:.12}),colorBorderedInfo:s(n,{alpha:.1}),closeIconColorInfo:n,closeIconColorHoverInfo:n,closeIconColorPressedInfo:n,closeColorHoverInfo:s(n,{alpha:.12}),closeColorPressedInfo:s(n,{alpha:.18}),borderSuccess:`1px solid ${s(c,{alpha:.3})}`,textColorSuccess:c,colorSuccess:s(c,{alpha:.12}),colorBorderedSuccess:s(c,{alpha:.1}),closeIconColorSuccess:c,closeIconColorHoverSuccess:c,closeIconColorPressedSuccess:c,closeColorHoverSuccess:s(c,{alpha:.12}),closeColorPressedSuccess:s(c,{alpha:.18}),borderWarning:`1px solid ${s(i,{alpha:.35})}`,textColorWarning:i,colorWarning:s(i,{alpha:.15}),colorBorderedWarning:s(i,{alpha:.12}),closeIconColorWarning:i,closeIconColorHoverWarning:i,closeIconColorPressedWarning:i,closeColorHoverWarning:s(i,{alpha:.12}),closeColorPressedWarning:s(i,{alpha:.18}),borderError:`1px solid ${s(u,{alpha:.23})}`,textColorError:u,colorError:s(u,{alpha:.1}),colorBorderedError:s(u,{alpha:.08}),closeIconColorError:u,closeIconColorHoverError:u,closeIconColorPressedError:u,closeColorHoverError:s(u,{alpha:.12}),closeColorPressedError:s(u,{alpha:.18})}}const Do={common:Oe,self:Oo};var Uo={color:Object,type:{type:String,default:"default"},round:Boolean,size:String,closable:Boolean,disabled:{type:Boolean,default:void 0}},Ko=Y("tag",`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[m("strong",`
 font-weight: var(--n-font-weight-strong);
 `),A("border",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),A("icon",`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),A("avatar",`
 display: flex;
 margin: 0 6px 0 0;
 `),A("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),m("round",`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[A("icon",`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),A("avatar",`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),m("closable",`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),m("icon, avatar",[m("round",`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),m("disabled",`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),m("checkable",`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[$("disabled",[p("&:hover","background-color: var(--n-color-hover-checkable);",[$("checked","color: var(--n-text-color-hover-checkable);")]),p("&:active","background-color: var(--n-color-pressed-checkable);",[$("checked","color: var(--n-text-color-pressed-checkable);")])]),m("checked",`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[$("disabled",[p("&:hover","background-color: var(--n-color-checked-hover);"),p("&:active","background-color: var(--n-color-checked-pressed);")])])])]);const qo=["onClick","onMouseenter","onMouseleave"],Jo={...ie.props,...Uo,bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function},Go=qe("n-tag");var Yo=H({name:"Tag",props:Jo,slots:Object,setup(e){const r=Ue(null),{mergedBorderedRef:o,mergedClsPrefixRef:a,inlineThemeDisabled:t,mergedRtlRef:n,mergedComponentPropsRef:c}=Ye(e),i=q(()=>{var l,d;return e.size||((d=(l=c==null?void 0:c.value)==null?void 0:l.Tag)==null?void 0:d.size)||"medium"}),u=ie("Tag","-tag",Ko,Do,e,a);Ke(Go,{roundRef:X(e,"round")});function g(){if(!e.disabled&&e.checkable){const{checked:l,onCheckedChange:d,onUpdateChecked:k,"onUpdate:checked":v}=e;k&&k(!l),v&&v(!l),d&&d(!l)}}function z(l){if(e.triggerClickOnClose||l.stopPropagation(),!e.disabled){const{onClose:d}=e;d&&eo(d,l)}}const R={setTextContent(l){const{value:d}=r;d&&(d.textContent=l)}},T=Xe("Tag",n,a),B=q(()=>{const{type:l,color:{color:d,textColor:k}={}}=e,v=i.value,{common:{cubicBezierEaseInOut:L},self:{padding:E,closeMargin:F,borderRadius:W,opacityDisabled:j,textColorCheckable:N,textColorHoverCheckable:V,textColorPressedCheckable:O,textColorChecked:D,colorCheckable:U,colorHoverCheckable:K,colorPressedCheckable:ye,colorChecked:Me,colorCheckedHover:He,colorCheckedPressed:_e,closeBorderRadius:Se,fontWeightStrong:ze,[b("colorBordered",l)]:Ae,[b("closeSize",v)]:Pe,[b("closeIconSize",v)]:$e,[b("fontSize",v)]:Be,[b("height",v)]:Q,[b("color",l)]:Ie,[b("textColor",l)]:we,[b("border",l)]:Ze,[b("closeIconColor",l)]:ee,[b("closeIconColorHover",l)]:Re,[b("closeIconColorPressed",l)]:Te,[b("closeColorHover",l)]:Le,[b("closeColorPressed",l)]:Ee}}=u.value,I=To(F);return{"--n-font-weight-strong":ze,"--n-avatar-size-override":`calc(${Q} - 8px)`,"--n-bezier":L,"--n-border-radius":W,"--n-border":Ze,"--n-close-icon-size":$e,"--n-close-color-pressed":Ee,"--n-close-color-hover":Le,"--n-close-border-radius":Se,"--n-close-icon-color":ee,"--n-close-icon-color-hover":Re,"--n-close-icon-color-pressed":Te,"--n-close-icon-color-disabled":ee,"--n-close-margin-top":I.top,"--n-close-margin-right":I.right,"--n-close-margin-bottom":I.bottom,"--n-close-margin-left":I.left,"--n-close-size":Pe,"--n-color":d||(o.value?Ae:Ie),"--n-color-checkable":U,"--n-color-checked":Me,"--n-color-checked-hover":He,"--n-color-checked-pressed":_e,"--n-color-hover-checkable":K,"--n-color-pressed-checkable":ye,"--n-font-size":Be,"--n-height":Q,"--n-opacity-disabled":j,"--n-padding":E,"--n-text-color":k||we,"--n-text-color-checkable":N,"--n-text-color-checked":D,"--n-text-color-hover-checkable":V,"--n-text-color-pressed-checkable":O}}),y=t?Qe("tag",q(()=>{let l="";const{type:d,color:{color:k,textColor:v}={}}=e;return l+=d[0],l+=i.value[0],k&&(l+=`a${ne(k)}`),v&&(l+=`b${ne(v)}`),o.value&&(l+="c"),l}),B,e):void 0;return{...R,rtlEnabled:T,mergedClsPrefix:a,contentRef:r,mergedBordered:o,handleClick:g,handleCloseClick:z,cssVars:t?void 0:B,themeClass:y==null?void 0:y.themeClass,onRender:y==null?void 0:y.onRender}},render(){const{mergedClsPrefix:e,rtlEnabled:r,closable:o,color:{borderColor:a}={},round:t,onRender:n,$slots:c}=this;n==null||n();const i=le(c.avatar,g=>g&&(h(),x("div",{class:M(`${e}-tag__avatar`)},[S(()=>g)],2))),u=le(c.icon,g=>g&&(h(),x("div",{class:M(`${e}-tag__icon`)},[S(()=>g)],2)));return h(),x("div",{class:M([`${e}-tag`,this.themeClass,{[`${e}-tag--rtl`]:r,[`${e}-tag--strong`]:this.strong,[`${e}-tag--disabled`]:this.disabled,[`${e}-tag--checkable`]:this.checkable,[`${e}-tag--checked`]:this.checkable&&this.checked,[`${e}-tag--round`]:t,[`${e}-tag--avatar`]:i,[`${e}-tag--icon`]:u,[`${e}-tag--closable`]:o}]),style:re(this.cssVars),onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},[S(()=>u||i),f("span",{class:M(`${e}-tag__content`),ref:"contentRef"},[S(()=>{var g,z;return(z=(g=this.$slots).default)==null?void 0:z.call(g)})],2),!this.checkable&&o?(h(),P(Vo,{key:0,clsPrefix:e,class:M(`${e}-tag__close`),disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:t,isButtonTag:this.internalCloseIsButtonTag,absolute:!0},null,8,["clsPrefix","class","disabled","onClick","focusable","round","isButtonTag"])):S(()=>null),!this.checkable&&this.mergedBordered?(h(),x("div",{key:2,class:M(`${e}-tag__border`),style:re({borderColor:a})},null,6)):S(()=>null)],46,qo)}});const Xo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-107 -107 214 214"><path transform="rotate(-20.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--text)"/><path transform="rotate(40.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--bg)"/><path transform="rotate(100.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--accent)"/><path transform="rotate(160.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--aubergine)"/><path transform="rotate(220.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--accent)"/><path transform="rotate(280.0)" d="M0 0H106.496A106.496 106.496 0 0 1 53.248 92.228Z" fill="var(--bg)"/><path transform="rotate(-20.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--bg)"/><path transform="rotate(40.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--text)"/><path transform="rotate(100.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--bg)"/><path transform="rotate(160.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--accent)"/><path transform="rotate(220.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--aubergine)"/><path transform="rotate(280.0)" d="M0 0H66.560A66.560 66.560 0 0 1 33.280 57.643Z" fill="var(--accent)"/><path transform="rotate(-20.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--accent)"/><path transform="rotate(40.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--bg)"/><path transform="rotate(100.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--text)"/><path transform="rotate(160.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--bg)"/><path transform="rotate(220.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--accent)"/><path transform="rotate(280.0)" d="M0 0H41.600A41.600 41.600 0 0 1 20.800 36.027Z" fill="var(--aubergine)"/><path transform="rotate(-20.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--aubergine)"/><path transform="rotate(40.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--accent)"/><path transform="rotate(100.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--bg)"/><path transform="rotate(160.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--text)"/><path transform="rotate(220.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--bg)"/><path transform="rotate(280.0)" d="M0 0H26.000A26.000 26.000 0 0 1 13.000 22.517Z" fill="var(--accent)"/><path transform="rotate(-20.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--accent)"/><path transform="rotate(40.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--aubergine)"/><path transform="rotate(100.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--accent)"/><path transform="rotate(160.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--bg)"/><path transform="rotate(220.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--text)"/><path transform="rotate(280.0)" d="M0 0H16.250A16.250 16.250 0 0 1 8.125 14.073Z" fill="var(--bg)"/><path transform="rotate(-20.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--bg)"/><path transform="rotate(40.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--accent)"/><path transform="rotate(100.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--aubergine)"/><path transform="rotate(160.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--accent)"/><path transform="rotate(220.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--bg)"/><path transform="rotate(280.0)" d="M0 0H10.156A10.156 10.156 0 0 1 5.078 8.796Z" fill="var(--text)"/><path transform="rotate(-20.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--text)"/><path transform="rotate(40.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--bg)"/><path transform="rotate(100.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--accent)"/><path transform="rotate(160.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--aubergine)"/><path transform="rotate(220.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--accent)"/><path transform="rotate(280.0)" d="M0 0H6.348A6.348 6.348 0 0 1 3.174 5.497Z" fill="var(--bg)"/><circle r="3" fill="var(--accent)"/></svg>
`,Qo=["innerHTML"],er=H({__name:"RadialFigure",setup(e){return(r,o)=>(h(),x("div",{class:"radial","aria-hidden":"true",innerHTML:C(Xo)},null,8,Qo))}}),or=de(er,[["__scopeId","data-v-2d8e1259"]]),rr={class:"row hairline-b page-x"},ar={class:"main"},tr={class:"title"},lr={class:"summary"},nr={class:"side"},sr={class:"glyph-inline","aria-hidden":"true"},cr={class:"updated"},ir={class:"eyebrow"},dr=["datetime"],ur=H({__name:"NoteRow",props:{note:{}},setup(e){const{t:r}=ue(),o=ro(),a={complete:"●","in-progress":"○",rewriting:"→"};return(t,n)=>(h(),x("li",rr,[f("div",ar,[f("h2",tr,_(C(o)(e.note.title)),1),f("p",lr,_(C(o)(e.note.summary)),1)]),f("div",nr,[Z(C(Yo),{size:"small",bordered:!0},{default:w(()=>[f("span",sr,_(a[e.note.status]),1),ae(" "+_(C(r)(`notes.status.${e.note.status}`)),1)]),_:1}),f("p",cr,[f("span",ir,_(C(r)("notes.updated")),1),f("time",{datetime:e.note.updated},_(e.note.updated),9,dr)]),Z(C(oo),{tag:"a",href:e.note.file,download:"",ghost:""},{default:w(()=>[ae(_(C(r)("notes.download")),1)]),_:1},8,["href"])])]))}}),hr=de(ur,[["__scopeId","data-v-e2a4e901"]]),mr=H({__name:"NotesPage",setup(e){const{t:r}=ue();return(o,a)=>(h(),x(te,null,[Z(Ge,{title:C(r)("notes.title"),lead:C(r)("notes.lead")},{default:w(()=>[Z(or)]),_:1},8,["title","lead"]),f("ul",null,[(h(!0),x(te,null,Je(C(ao),t=>(h(),P(hr,{key:t.id,note:t},null,8,["note"]))),128))])],64))}});export{mr as default};
