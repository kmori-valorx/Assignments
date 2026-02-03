import{Bb as te,Nb as ne,Ob as ie,f as J,i as W,ki as ae,n as X,tb as se,ub as y,v as Z,yb as oe}from"./chunk-MMV7AJKW.js";import{$b as H,$d as I,Aa as k,Ad as Y,Bb as A,Bc as m,Cc as u,Dc as f,Fa as O,Gc as $,Hc as Q,Ib as l,Lc as x,Ld as w,Mc as a,Nc as R,Oa as F,Oc as j,Pa as E,Rc as h,Sa as v,Tc as _,Uc as b,Vd as ee,Wd as D,Ya as d,Yc as V,Yd as M,Zc as N,_c as q,ac as L,bc as U,db as B,dc as S,fc as g,jd as G,md as T,nd as K,qc as C,rc as r,vc as P,wc as p,za as z}from"./chunk-DESBNMHL.js";var Re=(()=>{class e{constructor(){this.fileDropped=new d,this.fileDragOver=new d,this.class="",this.allowedMIMETypeList=[]}ngOnInit(){this.allowedMIMETypeList=this.appDragDropFileUpload.AllowedMIMETypes.split(",").map(s=>s.trim())}dragOver(s){s.preventDefault(),s.stopPropagation(),this.fileDragOver.emit(!0),this.appDragDropFileUpload.AcceptAll||this.isAllowedMIMEType(s)?(s.dataTransfer.dropEffect="copy",s.dataTransfer.effectAllowed="copy",this.class="dragging drop-container"):(s.dataTransfer.dropEffect="none",s.dataTransfer.effectAllowed="none")}dragLeave(s){s.preventDefault(),s.stopPropagation(),this.class="",this.fileDragOver.emit(!1)}drop(s){if(s.preventDefault(),s.stopPropagation(),this.class="",this.appDragDropFileUpload.AcceptAll||this.isAllowedMIMEType(s)){let o=s.dataTransfer.files;if(o.length>0){let t=[];this.appDragDropFileUpload.AllowMultiple?t=Array.from(o):t.push(o[0]),this.fileDropped.emit(t)}}this.fileDragOver.emit(!1)}isAllowedMIMEType(s){return ae(this.allowedMIMETypeList,s)}static{this.\u0275fac=function(o){return new(o||e)}}static{this.\u0275dir=U({type:e,selectors:[["","appDragDropFileUpload",""]],hostVars:2,hostBindings:function(o,t){o&1&&x("dragover",function(i){return t.dragOver(i)})("dragleave",function(i){return t.dragLeave(i)})("drop",function(i){return t.drop(i)}),o&2&&P(t.class)},inputs:{appDragDropFileUpload:"appDragDropFileUpload"},outputs:{fileDropped:"fileDropped",fileDragOver:"fileDragOver"}})}}return e})();function Ve(e){let n=["B","KB","MB","GB","TB","PB"],s=0;for(s;e>1024;s++)e/=1024;return`${e.toFixed(1)} ${n[s]}`}var ce=["container"],ge=["icon"],pe=["closeicon"],me=["*"],ue=(e,n)=>({showTransitionParams:e,hideTransitionParams:n}),de=e=>({value:"visible()",params:e}),fe=e=>({closeCallback:e});function he(e,n){e&1&&$(0)}function _e(e,n){if(e&1&&g(0,he,1,0,"ng-container",7),e&2){let s=a(2);r("ngTemplateOutlet",s.iconTemplate||s.iconTemplate)}}function be(e,n){if(e&1&&f(0,"i",3),e&2){let s=a(2);r("ngClass",s.icon)}}function $e(e,n){if(e&1&&f(0,"span",9),e&2){let s=a(3);r("ngClass",s.cx("text"))("innerHTML",s.text,A)}}function xe(e,n){if(e&1&&(m(0,"div"),g(1,$e,1,2,"span",8),u()),e&2){let s=a(2);l(),r("ngIf",!s.escape)}}function ye(e,n){if(e&1&&(m(0,"span",5),N(1),u()),e&2){let s=a(3);r("ngClass",s.cx("text")),l(),q(s.text)}}function ve(e,n){if(e&1&&g(0,ye,2,2,"span",10),e&2){let s=a(2);r("ngIf",s.escape&&s.text)}}function Ce(e,n){e&1&&$(0)}function Te(e,n){if(e&1&&g(0,Ce,1,0,"ng-container",11),e&2){let s=a(2);r("ngTemplateOutlet",s.containerTemplate||s.containerTemplate)("ngTemplateOutletContext",T(2,fe,s.close.bind(s)))}}function we(e,n){if(e&1&&(m(0,"span",5),j(1),u()),e&2){let s=a(2);r("ngClass",s.cx("text"))}}function De(e,n){if(e&1&&f(0,"i",13),e&2){let s=a(3);r("ngClass",s.closeIcon)}}function Me(e,n){e&1&&$(0)}function Ie(e,n){if(e&1&&g(0,Me,1,0,"ng-container",7),e&2){let s=a(3);r("ngTemplateOutlet",s.closeIconTemplate||s._closeIconTemplate)}}function ze(e,n){e&1&&f(0,"TimesIcon",14)}function ke(e,n){if(e&1){let s=Q();m(0,"button",12),x("click",function(t){F(s);let c=a(2);return E(c.close(t))}),g(1,De,1,1,"i",13)(2,Ie,1,1,"ng-container")(3,ze,1,0,"TimesIcon",14),u()}if(e&2){let s=a(2);C("aria-label",s.closeAriaLabel),l(),p(s.closeIcon?1:-1),l(),p(s.closeIconTemplate||s._closeIconTemplate?2:-1),l(),p(!s.closeIconTemplate&&!s._closeIconTemplate&&!s.closeIcon?3:-1)}}function Oe(e,n){if(e&1&&(m(0,"div",1)(1,"div",2),g(2,_e,1,1,"ng-container")(3,be,1,1,"i",3)(4,xe,2,1,"div",4)(5,ve,1,1,"ng-template",null,0,Y)(7,Te,1,4,"ng-container")(8,we,2,1,"span",5)(9,ke,4,4,"button",6),u()()),e&2){let s=V(6),o=a();r("ngClass",o.containerClass)("@messageAnimation",T(13,de,K(10,ue,o.showTransitionOptions,o.hideTransitionOptions))),C("aria-live","polite")("role","alert"),l(2),p(o.iconTemplate||o._iconTemplate?2:-1),l(),p(o.icon?3:-1),l(),r("ngIf",!o.escape)("ngIfElse",s),l(3),p(o.containerTemplate||o._containerTemplate?7:8),l(2),p(o.closable?9:-1)}}var Fe=({dt:e})=>`
.p-message {
    border-radius: ${e("message.border.radius")};
    outline-width: ${e("message.border.width")};
    outline-style: solid;
}

.p-message-content {
    display: flex;
    align-items: center;
    padding: ${e("message.content.padding")};
    gap: ${e("message.content.gap")};
    height: 100%;
}

.p-message-icon {
    flex-shrink: 0;
}

.p-message-close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-inline-start: auto;
    overflow: hidden;
    position: relative;
    width: ${e("message.close.button.width")};
    height: ${e("message.close.button.height")};
    border-radius: ${e("message.close.button.border.radius")};
    background: transparent;
    transition: background ${e("message.transition.duration")}, color ${e("message.transition.duration")}, outline-color ${e("message.transition.duration")}, box-shadow ${e("message.transition.duration")}, opacity 0.3s;
    outline-color: transparent;
    color: inherit;
    padding: 0;
    border: none;
    cursor: pointer;
    user-select: none;
}

.p-message-close-icon {
    font-size: ${e("message.close.icon.size")};
    width: ${e("message.close.icon.size")};
    height: ${e("message.close.icon.size")};
}

.p-message-close-button:focus-visible {
    outline-width: ${e("message.close.button.focus.ring.width")};
    outline-style: ${e("message.close.button.focus.ring.style")};
    outline-offset: ${e("message.close.button.focus.ring.offset")};
}

.p-message-info {
    background: ${e("message.info.background")};
    outline-color: ${e("message.info.border.color")};
    color: ${e("message.info.color")};
    box-shadow: ${e("message.info.shadow")};
}

.p-message-info .p-message-close-button:focus-visible {
    outline-color: ${e("message.info.close.button.focus.ring.color")};
    box-shadow: ${e("message.info.close.button.focus.ring.shadow")};
}

.p-message-info .p-message-close-button:hover {
    background: ${e("message.info.close.button.hover.background")};
}

.p-message-info.p-message-outlined {
    color: ${e("message.info.outlined.color")};
    outline-color: ${e("message.info.outlined.border.color")};
}

.p-message-info.p-message-simple {
    color: ${e("message.info.simple.color")};
}

.p-message-success {
    background: ${e("message.success.background")};
    outline-color: ${e("message.success.border.color")};
    color: ${e("message.success.color")};
    box-shadow: ${e("message.success.shadow")};
}

.p-message-success .p-message-close-button:focus-visible {
    outline-color: ${e("message.success.close.button.focus.ring.color")};
    box-shadow: ${e("message.success.close.button.focus.ring.shadow")};
}

.p-message-success .p-message-close-button:hover {
    background: ${e("message.success.close.button.hover.background")};
}

.p-message-success.p-message-outlined {
    color: ${e("message.success.outlined.color")};
    outline-color: ${e("message.success.outlined.border.color")};
}

.p-message-success.p-message-simple {
    color: ${e("message.success.simple.color")};
}

.p-message-warn {
    background: ${e("message.warn.background")};
    outline-color: ${e("message.warn.border.color")};
    color: ${e("message.warn.color")};
    box-shadow: ${e("message.warn.shadow")};
}

.p-message-warn .p-message-close-button:focus-visible {
    outline-color: ${e("message.warn.close.button.focus.ring.color")};
    box-shadow: ${e("message.warn.close.button.focus.ring.shadow")};
}

.p-message-warn .p-message-close-button:hover {
    background: ${e("message.warn.close.button.hover.background")};
}

.p-message-warn.p-message-outlined {
    color: ${e("message.warn.outlined.color")};
    outline-color: ${e("message.warn.outlined.border.color")};
}

.p-message-warn.p-message-simple {
    color: ${e("message.warn.simple.color")};
}

.p-message-error {
    background: ${e("message.error.background")};
    outline-color: ${e("message.error.border.color")};
    color: ${e("message.error.color")};
    box-shadow: ${e("message.error.shadow")};
}

.p-message-error .p-message-close-button:focus-visible {
    outline-color: ${e("message.error.close.button.focus.ring.color")};
    box-shadow: ${e("message.error.close.button.focus.ring.shadow")};
}

.p-message-error .p-message-close-button:hover {
    background: ${e("message.error.close.button.hover.background")};
}

.p-message-error.p-message-outlined {
    color: ${e("message.error.outlined.color")};
    outline-color: ${e("message.error.outlined.border.color")};
}

.p-message-error.p-message-simple {
    color: ${e("message.error.simple.color")};
}

.p-message-secondary {
    background: ${e("message.secondary.background")};
    outline-color: ${e("message.secondary.border.color")};
    color: ${e("message.secondary.color")};
    box-shadow: ${e("message.secondary.shadow")};
}

.p-message-secondary .p-message-close-button:focus-visible {
    outline-color: ${e("message.secondary.close.button.focus.ring.color")};
    box-shadow: ${e("message.secondary.close.button.focus.ring.shadow")};
}

.p-message-secondary .p-message-close-button:hover {
    background: ${e("message.secondary.close.button.hover.background")};
}

.p-message-secondary.p-message-outlined {
    color: ${e("message.secondary.outlined.color")};
    outline-color: ${e("message.secondary.outlined.border.color")};
}

.p-message-secondary.p-message-simple {
    color: ${e("message.secondary.simple.color")};
}

.p-message-contrast {
    background: ${e("message.contrast.background")};
    outline-color: ${e("message.contrast.border.color")};
    color: ${e("message.contrast.color")};
    box-shadow: ${e("message.contrast.shadow")};
}

.p-message-contrast .p-message-close-button:focus-visible {
    outline-color: ${e("message.contrast.close.button.focus.ring.color")};
    box-shadow: ${e("message.contrast.close.button.focus.ring.shadow")};
}

.p-message-contrast .p-message-close-button:hover {
    background: ${e("message.contrast.close.button.hover.background")};
}

.p-message-contrast.p-message-outlined {
    color: ${e("message.contrast.outlined.color")};
    outline-color: ${e("message.contrast.outlined.border.color")};
}

.p-message-contrast.p-message-simple {
    color: ${e("message.contrast.simple.color")};
}

.p-message-text {
    display: inline-flex;
    align-items: center;
    font-size: ${e("message.text.font.size")};
    font-weight: ${e("message.text.font.weight")};
}

.p-message-icon {
    font-size: ${e("message.icon.size")};
    width: ${e("message.icon.size")};
    height: ${e("message.icon.size")};
}

.p-message-enter-from {
    opacity: 0;
}

.p-message-enter-active {
    transition: opacity 0.3s;
}

.p-message.p-message-leave-from {
    max-height: 1000px;
}

.p-message.p-message-leave-to {
    max-height: 0;
    opacity: 0;
    margin: 0;
}

.p-message-leave-active {
    overflow: hidden;
    transition: max-height 0.45s cubic-bezier(0, 1, 0, 1), opacity 0.3s, margin 0.3s;
}

.p-message-leave-active .p-message-close-button {
    opacity: 0;
}

.p-message-sm .p-message-content {
    padding: ${e("message.content.sm.padding")};
}

.p-message-sm .p-message-text {
    font-size: ${e("message.text.sm.font.size")};
}

.p-message-sm .p-message-icon {
    font-size: ${e("message.icon.sm.size")};
    width: ${e("message.icon.sm.size")};
    height: ${e("message.icon.sm.size")};
}

.p-message-sm .p-message-close-icon {
    font-size: ${e("message.close.icon.sm.size")};
    width: ${e("message.close.icon.sm.size")};
    height: ${e("message.close.icon.sm.size")};
}

.p-message-lg .p-message-content {
    padding: ${e("message.content.lg.padding")};
}

.p-message-lg .p-message-text {
    font-size: ${e("message.text.lg.font.size")};
}

.p-message-lg .p-message-icon {
    font-size: ${e("message.icon.lg.size")};
    width: ${e("message.icon.lg.size")};
    height: ${e("message.icon.lg.size")};
}

.p-message-lg .p-message-close-icon {
    font-size: ${e("message.close.icon.lg.size")};
    width: ${e("message.close.icon.lg.size")};
    height: ${e("message.close.icon.lg.size")};
}

.p-message-outlined {
    background: transparent;
    outline-width: ${e("message.outlined.border.width")};
}

.p-message-simple {
    background: transparent;
    outline-color: transparent;
    box-shadow: none;
}

.p-message-simple .p-message-content {
    padding: ${e("message.simple.content.padding")};
}

.p-message-outlined .p-message-close-button:hover,
.p-message-simple .p-message-close-button:hover {
    background: transparent;
}`,Ee={root:({props:e})=>["p-message p-component p-message-"+e.severity,{"p-message-simple":e.variant==="simple"}],content:"p-message-content",icon:"p-message-icon",text:"p-message-text",closeButton:"p-message-close-button",closeIcon:"p-message-close-icon"},re=(()=>{class e extends oe{name="message";theme=Fe;classes=Ee;static \u0275fac=(()=>{let s;return function(t){return(s||(s=v(e)))(t||e)}})();static \u0275prov=z({token:e,factory:e.\u0275fac})}return e})();var Be=(()=>{class e extends te{severity="info";text;escape=!0;style;styleClass;closable=!1;icon;closeIcon;life;showTransitionOptions="300ms ease-out";hideTransitionOptions="200ms cubic-bezier(0.86, 0, 0.07, 1)";size;variant;onClose=new d;get closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}get containerClass(){let s=this.variant==="outlined"?"p-message-outlined":this.variant==="simple"?"p-message-simple":"",o=this.size==="small"?"p-message-sm":this.size==="large"?"p-message-lg":"";return`p-message-${this.severity} ${s} ${o}`.trim()+(this.styleClass?" "+this.styleClass:"")}visible=B(!0);_componentStyle=O(re);containerTemplate;iconTemplate;closeIconTemplate;templates;_containerTemplate;_iconTemplate;_closeIconTemplate;ngOnInit(){super.ngOnInit(),this.life&&setTimeout(()=>{this.visible.set(!1)},this.life)}ngAfterContentInit(){this.templates?.forEach(s=>{switch(s.getType()){case"container":this._containerTemplate=s.template;break;case"icon":this._iconTemplate=s.template;break;case"closeicon":this._closeIconTemplate=s.template;break}})}close(s){this.visible.set(!1),this.onClose.emit({originalEvent:s})}static \u0275fac=(()=>{let s;return function(t){return(s||(s=v(e)))(t||e)}})();static \u0275cmp=H({type:e,selectors:[["p-message"]],contentQueries:function(o,t,c){if(o&1&&(h(c,ce,4),h(c,ge,4),h(c,pe,4),h(c,se,4)),o&2){let i;_(i=b())&&(t.containerTemplate=i.first),_(i=b())&&(t.iconTemplate=i.first),_(i=b())&&(t.closeIconTemplate=i.first),_(i=b())&&(t.templates=i)}},inputs:{severity:"severity",text:"text",escape:[2,"escape","escape",w],style:"style",styleClass:"styleClass",closable:[2,"closable","closable",w],icon:"icon",closeIcon:"closeIcon",life:"life",showTransitionOptions:"showTransitionOptions",hideTransitionOptions:"hideTransitionOptions",size:"size",variant:"variant"},outputs:{onClose:"onClose"},features:[G([re]),S],ngContentSelectors:me,decls:1,vars:1,consts:[["escapeOut",""],[1,"p-message","p-component",3,"ngClass"],[1,"p-message-content"],[1,"p-message-icon",3,"ngClass"],[4,"ngIf","ngIfElse"],[3,"ngClass"],["pRipple","","type","button",1,"p-message-close-button"],[4,"ngTemplateOutlet"],[3,"ngClass","innerHTML",4,"ngIf"],[3,"ngClass","innerHTML"],[3,"ngClass",4,"ngIf"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],["pRipple","","type","button",1,"p-message-close-button",3,"click"],[1,"p-message-close-icon",3,"ngClass"],["styleClass","p-message-close-icon"]],template:function(o,t){o&1&&(R(),g(0,Oe,10,15,"div",1)),o&2&&p(t.visible()?0:-1)},dependencies:[Z,J,W,X,ne,ie,y],encapsulation:2,data:{animation:[ee("messageAnimation",[I(":enter",[M({opacity:0,transform:"translateY(-25%)"}),D("{{showTransitionParams}}")]),I(":leave",[D("{{hideTransitionParams}}",M({height:0,marginTop:0,marginBottom:0,marginLeft:0,marginRight:0,opacity:0}))])])]},changeDetection:0})}return e})(),gs=(()=>{class e{static \u0275fac=function(o){return new(o||e)};static \u0275mod=L({type:e});static \u0275inj=k({imports:[Be,y,y]})}return e})();export{Re as a,Ve as b,Be as c,gs as d};
