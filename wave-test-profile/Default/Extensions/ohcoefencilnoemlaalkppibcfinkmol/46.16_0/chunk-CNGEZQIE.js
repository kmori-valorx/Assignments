import{L as E}from"./chunk-5HFVLDQP.js";import{Bb as z,f as N,i as T,m as f,o as B,ub as u,v as g,yb as $}from"./chunk-MMV7AJKW.js";import{$b as p,Aa as l,Bc as i,Cc as o,Dc as s,Fa as b,Ib as c,Qa as M,Qb as D,Sa as y,Sc as P,Tc as _,Uc as F,ac as d,dc as w,fc as x,jd as j,od as O,qc as m,rc as a,sc as I,vd as L,wd as W,za as k}from"./chunk-DESBNMHL.js";var q=({dt:e})=>`
.p-progressspinner {
    position: relative;
    margin: 0 auto;
    width: 100px;
    height: 100px;
    display: inline-block;
}

.p-progressspinner::before {
    content: "";
    display: block;
    padding-top: 100%;
}

.p-progressspinner-spin {
    height: 100%;
    transform-origin: center center;
    width: 100%;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
    animation: p-progressspinner-rotate 2s linear infinite;
}

.p-progressspinner-circle {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: 0;
    stroke: ${e("progressspinner.colorOne")};
    animation: p-progressspinner-dash 1.5s ease-in-out infinite, p-progressspinner-color 6s ease-in-out infinite;
    stroke-linecap: round;
}

@keyframes p-progressspinner-rotate {
    100% {
        transform: rotate(360deg);
    }
}
@keyframes p-progressspinner-dash {
    0% {
        stroke-dasharray: 1, 200;
        stroke-dashoffset: 0;
    }
    50% {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: -35px;
    }
    100% {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: -124px;
    }
}
@keyframes p-progressspinner-color {
    100%,
    0% {
        stroke: ${e("progressspinner.colorOne")};
    }
    40% {
        stroke: ${e("progressspinner.colorTwo")};
    }
    66% {
        stroke: ${e("progressspinner.colorThree")};
    }
    80%,
    90% {
        stroke: ${e("progressspinner.colorFour")};
    }
}
`,G={root:"p-progressspinner",spin:"p-progressspinner-spin",circle:"p-progressspinner-circle"},Q=(()=>{class e extends ${name="progressspinner";theme=q;classes=G;static \u0275fac=(()=>{let r;return function(t){return(r||(r=y(e)))(t||e)}})();static \u0275prov=k({token:e,factory:e.\u0275fac})}return e})();var v=(()=>{class e extends z{styleClass;style;strokeWidth="2";fill="none";animationDuration="2s";ariaLabel;_componentStyle=b(Q);static \u0275fac=(()=>{let r;return function(t){return(r||(r=y(e)))(t||e)}})();static \u0275cmp=p({type:e,selectors:[["p-progressSpinner"],["p-progress-spinner"],["p-progressspinner"]],inputs:{styleClass:"styleClass",style:"style",strokeWidth:"strokeWidth",fill:"fill",animationDuration:"animationDuration",ariaLabel:"ariaLabel"},features:[j([Q]),w],decls:3,vars:11,consts:[["role","progressbar",1,"p-progressspinner",3,"ngStyle","ngClass"],["viewBox","25 25 50 50",1,"p-progressspinner-spin"],["cx","50","cy","50","r","20","stroke-miterlimit","10",1,"p-progressspinner-circle"]],template:function(n,t){n&1&&(i(0,"div",0),M(),i(1,"svg",1),s(2,"circle",2),o()()),n&2&&(a("ngStyle",t.style)("ngClass",t.styleClass),m("aria-label",t.ariaLabel)("aria-busy",!0)("data-pc-name","progressspinner")("data-pc-section","root"),c(),I("animation-duration",t.animationDuration),m("data-pc-section","root"),c(),m("fill",t.fill)("stroke-width",t.strokeWidth))},dependencies:[g,N,f,u],encapsulation:2,changeDetection:0})}return e})(),A=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=d({type:e});static \u0275inj=l({imports:[v,u,u]})}return e})();var H=(e,S,r)=>({"width.px":e,"height.px":S,"padding.px":r}),pe=(()=>{class e{constructor(){}ngOnInit(){}static{this.\u0275fac=function(n){return new(n||e)}}static{this.\u0275cmp=p({type:e,selectors:[["loader"]],inputs:{size:"size",strokeWidth:"strokeWidth"},standalone:!1,decls:3,vars:5,consts:[[1,"spinner-box"],[1,"circle-border",3,"ngStyle"],[1,"circle-core"]],template:function(n,t){n&1&&(i(0,"div",0)(1,"div",1),s(2,"div",2),o()()),n&2&&(c(),a("ngStyle",O(1,H,t.size,t.size,t.strokeWidth)))},dependencies:[f],styles:["@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(359deg)}}.circle-border[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;border-radius:50%;background:conic-gradient(from 90deg at 50% 50%,#3d344e,#fff0 .04deg,#3d344e 360deg);animation:_ngcontent-%COMP%_spin 1s linear 0s infinite}.circle-core[_ngcontent-%COMP%]{width:100%;height:100%;background-color:#fff;border-radius:50%}.spinner-box[_ngcontent-%COMP%]{width:100%;height:100%;display:flex;justify-content:center;align-items:center;background-color:transparent}"],changeDetection:0})}}return e})();var J=["componentSpinner"];function K(e,S){e&1&&(i(0,"div",5),s(1,"p-progressSpinner",6),o())}var le=(()=>{class e{constructor(r){this.spinnerService=r}ngAfterViewInit(){this.spinnerService.SetLocalSpinnerTemplate(this.componentSpinner)}static{this.\u0275fac=function(n){return new(n||e)(D(E))}}static{this.\u0275cmp=p({type:e,selectors:[["spinner"]],viewQuery:function(n,t){if(n&1&&P(J,5),n&2){let C;_(C=F())&&(t.componentSpinner=C.first)}},standalone:!1,decls:6,vars:3,consts:[["componentSpinner",""],["class","component-spinner",4,"ngIf"],[1,"hidden-local-spinner"],["id","component-spinner",1,"component-spinner"],["styleClass","custom-spinner","strokeWidth","4",1,"component-spinner-elem"],[1,"component-spinner"],["styleClass","custom-spinner","strokeWidth","4",1,"component-spinner-elem","global-spinner"]],template:function(n,t){n&1&&(x(0,K,2,0,"div",1),L(1,"async"),i(2,"div",2,0)(4,"div",3),s(5,"p-progressSpinner",4),o()()),n&2&&a("ngIf",W(1,1,t.spinnerService.isLoading$))},dependencies:[T,v,B],styles:[".hidden-local-spinner[_ngcontent-%COMP%]{display:none}.global-spinner[_ngcontent-%COMP%]{width:120px;height:120px}.component-spinner[_ngcontent-%COMP%]{position:absolute;z-index:9998;display:flex;justify-content:center;align-items:center;top:50%;left:50%;transform:translate(-50%,-50%)}.component-spinner-elem[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}"]})}}return e})();var ge=(()=>{class e{static{this.\u0275fac=function(n){return new(n||e)}}static{this.\u0275mod=d({type:e})}static{this.\u0275inj=l({imports:[g,A]})}}return e})();export{v as a,A as b,le as c,pe as d,ge as e};
