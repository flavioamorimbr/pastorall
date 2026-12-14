// gerado por build.py a partir do protótipo
export const STORES = ["pastorall-atividades", "pastorall-compromissos", "pastorall-pessoal", "pastorall-tarefas", "pastorall-datas", "pastorall-membros", "pastorall-aniv-manual", "pastorall-acomp", "pastorall-integracao", "pastorall-movimentos", "pastorall-oracao", "pastorall-series"];
export const CSS = "body{margin:0}\nbody{margin:0;background:#FAFAFA}\na{color:#5E6A62;text-decoration:none}a:hover{color:#2D4038}\n.menu-item{transition:background .15s,border-color .15s,color .15s}.menu-item:hover{background:#D16F39 !important;border-color:#D16F39 !important;color:#FFFFFF !important}.menu-dot{transition:background .15s}.menu-item:hover .menu-dot{background:#FFFFFF !important}.sub-item:hover{color:#D16F39 !important}.sub-item:hover .sub-dot{background:#D16F39 !important}.ativ-row:hover{opacity:0.7}.doc-ed{outline:none}.doc-ed:empty:before{content:attr(data-ph);color:#9AA19D}.doc-ed h2{font-size:1.4em;line-height:1.3;color:#2D4038;margin:1.2em 0 .4em}.doc-ed h3{font-size:1.15em;line-height:1.35;color:#2D4038;margin:1em 0 .3em}.doc-ed p{margin:0 0 .8em}.doc-ed ul,.doc-ed ol{margin:0 0 .8em;padding-left:1.4em}.doc-ed blockquote{margin:.8em 0;padding:.2em 0 .2em 1em;border-left:3px solid #D16F39;color:#5E6A62;font-style:italic}.doc-ed b,.doc-ed strong{font-weight:700}.ser-t tbody tr:last-child td,.ser-t tbody tr:last-child th{border-bottom:0 !important}.ser-t tbody tr:hover td,.ser-t tbody tr:hover th{background:#FAFAFA}.serie-card:hover{border-color:#D16F39 !important}.profile-btn:hover{background:#F4F5F3 !important}.sermon-link:hover{color:#D16F39 !important;text-decoration:underline !important}\n@media (max-width: 760px){.bento{grid-template-columns:1fr !important}.bento>*{grid-column:auto !important;grid-row:auto !important}}";
export const PAGES = {};
PAGES["AcompanhamentoPastoral"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Acompanhamento Pastoral"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Histórico de visitas, conversas e acompanhamentos"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo registro"]]]],["sc-if",{"value":["$","temAtencao"]},[["section",{"style":"border: 1px solid #D16F39; border-radius: 20px; padding: 18px 24px; display: flex; flex-direction: column; gap: 10px; background: #FFFFFF"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; gap: 8px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700; color: #D16F39"},["Sem contato"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","atencaoCount"]}]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","atencao"],"as":"p"},[["button",{"type":"button","onClick":["$","p.reg"],"title":"Registrar contato","style":"height: 32px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 999px; background: #FFFFFF; color: #14231A; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$$",[["$","p.nome"]," "]]},["span",{"style":["$","p.quandoStyle"]},[{"t":["$$",["· ",["$","p.quando"]]]}]]]]]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 12px; align-items: center"},[["input",{"type":"search","aria-label":"Buscar pessoa","value":["$","q"],"onChange":["$","onQ"],"placeholder":"Buscar por nome","style":"flex: 0 1 280px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["sc-for",{"list":["$","grupos"],"as":"g"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["h2",{"style":"margin: 0; padding: 16px 0 8px; font-size: 16px; font-weight: 700; color: #2D4038"},[{"t":["$","g.titulo"]}]],["sc-for",{"list":["$","g.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; gap: 16px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid #F0F0F0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 58px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.data"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"},[["span",{"style":"font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","i.tipo"]}]],["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","i.nome"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","i.notas"]}]],["sc-if",{"value":["$","i.temProx"]},[["span",{"style":"font-size: 12px; color: #2D4038"},[{"t":["$$",["Próximo passo: ",["$","i.proximo"]]]}]]]]]]]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; font-size: 14px; color: #5E6A62"},["Nenhum registro."]]]],["datalist",{"id":"lista-membros"},[["sc-for",{"list":["$","nomes"],"as":"n"},[["option",{"value":["$","n"]},[]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Pessoa",["input",{"type":"text","list":"lista-membros","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"Comece a digitar um nome","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tipo",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo tipo"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo tipo","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","nf.data"],"onChange":["$","onNf.data"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["O que aconteceu",["textarea",{"value":["$","nf.notas"],"onChange":["$","onNf.notas"],"placeholder":"Assunto, pedidos de oração, percepções","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Próximo passo",["input",{"type":"text","value":["$","nf.proximo"],"onChange":["$","onNf.proximo"],"placeholder":"Ex.: Retornar em 15 dias","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-acomp') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-acomp-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-acomp') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
this.loadM = () => { let m = null; try { m = JSON.parse(window.PStore.getItem('pastorall-membros') || 'null'); } catch (e) { m = null; } if (m) this.setState({ membros: m }); };
this.loadM();
window.addEventListener('pastorall-membros-salva', this.loadM);
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-acomp-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-acomp', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-acomp')) window.PStore.setItem('pastorall-acomp', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-acomp') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_ACOMP;
const EMPTY = () => ({ nome: '', tipo: 'conversa', data: TODAY, notas: '', proximo: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'registro', [['visita', 'Visita'], ['conversa', 'Conversa'], ['acompanhamento', 'Gabinete'], ['oracao', 'Oração']], 'tipo');
const membros = st.membros || readStore('pastorall-membros', DEF_MEMB);
const comps = readStore('pastorall-compromissos', DEF_COMP).filter((x) => x.feito);
const q = (st.q || '').toLowerCase();
const filter = c.filterKey;
const lower = (s) => (s || '').toLowerCase();
const fromComp = comps.map((x) => ({ comp: true, nome: x.pessoa, tipo: x.tipo, data: x.data, notas: x.registro || x.motivo || '', proximo: '' }));
const all = c.items.map((x) => Object.assign({}, x)).concat(fromComp).filter((x) => (filter === 'todos' || x.tipo === filter) && (!q || lower(x.nome).indexOf(q) > -1)).sort((a, b) => (a.data || '') < (b.data || '') ? 1 : -1);
const byM = {};
all.forEach((x) => { const k = (x.data || '').slice(0, 7) || 'sem'; (byM[k] = byM[k] || []).push(x); });
const grupos = Object.keys(byM).sort().reverse().map((k) => ({
titulo: k === 'sem' ? 'Sem data' : MES[+k.slice(5, 7) - 1] + ' ' + k.slice(0, 4),
itens: byM[k].map((x) => ({
data: x.data ? dow(x.data) + ' ' + dm(x.data) : '—',
tipo: (c.catLabel(x.tipo) || '').toUpperCase() + (x.comp ? ' · COMPROMISSOS' : ''),
nome: x.nome || 'Sem nome', notas: (x.tipo === 'acompanhamento' || x.tipo === 'aconselhamento') && x.notas ? 'Conteúdo reservado · toque para abrir' : (x.notas || ''), proximo: x.proximo || '', temProx: !!x.proximo,
open: () => x.comp ? null : c.openEdit(c.items.find((y) => y.id === x.id))
}))
}));
const last = {};
c.items.concat(fromComp).forEach((x) => { const n = lower(x.nome); if (x.data && (!last[n] || x.data > last[n])) last[n] = x.data; });
const lastFor = (m) => { const n = lower(m.nome); let best = last[n] || ''; Object.keys(last).forEach((k) => { if (k.indexOf(lower(m.nome.split(' ').slice(-1)[0])) > -1 && k.indexOf(lower(m.nome.split(' ')[0])) > -1 && last[k] > best) best = last[k]; }); return best; };
const diasDesde = (iso0) => Math.floor((parse(TODAY) - parse(iso0)) / 864e5);
const atencao = membros.filter((m) => ['ativo', 'novo'].indexOf(m.situacao || 'ativo') > -1).map((m) => {
const l = lastFor(m);
let dias = null;
if (l) dias = diasDesde(l);
else if (+m.id > 1e12) dias = Math.floor((Date.now() - +m.id) / 864e5);
return { m, l, dias };
}).filter((x) => x.dias === null || x.dias >= 1).sort((a, b) => (b.dias === null ? 1e9 : b.dias) - (a.dias === null ? 1e9 : a.dias)).map((x) => ({
nome: x.m.nome, quando: x.dias === null ? 'nenhum contato registrado' : x.dias >= 365 ? 'há mais de um ano' : 'há ' + x.dias + (x.dias === 1 ? ' dia' : ' dias'),
quandoStyle: x.dias === null || x.dias >= 60 ? 'color: #D16F39; font-weight: 600' : 'color: #9AA19D',
reg: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { nome: x.m.nome }) })
}));
return Object.assign(c, {
q: st.q || '', onQ: (e) => this.setState({ q: e.target.value }),
grupos, vazio: !grupos.length,
resumo: c.items.length + fromComp.length + ' registros · ' + fromComp.length + ' vindos de Compromissos Pastorais',
atencao, temAtencao: !!atencao.length, atencaoCount: atencao.length + (atencao.length === 1 ? ' pessoa' : ' pessoas'),
nomes: membros.map((m) => m.nome)
});
}
}

return Component;
} };
PAGES["AgendaHomiletica"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Agenda Homilética"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Calendário de sermões"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo sermão"]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px"},[["section",{"aria-label":"Você vai pregar","style":"background: #2D4038; color: #FFFFFF; border-radius: 20px; padding: 28px 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 8px; min-width: 0"},[["span",{"style":"font-size: 13px; color: #C5D0CB"},[{"t":["$$",["Você vai pregar · ",["$","h1.when"]]]}]],["h2",{"style":"margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.01em"},[{"t":["$","h1.title"]}]],["span",{"style":"font-size: 14px; color: #E3E9E6"},[{"t":["$","h1.meta"]}]]]],["button",{"type":"button","onClick":["$","abrirH1"],"style":"align-self: flex-start; height: 40px; padding: 0 16px; border: 0; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Abrir no editor"]]]],["section",{"aria-label":"Próximo sermão","style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 8px; min-width: 0"},[["h2",{"style":"margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.01em; color: #2D4038"},["Próximo sermão"]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","h2.when"]}]],["span",{"style":"font-size: 16px; font-weight: 600; color: #14231A"},[{"t":["$","h2.title"]}]],["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$","h2.meta"]}]]]],["button",{"type":"button","onClick":["$","abrirH2"],"style":"align-self: flex-start; height: 40px; padding: 0 16px; border: 1px solid #2D4038; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Abrir no editor"]]]]]],["section",{"aria-label":"Período","style":"display: flex; flex-direction: column; gap: 16px"},[["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["div",{"style":"display: flex; align-items: center; gap: 6px; padding: 6px; border: 1px solid #D16F39; border-radius: 12px; background: #FFFFFF"},[["button",{"type":"button","aria-label":"Período anterior","onClick":["$","prev"],"disabled":["$","prevDisabled"],"style":["$","prevStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 6l-6 6 6 6"},[]]]]]],["h2",{"style":"margin: 0; min-width: 220px; text-align: center; font-size: 20px; font-weight: 400; color: #D16F39"},[{"t":["$","periodLabel"]}]],["button",{"type":"button","aria-label":"Próximo período","onClick":["$","next"],"style":"width: 40px; height: 40px; flex-shrink: 0; border: 0; border-radius: 8px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M9 6l6 6-6 6"},[]]]]]]]],["div",{"role":"group","aria-label":"Período","style":"display: flex; padding: 3px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF"},[["sc-for",{"list":["$","views"],"as":"v"},[["button",{"type":"button","aria-pressed":["$","v.pressed"],"onClick":["$","v.pick"],"style":["$","v.style"]},[{"t":["$","v.label"]}]]]]]]]],["div",{"role":"group","aria-label":"Filtrar por culto","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","filters"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; align-items: start"},[["sc-for",{"list":["$","groups"],"as":"g"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 20px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 16px 0 10px"},[["h3",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},[{"t":["$","g.month"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","g.count"]}]]]],["sc-for",{"list":["$","g.rows"],"as":"r"},[["sc-if",{"value":["$","r.todayBefore"]},[["div",{"style":"display: flex; align-items: center; gap: 8px; padding: 8px 0 4px"},[["span",{"style":"font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: #D16F39"},["HOJE"]],["div",{"style":"flex: 1; height: 1px; background: #D16F39"},[]]]]]],["div",{"style":["$","r.rowStyle"]},[["div",{"style":"width: 34px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; padding-top: 2px"},[["span",{"style":"font-size: 10px; color: #5E6A62; letter-spacing: 0.04em"},[{"t":["$","r.dow"]}]],["span",{"style":["$$",["font-size: 18px; font-weight: 700; color: ",["$","r.dayColor"]]]},[{"t":["$","r.day"]}]]]],["div",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"},[["sc-if",{"value":["$","r.filled"]},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["a",{"href":"#","onClick":["$","r.abrir"],"class":"sermon-link","title":"Abrir no editor","style":"flex: 1; min-width: 0; font-size: 14px; font-weight: 600; color: #14231A; text-decoration: none; line-height: 1.35"},[{"t":["$","r.title"]}]],["button",{"type":"button","aria-label":"Ver detalhes do sermão","onClick":["$","r.details"],"style":"width: 24px; height: 24px; flex-shrink: 0; padding: 0; border: 0; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M9 6l6 6-6 6"},[]]]]]]]],["sc-if",{"value":["$","r.hasSerie"]},[["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$$",["Série: ",["$","r.serie"]]]}]]]],["sc-if",{"value":["$","r.hasLit"]},[["a",{"href":"#","onClick":["$","r.abrirLit"],"class":"sermon-link","style":"font-size: 12px; color: #D16F39; text-decoration: none"},[{"t":["$","r.lit"]}]]]]]],["sc-if",{"value":["$","r.idle"]},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","r.culto"]}]],["button",{"type":"button","onClick":["$","r.plan"],"style":"height: 24px; padding: 0 9px; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Planejar"]]]]]]]]]]]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; align-items: start"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 14px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700"},["Séries"]],["sc-for",{"list":["$","sideSeries"],"as":"x"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; justify-content: space-between; gap: 8px; font-size: 14px"},[["span",{"style":"font-weight: 600"},[{"t":["$","x.nome"]}]],["span",{"style":"color: #5E6A62; white-space: nowrap"},[{"t":["$","x.count"]}]]]],["div",{"style":"height: 4px; border-radius: 999px; background: #EEEEEE"},[["div",{"style":["$$",["width: ",["$","x.pct"],"%; height: 4px; border-radius: 999px; background: #D16F39"]]},[]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","x.sub"]}]]]]]],["sc-if",{"value":["$","noSeries"]},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Nenhuma série pela frente."]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 14px"},[["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700"},["Equilíbrio bíblico"]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","eq.sub"]}]]]],["div",{"style":"display: flex; height: 8px; border-radius: 999px; overflow: hidden; background: #EEEEEE"},[["div",{"style":["$$",["width: ",["$","eq.at"],"%; background: #2D4038"]]},[]],["div",{"style":["$$",["width: ",["$","eq.nt"],"%; background: #D16F39"]]},[]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 13px; color: #5E6A62"},[["span",{},[{"t":["$$",["AT ",["$","eq.at"],"%"]]}]],["span",{},[{"t":["$$",["NT ",["$","eq.nt"],"%"]]}]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px; font-size: 13px; padding-top: 6px; border-top: 1px solid #F0F0F0"},[["sc-for",{"list":["$","eq.generos"],"as":"q"},[["div",{"style":"display: flex; justify-content: space-between"},[["span",{},[{"t":["$","q.label"]}]],["span",{"style":["$","q.style"]},[{"t":["$","q.txt"]}]]]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700"},["Sermões especiais"]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Natal"]],["span",{"style":"color: #5E6A62"},["24/12"]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Passagem de ano"]],["span",{"style":"color: #5E6A62"},["31/12"]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Retiro de Carnaval"]],["span",{"style":"color: #5E6A62"},["06/02/2027"]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Páscoa"]],["span",{"style":"color: #5E6A62"},["28/03/2027"]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Dia das Mães"]],["span",{"style":"color: #5E6A62"},["09/05/2027"]]]],["div",{"style":"display: flex; justify-content: space-between; font-size: 14px"},[["span",{},["Pentecostes"]],["span",{"style":"color: #5E6A62"},["16/05/2027"]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 12px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700"},["Ideias para encaixar"]],["a",{"href":"#","onClick":["$","verIdeias"],"style":"font-size: 13px; color: #5E6A62; text-decoration: none"},["Ver ideias"]]]],["sc-for",{"list":["$","ideias"],"as":"i"},[["div",{"style":"display: flex; align-items: center; gap: 10px; padding: 10px 0; border-top: 1px solid #F0F0F0"},[["div",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","i.title"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","i.sub"]}]]]],["button",{"type":"button","onClick":["$","i.plan"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Planejar"]]]]]],["sc-if",{"value":["$","noIdeias"]},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Nenhuma ideia guardada."]]]]]]]],["sc-if",{"value":["$","newOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"new-title","onSubmit":["$","saveNew"],"style":"width: 100%; max-width: 480px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h2",{"id":"new-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","ndHeading"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","ndSub"]}]]]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeNew"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","min":"2026-12-12","value":["$","nd.date"],"onChange":["$","onNd.date"],"style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Culto",["select",{"value":["$","nd.tipo"],"onChange":["$","onNd.tipo"],"style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"manha"},["Domingo manhã"]],["option",{"value":"noite"},["Domingo noite"]],["option",{"value":"semana"},["Quarta"]],["option",{"value":"especial"},["Especial"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Título prévio",["input",{"type":"text","value":["$","nd.title"],"onChange":["$","onNd.title"],"placeholder":"Ex.: Somente a graça","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Texto bíblico",["input",{"type":"text","value":["$","nd.text"],"onChange":["$","onNd.text"],"placeholder":"Ex.: Ef 2.8-9","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Série (opcional)",["input",{"type":"text","value":["$","nd.serie"],"onChange":["$","onNd.serie"],"placeholder":"Ex.: Romanos","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: flex; gap: 10px; justify-content: flex-end; padding-top: 4px"},[["button",{"type":"button","onClick":["$","closeNew"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]],["sc-if",{"value":["$","showDetail"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"det-title","style":"width: 100%; max-width: 460px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","det.when"]}]],["h2",{"id":"det-title","style":"margin: 0; font-size: 22px; font-weight: 700; color: #2D4038"},[{"t":["$","det.title"]}]]]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeDetail"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: flex; flex-direction: column"},[["div",{"style":"display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-top: 1px solid #F0F0F0; font-size: 14px"},[["span",{"style":"color: #5E6A62"},["Texto bíblico"]],["span",{"style":"font-weight: 600; text-align: right"},[{"t":["$","det.text"]}]]]],["div",{"style":"display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-top: 1px solid #F0F0F0; font-size: 14px"},[["span",{"style":"color: #5E6A62"},["Série"]],["span",{"style":"text-align: right"},[{"t":["$","det.serie"]}]]]],["div",{"style":"display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-top: 1px solid #F0F0F0; font-size: 14px"},[["span",{"style":"color: #5E6A62"},["Culto"]],["span",{"style":"text-align: right"},[{"t":["$","det.culto"]}]]]],["div",{"style":"display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-top: 1px solid #F0F0F0; font-size: 14px; border-bottom: 1px solid #F0F0F0"},[["span",{"style":"color: #5E6A62"},["Situação"]],["span",{"style":"text-align: right"},[{"t":["$","det.status"]}]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; padding-top: 4px"},[["button",{"type":"button","onClick":["$","delDet"],"style":["$","delDetStyle"]},[{"t":["$","delDetLabel"]}]],["button",{"type":"button","onClick":["$","editDetail"],"style":"height: 40px; padding: 0 16px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Editar planejamento"]],["button",{"type":"button","onClick":["$","abrirDet"],"style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Abrir no editor"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
this.loadSeries = () => {
let u = [];
try { u = JSON.parse(window.PStore.getItem('pastorall-series') || '[]') || []; } catch (e) { u = []; }
this.setState({ seriesStore: u });
};
this.loadSeries();
window.addEventListener('pastorall-series-salva', this.loadSeries);
this.loadAtiv = () => { let a = null; try { a = JSON.parse(window.PStore.getItem('pastorall-atividades') || 'null'); } catch (e) { a = null; } if (a) this.setState({ ativs: a }); };
this.loadAtiv();
window.addEventListener('pastorall-atividades-salva', this.loadAtiv);
let ag = null;
try { ag = JSON.parse(window.PStore.getItem('pastorall-agenda') || 'null'); } catch (e) { ag = null; }
if (ag) this.setState({ plans: ag.plans, removed: ag.removed, extras: ag.extras, ideias: ag.ideias });
let pi = null; try { pi = window.PStore.getItem('pastorall-planejar-ideia'); window.PStore.removeItem('pastorall-planejar-ideia'); } catch (e) { pi = null; }
if (pi !== null && ag && Array.isArray(ag.ideias) && ag.ideias[+pi]) { const i = ag.ideias[+pi]; this.setState({ newOpen: true, ndError: false, editingFrom: null, fromIdea: +pi + 1, nd: { date: '', tipo: 'manha', title: i.title || '', text: i.text || '', serie: i.serie || '' } }); }
}
componentDidUpdate(prevProps, prevState) {
const a = this.state || {}, b = prevState || {};
if (a.plans !== b.plans || a.removed !== b.removed || a.extras !== b.extras || a.ideias !== b.ideias) {
try { window.PStore.setItem('pastorall-agenda', JSON.stringify({ plans: a.plans, removed: a.removed, extras: a.extras, ideias: a.ideias })); } catch (e) {}
}
}
componentWillUnmount() {
if (this.loadSeries) window.removeEventListener('pastorall-series-salva', this.loadSeries);
}
renderVals() {
const st = this.state || {};
const filter = st.filter || 'todos';
const view = st.view || 'trimestre';
const off = st.off || 0;
const seriesPlans = {};
const renameMap = {};
const hiddenKeys = {};
const deletedBase = {};
(st.seriesStore || []).forEach((sr) => {
if (sr.base && sr.deleted) { deletedBase[sr.nome] = true; return; }
if (sr.base) (sr.removed || []).forEach((iso) => { hiddenKeys[iso + '|' + (sr.tipo || 'manha')] = true; });
const nome = sr.base ? (sr.rename || sr.nome) : (sr.nome || 'sem nome');
if (sr.base && sr.rename) renameMap[sr.nome] = sr.rename;
(sr.sermoes || []).forEach((x) => {
if (x.iso) seriesPlans[x.iso + '|' + (sr.tipo || 'manha')] = { title: x.tema || 'Sem tema', text: [x.texto, 'Série ' + nome].filter(Boolean).join(' · ') };
});
Object.keys(sr.edits || {}).forEach((iso) => {
const ed = sr.edits[iso];
seriesPlans[iso + '|' + (sr.tipo || 'manha')] = { title: ed.tema || 'Sem tema', text: [ed.texto, 'Série ' + nome].filter(Boolean).join(' · ') };
});
});
const plans = Object.assign({}, seriesPlans, st.plans || {
'2027-05-16|manha': { title: 'O Espírito prometido', text: 'At 2.1-21' },
'2027-10-31|manha': { title: 'Somente a graça', text: 'Ef 2.8-9 · Série Reforma Protestante' }
});
const serieOf = (meta) => { const mt = /Série ([^·]+)/.exec(meta || ''); return mt ? mt[1].trim() : ''; };
Object.keys(plans).forEach((k) => { if (!seriesPlans[k] && !(st.plans || {})[k] && deletedBase[serieOf(plans[k].text)]) delete plans[k]; });
const ideiasData = st.ideias || [
{ title: 'Maria guardava estas coisas', text: 'Lc 2.19', why: 'combina com o Natal' },
{ title: 'O Senhor é o meu pastor', text: 'Sl 23', why: 'equilibra o ano' },
{ title: 'Contando os nossos dias', text: 'Sl 90', why: 'passagem de ano' }
];
const ideias = ideiasData.map((i, k) => ({
title: i.title || 'Sem título',
sub: [i.text, i.serie ? 'Série: ' + i.serie : '', i.why].filter(Boolean).join(' · ') || 'Sem data',
plan: () => this.setState({ newOpen: true, editingFrom: null, fromIdea: k + 1, nd: { date: '', tipo: 'manha', title: i.title || '', text: i.text || '', serie: i.serie || '' } })
}));
const userPlans = st.plans || { '2027-05-16|manha': plans['2027-05-16|manha'], '2027-10-31|manha': plans['2027-10-31|manha'] };
const extras = st.extras || [];
const removed0 = st.removed || {};
const editKey = st.editKey || null;
const draft = st.draft || { title: '', text: '' };
const nd = st.nd || { date: '', tipo: 'manha', title: '', text: '', serie: '' };
const TODAY = PA_TODAY();
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const MES3 = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const T = { manha: 'Domingo manhã', noite: 'Domingo noite', semana: 'Quarta', especial: 'Especial' };
const ORD = { manha: 0, noite: 1, semana: 2, especial: 3 };
const AB = { 'Filipenses': 'Fp', 'Isaías': 'Is', 'Hebreus': 'Hb', 'Lucas': 'Lc', 'João': 'Jo', '1 Samuel': '1Sm', 'Romanos': 'Rm', 'Tiago': 'Tg' };
const fmt = (meta) => (meta || '').split(' · ').filter(Boolean).map((part, i) => {
if (part.indexOf('Série ') === 0) { const nm = part.slice(6); return 'Série: ' + (renameMap[nm] || nm); }
if (i === 0) { for (const b in AB) { if (part.indexOf(b + ' ') === 0 || part === b) return AB[b] + part.slice(b.length); } }
return part;
}).join(' · ');
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const S = (title, meta, s, x) => Object.assign({ title, meta, s }, x || {});
const LIMPO = (() => { try { return window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) { return false; } })();
const SAMPLE0 = {
'2026-12-02|semana': S('Alegrai-vos sempre no Senhor', 'Filipenses 4.4-7 · Série Filipenses', 'pregado'),
'2026-12-06|manha': S('Preparai o caminho do Senhor', 'Isaías 40.1-11 · Série Advento', 'pregado'),
'2026-12-06|noite': S('Fiel é o que prometeu', 'Hebreus 10.19-25', 'pregado'),
'2026-12-09|semana': S('O segredo do contentamento', 'Filipenses 4.10-13 · Série Filipenses', 'pregado'),
'2026-12-13|manha': S('Boas novas de grande alegria', 'Lucas 2.8-20 · Série Advento', 'pronto'),
'2026-12-16|semana': S('Meu Deus suprirá', 'Filipenses 4.14-23 · Série Filipenses', 'preparo'),
'2026-12-20|manha': S('O Verbo se fez carne', 'João 1.1-14 · Série Advento', 'preparo'),
'2026-12-20|noite': S('Tema a confirmar', 'Pr. [NOME DO CONVIDADO]', 'convidado'),
'2026-12-24|especial': S('Um menino nos nasceu', 'Isaías 9.6', 'preparo', { label: 'Especial · Cantata de Natal' }),
'2026-12-31|especial': S('Até aqui nos ajudou o Senhor', '1 Samuel 7.12', 'tema', { label: 'Especial · Passagem de ano' }),
'2027-01-03|manha': S('Não me envergonho do evangelho', 'Romanos 1.16-17 · Série Romanos', 'tema'),
'2027-01-10|manha': S('A ira de Deus revelada', 'Romanos 1.18-32 · Série Romanos', 'tema'),
'2027-01-13|semana': S('Provações que amadurecem', 'Tiago 1.2-12 · Série Tiago', 'tema'),
'2027-01-17|manha': S('Não há justo, nem um sequer', 'Romanos 3.9-20 · Série Romanos', 'tema'),
'2027-01-20|semana': S('Praticantes da Palavra', 'Tiago 1.19-27 · Série Tiago', 'tema'),
'2027-01-24|manha': S('Justificados pela fé', 'Romanos 3.21-31 · Série Romanos', 'tema'),
'2027-01-27|semana': S('Sem acepção de pessoas', 'Tiago 2.1-13 · Série Tiago', 'tema'),
'2027-01-31|manha': S('O exemplo de Abraão', 'Romanos 4 · Série Romanos', 'tema'),
'2027-02-03|semana': S('Fé que se vê', 'Tiago 2.14-26 · Série Tiago', 'tema'),
'2027-02-06|especial': S(null, null, null, { label: 'Especial · Retiro de Carnaval' }),
'2027-02-07|manha': S('Paz com Deus', 'Romanos 5.1-11 · Série Romanos', 'tema'),
'2027-02-10|semana': S('O poder da língua', 'Tiago 3.1-12 · Série Tiago', 'tema'),
'2027-02-14|manha': S('Onde abundou o pecado', 'Romanos 5.12-21 · Série Romanos', 'tema'),
'2027-02-21|manha': S('Mortos para o pecado', 'Romanos 6.1-14 · Série Romanos', 'tema')
};
const SAMPLE = LIMPO ? {} : SAMPLE0;
const slotsFor = (from, to) => {
const out = [];
for (let dt = new Date(from); dt <= to; dt.setDate(dt.getDate() + 1)) {
const d = iso(dt), wd = dt.getDay();
if (wd === 0) { out.push({ iso: d, tipo: 'manha' }); out.push({ iso: d, tipo: 'noite' }); }
if (wd === 3 && !(d === '2026-12-30')) out.push({ iso: d, tipo: 'semana' });
}
Object.keys(SAMPLE).forEach((k) => { const [d, t] = k.split('|'); if (t === 'especial' && d >= iso(from) && d <= iso(to)) out.push({ iso: d, tipo: t }); });
(st.ativs || []).forEach((a) => { if (a.sermao && a.data && a.data >= iso(from) && a.data <= iso(to) && !out.some((o) => o.iso === a.data && o.tipo === 'especial')) out.push({ iso: a.data, tipo: 'especial', label: 'Especial · ' + (a.titulo || 'Atividade') }); });
extras.forEach((x) => { if (x.iso >= iso(from) && x.iso <= iso(to) && !out.some((o) => o.iso === x.iso && o.tipo === x.tipo)) out.push({ iso: x.iso, tipo: x.tipo, label: x.label }); });
return out.sort((a, b) => a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : ORD[a.tipo] - ORD[b.tipo]);
};
const BASE_Y = PA_Y(), BASE_M = PA_M();
let groupsDef = [], periodLabel = '';
if (view === 'semana') {
const from = new Date(PA_Y(), PA_M(), PA_D() + 7 * off), to = new Date(from); to.setDate(to.getDate() + 6);
periodLabel = from.getDate() + ' ' + MES3[from.getMonth()] + ' a ' + to.getDate() + ' ' + MES3[to.getMonth()] + ' ' + to.getFullYear();
groupsDef = [{ month: off === 0 ? 'Esta semana' : 'Semana', from, to }];
} else {
const n = view === 'mes' ? 1 : view === 'trimestre' ? 3 : 12;
for (let k = 0; k < n; k++) {
const from = new Date(BASE_Y, BASE_M + off * n + k, 1), to = new Date(from.getFullYear(), from.getMonth() + 1, 0);
groupsDef.push({ month: MES[from.getMonth()] + ' ' + from.getFullYear(), from, to });
}
const f0 = groupsDef[0].from, f1 = groupsDef[groupsDef.length - 1].from;
periodLabel = n === 1 ? groupsDef[0].month : MES3[f0.getMonth()] + ' ' + f0.getFullYear() + ' a ' + MES3[f1.getMonth()] + ' ' + f1.getFullYear();
}
const K = { pregado: 'done', pronto: 'done', convidado: 'done', preparo: 'prep', tema: 'tema' };
const resolve = (x) => {
const key = x.iso + '|' + x.tipo;
const smp = SAMPLE[key] || {};
const removed = st.removed || {};
const smpHidden = hiddenKeys[key] || deletedBase[serieOf(smp.meta)];
const pl = removed[key] && !(st.plans || {})[key] ? null : plans[key];
const title = pl ? (pl.title || 'Sem título') : (removed[key] || smpHidden ? null : smp.title);
const meta = pl ? pl.text : (removed[key] || smpHidden ? null : smp.meta);
const [y, mo, d] = x.iso.split('-');
const wd = DOW[new Date(+y, +mo - 1, +d).getDay()];
return { key, iso: x.iso, tipo: x.tipo, title, meta, label: smp.label || x.label || T[x.tipo], wd, d, mo, y };
};
const horizon = slotsFor(new Date(PA_Y() - 1, 0, 1), new Date(PA_Y() + 1, 11, 31)).map(resolve).filter((r) => r.title);
let LITS = {}; try { LITS = JSON.parse(window.PStore.getItem('pastorall-liturgias') || '{}') || {}; } catch (e) { LITS = {}; }
const addD14 = (() => { const d0 = new Date(+TODAY.slice(0, 4), +TODAY.slice(5, 7) - 1, +TODAY.slice(8, 10) + 14); return d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0') + '-' + String(d0.getDate()).padStart(2, '0'); })();
const idxSnap = JSON.stringify(horizon.map((r) => ({ key: r.key, iso: r.iso, label: r.label, title: r.title, meta: fmt(r.meta), st: (SAMPLE[r.key] || {}).s || '' })));
if (this._idx !== idxSnap) { this._idx = idxSnap; try { window.PStore.setItem('pastorall-sermoes-index', idxSnap); } catch (e) {} }
const esb = (() => { try { return JSON.parse(window.PStore.getItem('pastorall-esbocos') || '{}') || {}; } catch (e) { return {}; } })();
const abrirEsboco = (key, info) => (e) => { if (e && e.preventDefault) e.preventDefault(); try { window.PStore.setItem('pastorall-esboco-atual', JSON.stringify(Object.assign({ key }, info || {}))); window.dispatchEvent(new Event('pastorall-abrir-esboco')); } catch (err) {} };
const ahead = horizon.filter((r) => r.iso >= TODAY);
const heroOf = (r) => r ? { when: r.wd + ' ' + r.d + '/' + r.mo + ' · ' + r.label, title: r.title, meta: fmt(r.meta) } : { when: '—', title: 'Nada planejado ainda', meta: '' };
const h1 = heroOf(ahead[0]), h2 = heroOf(ahead[1]);
const infoOf = (r) => r ? { iso: r.iso, label: r.label, title: r.title, meta: fmt(r.meta) } : null;
const y27 = slotsFor(new Date(2027, 0, 1), new Date(2027, 11, 31));
const cov = { ano: 2027, cobertos: y27.map(resolve).filter((r) => r.title).length, total: y27.length };
const snap = JSON.stringify({ h1, h2, cov, prox: ahead.slice(0, 1).map((r) => ({ iso: r.iso, label: r.label })) });
if (this._snap !== snap) { this._snap = snap; try { window.PStore.setItem('pastorall-agenda-resumo', snap); } catch (e) {} }
const serMap = {};
horizon.forEach((r) => {
const nm = (fmt(r.meta).split(' · ').find((q) => q.indexOf('Série: ') === 0) || '').slice(7);
if (!nm) return;
(serMap[nm] = serMap[nm] || { nome: nm, itens: [], label: r.label }).itens.push(r);
});
const sideSeries = Object.keys(serMap).map((k) => serMap[k]).filter((x) => x.itens[x.itens.length - 1].iso >= TODAY).sort((p2, q2) => p2.itens[0].iso < q2.itens[0].iso ? -1 : 1).slice(0, 4).map((x) => {
const n = x.itens.length, feitos = x.itens.filter((r) => r.iso < TODAY).length;
const first = x.itens[0], last = x.itens[n - 1];
return { nome: x.nome, count: feitos + ' de ' + n + ' pregados', pct: Math.round(feitos / n * 100), sub: x.label + (first.iso > TODAY ? ' · começa ' + first.d + '/' + first.mo : ' · termina ' + last.d + '/' + last.mo) };
});
const norm = (w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const G = {};
const addG = (g, list) => list.split(' ').forEach((b) => { G[b] = g; });
addG('nar', 'gn genesis ex exodo lv levitico nm numeros dt deuteronomio js josue jz juizes rt rute 1sm 2sm 1samuel 2samuel 1rs 2rs 1reis 2reis 1cr 2cr 1cronicas 2cronicas ed esdras ne neemias et ester');
addG('sab', 'sl salmo salmos pv proverbios ec eclesiastes ct cantares');
addG('pro', 'is isaias jr jeremias lm lamentacoes ez ezequiel dn daniel os oseias jl joel am amos ob obadias jn jonas mq miqueias na naum hc habacuque sf sofonias ag ageu zc zacarias ml malaquias');
addG('eva', 'mt mateus mc marcos lc lucas jo joao');
addG('atap', 'at atos ap apocalipse');
addG('epi', 'rm romanos 1co 2co 1corintios 2corintios gl galatas ef efesios fp filipenses cl colossenses 1ts 2ts 1tessalonicenses 2tessalonicenses 1tm 2tm 1timoteo 2timoteo tt tito fm filemom hb hebreus tg tiago 1pe 2pe 1pedro 2pedro 1jo 2jo 3jo jd judas');
const genreOf = (meta) => {
const mt = /^\s*(\d)?\s*([A-Za-zÀ-ÿ]+)/.exec((meta || '').split(' · ')[0]);
if (!mt) return null;
if (!mt[1] && mt[2].toLowerCase() === 'jó') return 'sab';
return G[(mt[1] || '') + norm(mt[2])] || null;
};
const cnt = { nar: 0, sab: 0, pro: 0, eva: 0, atap: 0, epi: 0 };
let nEq = 0;
horizon.forEach((r) => { const g = genreOf(r.meta); if (g) { cnt[g]++; nEq++; } });
const pc = (n) => nEq ? Math.round(n / nEq * 100) : 0;
const atP = pc(cnt.nar + cnt.sab + cnt.pro);
const GL = [['eva', 'Evangelhos'], ['epi', 'Epístolas'], ['pro', 'Profetas'], ['nar', 'Narrativas do AT'], ['sab', 'Salmos e Sabedoria'], ['atap', 'Atos e Apocalipse']];
const minKey = GL.slice(0, 5).reduce((m, [k]) => cnt[k] < cnt[m] ? k : m, 'eva');
const eq = {
sub: nEq ? 'Com base em ' + nEq + ' sermões registrados' : 'Ainda sem sermões com texto bíblico',
at: atP, nt: nEq ? 100 - atP : 0,
generos: GL.map(([k, label]) => {
const v = pc(cnt[k]); const low = nEq && k === minKey && v < 10;
return { label, txt: v + '%' + (low ? ' · pouco explorado' : ''), style: 'color: ' + (low ? '#D16F39' : '#5E6A62') };
})
};
let total = 0, nLivre = 0;
let markDone = !(groupsDef[0].from <= new Date(PA_Y(), PA_M(), PA_D()));
const groups = groupsDef.map((g) => {
let prevDay = null;
const rows = slotsFor(g.from, g.to).filter((x) => filter === 'todos' || x.tipo === filter).map((x) => {
const key = x.iso + '|' + x.tipo;
const smp = SAMPLE[key] || {};
const removed = st.removed || {};
const smpHidden = hiddenKeys[key] || deletedBase[serieOf(smp.meta)];
const pl = removed[key] && !(st.plans || {})[key] ? null : plans[key];
const title = pl ? (pl.title || 'Sem título') : (removed[key] || smpHidden ? null : smp.title);
const meta = pl ? pl.text : (removed[key] || smpHidden ? null : smp.meta);
const [y, mo, d] = x.iso.split('-');
const wd = DOW[new Date(+y, +mo - 1, +d).getDay()];
const past = x.iso < TODAY;
const sameDay = prevDay === x.iso; prevDay = x.iso;
const todayBefore = !markDone && x.iso >= TODAY; if (todayBefore) markDone = true;
const label = smp.label || x.label || T[x.tipo];
total++; if (!title) nLivre++;
return {
todayBefore,
dow: sameDay ? '' : wd, day: sameDay ? '' : d,
dayColor: past ? '#9AA19D' : '#2D4038',
rowStyle: 'display: flex; gap: 12px; padding: 12px 0; ' + (sameDay ? 'border-top: 1px dashed #F0F0F0' : 'border-top: 1px solid #EEEEEE') + (past ? '; opacity: 0.55' : ''),
culto: label,
filled: !!title, idle: !title,
title: title || '', meta: fmt(meta),
serie: (fmt(meta).split(' · ').find((q) => q.indexOf('Série: ') === 0) || '').slice(7),
hasSerie: fmt(meta).indexOf('Série: ') !== -1,
hasLit: !past && (!!LITS[key] || x.iso <= addD14), lit: 'Ordem de culto · ' + (LITS[key] ? ({ rascunho: 'Rascunho', pronta: 'Pronta', enviada: 'Enviada' })[LITS[key].status || 'rascunho'] : 'Ainda não montada'),
abrirLit: (e) => { if (e && e.preventDefault) e.preventDefault(); try { window.PStore.setItem('pastorall-liturgia-atual', key); window.dispatchEvent(new Event('pastorall-abrir-liturgia')); } catch (err) {} },
plan: () => this.setState({ newOpen: true, ndError: false, editingFrom: null, fromIdea: null, nd: { date: x.iso, tipo: x.tipo, title: '', text: '', serie: '' } }),
abrir: abrirEsboco(key, { iso: x.iso, label, title: title || '', meta: fmt(meta) }),
details: () => {
const parts = fmt(meta).split(' · ');
const serie = parts.filter((x) => x.indexOf('Série: ') === 0).map((x) => x.slice(7)).join('');
const textp = parts.filter((x) => x && x.indexOf('Série: ') !== 0).join(' · ');
const STAT = { pregado: 'Pregado', pronto: 'Esboço pronto', preparo: 'Em preparo', tema: 'Planejado', convidado: 'Pregador convidado' };
this.setState({ detail: { key, when: wd + ' ' + d + '/' + mo + '/' + y, culto: label, title: title || '', text: textp || '—', serie: serie || '—', status: (esb[key] && esb[key].status) ? ({ preparo: 'Em preparo', pronto: 'Esboço pronto', pregado: 'Pregado' })[esb[key].status] : pl ? 'Planejado' : (STAT[smp.s] || 'Planejado'), rawText: pl ? pl.text : (smp.meta || ''), editWhen: wd + ' ' + d + '/' + mo + '/' + y + ' · ' + label } });
}
};
});
const livres = rows.filter((r) => r.idle).length;
return { month: g.month, rows, count: rows.length + ' cultos' + (livres ? ' · ' + livres + ' a planejar' : '') };
}).filter((g) => g.rows.length);
const step = (dir) => this.setState({ off: Math.max(0, off + dir), editKey: null });
const V = [['semana', 'Semana'], ['mes', 'Mês'], ['trimestre', 'Trimestre'], ['ano', 'Ano']];
const views = V.map(([key, label]) => {
const on = key === view;
return { label, pressed: String(on), pick: () => this.setState({ view: key, off: 0 }),
style: 'height: 36px; padding: 0 14px; border: 0; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'background: #2D4038; color: #FFFFFF; font-weight: 600' : 'background: transparent; color: #5E6A62') };
});
const F = [['todos', 'Todos os cultos'], ['manha', 'Domingo manhã'], ['noite', 'Domingo noite'], ['semana', 'Quarta'], ['especial', 'Especiais']];
const filters = F.map(([key, label]) => {
const on = key === filter;
return { label, pressed: String(on), pick: () => this.setState({ filter: key }),
style: 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62') };
});
const onNd = {};
['date', 'tipo', 'title', 'text', 'serie'].forEach((k) => { onNd[k] = (e) => this.setState({ ndError: false, nd: Object.assign({}, (this.state && this.state.nd) || nd, { [k]: e.target.value }) }); });
const prevDisabled = off === 0;
return {
abrirH1: ahead[0] ? abrirEsboco(ahead[0].key, infoOf(ahead[0])) : null,
abrirH2: ahead[1] ? abrirEsboco(ahead[1].key, infoOf(ahead[1])) : null,
abrirDet: () => { const dt = st.detail; if (dt) { this.setState({ detail: null }); abrirEsboco(dt.key, { title: dt.title })(); } },
groups, views, filters, periodLabel, ideias, noIdeias: !ideias.length,
verIdeias: (e) => { if (e && e.preventDefault) e.preventDefault(); try { window.PStore.setItem('pastorall-ir', 'Ideias de Sermões'); window.dispatchEvent(new Event('pastorall-ir')); } catch (err) {} },
h1, h2, sideSeries, noSeries: !sideSeries.length, eq,
delDetLabel: st.confirmDelDet ? 'Confirmar exclusão' : 'Excluir',
delDetStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDelDet ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delDet: () => {
const cur = this.state || {};
if (!cur.confirmDelDet) { this.setState({ confirmDelDet: true }); return; }
const dkey = cur.detail && cur.detail.key; if (!dkey) return;
const [diso, dtipo] = dkey.split('|');
const store = (cur.seriesStore || []).map((u) => Object.assign({}, u, { sermoes: (u.sermoes || []).slice(), removed: (u.removed || []).slice(), edits: Object.assign({}, u.edits || {}) }));
let touched = false;
store.forEach((u) => {
if ((u.tipo || 'manha') !== dtipo) return;
const n0 = u.sermoes.length; u.sermoes = u.sermoes.filter((x) => x.iso !== diso); if (u.sermoes.length !== n0) touched = true;
if (u.edits[diso]) { delete u.edits[diso]; if (u.base) u.removed.push(diso); touched = true; }
});
const smpName = serieOf((SAMPLE[dkey] || {}).meta);
if (smpName && !touched) {
let be = store.find((u) => u.base && u.nome === smpName);
if (!be) { be = { base: true, nome: smpName, tipo: dtipo, sermoes: [], removed: [], edits: {} }; store.push(be); }
be.removed.push(diso); touched = true;
}
const np = Object.assign({}, userPlans); delete np[dkey];
const nr = Object.assign({}, removed0, { [dkey]: true });
const patch = { detail: null, confirmDelDet: false, plans: np, removed: nr };
if (touched) {
try { window.PStore.setItem('pastorall-series', JSON.stringify(store)); } catch (err) {}
patch.seriesStore = store;
}
this.setState(patch);
},
showDetail: !!st.detail, det: st.detail || {},
closeDetail: () => this.setState({ detail: null, confirmDelDet: false }),
editDetail: () => { const dt = st.detail; const [di, dtp] = dt.key.split('|'); this.setState({ detail: null, newOpen: true, ndError: false, editingFrom: dt.key, nd: { date: di, tipo: dtp, title: dt.title, text: dt.text === '—' ? '' : dt.text, serie: dt.serie === '—' ? '' : dt.serie } }); },
summary: total + ' cultos · ' + (total - nLivre) + ' com sermão · ' + nLivre + ' a planejar',
prev: () => step(-1), next: () => step(1),
prevDisabled: prevDisabled ? true : undefined,
prevStyle: 'width: 40px; height: 40px; flex-shrink: 0; border: 0; border-radius: 8px; background: transparent; display: flex; align-items: center; justify-content: center; ' + (prevDisabled ? 'color: #E5C2AE; cursor: default' : 'color: #D16F39; cursor: pointer'),
draftTitle: draft.title, draftText: draft.text,
onTitle: (e) => this.setState({ draft: Object.assign({}, (this.state && this.state.draft) || {}, { title: e.target.value }) }),
onText: (e) => this.setState({ draft: Object.assign({}, (this.state && this.state.draft) || {}, { text: e.target.value }) }),
cancel: () => this.setState({ editKey: null }),
showModal: !!editKey, when: st.editWhen || '',
save: (e) => { if (e && e.preventDefault) e.preventDefault(); const dr = (this.state && this.state.draft) || {}; this.setState({ plans: Object.assign({}, userPlans, { [editKey]: { title: dr.title, text: dr.text } }), editKey: null }); },
nd, onNd, newOpen: !!st.newOpen, ndError: !!st.ndError,
ndHeading: st.editingFrom ? 'Editar planejamento' : 'Planejar sermão',
ndSub: st.editingFrom ? 'Mude o que precisar, inclusive a data.' : 'Para qualquer data, mesmo daqui a muitos meses.',
openNew: () => this.setState({ newOpen: true, ndError: false, editingFrom: null, fromIdea: null, nd: { date: '', tipo: 'manha', title: '', text: '', serie: '' } }),
closeNew: () => this.setState({ newOpen: false }),
saveNew: (e) => {
if (e && e.preventDefault) e.preventDefault();
const v = (this.state && this.state.nd) || nd;
if (!v.date) { if (st.fromIdea) { const li = ideiasData.slice(); li[st.fromIdea - 1] = Object.assign({}, li[st.fromIdea - 1], { title: v.title, text: v.text, serie: v.serie }); this.setState({ newOpen: false, fromIdea: null, ideias: li }); } else if (v.title || v.text) this.setState({ newOpen: false, ideias: [{ title: v.title, text: v.text, serie: v.serie }].concat(ideiasData) }); else this.setState({ newOpen: false }); return; }
const [y, mo, d] = v.date.split('-');
const wd = new Date(+y, +mo - 1, +d).getDay();
const regular = (v.tipo === 'semana' && wd === 3) || ((v.tipo === 'manha' || v.tipo === 'noite') && wd === 0);
const text = [v.text, v.serie ? 'Série ' + v.serie : ''].filter(Boolean).join(' · ');
const newKey = v.date + '|' + v.tipo;
if (st.editingFrom && st.editingFrom === newKey) {
const store = (st.seriesStore || []).map((u) => Object.assign({}, u, { sermoes: (u.sermoes || []).map((x) => Object.assign({}, x)), edits: Object.assign({}, u.edits || {}) }));
let synced = false;
const own = store.find((u) => !u.base && (u.tipo || 'manha') === v.tipo && (u.sermoes || []).some((x) => x.iso === v.date));
if (own) { own.sermoes.forEach((x) => { if (x.iso === v.date) { x.tema = v.title; x.texto = v.text; } }); if (v.serie) own.nome = v.serie; synced = true; }
else {
const smp0 = SAMPLE[newKey] || {};
const dflt = (st.plans ? {} : { '2027-10-31|manha': 'Série Reforma Protestante' })[newKey] || '';
const bnome = serieOf(smp0.meta) || serieOf(dflt) || (store.find((u) => u.base && (u.tipo || 'manha') === v.tipo && ((u.sermoes || []).some((x) => x.iso === v.date) || (u.edits || {})[v.date])) || {}).nome;
if (bnome) {
let be = store.find((u) => u.base && u.nome === bnome);
if (!be) { be = { base: true, nome: bnome, tipo: v.tipo, sermoes: [], removed: [], edits: {} }; store.push(be); }
const hit = be.sermoes.find((x) => x.iso === v.date);
if (hit) { hit.tema = v.title; hit.texto = v.text; } else be.edits[v.date] = { tema: v.title, texto: v.text };
synced = true;
}
}
if (synced) {
try { window.PStore.setItem('pastorall-series', JSON.stringify(store)); } catch (err) {}
const np2 = Object.assign({}, userPlans); delete np2[newKey];
this.setState({ newOpen: false, editingFrom: null, plans: np2, seriesStore: store });
return;
}
}
const np = Object.assign({}, userPlans, { [newKey]: { title: v.title || 'Sem título', text } });
const nr = Object.assign({}, removed0);
delete nr[newKey];
if (st.editingFrom && st.editingFrom !== newKey) { delete np[st.editingFrom]; nr[st.editingFrom] = true; }
const patch = { newOpen: false, editingFrom: null, plans: np, removed: nr };
if (st.fromIdea) { patch.ideias = ideiasData.filter((_, q) => q !== st.fromIdea - 1); patch.fromIdea = null; }
if (!regular && !SAMPLE[v.date + '|' + v.tipo]) patch.extras = extras.concat([{ iso: v.date, tipo: v.tipo, label: T[v.tipo] }]);
this.setState(patch);
}
};
}
}

return Component;
} };
PAGES["AgendaPessoal"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Agenda Pessoal"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Compromissos familiares e pessoais"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo compromisso"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["div",{"style":"align-self: flex-start; display: flex; align-items: center; gap: 6px; padding: 6px; border: 1px solid #D16F39; border-radius: 12px; background: #FFFFFF"},[["button",{"type":"button","aria-label":"Anterior","onClick":["$","prev"],"style":"width: 40px; height: 40px; border: 0; border-radius: 8px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 6l-6 6 6 6"},[]]]]]],["h2",{"style":"margin: 0; min-width: 220px; text-align: center; font-size: 20px; font-weight: 400; color: #D16F39"},[{"t":["$","navLabel"]}]],["button",{"type":"button","aria-label":"Próximo","onClick":["$","next"],"style":"width: 40px; height: 40px; border: 0; border-radius: 8px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M9 6l6 6-6 6"},[]]]]]]]],["span",{"style":"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #5E6A62"},[["svg",{"width":"13","height":"13","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["rect",{"x":"5","y":"11","width":"14","height":"10","rx":"2"},[]],["path",{"d":"M8 11V7a4 4 0 0 1 8 0v4"},[]]]],"Só você vê esta agenda"]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-for",{"list":["$","dias"],"as":"d"},[["div",{"style":["$","d.style"]},[["button",{"type":"button","class":"ativ-row","onClick":["$","d.novo"],"title":"Registrar nesta data","aria-label":["$","d.novoLabel"],"style":"width: 44px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; padding: 2px 0 6px; border: 0; border-radius: 8px; background: transparent; font: inherit; cursor: pointer"},[["span",{"style":"font-size: 10px; color: #5E6A62; letter-spacing: 0.04em"},[{"t":["$","d.dow"]}]],["span",{"style":["$","d.dayStyle"]},[{"t":["$","d.day"]}]],["span",{"style":"font-size: 14px; line-height: 1; color: #D16F39"},["+"]]]],["div",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["sc-if",{"value":["$","d.folga"]},[["span",{"style":"align-self: flex-start; font-size: 11px; font-weight: 600; letter-spacing: 0.06em; color: #2D4038; padding: 3px 8px; border: 1px solid #2D4038; border-radius: 999px; margin: 6px 0"},["FOLGA"]]]],["sc-for",{"list":["$","d.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; align-items: baseline; gap: 14px; width: 100%; padding: 8px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 48px; flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","i.hora"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","i.titulo"]}]],["sc-if",{"value":["$","i.hasSub"]},[["span",{"style":["$","i.subStyle"]},[{"t":["$","i.sub"]}]]]]]],["span",{"style":"flex-shrink: 0; font-size: 11px; color: #D16F39; font-weight: 600"},[{"t":["$","i.cat"]}]]]]]],["sc-for",{"list":["$","d.igreja"],"as":"g"},[["span",{"style":"display: flex; gap: 14px; padding: 4px 0; font-size: 12px; color: #9AA19D"},[["span",{"style":"width: 48px; flex-shrink: 0"},[{"t":["$","g.hora"]}]],["span",{},[{"t":["$$",["Na igreja · ",["$","g.nome"]]]}]]]]]],["sc-if",{"value":["$","d.livre"]},[["button",{"type":"button","onClick":["$","d.novo"],"style":"align-self: flex-start; padding: 8px 0; border: 0; background: transparent; font: inherit; font-size: 13px; color: #C9CECB; cursor: pointer"},["Livre · registrar"]]]]]]]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Compromisso",["input",{"type":"text","value":["$","nf.titulo"],"onChange":["$","onNf.titulo"],"placeholder":"Ex.: Jantar de aniversário de casamento","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Categoria",["select",{"value":["$","nf.cat"],"onChange":["$","onNf.cat"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo categoria"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo categoria","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","nf.data"],"onChange":["$","onNf.data"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Horário",["input",{"type":"time","value":["$","nf.hora"],"onChange":["$","onNf.hora"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Duração (min)",["input",{"type":"number","min":"0","inputmode":"numeric","value":["$","nf.dur"],"onChange":["$","onNf.dur"],"placeholder":"Ex.: 50","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Local",["input",{"type":"text","value":["$","nf.local"],"onChange":["$","onNf.local"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Repetir",["select",{"value":["$","nf.rep"],"onChange":["$","onNf.rep"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["Não repete"]],["option",{"value":"semanal"},["Toda semana"]],["option",{"value":"quinzenal"},["A cada 2 semanas"]],["option",{"value":"mensal"},["Todo mês"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Até (opcional)",["input",{"type":"date","value":["$","nf.ate"],"onChange":["$","onNf.ate"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Anotações",["textarea",{"value":["$","nf.notas"],"onChange":["$","onNf.notas"],"placeholder":"","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-pessoal') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-pessoal-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-pessoal') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
let p = null;
try { p = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { p = null; }
if (p && p.cultos) this.setState({ fixos: p.cultos });
if (p && p.form && p.form.folga !== undefined) this.setState({ folgaDia: p.form.folga });
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-pessoal-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-pessoal', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-pessoal')) window.PStore.setItem('pastorall-pessoal', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-pessoal') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_PESS;
const EMPTY = () => ({ titulo: '', cat: 'familia', data: '', hora: '', dur: '', local: '', notas: '', rep: '', ate: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'compromisso', [['familia', 'Família'], ['pessoal', 'Pessoal'], ['saude', 'Saúde'], ['descanso', 'Descanso'], ['estudos', 'Estudos'], ['sessao-psicanalitica', 'Sessão psicanalítica']], 'cat');
const GE = GLOBAL_EV('pastorall-pessoal', c.items);
const durOf = (x) => +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60);
applyCheck(c, GE.check(c.nf.data, c.nf.hora, durOf(c.nf), st.editId));
const CL = new Proxy({}, { get: (_, k) => c.catLabel(k) });
const wk = st.wk || 0;
const start = addDays(TODAY, 7 * wk);
const end = addDays(start, 6);
const filter = st.f || 'todos';
const fixos = st.fixos || [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const H = (h) => h ? h.replace(':', 'h').replace('h00', 'h') : '—';
const MES3 = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const dias = [];
for (let k = 0; k < 7; k++) {
const d = addDays(start, k);
const wd = parse(d).getDay();
const itens = expand(c.items, d, d).filter((x) => (filter === 'todos' || x.cat === filter)).sort((a, b) => (a.hora || '99') < (b.hora || '99') ? -1 : 1)
.map((x) => { const al = alertOf(GE.check(x.data, x.hora, durOf(x), x.id)); const sub = [al, x.local, x.notas, x.rep ? '↻ ' + REPL[x.rep] : ''].filter(Boolean).join(' · '); return { hora: H(x.hora), titulo: x.titulo || 'Sem título', sub, hasSub: !!sub, subStyle: 'font-size: 12px; ' + (al ? 'color: #D16F39; font-weight: 600' : 'color: #5E6A62'), cat: CL[x.cat] || '', open: () => c.openEdit(c.items.find((y) => y.id === x.id) || x) }; });
const igreja = fixos.filter((fx) => DOWL.indexOf(fx.dia) === wd).map((fx) => ({ hora: H(fx.hora), nome: fx.nome || 'Culto' }));
const folgaDia = st.folgaDia !== undefined ? st.folgaDia : 'Segunda';
const folga = !!folgaDia && DOWL.indexOf(folgaDia) === wd;
dias.push({
dow: DOW[wd], day: d.slice(8, 10), novo: () => c.openNewAt({ data: d }), novoLabel: 'Registrar em ' + dm(d), itens, igreja, folga, livre: !itens.length && !igreja.length && !folga,
dayStyle: 'font-size: 20px; font-weight: 700; color: ' + (d === TODAY ? '#D16F39' : '#2D4038'),
style: 'display: flex; gap: 16px; padding: 10px 0; ' + (k ? 'border-top: 1px solid #F0F0F0' : '') + (d < TODAY ? '; opacity: 0.55' : '')
});
}
const s0 = parse(start), s1 = parse(end);
return Object.assign(c, {
navLabel: s0.getDate() + ' ' + MES3[s0.getMonth()] + ' a ' + s1.getDate() + ' ' + MES3[s1.getMonth()] + ' ' + s1.getFullYear(),
prev: () => this.setState({ wk: wk - 1 }), next: () => this.setState({ wk: wk + 1 }),
dias
});
}
}

return Component;
} };
PAGES["Agente"] = { tree: [["div",{"style":"width: 100%"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px 28px; display: flex; flex-direction: column; box-sizing: border-box; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding-bottom: 10px"},[["div",{"style":"display: flex; align-items: baseline; gap: 10px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700"},["Providências"]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]]]],["div",{"style":"display: flex; gap: 2px"},[["button",{"type":"button","onClick":["$","abrirDoc"],"style":"height: 30px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Documento"]],["button",{"type":"button","onClick":["$","abrirModelos"],"style":"height: 30px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Modelos"]],["button",{"type":"button","onClick":["$","abrirHist"],"style":"height: 30px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Histórico"]]]]]],["sc-for",{"list":["$","lista"],"as":"s"},[["div",{"style":"border-top: 1px solid #F0F0F0"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 11px 0"},[["span",{"style":["$$",["width: 8px; height: 8px; flex-shrink: 0; border-radius: 50%; background: ",["$","s.cor"]]]},[]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"},[["span",{"style":"font-size: 14px; color: #14231A"},[{"t":["$","s.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","s.sub"]}]]]],["sc-if",{"value":["$","s.confirmando"]},[["span",{"style":"display: flex; gap: 6px; flex-shrink: 0"},[["button",{"type":"button","onClick":["$","s.sim"],"style":"height: 30px; padding: 0 12px; border: 0; border-radius: 8px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Enviei"]],["button",{"type":"button","onClick":["$","s.nao"],"style":"height: 30px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer"},["Não"]]]]]],["sc-if",{"value":["$","s.normal"]},[["button",{"type":"button","onClick":["$","s.acao"],"style":"flex-shrink: 0; height: 30px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},[{"t":["$","s.botao"]}]],["button",{"type":"button","aria-label":"Mais ações","aria-expanded":["$","s.menuExp"],"onClick":["$","s.menu"],"style":"width: 30px; height: 30px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 15px; line-height: 1; cursor: pointer"},["⋯"]]]]]],["sc-if",{"value":["$","s.menuAberto"]},[["div",{"style":"display: flex; flex-wrap: wrap; gap: 6px; padding: 0 0 12px 20px"},[["sc-for",{"list":["$","s.opcoes"],"as":"o"},[["button",{"type":"button","onClick":["$","o.fn"],"style":"height: 30px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","o.label"]}]]]]]]]]]]]],["sc-if",{"value":["$","temMais"]},[["button",{"type":"button","onClick":["$","toggleMais"],"style":"align-self: flex-start; margin-top: 6px; height: 30px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer; padding: 0"},[{"t":["$","maisLabel"]}]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; padding: 12px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Tudo em dia. Nenhuma providência agora."]]]]]],["sc-if",{"value":["$","msgAberta"]},[["div",{"onClick":["$","fundo"],"style":"position: fixed; inset: 0; z-index: 60; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Mensagem","style":"width: 100%; max-width: 560px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 19px; font-weight: 700; color: #2D4038"},[{"t":["$","m.titulo"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharMsg"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","m.para"]}]],["textarea",{"aria-label":"Mensagem","value":["$","m.texto"],"onInput":["$","onMsg"],"style":"width: 100%; min-height: 120px; padding: 10px 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; line-height: 1.5; color: #14231A; background: #FFFFFF; box-sizing: border-box; resize: vertical"},[]],["sc-if",{"value":["$","m.semTel"]},[["span",{"style":"font-size: 13px; color: #D16F39"},[{"t":["$","m.avisoTel"]}]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["button",{"type":"button","onClick":["$","enviarZap"],"style":"height: 40px; padding: 0 16px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Abrir no WhatsApp"]],["sc-if",{"value":["$","m.temEmail"]},[["button",{"type":"button","onClick":["$","enviarEmail"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; cursor: pointer"},["E-mail"]]]],["button",{"type":"button","onClick":["$","copiarMsg"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; cursor: pointer"},[{"t":["$","copiarLabel"]}]]]],["sc-if",{"value":["$","m.podeAgendar"]},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 12px; border-top: 1px solid #F0F0F0"},[["span",{"style":"font-size: 14px; color: #14231A"},["Ou lembrar de enviar em"]],["input",{"type":"datetime-local","aria-label":"Data e hora do envio","value":["$","m.quando"],"onChange":["$","onQuando"],"style":"flex: 0 1 220px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","agendar"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; cursor: pointer"},["Agendar"]]]]]]]]]]]],["sc-if",{"value":["$","histAberto"]},[["div",{"onClick":["$","fundo"],"style":"position: fixed; inset: 0; z-index: 60; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Histórico","style":"width: 100%; max-width: 560px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 19px; font-weight: 700; color: #2D4038"},["Histórico"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharHist"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-if",{"value":["$","temAgendadas"]},[["div",{"style":"display: flex; flex-direction: column"},[["h3",{"style":"margin: 0 0 6px; font-size: 14px; font-weight: 700; color: #2D4038"},["Agendadas"]],["sc-for",{"list":["$","agendadas"],"as":"g"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"},[["span",{"style":"font-size: 14px"},[{"t":["$","g.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","g.quando"]}]]]],["button",{"type":"button","onClick":["$","g.cancelar"],"style":"height: 30px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]]]],["div",{"style":"display: flex; flex-direction: column"},[["sc-for",{"list":["$","historico"],"as":"h"},[["div",{"style":"display: flex; gap: 12px; padding: 10px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 92px; flex-shrink: 0; font-size: 12px; color: #5E6A62"},[{"t":["$","h.quando"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"},[["span",{"style":"font-size: 14px"},[{"t":["$","h.acao"]}]],["span",{"style":["$$",["font-size: 12px; color: ",["$","h.cor"]]]},[{"t":["$","h.det"]}]]]]]]]],["sc-if",{"value":["$","semHist"]},[["p",{"style":"margin: 0; padding: 10px 0; font-size: 14px; color: #5E6A62"},["Nada registrado ainda."]]]]]]]]]]]],["sc-if",{"value":["$","modAberto"]},[["div",{"onClick":["$","fundo"],"style":"position: fixed; inset: 0; z-index: 60; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Modelos","style":"width: 100%; max-width: 560px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 19px; font-weight: 700; color: #2D4038"},["Modelos de mensagem"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharModelos"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","varsTxt"]}]],["sc-for",{"list":["$","modelos"],"as":"d"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},[{"t":["$","d.label"]},["textarea",{"value":["$","d.texto"],"onInput":["$","d.on"],"style":"width: 100%; min-height: 76px; padding: 10px 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; line-height: 1.5; color: #14231A; background: #FFFFFF; box-sizing: border-box; resize: vertical"},[]]]]]],["div",{"style":"display: flex; justify-content: space-between; gap: 8px"},[["button",{"type":"button","onClick":["$","restaurar"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; cursor: pointer"},["Restaurar padrão"]],["button",{"type":"button","onClick":["$","salvarModelos"],"style":"height: 40px; padding: 0 16px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]],["sc-if",{"value":["$","docAberto"]},[["div",{"onClick":["$","fundo"],"style":"position: fixed; inset: 0; z-index: 60; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Documento","style":"width: 100%; max-width: 560px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 19px; font-weight: 700; color: #2D4038"},["Declaração de membro"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharDoc"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Membro",["select",{"value":["$","doc.membro"],"onChange":["$","onDocMembro"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["Escolha"]],["sc-for",{"list":["$","membrosOpc"],"as":"o"},[["option",{"value":["$","o.id"]},[{"t":["$","o.nome"]}]]]]]]]],["sc-if",{"value":["$","doc.faltaPerfil"]},[["span",{"style":"font-size: 13px; color: #D16F39"},["Complete o Perfil (nome da igreja, cidade e seu nome) para o documento sair completo."]]]],["textarea",{"aria-label":"Texto do documento","value":["$","doc.texto"],"onInput":["$","onDocTexto"],"style":"width: 100%; min-height: 260px; padding: 10px 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; line-height: 1.5; color: #14231A; background: #FFFFFF; box-sizing: border-box; resize: vertical; font-family: Georgia, 'Times New Roman', serif; font-size: 15px"},[]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end"},[["button",{"type":"button","onClick":["$","copiarDoc"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 14px; cursor: pointer"},[{"t":["$","copiarDocLabel"]}]],["button",{"type":"button","onClick":["$","imprimirDoc"],"style":"height: 40px; padding: 0 16px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Imprimir ou PDF"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
this.onSalvo = () => this.setState({ a: null });
window.addEventListener('pastorall-agente-salvo', this.onSalvo);
this.abrirAg = () => { let id = ''; try { id = window.PStore.getItem('pastorall-agente-abrir') || ''; window.PStore.removeItem('pastorall-agente-abrir'); } catch (e) {} if (!id) return; let a = null; try { a = JSON.parse(window.PStore.getItem('pastorall-agente') || 'null'); } catch (e) { a = null; } const g = a && (a.ag || []).find((x) => x.id === id); if (g && g.st === 'agendada') this.setState({ msg: { id: 'agend:' + g.id, agId: g.id, titulo: g.titulo, para: g.para || '', tel: g.tel || '', email: g.email || '', livre: !!g.livre }, msgTxt: g.texto || '', copiado: '' }); };
window.addEventListener('pastorall-agente-abrir', this.abrirAg);
setTimeout(this.abrirAg, 50);
this._tick = setInterval(() => this.setState({ t: Date.now() }), 60000);
}
componentWillUnmount() { window.removeEventListener('pastorall-agente-salvo', this.onSalvo); window.removeEventListener('pastorall-agente-abrir', this.abrirAg); clearInterval(this._tick); }
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const rd = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
const A0 = { dec: {}, ag: [], hist: [], modelos: {} };
const A = st.a || Object.assign({}, A0, rd('pastorall-agente', {}));
A.dec = A.dec || {}; A.ag = A.ag || []; A.hist = A.hist || []; A.modelos = A.modelos || {};
const gravar = (next, extra) => { try { window.PStore.setItem('pastorall-agente', JSON.stringify(next)); } catch (e) {} this.setState(Object.assign({ a: next }, extra || {})); };
const curA = () => { const a = (this.state && this.state.a) || A; return { dec: Object.assign({}, a.dec), ag: (a.ag || []).slice(), hist: (a.hist || []).slice(), modelos: Object.assign({}, a.modelos) }; };
const agoraTxt = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const regHist = (a, acao, det, ok) => { a.hist.unshift({ id: 'h' + Date.now() + Math.random().toString(36).slice(2, 6), em: agoraTxt(), acao, det, ok: ok !== false }); a.hist = a.hist.slice(0, 200); };
const ir = (pg) => { try { window.PStore.setItem('pastorall-ir', pg); window.dispatchEvent(new Event('pastorall-ir')); } catch (e) {} };
const evt = (k, v, ev) => { try { window.PStore.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); window.dispatchEvent(new Event(ev)); } catch (e) {} };
const iso2 = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const ad = (iso, n) => { const d = parse(iso); d.setDate(d.getDate() + n); return iso2(d); };
const diasEntre = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const quando = (iso) => iso === TODAY ? 'hoje' : iso === ad(TODAY, 1) ? 'amanhã' : DOWL[parse(iso).getDay()].toLowerCase() + ', ' + dm(iso);
const hh = (h) => h ? h.replace(':', 'h').replace(/h00$/, 'h') : '';
const pf = rd('pastorall-perfil', {}); const pform = (pf && pf.form) || {};
const pastor = (pform.chamado || pform.nome || '').trim();
const igreja = (pform.igreja || '').trim() || 'nossa igreja';
const MOD_PAD = {
aniversario: 'Feliz aniversário, {nome}! Que o Senhor te abençoe ricamente neste novo ano de vida. Com carinho, {pastor}.',
boasvindas: 'Olá, {nome}! Foi uma alegria ter você conosco na {igreja}. Espero ver você novamente. Se precisar de algo, conte comigo. {pastor}',
acompanhamento: 'Olá, {nome}! Passando para saber como você está. Será uma alegria receber você de novo na {igreja}. {pastor}',
cuidado: 'Olá, {nome}! Lembrei de você e queria saber como está. Posso fazer uma visita nos próximos dias? {pastor}',
confirmacao: 'Olá, {nome}! Confirmando nosso encontro {data}, às {hora}{local}. Até lá! {pastor}',
convite: '{atividade}: {data}, às {hora}{local}. Venha e traga alguém com você! {igreja}'
};
const MOD_LAB = { aniversario: 'Aniversário', boasvindas: 'Boas-vindas a visitante', acompanhamento: 'Acompanhamento de visitante', cuidado: 'Cuidado com quem está sem contato', confirmacao: 'Confirmação de compromisso', convite: 'Divulgação de atividade' };
const modelo = (k) => (A.modelos[k] || MOD_PAD[k]);
const fill = (k, v) => modelo(k).replace(/\{(\w+)\}/g, (_, n) => (Object.assign({ pastor, igreja }, v)[n] || '')).replace(/\s+([.,!])/g, '$1').replace(/ {2,}/g, ' ').trim();
const prim = (n) => (n || '').trim().split(/\s+/)[0] || '';
const telOf = (t) => { const d = String(t || '').replace(/\D/g, ''); if (d.length < 10) return ''; return d.length <= 11 ? '55' + d : d; };
const membros = rd('pastorall-membros', []);
const acharPessoa = (nome) => { const n = (nome || '').toLowerCase().replace(/^(sr\.?|sra\.?|irmã?o?|ir\.|dona|dr\.?)\s+/, '').trim(); if (!n) return null; const p = n.split(/\s+/); return membros.find((m) => { const mn = (m.nome || '').toLowerCase(); return mn.indexOf(p[0]) === 0 && (p.length < 2 || mn.indexOf(p[p.length - 1]) > -1); }) || null; };
const S = [];
const add = (o) => S.push(o);
// 1. Cultos da semana
const fim7 = ad(TODAY, 6);
const idx = rd('pastorall-sermoes-index', []).filter((r) => r && r.iso >= TODAY && r.iso <= fim7);
const lits = rd('pastorall-liturgias', {}), docs = rd('pastorall-esbocos', {});
idx.forEach((r) => {
const urg = diasEntre(TODAY, r.iso) <= 2;
if (!r.title) add({ id: 'tema:' + r.key, urg, data: r.iso, titulo: 'Culto sem tema', sub: quando(r.iso) + ' · ' + (r.label || 'Culto'), botao: 'Planejar', acao: () => ir('Agenda Homilética') });
else if (!docs[r.key]) add({ id: 'esboco:' + r.key, urg, data: r.iso, titulo: 'Esboço de “' + r.title + '”', sub: quando(r.iso) + ' · ' + (r.label || ''), botao: 'Preparar', acao: () => evt('pastorall-esboco-atual', { key: r.key, iso: r.iso, label: r.label, title: r.title, meta: r.meta || '' }, 'pastorall-abrir-esboco') });
const l = lits[r.key];
if (!l || (l.status || 'rascunho') === 'rascunho') add({ id: 'ordem:' + r.key, urg, data: r.iso, titulo: 'Ordem de culto · ' + quando(r.iso), sub: (r.label || '') + ' · ' + (l ? 'em rascunho' : 'ainda não montada'), botao: 'Abrir', acao: () => evt('pastorall-liturgia-atual', r.key, 'pastorall-abrir-liturgia') });
});
// 2. Anotações
const tar = rd('pastorall-tarefas', []);
const setTar = (id, patch) => { const all = rd('pastorall-tarefas', []).map((y) => y.id === id ? Object.assign({}, y, patch) : y); try { window.PStore.setItem('pastorall-tarefas', JSON.stringify(all)); } catch (e) {} };
tar.filter((t) => !t.feito && t.prazo && t.prazo <= TODAY).forEach((t) => add({ id: 'nota:' + t.id + ':' + t.prazo, urg: true, data: t.prazo, titulo: t.titulo || 'Anotação', sub: t.prazo < TODAY ? 'Anotação atrasada · ' + quando(t.prazo) : 'Anotação para hoje', botao: '✓ Feito', interno: true,
acao: () => { setTar(t.id, { feito: true }); const a = curA(); regHist(a, 'Anotação concluída', t.titulo || ''); gravar(a); },
adiarFn: (n) => { setTar(t.id, { prazo: ad(TODAY, n) }); const a = curA(); regHist(a, 'Anotação adiada', (t.titulo || '') + ' · para ' + dm(ad(TODAY, n))); gravar(a); } }));
const VERBO = /\b(ligar|liga[rç]|visitar|visita|enviar|mandar|agendar|marcar|preparar|falar com|conversar|resolver|entregar|carta|reuni[aã]o|convidar|confirmar|comprar)\b/i;
tar.filter((t) => !t.feito && !t.prazo && VERBO.test((t.titulo || '') + ' ' + (t.notas || ''))).slice(0, 4).forEach((t) => add({ id: 'prazo:' + t.id, urg: false, data: '9', titulo: t.titulo || 'Anotação', sub: 'Parece uma providência. Dê um prazo para não esquecer.', botao: 'Dar prazo',
acao: () => { evt('pastorall-abrir', { key: 'pastorall-tarefas', id: t.id }, 'pastorall-abrir-item'); ir('Anotações'); } }));
// 3. Compromissos
const comp = rd('pastorall-compromissos', []);
comp.filter((x) => !x.feito && x.data && x.data < TODAY).forEach((x) => add({ id: 'reg:' + x.id, urg: true, data: x.data, titulo: (x.pessoa || 'Compromisso') + ' · sem registro', sub: 'Compromisso de ' + quando(x.data), botao: 'Registrar', acao: () => { evt('pastorall-abrir', { key: 'pastorall-compromissos', id: x.id }, 'pastorall-abrir-item'); ir('Compromissos Pastorais'); } }));
comp.filter((x) => !x.feito && x.data && x.data > TODAY && x.data <= ad(TODAY, 2) && x.pessoa).forEach((x) => { const m = acharPessoa(x.pessoa); if (!m || !telOf(m.telefone)) return; add({ id: 'conf:' + x.id + ':' + x.data + (x.hora || ''), urg: false, data: x.data, titulo: 'Confirmar com ' + x.pessoa, sub: (x.motivo || 'Compromisso') + ' · ' + quando(x.data) + (x.hora ? ' às ' + hh(x.hora) : ''), botao: 'Preparar',
msg: { para: m.nome, tel: m.telefone, email: m.email, texto: fill('confirmacao', { nome: prim(m.nome), data: quando(x.data), hora: hh(x.hora) || 'no horário combinado', local: x.local ? ', em ' + x.local : '' }), titulo: 'Confirmar com ' + prim(m.nome), sugerir: x.data + 'T08:00' } }); });
// 4. Aniversários
const anivs = membros.filter((m) => m.nascimento && ['transferido', 'desligado'].indexOf(m.situacao) === -1).concat(rd('pastorall-aniv-manual', []));
const prox = (n0) => { let n = TODAY.slice(0, 4) + n0.slice(4); if (n < TODAY) n = (+TODAY.slice(0, 4) + 1) + n0.slice(4); return n; };
anivs.forEach((m) => { if (!m || !m.nascimento) return; const occ = prox(m.nascimento); if (occ > ad(TODAY, 3)) return; const ano = m.nascimento.slice(0, 4); const idd = ano !== '0000' ? ' · ' + (+occ.slice(0, 4) - +ano) + ' anos' : ''; const hojeA = occ === TODAY;
add({ id: 'aniv:' + (m.id || m.nome) + ':' + occ, urg: hojeA, data: occ, titulo: 'Aniversário de ' + (m.nome || ''), sub: (hojeA ? 'Hoje' : quando(occ).charAt(0).toUpperCase() + quando(occ).slice(1)) + idd + ' · mensagem pronta', botao: hojeA ? 'Enviar' : 'Preparar',
msg: { para: m.nome, tel: m.telefone, email: m.email, texto: fill('aniversario', { nome: prim(m.nome) }), titulo: 'Aniversário de ' + prim(m.nome), sugerir: hojeA ? '' : occ + 'T08:00' } }); });
// 5. Visitantes
const integ = rd('pastorall-integracao', []);
integ.filter((v) => v && v.etapa === 'visitante').forEach((v) => {
const bId = 'boas:' + v.id; const dB = A.dec[bId];
if (!dB && (!v.desde || v.desde >= ad(TODAY, -30))) add({ id: bId, urg: true, data: v.desde || TODAY, titulo: 'Boas-vindas a ' + (v.nome || 'visitante'), sub: 'Visitante desde ' + (v.desde ? dm(v.desde) : '—') + ' · mensagem pronta', botao: 'Enviar',
msg: { para: v.nome, tel: v.telefone, texto: fill('boasvindas', { nome: prim(v.nome) }), titulo: 'Boas-vindas a ' + prim(v.nome) } });
else if (dB && dB.st === 'feito' && dB.em && diasEntre(dB.em.slice(0, 10), TODAY) >= 7) add({ id: 'acomp:' + v.id, urg: false, data: TODAY, titulo: 'Acompanhar ' + (v.nome || 'visitante'), sub: 'Boas-vindas enviadas em ' + dm(dB.em.slice(0, 10)) + ' · próximo contato', botao: 'Preparar',
msg: { para: v.nome, tel: v.telefone, texto: fill('acompanhamento', { nome: prim(v.nome) }), titulo: 'Acompanhar ' + prim(v.nome) }, visita: v.nome });
});
// 6. Sem contato há 60+ dias
const acomp = rd('pastorall-acomp', []);
const contatos = acomp.map((x) => ({ n: (x.nome || '').toLowerCase(), d: x.data })).concat(comp.filter((x) => x.feito).map((x) => ({ n: (x.pessoa || '').toLowerCase(), d: x.data })));
const ultimo = (m) => { const nm = (m.nome || '').toLowerCase().split(/\s+/).filter((w) => w.length > 2); let best = ''; contatos.forEach((c) => { if (c.d && nm.length && c.n.indexOf(nm[0]) > -1 && (nm.length < 2 || c.n.indexOf(nm[nm.length - 1]) > -1) && c.d > best) best = c.d; }); return best; };
membros.filter((m) => ['ativo', 'novo'].indexOf(m.situacao || 'ativo') > -1).map((m) => { const u = ultimo(m); const dias = u ? diasEntre(u, TODAY) : (+m.id > 1e12 ? Math.floor((Date.now() - +m.id) / 864e5) : null); return { m, u, dias }; }).filter((x) => x.dias !== null && x.dias >= 60).sort((p, q) => q.dias - p.dias).slice(0, 3).forEach((x) => add({ id: 'cuidado:' + x.m.id + ':' + (x.u || '0'), renova: 60, urg: false, data: '8', titulo: (x.m.nome || '') + ' · sem contato', sub: (x.dias >= 365 ? 'Há mais de um ano' : 'Há ' + x.dias + ' dias') + ' · mensagem pronta', botao: 'Mensagem',
msg: { para: x.m.nome, tel: x.m.telefone, email: x.m.email, texto: fill('cuidado', { nome: prim(x.m.nome) }), titulo: 'Cuidado com ' + prim(x.m.nome) }, visita: x.m.nome }));
// 7. Cartas de transferência
rd('pastorall-movimentos', []).filter((x) => x && x.tipo === 'saida-transferencia' && x.data && x.data >= ad(TODAY, -30)).forEach((x) => add({ id: 'carta:' + x.id, urg: false, data: x.data, titulo: 'Carta de transferência · ' + (x.nome || ''), sub: (x.igreja ? 'Para ' + x.igreja + ' · ' : '') + 'dados já preenchidos', botao: 'Gerar carta', acao: () => { evt('pastorall-abrir-carta', String(x.id), 'pastorall-abrir-carta'); ir('Transferências e Desligamentos'); } }));
// 8. Divulgação de atividades
expand(rd('pastorall-atividades', []), ad(TODAY, 3), ad(TODAY, 10)).filter((x) => x.tipo !== 'reuniao').slice(0, 3).forEach((x) => add({ id: 'div:' + x.id + ':' + x.data, urg: false, data: x.data, titulo: 'Divulgar ' + (x.titulo || 'atividade'), sub: quando(x.data) + (x.hora ? ' às ' + hh(x.hora) : '') + ' · convite pronto', botao: 'Preparar',
msg: { para: 'Grupo ou contato à sua escolha', tel: '', texto: fill('convite', { atividade: x.titulo || 'Atividade', data: quando(x.data), hora: hh(x.hora) || 'horário a confirmar', local: x.local ? ', em ' + x.local : '' }), titulo: 'Divulgar ' + (x.titulo || 'atividade'), livre: true } }));
// Agendadas que venceram
const agoraT = agoraTxt();
A.ag.filter((g) => g.st === 'agendada' && g.quando <= agoraT).forEach((g) => add({ id: 'agend:' + g.id, urg: true, data: g.quando.slice(0, 10), titulo: 'Hora de enviar · ' + g.titulo, sub: 'Agendada para ' + dm(g.quando.slice(0, 10)) + ' às ' + hh(g.quando.slice(11, 16)), botao: 'Enviar', agId: g.id, msg: { para: g.para, tel: g.tel, email: g.email, texto: g.texto, titulo: g.titulo, livre: g.livre } }));
// Filtrar decisões
const visivel = (s) => { const d = A.dec[s.id]; if (!d) return true; if (d.st === 'dispensado' || d.st === 'agendada' || d.st === 'confirmar' || d.st === 'aguardando') return false; if (d.st === 'adiado') return (d.ate || '') <= TODAY; if (d.st === 'feito') return !!(s.renova && d.em && diasEntre(d.em.slice(0, 10), TODAY) >= s.renova); return true; };
const ativos = S.filter(visivel).sort((p, q) => (p.urg === q.urg ? 0 : p.urg ? -1 : 1) || (p.data < q.data ? -1 : p.data > q.data ? 1 : 0));
// Itens aguardando confirmação de envio
const conf = Object.keys(A.dec).filter((k) => A.dec[k] && A.dec[k].st === 'confirmar').map((k) => ({ id: k, d: A.dec[k] }));
const decidir = (id, d, hist) => { const a = curA(); if (d) a.dec[id] = Object.assign({ em: agoraTxt() }, d); else delete a.dec[id]; if (hist) regHist(a, hist[0], hist[1], hist[2]); gravar(a, { menu: null }); };
const abrirMsg = (s) => { const m = s.msg; this.setState({ msg: { id: s.id, agId: s.agId || '', titulo: m.titulo, para: m.para || '', tel: m.tel || '', email: m.email || '', livre: !!m.livre, sugerir: m.sugerir || '' }, msgTxt: m.texto, quando: m.sugerir || (ad(TODAY, 1) + 'T08:00'), copiado: '' }); };
const rows = conf.map((c) => ({ cor: '#2D4038', titulo: 'Enviou “' + (c.d.titulo || 'mensagem') + '”?', sub: (c.d.canal || 'WhatsApp') + (c.d.para ? ' · ' + c.d.para : ''), confirmando: true, normal: false, menuAberto: false, opcoes: [], menuExp: 'false',
sim: () => { const a = curA(); a.dec[c.id] = { st: 'feito', em: agoraTxt() }; if (c.d.agId) a.ag = a.ag.map((g) => g.id === c.d.agId ? Object.assign({}, g, { st: 'enviada' }) : g); if (c.d.sid) a.dec[c.d.sid] = { st: 'feito', em: agoraTxt() }; regHist(a, c.d.titulo || 'Mensagem', 'Enviada por ' + (c.d.canal || 'WhatsApp') + (c.d.para ? ' · ' + c.d.para : '')); gravar(a); },
nao: () => { const a = curA(); delete a.dec[c.id]; if (c.d.sid) delete a.dec[c.d.sid]; regHist(a, c.d.titulo || 'Mensagem', 'Não enviada · continua pendente', false); gravar(a); } }));
ativos.forEach((s) => {
const aberto = st.menu === s.id;
const ops = [];
if (s.msg && !s.agId) ops.push({ label: 'Agendar', fn: () => abrirMsg(s) });
if (s.visita) ops.push({ label: 'Agendar visita', fn: () => { evt('pastorall-novo', { key: 'pastorall-compromissos', campo: 'data', data: ad(TODAY, 1), patch: { pessoa: s.visita, tipo: 'visita', motivo: 'Visita pastoral' } }, 'pastorall-novo'); ir('Compromissos Pastorais'); } });
if (s.adiarFn) { ops.push({ label: 'Para amanhã', fn: () => { s.adiarFn(1); this.setState({ menu: null }); } }); ops.push({ label: 'Para daqui a 1 semana', fn: () => { s.adiarFn(7); this.setState({ menu: null }); } }); }
else if (!s.agId) { ops.push({ label: 'Adiar 1 dia', fn: () => decidir(s.id, { st: 'adiado', ate: ad(TODAY, 1) }, ['Adiada', s.titulo + ' · para ' + dm(ad(TODAY, 1))]) }); ops.push({ label: 'Adiar 1 semana', fn: () => decidir(s.id, { st: 'adiado', ate: ad(TODAY, 7) }, ['Adiada', s.titulo + ' · para ' + dm(ad(TODAY, 7))]) }); }
if (!s.interno) ops.push({ label: 'Já foi feito', fn: () => { const a = curA(); a.dec[s.id] = { st: 'feito', em: agoraTxt() }; if (s.agId) a.ag = a.ag.map((g) => g.id === s.agId ? Object.assign({}, g, { st: 'enviada' }) : g); regHist(a, s.titulo, 'Marcada como feita'); gravar(a, { menu: null }); } });
ops.push({ label: 'Dispensar', fn: () => { const a = curA(); a.dec[s.id] = { st: 'dispensado', em: agoraTxt() }; if (s.agId) a.ag = a.ag.map((g) => g.id === s.agId ? Object.assign({}, g, { st: 'cancelada' }) : g); regHist(a, s.titulo, 'Dispensada', false); gravar(a, { menu: null }); } });
rows.push({ cor: s.urg ? '#D16F39' : '#2D4038', titulo: s.titulo, sub: s.sub, botao: s.botao, confirmando: false, normal: true, menuAberto: aberto, menuExp: String(aberto), opcoes: ops,
acao: () => { if (s.msg) abrirMsg(s); else if (s.acao) s.acao(); },
menu: () => this.setState({ menu: aberto ? null : s.id }) });
});
const mais = !!st.mais;
const lista = mais ? rows : rows.slice(0, 6);
// Mensagem aberta
const M = st.msg || null;
const txtM = st.msgTxt || '';
const zapUrl = () => { const t = telOf(M && M.tel); return 'https://wa.me/' + t + '?text=' + encodeURIComponent((this.state && this.state.msgTxt) || txtM); };
const marcarEnvio = (canal) => { const cur = this.state || {}; const mm = cur.msg; if (!mm) return; const a = curA(); const cid = 'env:' + mm.id + ':' + Date.now(); a.dec[cid] = { st: 'confirmar', em: agoraTxt(), titulo: mm.titulo, para: mm.livre ? '' : mm.para, canal, sid: mm.id, agId: mm.agId }; a.dec[mm.id] = { st: 'aguardando', em: agoraTxt() }; gravar(a, { msg: null }); };
const rel = (q) => q ? dm(q.slice(0, 10)) + ' às ' + hh(q.slice(11, 16)) : '';
// Documento
const D = st.doc || null;
const longa = (iso) => { const d = parse(iso); return d.getDate() + ' de ' + MES[d.getMonth()].toLowerCase() + ' de ' + d.getFullYear(); };
const mkDecl = (m) => { const cid = (pform.cidade || '[CIDADE]').trim(); const desde = m.admissao ? ', desde ' + dm(m.admissao) + '/' + m.admissao.slice(0, 4) : ''; return (pform.igreja || '[NOME DA IGREJA]') + (pform.endereco ? '\n' + pform.endereco : '') + '\n\n\nDECLARAÇÃO\n\n\nDeclaramos, para os devidos fins, que ' + (m.nome || '[NOME]') + ' é membro da ' + (pform.igreja || '[NOME DA IGREJA]') + desde + ', em comunhão com esta igreja.\n\nPor ser expressão da verdade, firmamos a presente declaração.\n\n' + cid + ', ' + longa(TODAY) + '.\n\n\n\n______________________________\n' + (pform.nome || pform.chamado || '[NOME DO PASTOR]') + '\nPastor'; };
const membrosOpc = membros.filter((m) => m && m.nome).sort((p, q) => (p.nome || '').localeCompare(q.nome || '')).map((m) => ({ id: String(m.id), nome: m.nome }));
const algumAberto = !!(M || st.hist || st.mod || D);
const fecharTudo = () => this.setState({ msg: null, hist: false, mod: false, doc: null });
const modDraft = st.modDraft || null;
return {
resumo: rows.length ? rows.length + (rows.length === 1 ? ' item' : ' itens') : '',
lista, vazio: !rows.length, temMais: rows.length > 6, maisLabel: mais ? 'Mostrar menos' : 'Ver todas (' + rows.length + ')', toggleMais: () => this.setState({ mais: !mais }),
fundo: (e) => { if (e && e.target === e.currentTarget) fecharTudo(); },
msgAberta: !!M, fecharMsg: () => this.setState({ msg: null }),
m: M ? { titulo: M.titulo, para: M.livre ? 'Escolha o contato ou grupo no WhatsApp' : 'Para ' + (M.para || '—') + (telOf(M.tel) ? ' · ' + M.tel : ''), texto: txtM, semTel: !M.livre && !telOf(M.tel), avisoTel: 'Sem telefone cadastrado. O WhatsApp vai pedir para você escolher o contato.', temEmail: !!M.email, podeAgendar: !M.agId, quando: st.quando || '' } : {},
onMsg: (e) => this.setState({ msgTxt: e.target.value }),
onQuando: (e) => this.setState({ quando: e.target.value }),
copiarLabel: st.copiado || 'Copiar',
enviarZap: () => { try { window.open(zapUrl(), '_blank', 'noopener'); } catch (e) {} marcarEnvio('WhatsApp'); },
enviarEmail: () => { const cur = this.state || {}; const mm = cur.msg; if (!mm) return; try { window.location.href = 'mailto:' + mm.email + '?subject=' + encodeURIComponent(mm.titulo) + '&body=' + encodeURIComponent(cur.msgTxt || ''); } catch (e) {} marcarEnvio('E-mail'); },
copiarMsg: () => { const t = (this.state && this.state.msgTxt) || ''; try { navigator.clipboard.writeText(t).then(() => this.setState({ copiado: 'Copiado' }), () => this.setState({ copiado: 'Selecione e copie' })); } catch (e) { this.setState({ copiado: 'Selecione e copie' }); } },
agendar: () => { const cur = this.state || {}; const mm = cur.msg; const q = cur.quando || ''; if (!mm || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(q)) return; const a = curA(); const gid = 'ag' + Date.now(); a.ag.push({ id: gid, sid: mm.id, quando: q.slice(0, 16), titulo: mm.titulo, para: mm.para, tel: mm.tel, email: mm.email, texto: cur.msgTxt || '', livre: mm.livre, st: 'agendada' }); a.ag = a.ag.filter((g) => g.st === 'agendada' || (g.quando || '') >= ad(TODAY, -60)); a.dec[mm.id] = { st: 'agendada', em: agoraTxt(), ag: gid }; regHist(a, 'Agendada · ' + mm.titulo, 'Lembrete para ' + rel(q)); gravar(a, { msg: null }); },
histAberto: !!st.hist, abrirHist: () => this.setState({ hist: true }), fecharHist: () => this.setState({ hist: false }),
agendadas: A.ag.filter((g) => g.st === 'agendada').sort((p, q) => p.quando < q.quando ? -1 : 1).map((g) => ({ titulo: g.titulo, quando: rel(g.quando) + (g.para && !g.livre ? ' · ' + g.para : ''), cancelar: () => { const a = curA(); a.ag = a.ag.map((y) => y.id === g.id ? Object.assign({}, y, { st: 'cancelada' }) : y); if (g.sid) delete a.dec[g.sid]; regHist(a, 'Agendamento cancelado', g.titulo, false); gravar(a); } })),
temAgendadas: A.ag.some((g) => g.st === 'agendada'),
historico: A.hist.slice(0, 60).map((h) => ({ quando: h.em ? dm(h.em.slice(0, 10)) + ' ' + hh(h.em.slice(11, 16)) : '', acao: h.acao, det: h.det || '', cor: h.ok === false ? '#D16F39' : '#5E6A62' })),
semHist: !A.hist.length,
modAberto: !!st.mod, abrirModelos: () => this.setState({ mod: true, modDraft: Object.assign({}, MOD_PAD, A.modelos) }), fecharModelos: () => this.setState({ mod: false }),
varsTxt: 'Use {nome}, {pastor} e {igreja}. Na confirmação e na divulgação também {data}, {hora} e {local}.',
modelos: Object.keys(MOD_PAD).map((k) => ({ label: MOD_LAB[k], texto: (modDraft || {})[k] || '', on: (e) => this.setState({ modDraft: Object.assign({}, (this.state && this.state.modDraft) || {}, { [k]: e.target.value }) }) })),
restaurar: () => this.setState({ modDraft: Object.assign({}, MOD_PAD) }),
salvarModelos: () => { const a = curA(); const dr = (this.state && this.state.modDraft) || {}; a.modelos = {}; Object.keys(MOD_PAD).forEach((k) => { if (dr[k] && dr[k].trim() && dr[k] !== MOD_PAD[k]) a.modelos[k] = dr[k]; }); regHist(a, 'Modelos de mensagem atualizados', ''); gravar(a, { mod: false }); },
docAberto: !!D, abrirDoc: () => this.setState({ doc: { membro: '', texto: '' }, copiadoDoc: '' }), fecharDoc: () => this.setState({ doc: null }),
doc: D ? { membro: D.membro, texto: D.texto, faltaPerfil: !(pform.igreja && pform.cidade && (pform.nome || pform.chamado)) } : {},
membrosOpc,
onDocMembro: (e) => { const id = e.target.value; const m = membros.find((x) => String(x.id) === id); this.setState({ doc: { membro: id, texto: m ? mkDecl(m) : '' } }); },
onDocTexto: (e) => this.setState({ doc: Object.assign({}, (this.state && this.state.doc) || {}, { texto: e.target.value }) }),
copiarDocLabel: st.copiadoDoc || 'Copiar',
copiarDoc: () => { const t = ((this.state && this.state.doc) || {}).texto || ''; try { navigator.clipboard.writeText(t).then(() => this.setState({ copiadoDoc: 'Copiado' }), () => this.setState({ copiadoDoc: 'Selecione e copie' })); } catch (e) { this.setState({ copiadoDoc: 'Selecione e copie' }); } },
imprimirDoc: () => { const dd = (this.state && this.state.doc) || {}; const t = dd.texto || ''; if (!t) return; const m = membros.find((x) => String(x.id) === dd.membro); const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); const html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Declaração ' + esc((m && m.nome) || '') + '</title><style>@page{size:A4;margin:28mm 25mm}body{font-family:Georgia,"Times New Roman",serif;font-size:13pt;line-height:1.7;color:#14231A;white-space:pre-wrap}</style></head><body>' + esc(t) + '</body></html>'; const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f); const w = f.contentWindow; w.document.open(); w.document.write(html); w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} setTimeout(() => f.remove(), 2000); }, 250); const a = curA(); regHist(a, 'Declaração de membro', (m && m.nome) || ''); gravar(a); }
};
}
}

return Component;
} };
PAGES["Aniversariantes"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Aniversariantes"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Gerado a partir do Cadastro de Membros"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo aniversariante"]]]],["div",{"role":"group","aria-label":"Filtrar","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 18px 0 8px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},["Próximos 30 dias"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","proxCount"]}]]]],["sc-for",{"list":["$","prox"],"as":"a"},[["div",{"style":"display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 58px; flex-shrink: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","a.data"]}]],["span",{"style":["$","a.quandoStyle"]},[{"t":["$","a.quando"]}]]]],["button",{"type":"button","class":"ativ-row","onClick":["$","a.open"],"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","a.nome"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","a.sub"]}]]]],["sc-if",{"value":["$","a.hasZap"]},[["a",{"href":["$","a.zap"],"target":"_blank","rel":"noopener","style":"flex-shrink: 0; height: 24px; padding: 0 9px; border: 1px solid #D16F39; border-radius: 6px; color: #D16F39; font-size: 11px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["Parabenizar"]]]],["sc-if",{"value":["$","a.hasMail"]},[["a",{"href":["$","a.mail"],"style":"flex-shrink: 0; height: 24px; padding: 0 9px; border: 1px solid #E5E5E5; border-radius: 6px; color: #5E6A62; font-size: 11px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["E-mail"]]]]]]]],["sc-if",{"value":["$","semProx"]},[["p",{"style":"margin: 0; padding: 14px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Ninguém nos próximos 30 dias."]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},["Ano todo"]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; align-items: start"},[["sc-for",{"list":["$","meses"],"as":"m"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline"},[["h3",{"style":"margin: 0 0 4px; font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","m.nome"]}]],["span",{"style":"font-size: 11px; color: #9AA19D"},[{"t":["$","m.count"]}]]]],["sc-for",{"list":["$","m.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; gap: 10px; width: 100%; padding: 4px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 22px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.dia"]}]],["span",{"style":"font-size: 13px"},[{"t":["$","i.nome"]}]]]]]],["sc-if",{"value":["$","m.vazio"]},[["span",{"style":"font-size: 13px; color: #9AA19D"},["—"]]]]]]]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome",["input",{"type":"text","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"Ex.: Pr. convidado, vizinho, familiar","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Aniversário"]],["div",{"style":"display: flex; gap: 8px"},[["select",{"aria-label":"Dia","value":["$","dmy_nascimento.dia"],"onChange":["$","dmy_nascimento.onDia"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 0 0 84px"},[["option",{"value":""},["Dia"]],["sc-for",{"list":["$","dmy_nascimento.dias"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["select",{"aria-label":"Mês","value":["$","dmy_nascimento.mes"],"onChange":["$","dmy_nascimento.onMes"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 1 1 120px; min-width: 0"},[["option",{"value":""},["Mês"]],["sc-for",{"list":["$","dmy_nascimento.meses"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["input",{"type":"number","inputmode":"numeric","aria-label":"Ano (opcional)","value":["$","dmy_nascimento.ano"],"onChange":["$","dmy_nascimento.onAno"],"placeholder":"Ano (opcional)","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 1 1 110px; min-width: 0"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Telefone",["input",{"type":"text","value":["$","nf.telefone"],"onChange":["$","onNf.telefone"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},["Lembrete todo ano, no dia e na véspera. O ano é opcional."]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Relação",["input",{"type":"text","value":["$","nf.relacao"],"onChange":["$","onNf.relacao"],"placeholder":"Ex.: Visitante, família do pastor","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]],["sc-if",{"value":["$","infoOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"info-title","style":"width: 100%; max-width: 400px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["h2",{"id":"info-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","info.nome"]}]],["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$","info.sub"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Vem do Cadastro de Membros. Para alterar a data, edite o cadastro."]],["button",{"type":"button","onClick":["$","closeInfo"],"style":"align-self: flex-end; height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Fechar"]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-aniv-manual') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-aniv-manual-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-aniv-manual') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
this.loadM = () => { let m = null; try { m = JSON.parse(window.PStore.getItem('pastorall-membros') || 'null'); } catch (e) { m = null; } if (m) this.setState({ membros: m }); };
this.loadM();
window.addEventListener('pastorall-membros-salva', this.loadM);
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-aniv-manual-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-aniv-manual', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-aniv-manual')) window.PStore.setItem('pastorall-aniv-manual', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-aniv-manual') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = [{ id: 1, nome: 'Pr. Samuel Oliveira', nascimento: '1968-12-28', telefone: '', relacao: 'Pastor amigo' }];
const EMPTY = () => ({ nome: '', nascimento: '', telefone: '', relacao: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'aniversariante', [], null);
c.dmy_nascimento = dmyField(c, 'nascimento');
const membros = (st.membros || readStore('pastorall-membros', DEF_MEMB)).filter((m) => m.nascimento && ['transferido', 'desligado'].indexOf(m.situacao) === -1);
const filter = st.f || 'todos';
const all = [];
if (filter !== 'manual') membros.forEach((m) => all.push({ fonte: 'membro', nome: m.nome, nascimento: m.nascimento, telefone: m.telefone, ref: m }));
if (filter !== 'membro') c.items.forEach((m) => all.push({ fonte: 'manual', nome: m.nome, nascimento: m.nascimento, telefone: m.telefone, relacao: m.relacao, ref: m }));
const ty = +TODAY.slice(0, 4);
const nextOcc = (d) => { const md = d.slice(5); let n = ty + '-' + md; if (n < TODAY) n = (ty + 1) + '-' + md; return n; };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const openOf = (x) => x.fonte === 'manual' ? () => c.openEdit(x.ref) : () => this.setState({ info: { nome: x.nome, sub: 'Nascimento: ' + dm(x.nascimento) + (x.nascimento.slice(0, 4) !== '0000' ? '/' + x.nascimento.slice(0, 4) : '') } });
const lim = addDays(TODAY, 30);
const prox = all.filter((x) => x.nascimento).map((x) => Object.assign({ occ: nextOcc(x.nascimento) }, x)).filter((x) => x.occ <= lim).sort((a, b) => a.occ < b.occ ? -1 : 1).map((x) => {
const n = diff(TODAY, x.occ);
const anos = idade(x.nascimento, x.occ);
const tel = (x.telefone || '').replace(/\D/g, '');
const first = (x.nome || '').split(' ')[0];
return {
data: dow(x.occ) + ' ' + dm(x.occ),
quando: n === 0 ? 'Hoje' : n === 1 ? 'Amanhã' : 'em ' + n + ' dias',
quandoStyle: 'font-size: 12px; ' + (n <= 1 ? 'color: #D16F39; font-weight: 600' : 'color: #5E6A62'),
nome: x.nome || 'Sem nome',
sub: [anos !== null && anos >= 0 ? anos + ' anos' : '', x.fonte === 'manual' ? (x.relacao || 'Inclusão manual') : 'Membro'].join(' · '),
hasZap: tel.length >= 10, hasMail: !!((x.ref && x.ref.email) || ''), mail: 'mailto:' + ((x.ref && x.ref.email) || '') + '?subject=' + encodeURIComponent('Feliz aniversário!') + '&body=' + encodeURIComponent('Querido(a) ' + first + ',\n\nFeliz aniversário! Que o Senhor te abençoe ricamente neste novo ano de vida.'),
zap: 'https://wa.me/55' + tel + '?text=' + encodeURIComponent('Feliz aniversário, ' + first + '! Que o Senhor te abençoe ricamente neste novo ano de vida.'),
open: openOf(x)
};
});
const MESU = MES.map((m) => m.toUpperCase());
const m0 = +TODAY.slice(5, 7) - 1;
const meses = [];
for (let k = 0; k < 12; k++) {
const m = (m0 + k) % 12;
const itens = all.filter((x) => x.nascimento && +x.nascimento.slice(5, 7) - 1 === m).sort((a, b) => a.nascimento.slice(8) < b.nascimento.slice(8) ? -1 : 1).map((x) => ({ dia: x.nascimento.slice(8, 10), nome: x.nome, open: openOf(x) }));
meses.push({ nome: MESU[m], itens, vazio: !itens.length, count: itens.length ? String(itens.length) : '' });
}
return Object.assign(c, {
chips: mkChips([['todos', 'Todos'], ['membro', 'Membros'], ['manual', 'Inclusão manual']], filter, 'f'),
prox, semProx: !prox.length, proxCount: prox.length + (prox.length === 1 ? ' aniversariante' : ' aniversariantes'), meses,
infoOpen: !!st.info, info: st.info || {}, closeInfo: () => this.setState({ info: null })
});
}
}

return Component;
} };
PAGES["AtividadesIgreja"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Atividades da Igreja"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Cultos, reuniões, eventos e programações"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova atividade"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["div",{"style":"align-self: flex-start; display: flex; align-items: center; gap: 6px; padding: 6px; border: 1px solid #D16F39; border-radius: 12px; background: #FFFFFF"},[["button",{"type":"button","aria-label":"Anterior","onClick":["$","prev"],"style":"width: 40px; height: 40px; border: 0; border-radius: 8px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 6l-6 6 6 6"},[]]]]]],["h2",{"style":"margin: 0; min-width: 220px; text-align: center; font-size: 20px; font-weight: 400; color: #D16F39"},[{"t":["$","navLabel"]}]],["button",{"type":"button","aria-label":"Próximo","onClick":["$","next"],"style":"width: 40px; height: 40px; border: 0; border-radius: 8px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M9 6l6 6-6 6"},[]]]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-if",{"value":["$","temPassados"]},[["button",{"type":"button","onClick":["$","togglePassados"],"aria-expanded":["$","passadosAbertos"],"style":"display: flex; align-items: center; gap: 8px; width: 100%; padding: 12px 0; border: 0; border-bottom: 1px solid #F0F0F0; background: transparent; font: inherit; font-size: 13px; color: #5E6A62; text-align: left; cursor: pointer"},[["span",{"style":"display: inline-block; width: 14px; color: #D16F39"},[{"t":["$","setaPassados"]}]],{"t":["$","passadosLabel"]}]]]],["sc-if",{"value":["$","passadosAbertos"]},[["div",{"style":"padding-bottom: 6px; border-bottom: 1px solid #F0F0F0"},[["sc-for",{"list":["$","passados"],"as":"d"},[["div",{"style":["$","d.style"]},[["button",{"type":"button","class":"ativ-row","onClick":["$","d.novo"],"title":"Registrar nesta data","aria-label":["$","d.novoLabel"],"style":"width: 44px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; padding: 2px 0 6px; border: 0; border-radius: 8px; background: transparent; font: inherit; cursor: pointer"},[["span",{"style":"font-size: 10px; color: #5E6A62; letter-spacing: 0.04em"},[{"t":["$","d.dow"]}]],["span",{"style":"font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","d.day"]}]],["span",{"style":"font-size: 14px; line-height: 1; color: #D16F39"},["+"]]]],["div",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column"},[["sc-for",{"list":["$","d.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; align-items: baseline; gap: 14px; width: 100%; padding: 8px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 48px; flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","i.hora"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","i.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.sub"]}]]]],["span",{"style":["$","i.tagStyle"]},[{"t":["$","i.tag"]}]]]]]]]]]]]]]]]],["sc-for",{"list":["$","dias"],"as":"d"},[["div",{"style":["$","d.style"]},[["button",{"type":"button","class":"ativ-row","onClick":["$","d.novo"],"title":"Registrar nesta data","aria-label":["$","d.novoLabel"],"style":"width: 44px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; padding: 2px 0 6px; border: 0; border-radius: 8px; background: transparent; font: inherit; cursor: pointer"},[["span",{"style":"font-size: 10px; color: #5E6A62; letter-spacing: 0.04em"},[{"t":["$","d.dow"]}]],["span",{"style":"font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","d.day"]}]],["span",{"style":"font-size: 14px; line-height: 1; color: #D16F39"},["+"]]]],["div",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column"},[["sc-for",{"list":["$","d.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; align-items: baseline; gap: 14px; width: 100%; padding: 8px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 48px; flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","i.hora"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","i.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.sub"]}]]]],["span",{"style":["$","i.tagStyle"]},[{"t":["$","i.tag"]}]]]]]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; padding: 20px 0; font-size: 14px; color: #5E6A62"},["Nada neste mês."]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Título",["input",{"type":"text","value":["$","nf.titulo"],"onChange":["$","onNf.titulo"],"placeholder":"Ex.: Reunião da diaconia","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tipo",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo tipo"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo tipo","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","nf.data"],"onChange":["$","onNf.data"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Horário",["input",{"type":"time","value":["$","nf.hora"],"onChange":["$","onNf.hora"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Duração (min)",["input",{"type":"number","min":"0","inputmode":"numeric","value":["$","nf.dur"],"onChange":["$","onNf.dur"],"placeholder":"Ex.: 90","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Local",["input",{"type":"text","value":["$","nf.local"],"onChange":["$","onNf.local"],"placeholder":"Ex.: Templo","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Repetir",["select",{"value":["$","nf.rep"],"onChange":["$","onNf.rep"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["Não repete"]],["option",{"value":"semanal"},["Toda semana"]],["option",{"value":"quinzenal"},["A cada 2 semanas"]],["option",{"value":"mensal"},["Todo mês"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Até (opcional)",["input",{"type":"date","value":["$","nf.ate"],"onChange":["$","onNf.ate"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Responsável",["input",{"type":"text","value":["$","nf.resp"],"onChange":["$","onNf.resp"],"placeholder":"Ex.: Diác. Paulo","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; align-items: center; gap: 10px; font-size: 14px; color: #14231A"},[["input",{"type":"checkbox","checked":["$","nf.sermao"],"onChange":["$","onNf.sermao"],"style":"width: 18px; height: 18px; margin: 0; accent-color: #D16F39"},[]],"Terá sermão (aparece na Agenda Homilética)"]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]],["sc-if",{"value":["$","fixOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"fix-title","style":"width: 100%; max-width: 400px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["h2",{"id":"fix-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","fix.titulo"]}]],["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$","fix.sub"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Culto fixo. Dia e horário são ajustados no Perfil."]],["button",{"type":"button","onClick":["$","closeFix"],"style":"align-self: flex-end; height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Fechar"]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-atividades') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-atividades-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-atividades') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
let p = null;
try { p = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { p = null; }
if (p && p.cultos) this.setState({ fixos: p.cultos });
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-atividades-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-atividades', JSON.stringify(a.items)); } catch (e) {} try { window.dispatchEvent(new Event('pastorall-atividades-salva')); } catch (e) {} }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-atividades')) window.PStore.setItem('pastorall-atividades', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-atividades') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_ATIV;
const EMPTY = () => ({ titulo: '', tipo: 'evento', data: '', hora: '', dur: '', local: '', resp: '', sermao: false, rep: '', ate: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'atividade', [['culto', 'Culto'], ['reuniao', 'Reunião'], ['evento', 'Evento'], ['programacao', 'Programação']], 'tipo');
const GE = GLOBAL_EV('pastorall-atividades', c.items);
applyCheck(c, GE.check(c.nf.data, c.nf.hora, +c.nf.dur || (c.nf.tipo === 'culto' ? 120 : 60), st.editId));
c.formTitle = st.editId ? 'Editar atividade' : 'Nova atividade';
const TL = new Proxy({}, { get: (_, k) => c.catLabel(k) });
const mo = st.mo || 0;
const first = new Date(PA_Y(), PA_M() + mo, 1);
const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
const f0 = iso(first), f1 = iso(last);
const filter = st.f || 'todos';
const fixos = st.fixos || [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const all = [];
for (let dt = new Date(first); dt <= last; dt.setDate(dt.getDate() + 1)) {
const d = iso(dt);
fixos.forEach((fx) => { if (DOWL.indexOf(fx.dia) === dt.getDay()) all.push({ fixo: true, titulo: fx.nome || 'Culto', tipo: 'culto', data: d, hora: fx.hora || '', local: '' }); });
}
expand(c.items, f0, f1).forEach((x) => all.push(x));
const shown = all.filter((x) => filter === 'todos' || x.tipo === filter).sort((a, b) => (a.data + (a.hora || '99')) < (b.data + (b.hora || '99')) ? -1 : 1);
const byDay = {};
shown.forEach((x) => { (byDay[x.data] = byDay[x.data] || []).push(x); });
const mkDia = (d, k) => {
return {
dow: dow(d), day: d.slice(8, 10), novoLabel: 'Registrar atividade em ' + dm(d), novo: () => c.openNewAt({ data: d }),
style: 'display: flex; gap: 12px; padding: 10px 0; ' + (k ? 'border-top: 1px solid #F0F0F0' : '') + (d < TODAY ? '; opacity: 0.55' : ''),
itens: byDay[d].map((x) => { const al = x.fixo ? '' : alertOf(GE.check(x.data, x.hora, +x.dur || (x.tipo === 'culto' ? 120 : 60), x.id)); return {
hora: x.hora ? x.hora.replace(':', 'h').replace('h00', 'h') : '—',
titulo: x.titulo || 'Sem título',
sub: x.fixo ? 'Culto fixo' : [x.local, x.resp, x.rep ? '↻ ' + REPL[x.rep] : ''].filter(Boolean).join(' · ') || TL[x.tipo],
tag: al || (x.sermao ? 'Com sermão' : TL[x.tipo]),
tagStyle: 'flex-shrink: 0; font-size: 11px; white-space: nowrap; ' + (al || x.sermao ? 'color: #D16F39; font-weight: 600' : 'color: #9AA19D'),
open: () => x.fixo ? this.setState({ fix: { titulo: x.titulo, sub: dow(x.data) + ' ' + dm(x.data) + ' · ' + (x.hora || '') } }) : c.openEdit(c.items.find((y) => y.id === x.id) || x)
}; })
};
};
const diasK = Object.keys(byDay).sort();
const passK = diasK.filter((d) => d < TODAY), futK = diasK.filter((d) => d >= TODAY);
const passados = passK.map(mkDia), dias = futK.map(mkDia);
const pAberto = !!st.passados;
const n = (t) => all.filter((x) => x.tipo === t).length;
return Object.assign(c, {
navLabel: MES[first.getMonth()].toUpperCase() + ' ' + first.getFullYear(),
prev: () => this.setState({ mo: mo - 1 }), next: () => this.setState({ mo: mo + 1 }),
resumo: [[n('culto'), 'culto', 'cultos'], [n('reuniao'), 'reunião', 'reuniões'], [n('evento') + n('programacao'), 'evento', 'eventos']].filter((q) => q[0]).map((q) => q[0] + ' ' + (q[0] === 1 ? q[1] : q[2])).join(' · '),
dias, vazio: !dias.length && !passados.length, passados, temPassados: !!passados.length, passadosAbertos: pAberto && !!passados.length,
setaPassados: pAberto ? '▾' : '▸', passadosLabel: (pAberto ? 'Recolher ' : '') + passados.length + (passados.length === 1 ? ' dia que já passou' : ' dias que já passaram'),
togglePassados: () => this.setState({ passados: !pAberto }),
fixOpen: !!st.fix, fix: st.fix || {}, closeFix: () => this.setState({ fix: null })
});
}
}

return Component;
} };
PAGES["CadastroMembros"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Cadastro de Membros"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Dados pessoais e cadastrais"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo membro"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["input",{"type":"search","aria-label":"Buscar membro","value":["$","q"],"onChange":["$","onQ"],"placeholder":"Buscar por nome","style":"flex: 0 1 280px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["div",{"style":"display: flex; align-items: center; gap: 14px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]],["button",{"type":"button","onClick":["$","openRol"],"style":"height: 32px; padding: 0 12px; border: 1px solid #2D4038; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Rol e relatório"]]]]]],["div",{"role":"group","aria-label":"Situação","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","tabs"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-for",{"list":["$","lista"],"as":"m"},[["div",{"style":["$$",["display: flex; align-items: center; gap: 12px; padding: 12px 0; border-top: ",["$","m.border"]]]},[["button",{"type":"button","class":"ativ-row","onClick":["$","m.open"],"style":"flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; background: #EEF1EF; color: #2D4038; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center"},[{"t":["$","m.ini"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","m.nome"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","m.sub"]}]]]]]],["sc-if",{"value":["$","m.hasZap"]},[["a",{"href":["$","m.zap"],"target":"_blank","rel":"noopener","aria-label":"Abrir WhatsApp","style":"flex-shrink: 0; height: 24px; padding: 0 9px; border: 1px solid #D16F39; border-radius: 6px; color: #D16F39; font-size: 11px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["WhatsApp"]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; padding: 20px 0; font-size: 14px; color: #5E6A62"},["Ninguém encontrado."]]]]]],["datalist",{"id":"lista-conjuge"},[["sc-for",{"list":["$","nomes"],"as":"n"},[["option",{"value":["$","n"]},[]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome completo",["input",{"type":"text","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","dupe"]},[["span",{"role":"alert","style":"font-size: 13px; color: #D16F39; font-weight: 600"},["Já existe um cadastro com este nome."]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nascimento",["input",{"type":"date","value":["$","nf.nascimento"],"onChange":["$","onNf.nascimento"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Estado civil",["select",{"value":["$","nf.estadoCivil"],"onChange":["$","onNf.estadoCivil"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["—"]],["option",{"value":"solteiro"},["Solteiro(a)"]],["option",{"value":"casado"},["Casado(a)"]],["option",{"value":"viuvo"},["Viúvo(a)"]],["option",{"value":"divorciado"},["Divorciado(a)"]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Cônjuge",["input",{"type":"text","list":"lista-conjuge","value":["$","nf.conjuge"],"onChange":["$","onNf.conjuge"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data de casamento",["input",{"type":"date","value":["$","nf.casamento"],"onChange":["$","onNf.casamento"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Filhos",["input",{"type":"text","value":["$","nf.filhos"],"onChange":["$","onNf.filhos"],"placeholder":"Nomes separados por vírgula","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Telefone",["input",{"type":"text","value":["$","nf.telefone"],"onChange":["$","onNf.telefone"],"placeholder":"(65) 99999-0000","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["E-mail",["input",{"type":"text","value":["$","nf.email"],"onChange":["$","onNf.email"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Endereço",["input",{"type":"text","value":["$","nf.endereco"],"onChange":["$","onNf.endereco"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Batismo",["input",{"type":"date","value":["$","nf.batismo"],"onChange":["$","onNf.batismo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Admissão",["input",{"type":"date","value":["$","nf.admissao"],"onChange":["$","onNf.admissao"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Situação",["select",{"value":["$","nf.situacao"],"onChange":["$","onNf.situacao"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"ativo"},["Ativo"]],["option",{"value":"transferido"},["Transferido"]],["option",{"value":"inativo"},["Inativo"]],["option",{"value":"desligado"},["Desligado"]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px; padding-top: 6px; border-top: 1px solid #F0F0F0"},[["span",{"style":"font-size: 14px; font-weight: 600; color: #2D4038; padding-top: 8px"},["Serviço nos cultos"]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Pode servir em"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","servirOpts"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Disponível para"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","dispOpts"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Dons e talentos",["input",{"type":"text","value":["$","nf.dons"],"onChange":["$","onNf.dons"],"placeholder":"Ex.: canta, toca violão, boa leitura","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Observações",["textarea",{"value":["$","nf.obs"],"onChange":["$","onNf.obs"],"placeholder":"","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]],["sc-if",{"value":["$","fichaOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"ficha-title","style":"width: 100%; max-width: 560px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["div",{"style":"display: flex; align-items: center; gap: 14px"},[["span",{"style":"width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: #2D4038; color: #FFFFFF; font-size: 18px; font-weight: 600; display: flex; align-items: center; justify-content: center"},[{"t":["$","ficha.ini"]}]],["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["h2",{"id":"ficha-title","style":"margin: 0; font-size: 22px; font-weight: 700; color: #2D4038"},[{"t":["$","ficha.nome"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","ficha.sub"]}]]]]]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeFicha"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-if",{"value":["$","ficha.hasZap"]},[["a",{"href":["$","ficha.zap"],"target":"_blank","rel":"noopener","style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; color: #D16F39; font-size: 13px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["WhatsApp"]]]],["sc-if",{"value":["$","ficha.hasMail"]},[["a",{"href":["$","ficha.mail"],"style":"height: 32px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; color: #5E6A62; font-size: 13px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["E-mail"]]]],["button",{"type":"button","onClick":["$","ficha.edit"],"style":"height: 32px; padding: 0 12px; border: 1px solid #2D4038; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Editar cadastro"]]]],["div",{"style":"display: flex; flex-direction: column"},[["h3",{"style":"margin: 0 0 4px; font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},["DADOS"]],["sc-for",{"list":["$","ficha.dados"],"as":"k"},[["div",{"style":"display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid #F0F0F0; font-size: 14px"},[["span",{"style":"color: #5E6A62"},[{"t":["$","k.k"]}]],["span",{"style":"text-align: right"},[{"t":["$","k.v"]}]]]]]]]],["sc-if",{"value":["$","ficha.temFamilia"]},[["div",{"style":"display: flex; flex-direction: column"},[["h3",{"style":"margin: 0 0 4px; font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},["FAMÍLIA"]],["sc-for",{"list":["$","ficha.familia"],"as":"k"},[["div",{"style":"display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid #F0F0F0; font-size: 14px"},[["span",{"style":"color: #5E6A62"},[{"t":["$","k.k"]}]],["span",{"style":"text-align: right"},[{"t":["$","k.v"]}]]]]]]]]]],["div",{"style":"display: flex; flex-direction: column"},[["h3",{"style":"margin: 0 0 4px; font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},["HISTÓRICO PASTORAL"]],["sc-for",{"list":["$","ficha.hist"],"as":"h"},[["div",{"style":"display: flex; gap: 12px; padding: 10px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 50px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","h.data"]}]],["span",{"style":"display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","h.tipo"]}]],["span",{"style":"font-size: 13px"},[{"t":["$","h.txt"]}]]]]]]]],["sc-if",{"value":["$","ficha.semHist"]},[["span",{"style":"padding: 10px 0; font-size: 13px; color: #9AA19D; border-top: 1px solid #F0F0F0"},["Nenhum registro ainda."]]]]]]]]]]]],["sc-if",{"value":["$","rolOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"rol-title","style":"width: 100%; max-width: 620px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"rol-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},["Rol de membros e relatório"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeRol"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"border: 1px solid #E5E5E5; border-radius: 12px; padding: 24px; font-size: 14px; line-height: 1.6; color: #14231A; white-space: pre-line"},[{"t":["$","rolTexto"]}]],["div",{"style":"display: flex; gap: 10px; justify-content: flex-end; align-items: center"},[["span",{"style":"font-size: 13px; color: #2D4038"},[{"t":["$","copiado"]}]],["button",{"type":"button","onClick":["$","copiarRol"],"style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Copiar texto"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-membros') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-membros-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-membros') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }

}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-membros-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-membros', JSON.stringify(a.items)); } catch (e) {} try { window.dispatchEvent(new Event('pastorall-membros-salva')); } catch (e) {} }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-membros')) window.PStore.setItem('pastorall-membros', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-membros') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_MEMB;
const EMPTY = () => ({ nome: '', nascimento: '', telefone: '', email: '', endereco: '', estadoCivil: '', conjuge: '', casamento: '', filhos: '', batismo: '', admissao: '', situacao: 'ativo', obs: '', servir: [], disp: [], dons: '' });
const FUNc = [['dirigente', 'Dirigir o culto'], ['leitura', 'Leitura bíblica'], ['oracao', 'Oração'], ['oferta', 'Ofertório'], ['louvor', 'Louvor'], ['ceia', 'Santa Ceia'], ['recepcao', 'Recepção']];
const DISPc = [['manha', 'Domingo manhã'], ['noite', 'Domingo noite'], ['semana', 'Quarta']];
const FLc = {}; FUNc.forEach(([k, l]) => { FLc[k] = l; }); const DLc = {}; DISPc.forEach(([k, l]) => { DLc[k] = l; });
const SITS = [['ativo', 'Ativo'], ['transferido', 'Transferido'], ['inativo', 'Inativo'], ['desligado', 'Desligado']];
const c = this.crud(st, DEFAULTS, EMPTY, 'membro', SITS, 'situacao');
const norm = (sv) => sv === 'congregado' ? 'inativo' : sv === 'novo' ? 'ativo' : (sv || 'ativo');
const SL = { ativo: 'Ativo', transferido: 'Transferido', inativo: 'Inativo', desligado: 'Desligado' };
const tab = st.tab || 'ativo';
const q = (st.q || '').toLowerCase();
const fone = (t) => { const d = (t || '').replace(/\D/g, ''); return d.length >= 10 ? '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4) : t; };
const zapOf = (m) => { const d = (m.telefone || '').replace(/\D/g, ''); return d.length >= 10 ? 'https://wa.me/55' + d : ''; };
const fdate = (s0) => s0 ? dm(s0) + '/' + s0.slice(0, 4) : '';
const fil = c.items.filter((m) => norm(m.situacao) === tab && (!q || (m.nome || '').toLowerCase().indexOf(q) > -1)).sort((a, b) => (a.nome || '').localeCompare(b.nome || ''));
const lista = fil.map((m, k) => ({
nome: m.nome || 'Sem nome', ini: ini(m.nome),
sub: [idade(m.nascimento) !== null ? idade(m.nascimento) + ' anos' : '', fone(m.telefone), m.obs].filter(Boolean).join(' · ') || '—',
border: k ? '1px solid #F0F0F0' : '0',
zap: zapOf(m), hasZap: !!zapOf(m),
open: () => this.setState({ ficha: m.id })
}));
const n = (sv) => c.items.filter((m) => norm(m.situacao) === sv).length;
const nfName = (c.nf.nome || '').trim().toLowerCase();
const dupe = !!nfName && c.items.some((m) => m.id !== st.editId && (m.nome || '').trim().toLowerCase() === nfName);
if (dupe) c.saveLabel = 'Salvar mesmo assim';
let ficha = {};
const fm = st.ficha ? c.items.find((m) => m.id === st.ficha) : null;
if (fm) {
const ac = readStore('pastorall-acomp', DEF_ACOMP), co = readStore('pastorall-compromissos', DEF_COMP), mv = readStore('pastorall-movimentos', DEF_MOV), orc = readStore('pastorall-oracao', DEF_ORACAO), it = readStore('pastorall-integracao', DEF_INT);
const TA = { visita: 'VISITA', conversa: 'CONVERSA', acompanhamento: 'GABINETE', oracao: 'ORAÇÃO' };
const hist = [];
ac.filter((x) => sameP(x.nome, fm.nome)).forEach((x) => hist.push({ d: x.data, tipo: TA[x.tipo] || 'REGISTRO', txt: x.tipo === 'acompanhamento' ? 'Conteúdo reservado do Gabinete' : (x.notas || '') }));
co.filter((x) => sameP(x.pessoa, fm.nome)).forEach((x) => hist.push({ d: x.data, tipo: (x.feito ? 'REALIZADO · ' : 'AGENDADO · ') + (x.tipo || '').toUpperCase(), txt: x.tipo === 'aconselhamento' ? 'Conteúdo reservado' : x.feito ? (x.registro || x.motivo || '') : (x.motivo || '') }));
orc.filter((x) => sameP(x.nome, fm.nome)).forEach((x) => hist.push({ d: x.data, tipo: x.respondido ? 'ORAÇÃO RESPONDIDA' : 'MOTIVO DE ORAÇÃO', txt: x.pedido || '' }));
mv.filter((x) => sameP(x.nome, fm.nome)).forEach((x) => hist.push({ d: x.data, tipo: 'MEMBRESIA', txt: (x.tipo || '').replace(/-/g, ' ') + (x.igreja ? ' · ' + x.igreja : '') }));
it.filter((x) => sameP(x.nome, fm.nome)).forEach((x) => hist.push({ d: x.desde, tipo: 'INTEGRAÇÃO', txt: 'Etapa atual: ' + (x.etapa || '') }));
hist.sort((a, b) => (a.d || '') < (b.d || '') ? 1 : -1);
const cj = fm.conjuge ? c.items.find((m) => sameP(m.nome, fm.conjuge)) : null;
const anosCas = fm.casamento ? idade(fm.casamento) : null;
const familia = [];
if (fm.conjuge) familia.push({ k: 'Cônjuge', v: fm.conjuge + (cj ? ' · membro' : '') });
if (fm.casamento) familia.push({ k: 'Casamento', v: fdate(fm.casamento) + (anosCas !== null ? ' · ' + anosCas + ' anos' : '') });
if (fm.filhos) familia.push({ k: 'Filhos', v: fm.filhos });
const dados = [
{ k: 'Situação', v: SL[norm(fm.situacao)] },
{ k: 'Nascimento', v: fm.nascimento ? fdate(fm.nascimento) + ' · ' + idade(fm.nascimento) + ' anos' : '—' },
{ k: 'Telefone', v: fone(fm.telefone) || '—' },
{ k: 'E-mail', v: fm.email || '—' },
{ k: 'Endereço', v: fm.endereco || '—' },
{ k: 'Batismo', v: fdate(fm.batismo) || '—' },
{ k: 'Admissão', v: fdate(fm.admissao) || '—' }
];
if ((fm.servir || []).length) dados.push({ k: 'Serve no culto', v: fm.servir.map((f) => FLc[f]).filter(Boolean).join(', ') + ((fm.disp || []).length ? ' · ' + fm.disp.map((d) => DLc[d]).join(', ') : '') });
if (fm.dons) dados.push({ k: 'Dons e talentos', v: fm.dons });
if (fm.obs) dados.push({ k: 'Observações', v: fm.obs });
ficha = {
nome: fm.nome || 'Sem nome', ini: ini(fm.nome), sub: SL[norm(fm.situacao)] + (fm.admissao ? ' · membro desde ' + fm.admissao.slice(0, 4) : ''),
zap: zapOf(fm), hasZap: !!zapOf(fm), hasMail: !!fm.email, mail: 'mailto:' + (fm.email || ''),
edit: () => { this.setState({ ficha: null }); c.openEdit(fm); },
dados, familia, temFamilia: !!familia.length,
hist: hist.slice(0, 10).map((h) => ({ data: h.d ? dm(h.d) : '—', tipo: h.tipo, txt: h.txt })), semHist: !hist.length
};
}
const mvAll = readStore('pastorall-movimentos', DEF_MOV);
const ano = TODAY.slice(0, 4);
const TM = { 'entrada-transferencia': 'Entradas por transferência', 'entrada-batismo': 'Entradas por batismo', 'entrada-aclamacao': 'Entradas por aclamação', 'entrada-reintegracao': 'Entradas por reintegração', 'saida-transferencia': 'Saídas por transferência', desligamento: 'Desligamentos', falecimento: 'Falecimentos' };
const cont = {};
mvAll.filter((x) => (x.data || '').slice(0, 4) === ano).forEach((x) => { cont[x.tipo] = (cont[x.tipo] || 0) + 1; });
const ativos = c.items.filter((m) => norm(m.situacao) === 'ativo').sort((a, b) => (a.nome || '').localeCompare(b.nome || ''));
const pf = readStore('pastorall-perfil', {}) || {};
const igreja = (pf.form && pf.form.igreja) || '[NOME DA IGREJA]';
const rolTexto = 'ROL DE MEMBROS · ' + igreja + '\nAtualizado em ' + fdate(TODAY) + '\n\n' + ativos.map((m, k) => (k + 1) + '. ' + m.nome + (m.admissao ? ' · admissão ' + fdate(m.admissao) : '')).join('\n') + '\n\nRESUMO\nAtivos: ' + n('ativo') + ' · Inativos: ' + n('inativo') + ' · Transferidos: ' + n('transferido') + ' · Desligados: ' + n('desligado') + '\n\nMOVIMENTAÇÕES EM ' + ano + '\n' + (Object.keys(TM).filter((k) => cont[k]).map((k) => TM[k] + ': ' + cont[k]).join('\n') || 'Nenhuma movimentação registrada.');
const togg = (field, opts) => opts.map(([k, label]) => { const cur0 = (c.nf[field] || []); const on = cur0.indexOf(k) > -1; return { label, pressed: String(on), style: tabStyle(on), toggle: () => { const nf0 = (this.state && this.state.nf) || c.nf; const cur = nf0[field] || []; this.setState({ nf: Object.assign({}, nf0, { [field]: on ? cur.filter((x) => x !== k) : cur.concat([k]) }) }); } }; });
return Object.assign(c, {
servirOpts: togg('servir', FUNc), dispOpts: togg('disp', DISPc),
q: st.q || '', onQ: (e) => this.setState({ q: e.target.value }),
tabs: SITS.map(([k, label]) => ({ label: label + ' (' + n(k) + ')', pressed: String(k === tab), style: tabStyle(k === tab), pick: () => this.setState({ tab: k }) })),
lista, vazio: !lista.length, resumo: c.items.length + ' pessoas no cadastro', dupe,
nomes: c.items.map((m) => m.nome),
fichaOpen: !!fm, ficha, closeFicha: () => this.setState({ ficha: null }),
rolOpen: !!st.rol, rolTexto, copiado: st.copiado || '',
openRol: () => this.setState({ rol: true, copiado: '' }), closeRol: () => this.setState({ rol: false }),
copiarRol: () => { try { navigator.clipboard.writeText(rolTexto).then(() => this.setState({ copiado: 'Copiado' }), () => this.setState({ copiado: 'Selecione e copie' })); } catch (err) { this.setState({ copiado: 'Selecione e copie' }); } }
});
}
}

return Component;
} };
PAGES["CompromissosPastorais"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Compromissos Pastorais"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Visitas, aconselhamentos, reuniões e atendimentos"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo compromisso"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["div",{"role":"group","aria-label":"Situação","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","tabs"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["sc-for",{"list":["$","grupos"],"as":"g"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 16px 0 8px"},[["h2",{"style":["$","g.titleStyle"]},[{"t":["$","g.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","g.count"]}]]]],["sc-for",{"list":["$","g.itens"],"as":"i"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; padding: 14px 0; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.novo"],"title":"Novo compromisso nesta data","style":"width: 64px; flex-shrink: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; text-align: left; cursor: pointer"},[["span",{"style":["$","i.dateStyle"]},[{"t":["$","i.data"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.hora"]}]]]],["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","i.tipo"]}]],["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","i.pessoa"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.sub"]}]],["span",{"style":"font-size: 12px; color: #D16F39; font-weight: 600"},[{"t":["$","i.alerta"]}]]]],["sc-if",{"value":["$","i.canReg"]},[["button",{"type":"button","onClick":["$","i.reg"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Registrar"]]]]]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; font-size: 14px; color: #5E6A62"},["Nenhum compromisso aqui."]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tipo",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo tipo"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo tipo","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Pessoa ou família",["input",{"type":"text","value":["$","nf.pessoa"],"onChange":["$","onNf.pessoa"],"placeholder":"Ex.: Família Ribeiro","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","nf.data"],"onChange":["$","onNf.data"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Horário",["input",{"type":"time","value":["$","nf.hora"],"onChange":["$","onNf.hora"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Duração (min)",["input",{"type":"number","min":"0","inputmode":"numeric","value":["$","nf.dur"],"onChange":["$","onNf.dur"],"placeholder":"Ex.: 60","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Local",["input",{"type":"text","value":["$","nf.local"],"onChange":["$","onNf.local"],"placeholder":"Ex.: Residência, hospital","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Motivo",["input",{"type":"text","value":["$","nf.motivo"],"onChange":["$","onNf.motivo"],"placeholder":"Ex.: Enfermidade, luto","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; align-items: center; gap: 10px; font-size: 14px; color: #14231A"},[["input",{"type":"checkbox","checked":["$","nf.feito"],"onChange":["$","onNf.feito"],"style":"width: 18px; height: 18px; margin: 0; accent-color: #D16F39"},[]],"Já foi realizado"]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Registro",["textarea",{"value":["$","nf.registro"],"onChange":["$","onNf.registro"],"placeholder":"Como foi, pedidos de oração, próximos passos","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-compromissos') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-compromissos-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-compromissos') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }

}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-compromissos-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-compromissos', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-compromissos')) window.PStore.setItem('pastorall-compromissos', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-compromissos') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_COMP;
const EMPTY = () => ({ tipo: 'visita', pessoa: '', data: '', hora: '', dur: '', local: '', motivo: '', feito: false, registro: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'compromisso', [['visita', 'Visita'], ['aconselhamento', 'Aconselhamento'], ['reuniao', 'Reunião'], ['atendimento', 'Atendimento'], ['treinamento', 'Treinamento']], 'tipo');
const GE = GLOBAL_EV('pastorall-compromissos', c.items);
if (!c.nf.feito) applyCheck(c, GE.check(c.nf.data, c.nf.hora, +c.nf.dur || 60, st.editId));
const TL = new Proxy({}, { get: (_, k) => (c.catLabel(k) || '').toUpperCase() });
const tab = st.tab || 'agendados';
const filter = st.f || 'todos';
const fil = c.items.filter((x) => filter === 'todos' || x.tipo === filter);
const mk = (x) => ({
data: x.data ? dow(x.data) + ' ' + dm(x.data) : 'Sem data',
dateStyle: 'font-size: 13px; font-weight: 700; color: ' + (!x.feito && x.data && x.data < TODAY ? '#D16F39' : '#2D4038'),
hora: x.hora ? x.hora.replace(':', 'h').replace('h00', 'h') : '',
tipo: TL[x.tipo] || 'COMPROMISSO', pessoa: x.pessoa || 'Sem nome',
sub: x.feito ? (x.registro || 'Sem registro') : [x.motivo, x.local].filter(Boolean).join(' · '),
canReg: !x.feito,
alerta: x.feito ? '' : alertOf(GE.check(x.data, x.hora, +x.dur || 60, x.id)),
reg: () => this.setState({ formOpen: true, editId: x.id, confirmDel: false, nf: Object.assign(EMPTY(), x, { feito: true }) }),
open: () => c.openEdit(x),
novo: () => c.openNewAt({ data: x.data || '' })
});
const sortAsc = (a, b) => ((a.data || '9') + (a.hora || '')) < ((b.data || '9') + (b.hora || '')) ? -1 : 1;
const pend = fil.filter((x) => !x.feito).sort(sortAsc);
const semana = addDays(TODAY, 7);
const G = (titulo, list, alert) => ({ titulo, count: list.length + (list.length === 1 ? ' compromisso' : ' compromissos'), titleStyle: 'margin: 0; font-size: 16px; font-weight: 700; color: ' + (alert ? '#D16F39' : '#2D4038'), itens: list.map(mk) });
let grupos;
if (tab === 'agendados') {
grupos = [
G('Atrasados', pend.filter((x) => x.data && x.data < TODAY), true),
G('Hoje', pend.filter((x) => x.data === TODAY)),
G('Próximos 7 dias', pend.filter((x) => x.data > TODAY && x.data <= semana)),
G('Mais adiante', pend.filter((x) => !x.data || x.data > semana))
].filter((g) => g.itens.length);
} else {
const done = fil.filter((x) => x.feito).sort((a, b) => sortAsc(b, a));
const byM = {};
done.forEach((x) => { const k = (x.data || '').slice(0, 7) || 'sem'; (byM[k] = byM[k] || []).push(x); });
grupos = Object.keys(byM).sort().reverse().map((k) => G(k === 'sem' ? 'Sem data' : MES[+k.slice(5, 7) - 1] + ' ' + k.slice(0, 4), byM[k]));
}
const nPend = c.items.filter((x) => !x.feito).length;
const nAtr = c.items.filter((x) => !x.feito && x.data && x.data < TODAY).length;
const nMes = c.items.filter((x) => x.feito && (x.data || '').slice(0, 7) === TODAY.slice(0, 7)).length;
return Object.assign(c, {
tabs: [['agendados', 'Agendados'], ['realizados', 'Realizados']].map(([k, label]) => ({ label, pressed: String(k === tab), style: tabStyle(k === tab), pick: () => this.setState({ tab: k }) })),
resumo: nPend + ' agendados' + (nAtr ? ' · ' + nAtr + ' atrasado' + (nAtr > 1 ? 's' : '') : '') + ' · ' + nMes + ' realizados no mês',
grupos, vazio: !grupos.length
});
}
}

return Component;
} };
PAGES["DatasImportantes"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Datas Importantes"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Aniversários, casamentos e datas comemorativas. Aniversários de membros vêm do cadastro"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova data"]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 18px 0 8px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},["Próximos 30 dias"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","proxCount"]}]]]],["sc-for",{"list":["$","prox"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; align-items: center; gap: 16px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid #F0F0F0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 64px; flex-shrink: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.data"]}]],["span",{"style":["$","i.quandoStyle"]},[{"t":["$","i.quando"]}]]]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","i.tipo"]}]],["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","i.nome"]}]]]],["span",{"style":"flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","i.anos"]}]]]]]],["sc-if",{"value":["$","semProx"]},[["p",{"style":"margin: 0; padding: 14px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nenhuma data nos próximos 30 dias."]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},["Ano todo"]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; align-items: start"},[["sc-for",{"list":["$","meses"],"as":"m"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px"},[["h3",{"style":"margin: 0 0 4px; font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","m.nome"]}]],["sc-for",{"list":["$","m.itens"],"as":"i"},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"display: flex; gap: 10px; width: 100%; padding: 4px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 22px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.dia"]}]],["span",{"style":"font-size: 13px"},[{"t":["$","i.nome"]}]]]]]],["sc-if",{"value":["$","m.vazio"]},[["span",{"style":"font-size: 13px; color: #9AA19D"},["—"]]]]]]]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tipo",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo tipo"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo tipo","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Data"]],["div",{"style":"display: flex; gap: 8px"},[["select",{"aria-label":"Dia","value":["$","dmy_data.dia"],"onChange":["$","dmy_data.onDia"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 0 0 84px"},[["option",{"value":""},["Dia"]],["sc-for",{"list":["$","dmy_data.dias"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["select",{"aria-label":"Mês","value":["$","dmy_data.mes"],"onChange":["$","dmy_data.onMes"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 1 1 120px; min-width: 0"},[["option",{"value":""},["Mês"]],["sc-for",{"list":["$","dmy_data.meses"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["input",{"type":"number","inputmode":"numeric","aria-label":"Ano (opcional)","value":["$","dmy_data.ano"],"onChange":["$","dmy_data.onAno"],"placeholder":"Ano (opcional)","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto; flex: 1 1 110px; min-width: 0"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome",["input",{"type":"text","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"Ex.: Ana Paula Ferreira","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},["Repete todo ano. O ano é usado para contar idade ou tempo."]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-datas') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-datas-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-datas') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
this.loadM = () => { let m = null; try { m = JSON.parse(window.PStore.getItem('pastorall-membros') || 'null'); } catch (e) { m = null; } if (m) this.setState({ membros: m }); };
this.loadM();
window.addEventListener('pastorall-membros-salva', this.loadM);
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-datas-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-datas', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-datas')) window.PStore.setItem('pastorall-datas', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-datas') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = [
{ id: 4, tipo: 'casamento', nome: 'Carlos e Renata Andrade', data: '2001-12-20' },
{ id: 6, tipo: 'comemorativa', nome: 'Aniversário da igreja', data: '1962-04-15' },
{ id: 8, tipo: 'casamento', nome: 'Pr. e esposa', data: '2008-05-24' },
{ id: 9, tipo: 'comemorativa', nome: 'Dia da Reforma Protestante', data: '1517-10-31' }
];
const EMPTY = () => ({ tipo: 'aniversario', nome: '', data: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'data', [['aniversario', 'Aniversário'], ['casamento', 'Casamento'], ['comemorativa', 'Data comemorativa']], 'tipo');
c.formTitle = st.editId ? 'Editar data' : 'Nova data';
c.dmy_data = dmyField(c, 'data');
const TL = new Proxy({}, { get: (_, k) => (c.catLabel(k) || '').toUpperCase() });
const filter = st.f || 'todos';
const ty = +TODAY.slice(0, 4);
const nextOcc = (d) => { const md = d.slice(5); let n = ty + '-' + md; if (n < TODAY) n = (ty + 1) + '-' + md; return n; };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const membAuto = (st.membros || readStore('pastorall-membros', DEF_MEMB)).filter((m) => m.nascimento && ['transferido', 'desligado'].indexOf(m.situacao) === -1).map((m) => ({ id: 'm' + m.id, auto: true, tipo: 'aniversario', nome: m.nome, data: m.nascimento })).filter((m) => !c.items.some((x) => x.tipo === 'aniversario' && x.data === m.data));
const casados = {};
(st.membros || readStore('pastorall-membros', DEF_MEMB)).filter((m) => m.casamento && ['transferido', 'desligado'].indexOf(m.situacao) === -1).forEach((m) => { const k = m.casamento + '|' + [m.nome, m.conjuge || ''].map((x) => (x || '').split(' ')[0]).sort().join(' e '); if (!casados[k]) casados[k] = { id: 'c' + m.id, auto: true, tipo: 'casamento', nome: [m.nome, m.conjuge].filter(Boolean).map((x) => x.split(' ')[0]).join(' e ') + ' ' + (m.nome || '').split(' ').slice(-1)[0], data: m.casamento }; });
Object.keys(casados).forEach((k) => { if (!c.items.some((x) => x.tipo === 'casamento' && x.data === casados[k].data)) membAuto.push(casados[k]); });
const fil = c.items.concat(membAuto).filter((x) => x.data && (filter === 'todos' || x.tipo === filter));
const lim = addDays(TODAY, 30);
const prox = fil.map((x) => Object.assign({ occ: nextOcc(x.data) }, x)).filter((x) => x.occ <= lim).sort((a, b) => a.occ < b.occ ? -1 : 1).map((x) => {
const n = diff(TODAY, x.occ);
const anos = +x.occ.slice(0, 4) - +x.data.slice(0, 4);
const ANOS = { aniversario: anos + ' anos', casamento: anos + (anos === 1 ? ' ano' : ' anos') + ' de casados' };
return {
data: dow(x.occ) + ' ' + dm(x.occ),
quando: n === 0 ? 'Hoje' : n === 1 ? 'Amanhã' : 'em ' + n + ' dias',
quandoStyle: 'font-size: 12px; ' + (n <= 1 ? 'color: #D16F39; font-weight: 600' : 'color: #5E6A62'),
tipo: TL[x.tipo] || 'DATA', nome: x.nome || 'Sem nome',
anos: anos > 0 && x.data.slice(0, 4) !== '0000' ? (ANOS[x.tipo] || anos + (anos === 1 ? ' ano' : ' anos')) : '',
open: () => x.auto ? null : c.openEdit(x)
};
});
const MES3 = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
const m0 = +TODAY.slice(5, 7) - 1;
const meses = [];
for (let k = 0; k < 12; k++) {
const m = (m0 + k) % 12;
const itens = fil.filter((x) => +x.data.slice(5, 7) - 1 === m).sort((a, b) => a.data.slice(8) < b.data.slice(8) ? -1 : 1).map((x) => ({ dia: x.data.slice(8, 10), nome: x.nome || 'Sem nome', open: () => x.auto ? null : c.openEdit(x) }));
meses.push({ nome: MES3[m], itens, vazio: !itens.length });
}
return Object.assign(c, {
prox, semProx: !prox.length, proxCount: prox.length + (prox.length === 1 ? ' data' : ' datas'), meses
});
}
}

return Component;
} };
PAGES["Esbocos"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["sc-if",{"value":["$","semDoc"]},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Esboços"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Onde você prepara a mensagem"]]]],["button",{"type":"button","onClick":["$","novo"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo esboço"]]]],["sc-if",{"value":["$","temPreparar"]},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["h2",{"style":"margin: 0; padding: 16px 0 8px; font-size: 16px; font-weight: 700; color: #D16F39"},["Planejados, ainda sem esboço"]],["sc-for",{"list":["$","preparar"],"as":"r"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding: 12px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 70px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","r.data"]}]],["span",{"style":"flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","r.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","r.sub"]}]]]],["button",{"type":"button","onClick":["$","r.preparar"],"style":"height: 32px; padding: 0 14px; border: 0; border-radius: 8px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Preparar"]]]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["h2",{"style":"margin: 0; padding: 16px 0 8px; font-size: 16px; font-weight: 700; color: #2D4038"},["Em preparo e recentes"]],["sc-for",{"list":["$","recentes"],"as":"r"},[["button",{"type":"button","class":"ativ-row","onClick":["$","r.open"],"style":"display: flex; gap: 16px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid #F0F0F0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 70px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","r.data"]}]],["span",{"style":"flex: 1; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","r.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","r.sub"]}]]]],["span",{"style":"font-size: 12px; color: #D16F39; font-weight: 600"},[{"t":["$","r.sit"]}]]]]]],["sc-if",{"value":["$","semRecentes"]},[["p",{"style":"margin: 0; padding: 14px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nenhum esboço ainda. Abra um sermão em Meus Sermões ou na Agenda Homilética."]]]]]]]],["sc-if",{"value":["$","temDoc"]},[["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px"},[["button",{"type":"button","onClick":["$","voltar"],"style":"height: 32px; padding: 0; border: 0; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 4px"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 6l-6 6 6 6"},[]]]]," Esboços"]],["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["span",{"role":"status","style":"font-size: 12px; color: #9AA19D"},[{"t":["$","salvo"]}]],["sc-for",{"list":["$","sits"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]],["button",{"type":"button","aria-pressed":["$","bibliaPressed"],"onClick":["$","toggleBiblia"],"style":["$","bibliaStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"},[]],["path",{"d":"M4 19V5"},[]],["path",{"d":"M12 7v6M9 10h6"},[]]]]," Bíblia"]],["button",{"type":"button","onClick":["$","baixarPdf"],"style":"height: 36px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Baixar PDF"]],["button",{"type":"button","onClick":["$","abrirPulpito"],"style":"height: 36px; padding: 0 16px; border: 0; border-radius: 8px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Modo púlpito"]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 24px 28px; display: flex; flex-direction: column; gap: 14px"},[["input",{"type":"text","aria-label":"Título do sermão","value":["$","doc.titulo"],"onChange":["$","on.titulo"],"placeholder":"Título do sermão","style":"width: 100%; box-sizing: border-box; padding: 0; border: 0; outline: 0; font: inherit; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038; background: transparent"},[]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Texto bíblico",["input",{"type":"text","value":["$","doc.texto"],"onChange":["$","on.texto"],"placeholder":"Ex.: Lc 2.8-20","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","doc.iso"],"onChange":["$","on.iso"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Culto",["select",{"value":["$","doc.tipo"],"onChange":["$","on.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"manha"},["Domingo manhã"]],["option",{"value":"noite"},["Domingo noite"]],["option",{"value":"semana"},["Quarta"]],["option",{"value":"especial"},["Especial"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Local",["input",{"type":"text","list":"lista-locais","value":["$","doc.local"],"onChange":["$","on.local"],"onBlur":["$","guardarLocal"],"placeholder":"Ex.: Templo","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Série",["input",{"type":"text","value":["$","doc.serie"],"onChange":["$","on.serie"],"placeholder":"Opcional","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["sc-if",{"value":["$","temRumo"]},[["div",{"style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #F6F8F7; border-radius: 10px"},[["sc-if",{"value":["$","temDesc"]},[["p",{"style":"margin: 0; font-size: 14px; line-height: 1.5; color: #14231A"},[{"t":["$","rumoDesc"]}]]]],["sc-if",{"value":["$","temObjS"]},[["p",{"style":"margin: 0; font-size: 13px; line-height: 1.5; color: #5E6A62"},[{"t":["$","rumoObj"]}]]]]]]]],["datalist",{"id":"lista-locais"},[["sc-for",{"list":["$","locais"],"as":"l"},[["option",{"value":["$","l"]},[]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start"},[["div",{"style":"flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 12px"},[["div",{"role":"toolbar","aria-label":"Formatação","style":"position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 2px; padding: 6px 8px; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px"},[["button",{"type":"button","aria-label":"Desfazer","title":"Desfazer","onMouseDown":["$","cmd.undo"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M9 14L4 9l5-5"},[]],["path",{"d":"M4 9h11a5 5 0 0 1 0 10h-3"},[]]]]]],["button",{"type":"button","aria-label":"Refazer","title":"Refazer","onMouseDown":["$","cmd.redo"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 14l5-5-5-5"},[]],["path",{"d":"M20 9H9a5 5 0 0 0 0 10h3"},[]]]]]],["span",{"style":"width: 1px; height: 20px; background: #E5E5E5; margin: 0 4px"},[]],["button",{"type":"button","aria-label":"Texto normal","title":"Texto normal","onMouseDown":["$","cmd.p"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 13px"},["Normal"]]]],["button",{"type":"button","aria-label":"Título","title":"Título","onMouseDown":["$","cmd.h2"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 13px; font-weight: 700"},["Título"]]]],["button",{"type":"button","aria-label":"Subtítulo","title":"Subtítulo","onMouseDown":["$","cmd.h3"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 13px; font-weight: 600"},["Subtítulo"]]]],["button",{"type":"button","aria-label":"Citação","title":"Citação","onMouseDown":["$","cmd.quote"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 16px; font-weight: 700"},["“"]]]],["span",{"style":"width: 1px; height: 20px; background: #E5E5E5; margin: 0 4px"},[]],["button",{"type":"button","aria-label":"Negrito","title":"Negrito","onMouseDown":["$","cmd.bold"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["b",{},["B"]]]],["button",{"type":"button","aria-label":"Itálico","title":"Itálico","onMouseDown":["$","cmd.italic"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["i",{"style":"font-family: Georgia, serif"},["I"]]]],["button",{"type":"button","aria-label":"Sublinhado","title":"Sublinhado","onMouseDown":["$","cmd.underline"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["u",{},["U"]]]],["button",{"type":"button","aria-label":"Marca-texto","title":"Marca-texto","onMouseDown":["$","cmd.hilite"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"padding: 0 4px; background: #FBEEE6; border-radius: 3px"},["A"]]]],["span",{"style":"width: 1px; height: 20px; background: #E5E5E5; margin: 0 4px"},[]],["button",{"type":"button","aria-label":"Lista com marcadores","title":"Lista com marcadores","onMouseDown":["$","cmd.ul"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 13px"},["• Lista"]]]],["button",{"type":"button","aria-label":"Lista numerada","title":"Lista numerada","onMouseDown":["$","cmd.ol"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 13px"},["1. Lista"]]]],["span",{"style":"width: 1px; height: 20px; background: #E5E5E5; margin: 0 4px"},[]],["button",{"type":"button","aria-label":"Alinhar à esquerda","title":"Alinhar à esquerda","onMouseDown":["$","cmd.left"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M4 6h16M4 12h10M4 18h14"},[]]]]]],["button",{"type":"button","aria-label":"Centralizar","title":"Centralizar","onMouseDown":["$","cmd.center"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M4 6h16M7 12h10M5 18h14"},[]]]]]],["button",{"type":"button","aria-label":"Limpar formatação","title":"Limpar formatação","onMouseDown":["$","cmd.clear"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["span",{"style":"font-size: 12px; text-decoration: line-through"},["T"]]]],["span",{"style":"width: 1px; height: 20px; background: #E5E5E5; margin: 0 4px"},[]],["button",{"type":"button","onMouseDown":["$","cmd.estrutura"],"style":"height: 32px; min-width: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #D16F39; font-weight: 600"},["+ Estrutura sugerida"]]]],["div",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 4px; box-shadow: 0 1px 3px rgba(20, 35, 26, 0.06)"},[["div",{"class":"doc-ed","contentEditable":"true","role":"textbox","aria-multiline":"true","aria-label":"Texto do sermão","data-ph":"Comece a escrever sua mensagem…","ref":["$","setEd"],"onInput":["$","onEd"],"onKeyUp":["$","guardaSel"],"onMouseUp":["$","guardaSel"],"style":"max-width: 760px; min-height: 900px; margin: 0 auto; padding: 64px 56px; box-sizing: border-box; font-size: 16px; line-height: 1.7; color: #14231A; outline: none"},[]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","estat"]}]]]],["sc-if",{"value":["$","biblia"]},[["aside",{"aria-label":"Bíblia","style":"flex: 1 1 280px; position: sticky; top: 12px; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700; color: #2D4038"},["Bíblia"]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Passagem",["input",{"type":"text","value":["$","ref"],"onChange":["$","onRef"],"placeholder":"Ex.: Jo 3.16","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Versão",["select",{"value":["$","versao"],"onChange":["$","onVersao"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"acf"},["Almeida Corrigida Fiel"]],["option",{"value":"ara"},["Almeida Revista e Atualizada"]],["option",{"value":"nvi"},["Nova Versão Internacional"]],["option",{"value":"ntlh"},["Nova Tradução na Linguagem de Hoje"]]]]]],["sc-if",{"value":["$","refOk"]},[["a",{"href":["$","bibliaUrl"],"target":"_blank","rel":"noopener","style":"height: 40px; border-radius: 10px; background: #2D4038; color: #FFFFFF; font-size: 14px; font-weight: 600; text-decoration: none; display: flex; align-items: center; justify-content: center"},[{"t":["$$",["Ler ",["$","refLabel"]]]}]]]],["sc-if",{"value":["$","refBad"]},[["span",{"style":"font-size: 13px; color: #D16F39"},["Não reconheci essa passagem. Use o formato Jo 3.16."]]]],["button",{"type":"button","onMouseDown":["$","inserirRef"],"style":"height: 36px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Inserir referência no texto"]],["span",{"style":"font-size: 12px; color: #9AA19D"},["Abre a passagem na Bíblia Online, em outra aba."]]]]]]]],["div",{"style":"display: flex; justify-content: flex-end"},[["button",{"type":"button","onClick":["$","excluir"],"style":["$","excluirStyle"]},[{"t":["$","excluirLabel"]}]]]]]],["sc-if",{"value":["$","pulpito"]},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Modo púlpito","style":"position: fixed; inset: 0; z-index: 80; background: #FFFFFF; overflow-y: auto; font-family: Inter, system-ui, sans-serif"},[["div",{"style":"position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 24px; background: #FFFFFF; border-bottom: 1px solid #F0F0F0"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","quando"]}]],["div",{"style":"display: flex; gap: 8px"},[["button",{"type":"button","aria-label":"Diminuir letra","onClick":["$","menor"],"style":"width: 40px; height: 36px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer"},["A−"]],["button",{"type":"button","aria-label":"Aumentar letra","onClick":["$","maior"],"style":"width: 40px; height: 36px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 16px; cursor: pointer"},["A+"]],["button",{"type":"button","onClick":["$","fecharPulpito"],"style":"height: 36px; padding: 0 14px; border: 0; border-radius: 8px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Sair"]]]]]],["div",{"style":"max-width: 820px; margin: 0 auto; padding: 40px 24px 160px; display: flex; flex-direction: column; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["h1",{"style":["$$",["margin: 0; font-size: ",["$","fs.h"],"px; font-weight: 700; color: #2D4038; line-height: 1.2"]]},[{"t":["$","doc.titulo"]}]],["span",{"style":["$$",["font-size: ",["$","fs.s"],"px; color: #D16F39; font-weight: 600"]]},[{"t":["$","doc.texto"]}]]]],["div",{"class":"doc-ed pulp","ref":["$","setPulp"],"style":["$$",["font-size: ",["$","fs.t"],"px; line-height: 1.65; color: #14231A"]]},[]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
this.onAbrir = () => { let a = null; try { a = JSON.parse(window.PStore.getItem('pastorall-esboco-atual') || 'null'); } catch (e) { a = null; } this.setState({ atual: a, pulpito: false, confirmEx: false, ref: undefined }); };
window.addEventListener('pastorall-abrir-esboco', this.onAbrir);
}
componentWillUnmount() { if (this.onAbrir) window.removeEventListener('pastorall-abrir-esboco', this.onAbrir); }
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const IDX0 = LIMPO ? [] : [{"key":"2026-12-02|semana","iso":"2026-12-02","label":"Quarta","title":"Alegrai-vos sempre no Senhor","meta":"Fp 4.4-7 · Série: Filipenses","st":"pregado"},{"key":"2026-12-06|manha","iso":"2026-12-06","label":"Domingo manhã","title":"Preparai o caminho do Senhor","meta":"Is 40.1-11 · Série: Advento","st":"pregado"},{"key":"2026-12-06|noite","iso":"2026-12-06","label":"Domingo noite","title":"Fiel é o que prometeu","meta":"Hb 10.19-25","st":"pregado"},{"key":"2026-12-09|semana","iso":"2026-12-09","label":"Quarta","title":"O segredo do contentamento","meta":"Fp 4.10-13 · Série: Filipenses","st":"pregado"},{"key":"2026-12-13|manha","iso":"2026-12-13","label":"Domingo manhã","title":"Boas novas de grande alegria","meta":"Lc 2.8-20 · Série: Advento","st":"pronto"},{"key":"2026-12-16|semana","iso":"2026-12-16","label":"Quarta","title":"Meu Deus suprirá","meta":"Fp 4.14-23 · Série: Filipenses","st":"preparo"},{"key":"2026-12-20|manha","iso":"2026-12-20","label":"Domingo manhã","title":"O Verbo se fez carne","meta":"Jo 1.1-14 · Série: Advento","st":"preparo"},{"key":"2026-12-20|noite","iso":"2026-12-20","label":"Domingo noite","title":"Tema a confirmar","meta":"Pr. [NOME DO CONVIDADO]","st":"convidado"},{"key":"2026-12-24|especial","iso":"2026-12-24","label":"Especial · Cantata de Natal","title":"Um menino nos nasceu","meta":"Is 9.6","st":"preparo"},{"key":"2026-12-31|especial","iso":"2026-12-31","label":"Especial · Passagem de ano","title":"Até aqui nos ajudou o Senhor","meta":"1Sm 7.12","st":"tema"},{"key":"2027-01-03|manha","iso":"2027-01-03","label":"Domingo manhã","title":"Não me envergonho do evangelho","meta":"Rm 1.16-17 · Série: Romanos","st":"tema"},{"key":"2027-01-10|manha","iso":"2027-01-10","label":"Domingo manhã","title":"A ira de Deus revelada","meta":"Rm 1.18-32 · Série: Romanos","st":"tema"},{"key":"2027-01-13|semana","iso":"2027-01-13","label":"Quarta","title":"Provações que amadurecem","meta":"Tg 1.2-12 · Série: Tiago","st":"tema"},{"key":"2027-01-17|manha","iso":"2027-01-17","label":"Domingo manhã","title":"Não há justo, nem um sequer","meta":"Rm 3.9-20 · Série: Romanos","st":"tema"},{"key":"2027-01-20|semana","iso":"2027-01-20","label":"Quarta","title":"Praticantes da Palavra","meta":"Tg 1.19-27 · Série: Tiago","st":"tema"},{"key":"2027-01-24|manha","iso":"2027-01-24","label":"Domingo manhã","title":"Justificados pela fé","meta":"Rm 3.21-31 · Série: Romanos","st":"tema"},{"key":"2027-01-27|semana","iso":"2027-01-27","label":"Quarta","title":"Sem acepção de pessoas","meta":"Tg 2.1-13 · Série: Tiago","st":"tema"},{"key":"2027-01-31|manha","iso":"2027-01-31","label":"Domingo manhã","title":"O exemplo de Abraão","meta":"Rm 4 · Série: Romanos","st":"tema"},{"key":"2027-02-03|semana","iso":"2027-02-03","label":"Quarta","title":"Fé que se vê","meta":"Tg 2.14-26 · Série: Tiago","st":"tema"},{"key":"2027-02-07|manha","iso":"2027-02-07","label":"Domingo manhã","title":"Paz com Deus","meta":"Rm 5.1-11 · Série: Romanos","st":"tema"},{"key":"2027-02-10|semana","iso":"2027-02-10","label":"Quarta","title":"O poder da língua","meta":"Tg 3.1-12 · Série: Tiago","st":"tema"},{"key":"2027-02-14|manha","iso":"2027-02-14","label":"Domingo manhã","title":"Onde abundou o pecado","meta":"Rm 5.12-21 · Série: Romanos","st":"tema"},{"key":"2027-02-21|manha","iso":"2027-02-21","label":"Domingo manhã","title":"Mortos para o pecado","meta":"Rm 6.1-14 · Série: Romanos","st":"tema"},{"key":"2027-05-16|manha","iso":"2027-05-16","label":"Domingo manhã","title":"O Espírito prometido","meta":"At 2.1-21","st":""},{"key":"2027-10-31|manha","iso":"2027-10-31","label":"Domingo manhã","title":"Somente a graça","meta":"Ef 2.8-9 · Série: Reforma Protestante","st":""}];
const index = readStore('pastorall-sermoes-index', IDX0);
const docs = st.docs || readStore('pastorall-esbocos', {});
const splitMeta = (meta) => { const parts = (meta || '').split(' · '); return { texto: parts.filter((p) => p && p.indexOf('Série: ') !== 0).join(' · '), serie: (parts.find((p) => p.indexOf('Série: ') === 0) || '').slice(7) }; };
const abrir = (key, info) => { try { window.PStore.setItem('pastorall-esboco-atual', JSON.stringify(Object.assign({ key }, info || {}))); window.dispatchEvent(new Event('pastorall-abrir-esboco')); } catch (e) {} };
const SIT = { planejado: 'Planejado', preparo: 'Em preparo', pronto: 'Pronto', pregado: 'Pregado' };
const sitOf = (d, iso, s0) => d && d.status === 'pregado' ? 'pregado' : (iso && iso < TODAY) ? 'pregado' : d && d.status ? d.status : (s0 === 'pronto' || s0 === 'preparo') ? s0 : 'planejado';

const atual = st.atual !== undefined ? st.atual : readStore('pastorall-esboco-atual', null);
const save = (next) => { try { window.PStore.setItem('pastorall-esbocos', JSON.stringify(next)); } catch (e) {} };
const TIPO = { 'Domingo manhã': 'manha', 'Domingo noite': 'noite', 'Quarta': 'semana' };
const tipoOf = (label) => TIPO[label] || (label && label.indexOf('Especial') === 0 ? 'especial' : 'manha');
const esc = (t) => (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fromOld = (d) => {
if (d.html !== undefined) return d.html;
const parts = [];
const add = (h, t) => { if ((t || '').trim()) { parts.push('<h2>' + h + '</h2>'); t.split(/\n+/).forEach((l) => parts.push('<p>' + esc(l) + '</p>')); } };
add('Proposição', d.proposicao); add('Introdução', d.introducao);
(d.pontos || []).forEach((p, i) => { if ((p.titulo || '').trim() || (p.texto || '').trim()) { parts.push('<h3>' + (i + 1) + '. ' + esc(p.titulo || '') + '</h3>'); (p.texto || '').split(/\n+/).filter(Boolean).forEach((l) => parts.push('<p>' + esc(l) + '</p>')); } });
add('Ilustrações', d.ilustracoes); add('Aplicação', d.aplicacao); add('Conclusão', d.conclusao); add('Apelo e oração final', d.apelo);
return parts.join('');
};
let key = atual && atual.key;
let doc = key ? docs[key] : null;
if (key && !doc) {
const sm = splitMeta(atual.meta);
doc = { key, iso: atual.iso || '', tipo: tipoOf(atual.label), local: '', titulo: atual.title || '', texto: sm.texto, serie: sm.serie, status: 'preparo', html: '', updated: 0 };
}
if (doc) { doc = Object.assign({ tipo: tipoOf(doc.label), local: '' }, doc); doc.html = fromOld(doc); }
const serieDe = (iso, tipo, titulo) => { let ss = []; try { ss = JSON.parse(window.PStore.getItem('pastorall-series') || '[]') || []; } catch (e) { ss = []; } let ach = null; ss.forEach((u) => { if (u.base || ach) return; (u.sermoes || []).forEach((x) => { if (!ach && ((iso && x.iso === iso && (u.tipo || 'manha') === tipo) || (titulo && x.tema && x.tema.trim() === String(titulo).trim()))) ach = { desc: (x.desc || '').trim(), obj: (u.obj || '').trim(), nome: u.nome || '' }; }); }); return ach; };
const rumo = doc ? serieDe(doc.iso, doc.tipo, doc.titulo) : null;
const agendaSync = (oldKey, d) => {
const ag = readStore('pastorall-agenda', {}) || {};
const plans = Object.assign({}, ag.plans || {}), removed = Object.assign({}, ag.removed || {});
const isDateKey = (k) => /^\d{4}-\d{2}-\d{2}\|/.test(k);
if (oldKey && oldKey !== d.key && isDateKey(oldKey)) { delete plans[oldKey]; removed[oldKey] = true; }
if (isDateKey(d.key)) { plans[d.key] = { title: d.titulo || 'Sem título', text: [d.texto, d.serie ? 'Série ' + d.serie : ''].filter(Boolean).join(' · ') }; delete removed[d.key]; }
const extras = (ag.extras || []).slice();
if (isDateKey(d.key) && d.tipo === 'especial' && !extras.some((x) => x.iso === d.iso && x.tipo === 'especial')) extras.push({ iso: d.iso, tipo: 'especial', label: 'Especial' });
try { window.PStore.setItem('pastorall-agenda', JSON.stringify(Object.assign({}, ag, { plans, removed, extras }))); } catch (e) {}
};
const curDocs = () => (this.state && this.state.docs) || docs;
const curKey = () => { const a = (this.state && this.state.atual !== undefined) ? this.state.atual : atual; return a && a.key; };
const put = (patch) => {
const k0 = curKey();
const all = Object.assign({}, curDocs());
const base = Object.assign({}, all[k0] || doc);
const nd = Object.assign(base, patch, { updated: Date.now() });
let k1 = k0;
if (patch.iso !== undefined || patch.tipo !== undefined) { k1 = nd.iso ? nd.iso + '|' + (nd.tipo || 'manha') : (/^\d{4}-/.test(k0) ? 'doc-' + Date.now() : k0); }
nd.key = k1;
if (k1 !== k0) delete all[k0];
all[k1] = nd;
save(all);
const meta = patch.titulo !== undefined || patch.texto !== undefined || patch.serie !== undefined || k1 !== k0;
if (meta) agendaSync(k0, nd);
const ns = { docs: all };
if (k1 !== k0) { ns.atual = { key: k1 }; try { window.PStore.setItem('pastorall-esboco-atual', JSON.stringify({ key: k1 })); } catch (e) {} }
this.setState(ns);
};
const on = {};
['titulo', 'texto', 'serie', 'iso', 'tipo', 'local'].forEach((k) => { on[k] = (e) => put({ [k]: e.target.value }); });
const locais = st.locais || readStore('pastorall-locais', ['Templo', 'Salão social', 'Congregação Vila Nova']);
const html = doc ? doc.html : '';
const plain = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
const words = plain.split(/\s+/).filter(Boolean).length;
const minutos = Math.max(1, Math.round(words / 130));
const fsz = st.fs || 24;
const exec = (c, v) => (e) => {
if (e && e.preventDefault) e.preventDefault();
const ed = this.ed; if (!ed) return;
if (document.activeElement !== ed) { ed.focus(); if (this._range) { const s0 = window.getSelection(); s0.removeAllRanges(); s0.addRange(this._range); } }
try { document.execCommand(c, false, v); } catch (err) {}
this._saveEd();
};
this._saveEd = () => { if (this.ed) put({ html: this.ed.innerHTML }); };
const ESTR = '<h2>Proposição</h2><p><br></p><h2>Introdução</h2><p><br></p><h3>1. </h3><p><br></p><h3>2. </h3><p><br></p><h3>3. </h3><p><br></p><h2>Aplicação</h2><p><br></p><h2>Conclusão</h2><p><br></p><h2>Apelo e oração final</h2><p><br></p>';
const ref = st.ref !== undefined ? st.ref : (doc ? doc.texto : '');
const versao = st.versao || 'acf';
const BK = { gn: 'gn', genesis: 'gn', ex: 'ex', exodo: 'ex', lv: 'lv', levitico: 'lv', nm: 'nm', numeros: 'nm', dt: 'dt', deuteronomio: 'dt', js: 'js', josue: 'js', jz: 'jz', juizes: 'jz', rt: 'rt', rute: 'rt', '1sm': '1sm', '1samuel': '1sm', '2sm': '2sm', '2samuel': '2sm', '1rs': '1rs', '1reis': '1rs', '2rs': '2rs', '2reis': '2rs', '1cr': '1cr', '1cronicas': '1cr', '2cr': '2cr', '2cronicas': '2cr', ed: 'ed', esdras: 'ed', ne: 'ne', neemias: 'ne', et: 'et', ester: 'et', 'jó': 'jó', sl: 'sl', salmo: 'sl', salmos: 'sl', pv: 'pv', proverbios: 'pv', ec: 'ec', eclesiastes: 'ec', ct: 'ct', cantares: 'ct', is: 'is', isaias: 'is', jr: 'jr', jeremias: 'jr', lm: 'lm', lamentacoes: 'lm', ez: 'ez', ezequiel: 'ez', dn: 'dn', daniel: 'dn', os: 'os', oseias: 'os', jl: 'jl', joel: 'jl', am: 'am', amos: 'am', ob: 'ob', obadias: 'ob', jn: 'jn', jonas: 'jn', mq: 'mq', miqueias: 'mq', na: 'na', naum: 'na', hc: 'hc', habacuque: 'hc', sf: 'sf', sofonias: 'sf', ag: 'ag', ageu: 'ag', zc: 'zc', zacarias: 'zc', ml: 'ml', malaquias: 'ml', mt: 'mt', mateus: 'mt', mc: 'mc', marcos: 'mc', lc: 'lc', lucas: 'lc', jo: 'jo', joao: 'jo', at: 'atos', atos: 'atos', rm: 'rm', romanos: 'rm', '1co': '1co', '1corintios': '1co', '2co': '2co', '2corintios': '2co', gl: 'gl', galatas: 'gl', ef: 'ef', efesios: 'ef', fp: 'fp', filipenses: 'fp', cl: 'cl', colossenses: 'cl', '1ts': '1ts', '1tessalonicenses': '1ts', '2ts': '2ts', '2tessalonicenses': '2ts', '1tm': '1tm', '1timoteo': '1tm', '2tm': '2tm', '2timoteo': '2tm', tt: 'tt', tito: 'tt', fm: 'fm', filemom: 'fm', hb: 'hb', hebreus: 'hb', tg: 'tg', tiago: 'tg', '1pe': '1pe', '1pedro': '1pe', '2pe': '2pe', '2pedro': '2pe', '1jo': '1jo', '1joao': '1jo', '2jo': '2jo', '2joao': '2jo', '3jo': '3jo', '3joao': '3jo', jd: 'jd', judas: 'jd', ap: 'ap', apocalipse: 'ap' };
const parseRef = (r) => {
const m = /^\s*(\d)?\s*([A-Za-zÀ-ÿ]+)\.?\s+(\d+)(?:[.:,](\d+))?/.exec(r || '');
if (!m) return null;
const w = m[2].toLowerCase();
const k = (m[1] || '') + (w === 'jó' ? 'jó' : w.normalize('NFD').replace(/[̀-ͯ]/g, ''));
const b = BK[k]; if (!b) return null;
return { b, cap: m[3], v: m[4] || '' };
};
const pr = parseRef(ref);

const W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const BASE = (ch) => ch.normalize('NFD').charAt(0);
const cw = (ch, bold) => { let c = ch.charCodeAt(0); if (c > 126) c = BASE(ch).charCodeAt(0); const w = (c >= 32 && c <= 126) ? W[c - 32] : 556; return bold ? w * 1.06 : w; };
const WIN = { '“': 0x93, '”': 0x94, '‘': 0x91, '’': 0x92, '–': 0x96, '—': 0x97, '…': 0x85, '•': 0x95, ' ': 0x20 };
const enc = (t) => { let o = ''; for (const ch of t) { let c = WIN[ch] !== undefined ? WIN[ch] : ch.charCodeAt(0); if (c > 255) c = 63; if (c === 40 || c === 41 || c === 92) o += '\\' + String.fromCharCode(c); else if (c < 32 || c > 126) o += '\\' + c.toString(8).padStart(3, '0'); else o += String.fromCharCode(c); } return o; };
const makePdf = (d, htmlIn) => {
const box = document.createElement('div'); box.innerHTML = htmlIn || '';
const blocks = [];
const walk = (node, listType) => {
node.childNodes.forEach((n) => {
if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t) blocks.push({ k: 'p', t }); return; }
if (n.nodeType !== 1) return;
const tag = n.tagName.toLowerCase(); const t = n.textContent.replace(/\s+/g, ' ').trim();
if (tag === 'h1' || tag === 'h2') blocks.push({ k: 'h2', t });
else if (tag === 'h3' || tag === 'h4') blocks.push({ k: 'h3', t });
else if (tag === 'blockquote') blocks.push({ k: 'q', t });
else if (tag === 'ul' || tag === 'ol') { let i = 0; n.childNodes.forEach((li) => { if (li.nodeType === 1) { i++; blocks.push({ k: 'li', t: (tag === 'ol' ? i + '.' : '•') + ' ' + li.textContent.replace(/\s+/g, ' ').trim() }); } }); }
else if (tag === 'p' || tag === 'div') { if (n.querySelector('p,h2,h3,ul,ol,blockquote,div')) walk(n); else blocks.push({ k: 'p', t }); }
else if (tag === 'br') { } else if (t) blocks.push({ k: 'p', t });
});
};
walk(box);
const PW = 595, PH = 842, M = 64, MW = PW - 2 * M;
const ST = { title: { f: 'F2', s: 20, l: 26, b: true, c: '0.176 0.251 0.220' }, meta: { f: 'F1', s: 10, l: 15, c: '0.820 0.435 0.224' }, h2: { f: 'F2', s: 14.5, l: 20, b: true, c: '0.176 0.251 0.220', before: 14 }, h3: { f: 'F2', s: 12.5, l: 18, b: true, c: '0.176 0.251 0.220', before: 10 }, p: { f: 'F1', s: 11.5, l: 17, c: '0.08 0.14 0.10', after: 6 }, li: { f: 'F1', s: 11.5, l: 17, c: '0.08 0.14 0.10', ind: 14 }, q: { f: 'F3', s: 11.5, l: 17, c: '0.37 0.42 0.38', ind: 18, after: 6 } };
const wrap = (t, st0, maxw) => { const words = t.split(' '); const lines = []; let cur = ''; const wid = (x) => [...x].reduce((a, ch) => a + cw(ch, st0.b), 0) * st0.s / 1000; words.forEach((w) => { const tryL = cur ? cur + ' ' + w : w; if (wid(tryL) > maxw && cur) { lines.push(cur); cur = w; } else cur = tryL; }); if (cur) lines.push(cur); return lines; };
const pages = []; let ops = []; let y = PH - M;
const newPage = () => { if (ops.length) pages.push(ops); ops = []; y = PH - M; };
const put = (t, st0) => { const ind = st0.ind || 0; if (st0.before && y < PH - M) y -= st0.before; wrap(t, st0, MW - ind).forEach((ln) => { if (y - st0.l < M) newPage(); y -= st0.l; ops.push(st0.c + ' rg BT /' + st0.f + ' ' + st0.s + ' Tf ' + (M + ind) + ' ' + y.toFixed(1) + ' Td (' + enc(ln) + ') Tj ET'); }); if (st0.after) y -= st0.after; };
put(d.titulo || 'Sem título', ST.title);
const CLx = { manha: 'Domingo manhã', noite: 'Domingo noite', semana: 'Quarta', especial: 'Especial' };
const meta = [d.texto, d.iso ? dm(d.iso) + '/' + d.iso.slice(0, 4) : '', CLx[d.tipo] || '', d.local, d.serie ? 'Série: ' + d.serie : ''].filter(Boolean).join('  •  ');
if (meta) put(meta, ST.meta);
y -= 10; ops.push('0.85 0.85 0.85 RG 0.6 w ' + M + ' ' + y.toFixed(1) + ' m ' + (PW - M) + ' ' + y.toFixed(1) + ' l S'); y -= 8;
blocks.forEach((b) => put(b.t, ST[b.k] || ST.p));
pages.push(ops);
const objs = [];
const add = (s0) => { objs.push(s0); return objs.length; };
const fonts = ['Helvetica', 'Helvetica-Bold', 'Helvetica-Oblique'].map((n) => add('<< /Type /Font /Subtype /Type1 /BaseFont /' + n + ' /Encoding /WinAnsiEncoding >>'));
const pagesId = objs.length + 1; objs.push(null);
const kids = [];
pages.forEach((pg, i) => {
const content = pg.concat(['0.6 0.6 0.6 rg BT /F1 9 Tf ' + (PW / 2 - 10) + ' 36 Td (' + (i + 1) + ' / ' + pages.length + ') Tj ET']).join('\n');
const cid = add('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
kids.push(add('<< /Type /Page /Parent ' + pagesId + ' 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /Font << /F1 ' + fonts[0] + ' 0 R /F2 ' + fonts[1] + ' 0 R /F3 ' + fonts[2] + ' 0 R >> >> /Contents ' + cid + ' 0 R >>'));
});
objs[pagesId - 1] = '<< /Type /Pages /Kids [' + kids.map((k) => k + ' 0 R').join(' ') + '] /Count ' + kids.length + ' >>';
const cat = add('<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>');
let out = '%PDF-1.4\n'; const offs = [];
objs.forEach((o, i) => { offs.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
const xref = out.length;
out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + cat + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF';
const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
return bytes;
};
const recentes = Object.keys(docs).map((k) => docs[k]).sort((a, b) => (b.updated || 0) - (a.updated || 0)).slice(0, 12).map((d) => ({
data: d.iso ? dow(d.iso) + ' ' + dm(d.iso) : 'Sem data', titulo: d.titulo || 'Sem título',
sub: [d.texto, d.local, d.serie ? 'Série: ' + d.serie : ''].filter(Boolean).join(' · ') || '—',
sit: SIT[sitOf(d, d.iso)],
open: () => this.setState({ atual: { key: d.key } })
}));
const idxP = readStore('pastorall-sermoes-index', []);
const preparar = (Array.isArray(idxP) ? idxP : []).filter((r) => r && r.iso >= TODAY && r.title && !docs[r.key]).slice(0, 8).map((r) => ({
data: dow(r.iso) + ' ' + dm(r.iso), titulo: r.title, sub: [r.label, r.meta].filter(Boolean).join(' · '),
preparar: () => { const a = { key: r.key, iso: r.iso, label: r.label, title: r.title, meta: r.meta || '' }; try { window.PStore.setItem('pastorall-esboco-atual', JSON.stringify(a)); } catch (e) {} this.setState({ atual: a }); }
}));
const upd = doc && doc.updated ? new Date(doc.updated) : null;
const S3 = [['preparo', 'Em preparo'], ['pronto', 'Pronto'], ['pregado', 'Pregado']];
const CL = { manha: 'Domingo manhã', noite: 'Domingo noite', semana: 'Quarta', especial: 'Especial' };
const bib = !!st.biblia;
return {
semDoc: !doc, temDoc: !!doc, recentes, semRecentes: !recentes.length, preparar, temPreparar: !!preparar.length,
novo: () => this.setState({ atual: { key: 'doc-' + Date.now(), novo: true } }),
voltar: () => { try { window.PStore.removeItem('pastorall-esboco-atual'); } catch (e) {} this.setState({ atual: null, pulpito: false }); },
doc: doc || {}, on, locais,
guardarLocal: (e) => { const v = (e.target.value || '').trim(); if (v && locais.indexOf(v) === -1) { const nl = locais.concat([v]); try { window.PStore.setItem('pastorall-locais', JSON.stringify(nl)); } catch (err) {} this.setState({ locais: nl }); } },
setEd: (el) => { this.ed = el; if (el && el.getAttribute('data-k') !== key) { el.innerHTML = html; el.setAttribute('data-k', key); } },
onEd: () => this._saveEd(),
guardaSel: () => { const s0 = window.getSelection(); if (s0 && s0.rangeCount && this.ed && this.ed.contains(s0.anchorNode)) this._range = s0.getRangeAt(0).cloneRange(); },
cmd: {
undo: exec('undo'), redo: exec('redo'), bold: exec('bold'), italic: exec('italic'), underline: exec('underline'),
p: exec('formatBlock', 'P'), h2: exec('formatBlock', 'H2'), h3: exec('formatBlock', 'H3'), quote: exec('formatBlock', 'BLOCKQUOTE'),
hilite: exec('hiliteColor', '#FBEEE6'), ul: exec('insertUnorderedList'), ol: exec('insertOrderedList'),
left: exec('justifyLeft'), center: exec('justifyCenter'), clear: exec('removeFormat'),
estrutura: exec('insertHTML', ESTR)
},
quando: doc ? (doc.iso ? DOWL[parse(doc.iso).getDay()] + ', ' + dm(doc.iso) + '/' + doc.iso.slice(0, 4) + ' · ' + (CL[doc.tipo] || '') : 'Sem data') + (doc.local ? ' · ' + doc.local : '') : '',
temRumo: !!(rumo && (rumo.desc || rumo.obj)), temDesc: !!(rumo && rumo.desc), temObjS: !!(rumo && rumo.obj), rumoDesc: rumo ? rumo.desc : '', rumoObj: rumo && rumo.obj ? 'Objetivo da série: ' + rumo.obj : '',
salvo: upd ? 'Salvo às ' + pad(upd.getHours()) + 'h' + pad(upd.getMinutes()) : 'Salva automaticamente',
sits: S3.map(([k, label]) => ({ label, pressed: String(doc && doc.status === k), style: tabStyle(!!doc && doc.status === k), pick: () => put({ status: k }) })),
estat: words + (words === 1 ? ' palavra' : ' palavras') + ' · cerca de ' + minutos + ' min de pregação',
biblia: bib, bibliaPressed: String(bib), toggleBiblia: () => this.setState({ biblia: !bib }),
bibliaStyle: 'height: 36px; padding: 0 12px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px; ' + (bib ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #2D4038'),
ref, onRef: (e) => this.setState({ ref: e.target.value }), versao, onVersao: (e) => this.setState({ versao: e.target.value }),
refOk: !!pr, refBad: !!ref && !pr, refLabel: ref || '',
bibliaUrl: pr ? 'https://www.bibliaonline.com.br/' + versao + '/' + pr.b + '/' + pr.cap + (pr.v ? '/' + pr.v : '') : 'https://www.bibliaonline.com.br/',
inserirRef: exec('insertHTML', '<b>' + esc(ref) + '</b>&nbsp;'),
excluirLabel: st.confirmEx ? 'Confirmar exclusão do esboço' : 'Excluir esboço',
excluirStyle: 'height: 32px; padding: 0 12px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (st.confirmEx ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
excluir: () => { if (!st.confirmEx) { this.setState({ confirmEx: true }); return; } const next = Object.assign({}, curDocs()); delete next[key]; save(next); try { window.PStore.removeItem('pastorall-esboco-atual'); } catch (e) {} this.setState({ docs: next, atual: null, confirmEx: false }); },
baixarPdf: () => {
if (!doc) return;
const curH = this.ed ? this.ed.innerHTML : html;
const bytes = makePdf(doc, curH);
const blob = new Blob([bytes], { type: 'application/pdf' });
const url = URL.createObjectURL(blob);
const nome = ((doc.iso ? doc.iso + ' ' : '') + (doc.titulo || 'Sermão')).replace(/[^\w\sÀ-ÿ-]/g, '').trim().slice(0, 80) + '.pdf';
const link = document.createElement('a'); link.href = url; link.download = nome; link.rel = 'noopener';
document.body.appendChild(link); link.click(); link.remove();
setTimeout(() => URL.revokeObjectURL(url), 4000);
},
pulpito: !!st.pulpito, abrirPulpito: () => this.setState({ pulpito: true }), fecharPulpito: () => this.setState({ pulpito: false }),
setPulp: (el) => { if (el) el.innerHTML = html || '<p>Nada escrito ainda.</p>'; },
fs: { h: Math.round(fsz * 1.5), s: Math.round(fsz * 0.75), t: fsz },
menor: () => this.setState({ fs: Math.max(16, fsz - 2) }), maior: () => this.setState({ fs: Math.min(44, fsz + 2) })
};
}
}

return Component;
} };
PAGES["IdeiasSermoes"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Ideias de Sermões"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Guarde a ideia agora e planeje quando chegar a hora"]]]],["button",{"type":"button","onClick":["$","nova"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova ideia"]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 14px 10px; overflow-x: auto"},[["sc-if",{"value":["$","temIdeias"]},[["table",{"style":"width: 100%; border-collapse: collapse; min-width: 560px"},[["thead",{},[["tr",{},[["th",{"style":"padding: 12px 10px; font-size: 12px; font-weight: 600; color: #5E6A62; text-align: left; border-bottom: 1px solid #E5E5E5; white-space: nowrap"},["Ideia"]],["th",{"style":"padding: 12px 10px; font-size: 12px; font-weight: 600; color: #5E6A62; text-align: left; border-bottom: 1px solid #E5E5E5; white-space: nowrap"},["Texto"]],["th",{"style":"padding: 12px 10px; font-size: 12px; font-weight: 600; color: #5E6A62; text-align: left; border-bottom: 1px solid #E5E5E5; white-space: nowrap"},["Anotação"]],["th",{"style":"padding: 12px 10px; font-size: 12px; font-weight: 600; color: #5E6A62; text-align: left; border-bottom: 1px solid #E5E5E5; white-space: nowrap"},["Registrada"]],["th",{"style":"padding: 12px 10px; font-size: 12px; font-weight: 600; color: #5E6A62; text-align: left; border-bottom: 1px solid #E5E5E5; white-space: nowrap"},[["span",{"style":"position: absolute; width: 1px; height: 1px; overflow: hidden"},["Ações"]]]]]]]],["tbody",{},[["sc-for",{"list":["$","ideias"],"as":"i"},[["tr",{},[["td",{"style":"padding: 12px 10px; font-size: 14px; border-top: 1px solid #F0F0F0; vertical-align: middle"},[["button",{"type":"button","class":"sermon-link","onClick":["$","i.editar"],"style":"padding: 0; border: 0; background: transparent; font: inherit; font-weight: 600; color: #14231A; text-align: left; cursor: pointer"},[{"t":["$","i.titulo"]}]]]],["td",{"style":"padding: 12px 10px; font-size: 14px; border-top: 1px solid #F0F0F0; vertical-align: middle; color: #5E6A62; white-space: nowrap"},[{"t":["$","i.texto"]}]],["td",{"style":"padding: 12px 10px; font-size: 14px; border-top: 1px solid #F0F0F0; vertical-align: middle; color: #5E6A62"},[{"t":["$","i.why"]}]],["td",{"style":"padding: 12px 10px; font-size: 14px; border-top: 1px solid #F0F0F0; vertical-align: middle; color: #9AA19D; white-space: nowrap"},[{"t":["$","i.quando"]}]],["td",{"style":"padding: 12px 10px; font-size: 14px; border-top: 1px solid #F0F0F0; vertical-align: middle; white-space: nowrap; text-align: right"},[["span",{"style":"display: inline-flex; align-items: center; gap: 6px"},[["button",{"type":"button","onClick":["$","i.planejar"],"style":"height: 30px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Planejar"]],["button",{"type":"button","aria-label":["$","i.delLabel"],"title":["$","i.delLabel"],"onClick":["$","i.del"],"style":["$","i.delStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]]]],["sc-if",{"value":["$","i.confirmando"]},[["span",{"style":"font-size: 12px; font-weight: 600"},["Excluir?"]]]]]]]]]]]]]]]]]]]],["sc-if",{"value":["$","semIdeias"]},[["p",{"style":"margin: 0; padding: 18px 10px; font-size: 14px; color: #5E6A62"},["Nenhuma ideia guardada. Toque em \"Nova ideia\" quando um tema surgir na leitura, numa conversa ou na oração."]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"id-form","onSubmit":["$","salvar"],"style":"width: 100%; max-width: 460px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"id-form","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fechar"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Ideia ou título",["input",{"type":"text","value":["$","nf.title"],"onChange":["$","onNf.title"],"placeholder":"Ex.: O Senhor é o meu pastor","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Texto bíblico",["input",{"type":"text","value":["$","nf.text"],"onChange":["$","onNf.text"],"placeholder":"Ex.: Sl 23","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Anotação",["textarea",{"value":["$","nf.why"],"onChange":["$","onNf.why"],"rows":"3","placeholder":"De onde veio, para quando combina","style":"min-height: 80px; padding: 10px 12px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%; resize: vertical"},[]]]],["div",{"style":"display: flex; justify-content: flex-end; gap: 10px"},[["button",{"type":"button","onClick":["$","fechar"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() { this.onAg = () => this.setState({ ag: null }); window.addEventListener('focus', this.onAg); }
componentWillUnmount() { window.removeEventListener('focus', this.onAg); }
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const agLer = () => { const a = readStore('pastorall-agenda', null); return (a && typeof a === 'object') ? a : { plans: {}, removed: {}, extras: [], ideias: [] }; };
const ag = st.ag || agLer();
const lista = Array.isArray(ag.ideias) ? ag.ideias : [];
const gravar = (ideias) => { const a = Object.assign({}, agLer(), { ideias }); try { window.PStore.setItem('pastorall-agenda', JSON.stringify(a)); } catch (e) {} this.setState({ ag: a }); };
const nf = st.nf || { title: '', text: '', why: '' };
const setNf = (p) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, p) });
const ir = (pg) => { try { window.PStore.setItem('pastorall-ir', pg); window.dispatchEvent(new Event('pastorall-ir')); } catch (e) {} };
const ideias = lista.map((i, k) => ({
titulo: i.title || 'Sem título', texto: i.text || '—', why: i.why || '', quando: i.criada ? dm(i.criada) + '/' + i.criada.slice(2, 4) : '—',
editar: () => this.setState({ formOpen: true, editIdx: k, nf: { title: i.title || '', text: i.text || '', why: i.why || '' } }),
planejar: () => { try { window.PStore.setItem('pastorall-planejar-ideia', String(k)); } catch (e) {} ir('Agenda Homilética'); },
confirmando: st.delAsk === k, delLabel: st.delAsk === k ? 'Confirmar exclusão' : 'Excluir ideia',
delStyle: 'height: 30px; min-width: 30px; padding: 0 6px; border: 0; border-radius: 8px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer; font: inherit; ' + (st.delAsk === k ? 'background: #D16F39; color: #FFFFFF' : 'background: transparent; color: #9AA19D'),
del: () => { if ((this.state || {}).delAsk !== k) { this.setState({ delAsk: k }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ delAsk: null }), 4000); return; } this.setState({ delAsk: null }); gravar(lista.filter((_, q) => q !== k)); }
}));
return {
ideias, temIdeias: !!ideias.length, semIdeias: !ideias.length,
nova: () => this.setState({ formOpen: true, editIdx: null, nf: { title: '', text: '', why: '' } }),
formOpen: !!st.formOpen, formTitle: st.editIdx !== null && st.editIdx !== undefined ? 'Editar ideia' : 'Nova ideia',
nf, onNf: { title: (e) => setNf({ title: e.target.value }), text: (e) => setNf({ text: e.target.value }), why: (e) => setNf({ why: e.target.value }) },
fechar: () => this.setState({ formOpen: false }),
salvar: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {}; const v = cur.nf || nf;
if (!(v.title || v.text || v.why)) { this.setState({ formOpen: false }); return; }
const li = lista.slice();
if (cur.editIdx !== null && cur.editIdx !== undefined) li[cur.editIdx] = Object.assign({}, li[cur.editIdx], v);
else li.unshift(Object.assign({ criada: TODAY }, v));
gravar(li); this.setState({ formOpen: false });
}
};
}
}

return Component;
} };
PAGES["Integracao"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Integração"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Novos membros e pessoas em processo de integração"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova pessoa"]]]],["div",{"role":"group","aria-label":"Etapas","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","tabs"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]]]],["sc-if",{"value":["$","temAviso"]},[["div",{"role":"status","style":"padding: 12px 16px; border: 1px solid #2D4038; border-radius: 12px; font-size: 13px; color: #2D4038"},[{"t":["$","aviso"]}]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-for",{"list":["$","lista"],"as":"p"},[["div",{"style":["$$",["display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; padding: 14px 0; border-top: ",["$","p.border"]]]},[["button",{"type":"button","class":"ativ-row","onClick":["$","p.open"],"style":"flex: 1 1 240px; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","p.nome"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","p.sub"]}]]]],["label",{"style":"display: flex; align-items: center; gap: 6px; font-size: 12px; color: #5E6A62"},["Mover para",["select",{"aria-label":"Mover para","value":["$","p.etapa"],"onChange":["$","p.move"],"style":"height: 32px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 12px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[["sc-for",{"list":["$","etapaOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","p.naClasse"]},[["span",{"style":"display: flex; align-items: center; gap: 8px"},[["span",{"style":"width: 80px; height: 4px; border-radius: 999px; background: #EEEEEE"},[["span",{"style":["$$",["display: block; width: ",["$","p.pct"],"%; height: 4px; border-radius: 999px; background: #D16F39"]]},[]]]],["button",{"type":"button","onClick":["$","p.maisAula"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["+1 aula"]]]]]],["sc-if",{"value":["$","p.podeReceber"]},[["button",{"type":"button","onClick":["$","p.receber"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Receber como membro"]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; padding: 20px 0; font-size: 14px; color: #5E6A62"},["Ninguém nesta etapa."]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome",["input",{"type":"text","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Telefone",["input",{"type":"text","value":["$","nf.telefone"],"onChange":["$","onNf.telefone"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Etapa",["select",{"value":["$","nf.etapa"],"onChange":["$","onNf.etapa"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"visitante"},["Visitantes"]],["option",{"value":"frequentador"},["Frequentadores"]],["option",{"value":"classe"},["Classe Membresia"]],["option",{"value":"batismo"},["Batismo"]],["option",{"value":"transferencia"},["Transferência"]],["option",{"value":"aclamacao"},["Aclamação"]],["option",{"value":"reintegracao"},["Reintegração"]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Desde",["input",{"type":"date","value":["$","nf.desde"],"onChange":["$","onNf.desde"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Responsável",["input",{"type":"text","value":["$","nf.resp"],"onChange":["$","onNf.resp"],"placeholder":"Quem acompanha","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Como chegou",["input",{"type":"text","value":["$","nf.origem"],"onChange":["$","onNf.origem"],"placeholder":"Ex.: Convite de amigo, Cantata","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Igreja de origem",["input",{"type":"text","value":["$","nf.igreja"],"onChange":["$","onNf.igreja"],"placeholder":"Para transferência","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Aulas concluídas (Classe Membresia)",["input",{"type":"text","value":["$","nf.aulas"],"onChange":["$","onNf.aulas"],"placeholder":"Ex.: 3","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Total de aulas",["input",{"type":"text","value":["$","nf.totalAulas"],"onChange":["$","onNf.totalAulas"],"placeholder":"6","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Batismo previsto",["input",{"type":"date","value":["$","nf.dataBatismo"],"onChange":["$","onNf.dataBatismo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Horário do batismo",["input",{"type":"time","value":["$","nf.horaBatismo"],"onChange":["$","onNf.horaBatismo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},["A data do batismo entra em Atividades da Igreja."]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Anotações",["textarea",{"value":["$","nf.notas"],"onChange":["$","onNf.notas"],"placeholder":"","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-integracao') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-integracao-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-integracao') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }

}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-integracao-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-integracao', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-integracao')) window.PStore.setItem('pastorall-integracao', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-integracao') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_INT;
const EMPTY = () => ({ nome: '', telefone: '', etapa: st.tab || 'visitante', desde: TODAY, resp: '', origem: '', igreja: '', notas: '', aulas: '', totalAulas: '6', dataBatismo: '', horaBatismo: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'pessoa', [], null);
c.formTitle = st.editId ? 'Editar pessoa' : 'Nova pessoa';
const GE = GLOBAL_EV('pastorall-integracao', c.items);
if (c.nf.dataBatismo) applyCheck(c, GE.check(c.nf.dataBatismo, c.nf.horaBatismo, 120, 'bat-' + st.editId));
const syncBatismo = (p) => {
const at = readStore('pastorall-atividades', DEF_ATIV).filter((x) => x.id !== 'bat-' + p.id);
const next = p.dataBatismo ? at.concat([{ id: 'bat-' + p.id, titulo: 'Batismo · ' + (p.nome || ''), tipo: 'culto', data: p.dataBatismo, hora: p.horaBatismo || '', local: 'Templo', resp: 'Pastor', sermao: false }]) : at;
writeStore('pastorall-atividades', next, 'pastorall-atividades-salva');
};
const sv0 = c.saveForm;
c.saveForm = (e) => { const cur = this.state || {}; const v = Object.assign({}, cur.nf || c.nf); const id = cur.editId; sv0(e); const saved = id ? Object.assign({}, v, { id }) : (this.state.items || []).slice(-1)[0]; if (saved && (saved.dataBatismo || id)) syncBatismo(saved); };
const ET = [['visitante', 'Visitantes'], ['frequentador', 'Frequentadores'], ['classe', 'Classe Membresia'], ['batismo', 'Batismo'], ['transferencia', 'Transferência'], ['aclamacao', 'Aclamação'], ['reintegracao', 'Reintegração']];
const ENTRADA = { batismo: 'entrada-batismo', transferencia: 'entrada-transferencia', aclamacao: 'entrada-aclamacao', reintegracao: 'entrada-reintegracao' };
const tab = st.tab || 'visitante';
const receber = (p) => {
const mem = readStore('pastorall-membros', DEF_MEMB);
const nm = (p.nome || '').toLowerCase();
const existe = mem.find((m) => (m.nome || '').toLowerCase() === nm);
const novos = existe ? mem.map((m) => m === existe ? Object.assign({}, m, { situacao: 'ativo', admissao: TODAY, batismo: p.etapa === 'batismo' ? TODAY : m.batismo }) : m) : mem.concat([{ id: Date.now(), nome: p.nome, nascimento: '', telefone: p.telefone || '', email: '', endereco: '', estadoCivil: '', batismo: p.etapa === 'batismo' ? TODAY : '', admissao: TODAY, situacao: 'ativo', obs: 'Recebido pela Integração' }]);
writeStore('pastorall-membros', novos, 'pastorall-membros-salva');
const mv = { id: Date.now() + 1, nome: p.nome, tipo: ENTRADA[p.etapa], data: TODAY, igreja: p.igreja || '', assembleia: TODAY, ata: '', obs: 'Registrado pela Integração' };
writeStore('pastorall-movimentos-pendentes', readStore('pastorall-movimentos-pendentes', []).concat([mv]));
this.setState({ items: c.items.filter((x) => x.id !== p.id), aviso: (p.nome || 'A pessoa') + ' foi recebido(a) como membro: está no Cadastro de Membros e em Transferências e Desligamentos.' });
};
const lista = c.items.filter((p) => (p.etapa || 'visitante') === tab).sort((a, b) => (a.desde || '') < (b.desde || '') ? -1 : 1).map((p, k) => {
const dias = p.desde ? Math.round((parse(TODAY) - parse(p.desde)) / 86400000) : null;
return {
nome: p.nome || 'Sem nome', etapa: p.etapa || 'visitante',
sub: [p.etapa === 'classe' ? 'Aula ' + (p.aulas || 0) + ' de ' + (p.totalAulas || 6) : '', p.dataBatismo ? 'Batismo ' + dm(p.dataBatismo) + (p.horaBatismo ? ' às ' + p.horaBatismo.replace(':', 'h').replace('h00', 'h') : '') : '', p.resp, p.origem, p.igreja, p.notas, dias === null ? '' : dias === 0 ? 'desde hoje' : 'há ' + dias + (dias === 1 ? ' dia' : ' dias')].filter(Boolean).join(' · '),
border: k ? '1px solid #F0F0F0' : '0',
move: (e) => this.setState({ items: c.items.map((x) => x.id === p.id ? Object.assign({}, x, { etapa: e.target.value, desde: TODAY }) : x) }),
podeReceber: !!ENTRADA[p.etapa], receber: () => receber(p),
naClasse: p.etapa === 'classe', pct: Math.min(100, Math.round((+p.aulas || 0) / (+p.totalAulas || 6) * 100)),
maisAula: () => this.setState({ items: c.items.map((x) => x.id === p.id ? Object.assign({}, x, { aulas: String(Math.min((+x.aulas || 0) + 1, +x.totalAulas || 6)) }) : x) }),
open: () => c.openEdit(p)
};
});
const n = (k) => c.items.filter((p) => (p.etapa || 'visitante') === k).length;
return Object.assign(c, {
tabs: ET.map(([k, label]) => ({ label: label + ' (' + n(k) + ')', pressed: String(k === tab), style: tabStyle(k === tab), pick: () => this.setState({ tab: k, aviso: '' }) })),
etapaOpts: ET.map(([k, label]) => ({ k, label })),
lista, vazio: !lista.length, temAviso: !!st.aviso, aviso: st.aviso || ''
});
}
}

return Component;
} };
PAGES["Liturgia"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Ordem de Culto"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["O agente monta a liturgia pelo tema da mensagem. Você ajusta."]]]],["sc-if",{"value":["$","naoOrdem"]},[["div",{"style":"display: flex; align-items: center; gap: 10px"},[["button",{"type":"button","onClick":["$","voltar"],"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 13px; cursor: pointer"},["‹ Voltar à ordem"]],["span",{"style":"font-size: 18px; font-weight: 700; color: #2D4038"},[{"t":["$","subTitulo"]}]]]]]],["sc-if",{"value":["$","tabOrdem"]},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px"},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["button",{"type":"button","aria-label":"Culto anterior","onClick":["$","cultoAnt"],"disabled":["$","semAnt"],"style":"width: 36px; height: 36px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center"},["‹"]],["span",{"style":"flex: 1; min-width: 0; font-size: 14px; font-weight: 600; color: #D16F39"},[{"t":["$","msg.cabeca"]}]],["button",{"type":"button","aria-label":"Próximo culto","onClick":["$","cultoProx"],"disabled":["$","semProx"],"style":"width: 36px; height: 36px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center"},["›"]]]],["span",{"style":"font-size: 22px; font-weight: 700; color: #2D4038"},[{"t":["$","msg.titulo"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","msg.sub"]}]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px; padding-top: 6px"},[["input",{"type":"text","aria-label":"Objetivo do culto","value":["$","objetivo"],"onChange":["$","onObjetivo"],"placeholder":"Objetivo do culto (opcional). Ex.: orar pelos enfermos","style":"flex: 1 1 260px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","gerarOrdem"],"style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Gerar ordem"]]]]]],["sc-if",{"value":["$","temAviso"]},[["div",{"role":"status","style":"padding: 12px 16px; border: 1px solid #2D4038; border-radius: 12px; font-size: 13px; color: #2D4038"},[{"t":["$","aviso"]}]]]],["sc-if",{"value":["$","temSugs"]},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Sugestões:"]],["sc-for",{"list":["$","sugs"],"as":"g"},[["button",{"type":"button","onClick":["$","g.pick"],"style":"height: 34px; padding: 0 12px; border: 1px solid #F3D9CB; border-radius: 999px; background: #FBEEE6; color: #A4521F; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},[{"t":["$","g.label"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start"},[["section",{"ondragover":["$","overFim"],"ondrop":["$","dropFim"],"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 14px; flex: 1 1 480px; min-width: 0"},[["sc-for",{"list":["$","itens"],"as":"i"},[["div",{"draggable":"true","ondragstart":["$","i.drag"],"ondragover":["$","i.over"],"ondrop":["$","i.drop"],"ondragend":["$","dragFim"],"style":["$","i.wrap"]},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"cursor: grab; flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 12px;  padding: 13px 0; border: 0;  background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 22px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.n"]}]],["span",{"style":"flex: 1 1 240px; min-width: 0"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","i.nome"]}]],["sc-if",{"value":["$","i.temDet"]},[["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$$",[" · ",["$","i.det"]]]}]]]]]],["span",{"style":"font-size: 13px; color: #D16F39; white-space: nowrap"},[{"t":["$","i.resp"]}]],["sc-if",{"value":["$","i.temAlerta"]},[["span",{"style":"flex-basis: 100%; padding-left: 34px; font-size: 12px; font-weight: 600; color: #D16F39"},[{"t":["$","i.alerta"]}]]]]]],["button",{"type":"button","aria-label":["$","i.delLabel"],"title":["$","i.delLabel"],"onClick":["$","i.del"],"style":["$","i.delStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]]]],["sc-if",{"value":["$","i.confirmando"]},[["span",{"style":"font-size: 12px; font-weight: 600"},["Excluir?"]]]]]]]]]],["sc-if",{"value":["$","semItens"]},[["p",{"style":"margin: 0; padding: 16px 0; font-size: 14px; color: #5E6A62"},["Toque em \"Gerar ordem\" e o agente monta a liturgia."]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding-top: 10px; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","onClick":["$","abrirPicker"],"style":"height: 34px; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["+ Adicionar elemento"]],["span",{"style":["$$",["font-size: 13px; color: ",["$","totalCor"]]]},[{"t":["$","totalTxt"]}]]]]]],["aside",{"class":"pa-elcol","aria-label":"Elementos para arrastar","style":"flex: 0 0 270px; box-sizing: border-box; position: sticky; top: 84px; max-height: calc(100vh - 110px); overflow-y: auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 18px 16px; display: grid; gap: 12px; align-content: start"},[["div",{"style":"display: grid; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 700; color: #2D4038"},["Elementos"]],["span",{"style":"font-size: 12px; color: #5E6A62"},["Arraste para a ordem ou toque para incluir no fim"]]]],["input",{"type":"search","aria-label":"Buscar elemento","value":["$","cq"],"onChange":["$","onCq"],"placeholder":"Buscar","style":"height: 34px; padding: 0 8px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]],["sc-for",{"list":["$","colGrupos"],"as":"g"},[["div",{"style":"display: grid; gap: 6px"},[["span",{"style":"font-size: 11px; font-weight: 700; letter-spacing: 0.04em; color: #D16F39"},[{"t":["$","g.label"]}]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 5px"},[["sc-for",{"list":["$","g.itens"],"as":"o"},[["button",{"type":"button","draggable":"true","ondragstart":["$","o.drag"],"ondragend":["$","dragFim"],"onClick":["$","o.add"],"title":"Arraste para a ordem","style":"height: 30px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 999px; background: #FFFFFF; color: #14231A; font: inherit; font-size: 12px; cursor: grab"},[{"t":["$","o.label"]}]]]]]]]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px"},[["div",{"style":"display: flex; gap: 8px; position: relative"},[["button",{"type":"button","onClick":["$","togglePronta"],"style":["$","prontaStyle"]},[{"t":["$","prontaLabel"]}]],["button",{"type":"button","onClick":["$","toggleShare"],"aria-expanded":["$","shareOpen"],"style":"height: 44px; padding: 0 18px; border: 1px solid #D16F39; border-radius: 12px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer"},["Compartilhar ▾"]],["sc-if",{"value":["$","shareOpen"]},[["div",{"role":"menu","style":"position: absolute; left: 0; bottom: 52px; z-index: 20; width: 260px; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 14px; box-shadow: 0 12px 32px rgba(20, 35, 26, 0.14); overflow: hidden"},[["button",{"type":"button","role":"menuitem","onClick":["$","shPapel"],"style":"display: block; width: 100%; padding: 12px 16px; border: 0; background: transparent; font: inherit; font-size: 14px; color: #14231A; text-align: left; cursor: pointer"},["PDF para imprimir"]],["button",{"type":"button","role":"menuitem","onClick":["$","shCel"],"style":"display: block; width: 100%; padding: 12px 16px; border: 0; background: transparent; font: inherit; font-size: 14px; color: #14231A; text-align: left; cursor: pointer"},["PDF para celular"]],["button",{"type":"button","role":"menuitem","onClick":["$","shCopiar"],"style":"display: block; width: 100%; padding: 12px 16px; border: 0; background: transparent; font: inherit; font-size: 14px; color: #14231A; text-align: left; cursor: pointer"},["Copiar texto"]],["button",{"type":"button","role":"menuitem","onClick":["$","shEquipe"],"style":"display: block; width: 100%; padding: 12px 16px; border: 0; background: transparent; font: inherit; font-size: 14px; color: #14231A; text-align: left; cursor: pointer"},["Avisar a equipe"]],["sc-if",{"value":["$","salvarMdOpen"]},[["div",{"style":"display: flex; gap: 6px; padding: 8px 12px; border-top: 1px solid #F0F0F0"},[["input",{"type":"text","aria-label":"Nome do modelo","value":["$","nomeMd"],"onChange":["$","onNomeMd"],"placeholder":"Nome do modelo","style":"height: 34px; padding: 0 8px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; background: #FFFFFF; box-sizing: border-box; flex: 1; min-width: 0"},[]],["button",{"type":"button","onClick":["$","salvarMd"],"style":"height: 34px; padding: 0 10px; border: 0; border-radius: 8px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]],["sc-if",{"value":["$","naoSalvarMd"]},[["button",{"type":"button","role":"menuitem","onClick":["$","abrirSalvarMd"],"style":"display: block; width: 100%; padding: 12px 16px; border: 0; background: transparent; font: inherit; font-size: 14px; color: #14231A; text-align: left; cursor: pointer; border-top: 1px solid #F0F0F0; color: #5E6A62"},["Salvar como modelo"]]]]]]]]]],["div",{"style":"display: flex; gap: 14px; font-size: 13px"},[["button",{"type":"button","onClick":["$","irMusicas"],"style":"padding: 0; border: 0; background: transparent; color: #5E6A62; font: inherit; cursor: pointer"},["⚙ Músicas"]],["button",{"type":"button","onClick":["$","irEquipe"],"style":"padding: 0; border: 0; background: transparent; color: #5E6A62; font: inherit; cursor: pointer"},["Equipe"]],["button",{"type":"button","onClick":["$","irModelos"],"style":"padding: 0; border: 0; background: transparent; color: #5E6A62; font: inherit; cursor: pointer"},["Modelos"]]]]]],["sc-if",{"value":["$","editOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"ed-t","style":"width: 100%; max-width: 520px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 24px; display: grid; gap: 14px; align-content: start; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"ed-t","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","ed.titulo"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharEd"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Elemento",["select",{"value":["$","ed.tipo"],"onChange":["$","ed.onTipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","grupoOpts"],"as":"g"},[["optgroup",{"label":["$","g.label"]},[["sc-for",{"list":["$","g.itens"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]]]]]],["sc-if",{"value":["$","ed.ehMusica"]},[["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Música",["span",{"style":"display: flex; gap: 6px"},[["select",{"value":["$","ed.musicaId"],"onChange":["$","ed.onMusica"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%; flex: 1; min-width: 0"},[["option",{"value":""},["Escolha uma música"]],["sc-for",{"list":["$","musOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["button",{"type":"button","aria-label":"Trocar por outra que combine","onClick":["$","ed.trocar"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border: 1px solid #F3D9CB"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M21 12a9 9 0 1 1-3-6.7L21 8"},[]],["path",{"d":"M21 3v5h-5"},[]]]]]]]]]],["sc-if",{"value":["$","ed.temMotivo"]},[["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","ed.motivo"]}]]]],["sc-if",{"value":["$","ed.temSugM"]},[["div",{"style":"display: flex; flex-wrap: wrap; gap: 6px"},[["sc-for",{"list":["$","ed.sugM"],"as":"m"},[["button",{"type":"button","onClick":["$","m.pick"],"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 999px; background: #FFFFFF; color: #14231A; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","m.label"]}]]]]]]]]]]]],["sc-if",{"value":["$","ed.ehMensagem"]},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","ed.mensagem"]}]]]],["sc-if",{"value":["$","ed.ehTexto"]},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Detalhe",["input",{"type":"text","value":["$","ed.texto"],"onChange":["$","ed.onTexto"],"placeholder":["$","ed.ph"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["sc-if",{"value":["$","ed.ehAvisos"]},[["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["sc-for",{"list":["$","ed.avisosList"],"as":"a"},[["div",{"style":"display: flex; align-items: center; gap: 8px; font-size: 14px"},[["span",{"style":"width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%; background: #D16F39"},[]],["span",{"style":"flex: 1; min-width: 0"},[{"t":["$","a.txt"]}]],["button",{"type":"button","aria-label":"Tirar aviso","onClick":["$","a.remove"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px; align-items: center"},[["input",{"type":"text","aria-label":"Novo aviso","value":"","onChange":["$","ed.addAviso"],"placeholder":"+ Aviso avulso","style":"height: 34px; padding: 0 8px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; background: #FFFFFF; box-sizing: border-box; flex: 1 1 200px"},[]],["button",{"type":"button","onClick":["$","ed.regerar"],"style":"height: 34px; padding: 0 8px; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["Atualizar da agenda"]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px"},[["sc-if",{"value":["$","ed.temResp"]},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62; flex: 1 1 200px"},["Responsável",["select",{"value":["$","ed.respId"],"onChange":["$","ed.onResp"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["Ninguém"]],["sc-for",{"list":["$","partOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62; flex: 0 0 110px"},["Minutos",["input",{"type":"number","min":"0","value":["$","ed.min"],"onChange":["$","ed.onMin"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["sc-if",{"value":["$","ed.temAlerta"]},[["span",{"role":"alert","style":"font-size: 13px; font-weight: 600; color: #D16F39"},[{"t":["$","ed.alerta"]}]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; padding-top: 4px"},[["span",{"style":"display: flex; gap: 8px"},[["button",{"type":"button","onClick":["$","ed.up"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["↑ Subir"]],["button",{"type":"button","onClick":["$","ed.down"],"style":"height: 40px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["↓ Descer"]]]],["span",{"style":"display: flex; gap: 8px"},[["button",{"type":"button","onClick":["$","ed.remove"],"style":"height: 40px; padding: 0 14px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 14px; cursor: pointer"},["Remover"]],["button",{"type":"button","onClick":["$","fecharEd"],"style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Pronto"]]]]]]]]]]]],["sc-if",{"value":["$","pickerOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"pk-t","style":"width: 100%; max-width: 640px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 24px; display: grid; gap: 14px; align-content: start; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"pk-t","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},["Adicionar elemento"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharPicker"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["input",{"type":"search","aria-label":"Buscar elemento","value":["$","pq"],"onChange":["$","onPq"],"placeholder":"Buscar: ceia, oração, louvor…","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]],["sc-for",{"list":["$","pickerGrupos"],"as":"g"},[["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","g.label"]}]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 6px"},[["sc-for",{"list":["$","g.itens"],"as":"o"},[["button",{"type":"button","onClick":["$","o.pick"],"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 999px; background: #FFFFFF; color: #14231A; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","o.label"]}]]]]]]]]]],["sc-if",{"value":["$","semPicker"]},[["span",{"style":"font-size: 14px; color: #5E6A62"},["Nada encontrado. Crie o elemento abaixo."]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px; padding-top: 10px; border-top: 1px solid #F0F0F0"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #2D4038"},["Criar elemento"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do elemento","value":["$","novoEl.label"],"onChange":["$","onNovoEl.label"],"placeholder":"Ex.: Coral infantil","style":"flex: 1 1 200px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["input",{"type":"number","min":"0","aria-label":"Minutos","value":["$","novoEl.min"],"onChange":["$","onNovoEl.min"],"style":"width: 80px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","criarEl"],"style":"height: 40px; padding: 0 14px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Criar e adicionar"]]]]]]]]]]]],["sc-if",{"value":["$","equipeOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"eq-t","style":"width: 100%; max-width: 520px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 24px; display: grid; gap: 14px; align-content: start; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"eq-t","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},["Avisar a equipe"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharEquipe"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-for",{"list":["$","equipeCulto"],"as":"p"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 10px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","p.nome"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","p.funcoes"]}]]]],["sc-if",{"value":["$","p.temZap"]},[["a",{"href":["$","p.zap"],"target":"_blank","rel":"noopener","onClick":["$","p.enviado"],"style":"height: 30px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; color: #D16F39; font-size: 13px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["WhatsApp"]]]],["sc-if",{"value":["$","p.hasMail"]},[["a",{"href":["$","p.mail"],"onClick":["$","p.enviado"],"style":"height: 30px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; color: #5E6A62; font-size: 13px; font-weight: 600; text-decoration: none; display: flex; align-items: center"},["E-mail"]]]],["sc-if",{"value":["$","p.semZap"]},[["span",{"style":"font-size: 12px; color: #9AA19D"},["Sem telefone"]]]]]]]],["sc-if",{"value":["$","semEquipeCulto"]},[["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$","semEquipeTxt"]}]]]]]]]]]]]],["sc-if",{"value":["$","tabModelos"]},[["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","mdTabs"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 8px 24px 16px"},[["sc-for",{"list":["$","mdItens"],"as":"i"},[["div",{"style":["$$",["display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; padding: 10px 0; border-top: ",["$","i.border"]]]},[["span",{"style":"width: 22px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.n"]}]],["select",{"aria-label":"Elemento","value":["$","i.tipo"],"onChange":["$","i.onTipo"],"style":"height: 34px; padding: 0 8px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; background: #FFFFFF; box-sizing: border-box; flex: 0 0 180px"},[["sc-for",{"list":["$","tipos"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]],["sc-if",{"value":["$","i.ehMusica"]},[["select",{"aria-label":"Momento da música","value":["$","i.mom"],"onChange":["$","i.onMom"],"style":"height: 34px; padding: 0 8px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; background: #FFFFFF; box-sizing: border-box; flex: 0 1 180px"},[["sc-for",{"list":["$","momOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["span",{"style":"flex: 1"},[]],["label",{"style":"display: flex; align-items: center; gap: 4px; font-size: 12px; color: #9AA19D"},[["input",{"type":"number","min":"0","aria-label":"Minutos","value":["$","i.min"],"onChange":["$","i.onMin"],"style":"width: 58px; height: 34px; padding: 0 6px; border: 1px solid #E5E5E5; border-radius: 8px; font: inherit; font-size: 13px; color: #14231A; text-align: right; box-sizing: border-box"},[]],"min"]],["span",{"style":"display: flex; gap: 2px"},[["button",{"type":"button","aria-label":"Subir","onClick":["$","i.up"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 15l6-6 6 6"},[]]]]]],["button",{"type":"button","aria-label":"Descer","onClick":["$","i.down"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 9l6 6 6-6"},[]]]]]],["button",{"type":"button","aria-label":"Remover","onClick":["$","i.remove"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding-top: 10px"},[["button",{"type":"button","onClick":["$","mdAdd"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["+ Elemento"]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","mdTotal"]}]],["span",{"style":"display: flex; gap: 8px; align-items: center"},[["sc-if",{"value":["$","mdPadrao"]},[["button",{"type":"button","onClick":["$","mdReset"],"style":"height: 28px; padding: 0 8px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 12px; cursor: pointer"},["Restaurar padrão"]]]],["sc-if",{"value":["$","mdCustom"]},[["button",{"type":"button","onClick":["$","mdExcluir"],"style":"height: 28px; padding: 0 8px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 12px; cursor: pointer"},["Excluir modelo"]]]],["button",{"type":"button","onClick":["$","mdUsar"],"style":"height: 34px; padding: 0 14px; border: 0; border-radius: 8px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},[{"t":["$","mdUsarLabel"]}]]]]]]]]]],["sc-if",{"value":["$","tabMusicas"]},[["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px"},[["input",{"type":"search","aria-label":"Buscar música","value":["$","qm"],"onChange":["$","onQm"],"placeholder":"Buscar por título, autor, número ou tema","style":"flex: 0 1 340px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","novaMusica"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova música"]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-for",{"list":["$","musicas"],"as":"m"},[["button",{"type":"button","class":"ativ-row","onClick":["$","m.open"],"style":["$$",["display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; width: 100%; padding: 14px 0; border: 0; border-top: ",["$","m.border"],"; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"]]},[["span",{"style":"flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","m.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","m.sub"]}]]]],["span",{"style":"flex: 0 1 220px; font-size: 12px; color: #D16F39"},[{"t":["$","m.temas"]}]],["span",{"style":"flex: 0 0 110px; font-size: 12px; color: #9AA19D; text-align: right"},[{"t":["$","m.uso"]}]]]]]],["sc-if",{"value":["$","semMusicas"]},[["p",{"style":"margin: 0; padding: 16px 0; font-size: 14px; color: #5E6A62"},["Nenhuma música encontrada."]]]]]]]],["sc-if",{"value":["$","tabParts"]},[["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","partResumo"]}]],["div",{"style":"display: flex; gap: 8px"},[["button",{"type":"button","onClick":["$","irCadastro"],"style":"height: 32px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cadastro de Membros"]],["button",{"type":"button","onClick":["$","novoPart"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar à equipe"]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["sc-for",{"list":["$","parts"],"as":"p"},[["button",{"type":"button","class":"ativ-row","onClick":["$","p.open"],"style":["$$",["display: flex; align-items: center; gap: 14px; width: 100%; padding: 12px 0; border: 0; border-top: ",["$","p.border"],"; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"]]},[["span",{"style":"width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: #EEF1EF; color: #2D4038; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center"},[{"t":["$","p.ini"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","p.nome"]}]],["span",{"style":"font-size: 12px; color: #D16F39"},[{"t":["$","p.funcoes"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","p.sub"]}]]]],["span",{"style":"font-size: 12px; color: #9AA19D; text-align: right"},[{"t":["$","p.uso"]}]]]]]],["sc-if",{"value":["$","semParts"]},[["p",{"style":"margin: 0; padding: 18px 0; font-size: 14px; color: #5E6A62"},["Ninguém na equipe ainda. Ao cadastrar um membro, marque em que ele pode servir no culto, os dons e a disponibilidade. Ele aparece aqui e o agente passa a sugeri-lo."]]]]]],["sc-if",{"value":["$","temSugDons"]},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 16px 24px; display: flex; flex-direction: column; gap: 6px"},[["h2",{"style":"margin: 0; font-size: 15px; font-weight: 700; color: #2D4038"},["Pelos dons, podem servir"]],["sc-for",{"list":["$","sugDons"],"as":"p"},[["button",{"type":"button","class":"ativ-row","onClick":["$","p.open"],"style":"display: flex; gap: 10px; padding: 8px 0; border: 0; border-top: 1px solid #F0F0F0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","p.nome"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","p.dons"]}]]]]]]]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"lit-form","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 500px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"lit-form","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-if",{"value":["$","formMusica"]},[["div",{"style":"display: flex; flex-direction: column; gap: 14px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Título",["input",{"type":"text","value":["$","nf.titulo"],"onChange":["$","onNf.titulo"],"placeholder":"Ex.: Grandioso És Tu","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Hinário",["select",{"value":["$","nf.hinario"],"onChange":["$","onNf.hinario"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["—"]],["option",{"value":"HCC"},["Hinário para o Culto Cristão"]],["option",{"value":"CC"},["Cantor Cristão"]],["option",{"value":"Outro"},["Outro"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Número",["input",{"type":"text","value":["$","nf.numero"],"onChange":["$","onNf.numero"],"placeholder":"Ex.: 45","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Autor ou ministério",["input",{"type":"text","value":["$","nf.autor"],"onChange":["$","onNf.autor"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tom",["input",{"type":"text","value":["$","nf.tom"],"onChange":["$","onNf.tom"],"placeholder":"Ex.: G","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Temas",["input",{"type":"text","value":["$","nf.temas"],"onChange":["$","onNf.temas"],"placeholder":"Separados por vírgula: Natal, graça, cruz","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Momento do culto",["select",{"value":["$","nf.momento"],"onChange":["$","onNf.momento"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"abertura"},["Abertura"]],["option",{"value":"adoracao"},["Adoração"]],["option",{"value":"resposta"},["Resposta à mensagem"]],["option",{"value":"ceia"},["Santa Ceia"]],["option",{"value":"final"},["Final"]]]]]],["label",{"style":"display: flex; align-items: center; gap: 10px; font-size: 14px; color: #14231A"},[["input",{"type":"checkbox","checked":["$","nf.nova"],"onChange":["$","onNova"],"style":"width: 18px; height: 18px; margin: 0; accent-color: #D16F39"},[]],"Música nova (a igreja ainda está aprendendo)"]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Link (cifra, vídeo ou letra)",["input",{"type":"text","value":["$","nf.link"],"onChange":["$","onNf.link"],"placeholder":"https://","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]]]],["sc-if",{"value":["$","formPart"]},[["div",{"style":"display: flex; flex-direction: column; gap: 14px"},[["sc-if",{"value":["$","escolherMembro"]},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Membro",["select",{"value":["$","nf.membroId"],"onChange":["$","onMembro"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":""},["Escolha"]],["sc-for",{"list":["$","membrosFora"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Pode servir em"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","funcOpts"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Disponível para"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","dispOpts"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Dons e talentos",["input",{"type":"text","value":["$","nf.dons"],"onChange":["$","onNf.dons"],"placeholder":"Ex.: canta, toca violão, boa leitura","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Datas indisponíveis"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 6px"},[["sc-for",{"list":["$","indispList"],"as":"d"},[["span",{"style":"height: 28px; padding: 0 4px 0 10px; border: 1px solid #E5E5E5; border-radius: 8px; font-size: 13px; display: flex; align-items: center; gap: 2px"},[{"t":["$","d.label"]},["button",{"type":"button","aria-label":"Tirar data","onClick":["$","d.remove"],"style":"width: 22px; height: 22px; flex-shrink: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["input",{"type":"date","aria-label":"Adicionar data indisponível","value":"","onChange":["$","addIndisp"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%; width: 200px"},[]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let k = null; try { k = window.PStore.getItem('pastorall-liturgia-atual'); window.PStore.removeItem('pastorall-liturgia-atual'); } catch (e) {}
if (k) this.setState({ culto: k, tab: 'ordem' });
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const DEF_MUS0 = [
{ id: 1, titulo: 'Santo! Santo! Santo!', autor: 'Reginald Heber', tom: 'D', temas: 'adoração, santidade, trindade', momento: 'abertura' },
{ id: 2, titulo: 'Grandioso És Tu', autor: 'Carl Boberg', tom: 'Bb', temas: 'adoração, criação, majestade', momento: 'abertura' },
{ id: 3, titulo: 'Oh! Vinde, Fiéis', autor: 'Tradicional', tom: 'G', temas: 'natal, nascimento, adoração', momento: 'abertura' },
{ id: 4, titulo: 'Noite de Paz', autor: 'Franz Gruber', tom: 'C', temas: 'natal, nascimento, paz', momento: 'adoracao' },
{ id: 5, titulo: 'Castelo Forte', autor: 'Martinho Lutero', tom: 'C', temas: 'reforma, confiança, fé', momento: 'abertura' },
{ id: 6, titulo: 'Rude Cruz', autor: 'George Bennard', tom: 'Bb', temas: 'cruz, graça, salvação', momento: 'resposta' },
{ id: 7, titulo: 'Firme nas Promessas', autor: 'R. Kelso Carter', tom: 'G', temas: 'fé, promessas, palavra', momento: 'resposta' },
{ id: 8, titulo: 'Tu És Fiel, Senhor', autor: 'Thomas Chisholm', tom: 'D', temas: 'fidelidade, gratidão, provisão', momento: 'final' },
{ id: 9, titulo: 'Sou Feliz', autor: 'Horatio Spafford', tom: 'C', temas: 'paz, consolo, salvação', momento: 'resposta' },
{ id: 10, titulo: 'Mais Perto Quero Estar', autor: 'Sarah Adams', tom: 'F', temas: 'consagração, comunhão, oração', momento: 'resposta' },
{ id: 11, titulo: 'Em Fervente Oração', autor: 'William Walford', tom: 'D', temas: 'oração, comunhão', momento: 'adoracao' },
{ id: 12, titulo: 'Cristo Já Ressuscitou', autor: 'Charles Wesley', tom: 'C', temas: 'ressurreição, vitória', momento: 'final' },
{ id: 13, titulo: 'Graça Excelsa', autor: 'John Newton', tom: 'G', temas: 'graça, salvação, perdão', momento: 'resposta' },
{ id: 14, titulo: 'Deus Cuidará de Ti', autor: 'Civilla Martin', tom: 'F', temas: 'provisão, consolo', momento: 'final' },
{ id: 15, titulo: 'Vem, Espírito Divino', autor: 'Tradicional', tom: 'E', temas: 'espírito santo, avivamento', momento: 'adoracao' },
{ id: 16, titulo: 'O Verbo Se Fez Carne', autor: 'Ministério local', tom: 'A', temas: 'natal, encarnação, graça', momento: 'adoracao', nova: true }
];
const DEF_MUS = LIMPO ? DEF_MUS0.filter((m) => m.id !== 16) : DEF_MUS0;
const IDX0 = LIMPO ? [] : [{"key":"2026-12-02|semana","iso":"2026-12-02","label":"Quarta","title":"Alegrai-vos sempre no Senhor","meta":"Fp 4.4-7 · Série: Filipenses","st":"pregado"},{"key":"2026-12-06|manha","iso":"2026-12-06","label":"Domingo manhã","title":"Preparai o caminho do Senhor","meta":"Is 40.1-11 · Série: Advento","st":"pregado"},{"key":"2026-12-06|noite","iso":"2026-12-06","label":"Domingo noite","title":"Fiel é o que prometeu","meta":"Hb 10.19-25","st":"pregado"},{"key":"2026-12-09|semana","iso":"2026-12-09","label":"Quarta","title":"O segredo do contentamento","meta":"Fp 4.10-13 · Série: Filipenses","st":"pregado"},{"key":"2026-12-13|manha","iso":"2026-12-13","label":"Domingo manhã","title":"Boas novas de grande alegria","meta":"Lc 2.8-20 · Série: Advento","st":"pronto"},{"key":"2026-12-16|semana","iso":"2026-12-16","label":"Quarta","title":"Meu Deus suprirá","meta":"Fp 4.14-23 · Série: Filipenses","st":"preparo"},{"key":"2026-12-20|manha","iso":"2026-12-20","label":"Domingo manhã","title":"O Verbo se fez carne","meta":"Jo 1.1-14 · Série: Advento","st":"preparo"},{"key":"2026-12-20|noite","iso":"2026-12-20","label":"Domingo noite","title":"Tema a confirmar","meta":"Pr. [NOME DO CONVIDADO]","st":"convidado"},{"key":"2026-12-24|especial","iso":"2026-12-24","label":"Especial · Cantata de Natal","title":"Um menino nos nasceu","meta":"Is 9.6","st":"preparo"},{"key":"2026-12-31|especial","iso":"2026-12-31","label":"Especial · Passagem de ano","title":"Até aqui nos ajudou o Senhor","meta":"1Sm 7.12","st":"tema"},{"key":"2027-01-03|manha","iso":"2027-01-03","label":"Domingo manhã","title":"Não me envergonho do evangelho","meta":"Rm 1.16-17 · Série: Romanos","st":"tema"},{"key":"2027-01-10|manha","iso":"2027-01-10","label":"Domingo manhã","title":"A ira de Deus revelada","meta":"Rm 1.18-32 · Série: Romanos","st":"tema"},{"key":"2027-01-13|semana","iso":"2027-01-13","label":"Quarta","title":"Provações que amadurecem","meta":"Tg 1.2-12 · Série: Tiago","st":"tema"},{"key":"2027-01-17|manha","iso":"2027-01-17","label":"Domingo manhã","title":"Não há justo, nem um sequer","meta":"Rm 3.9-20 · Série: Romanos","st":"tema"},{"key":"2027-01-20|semana","iso":"2027-01-20","label":"Quarta","title":"Praticantes da Palavra","meta":"Tg 1.19-27 · Série: Tiago","st":"tema"},{"key":"2027-01-24|manha","iso":"2027-01-24","label":"Domingo manhã","title":"Justificados pela fé","meta":"Rm 3.21-31 · Série: Romanos","st":"tema"},{"key":"2027-01-27|semana","iso":"2027-01-27","label":"Quarta","title":"Sem acepção de pessoas","meta":"Tg 2.1-13 · Série: Tiago","st":"tema"},{"key":"2027-01-31|manha","iso":"2027-01-31","label":"Domingo manhã","title":"O exemplo de Abraão","meta":"Rm 4 · Série: Romanos","st":"tema"},{"key":"2027-02-03|semana","iso":"2027-02-03","label":"Quarta","title":"Fé que se vê","meta":"Tg 2.14-26 · Série: Tiago","st":"tema"},{"key":"2027-02-07|manha","iso":"2027-02-07","label":"Domingo manhã","title":"Paz com Deus","meta":"Rm 5.1-11 · Série: Romanos","st":"tema"},{"key":"2027-02-10|semana","iso":"2027-02-10","label":"Quarta","title":"O poder da língua","meta":"Tg 3.1-12 · Série: Tiago","st":"tema"},{"key":"2027-02-14|manha","iso":"2027-02-14","label":"Domingo manhã","title":"Onde abundou o pecado","meta":"Rm 5.12-21 · Série: Romanos","st":"tema"},{"key":"2027-02-21|manha","iso":"2027-02-21","label":"Domingo manhã","title":"Mortos para o pecado","meta":"Rm 6.1-14 · Série: Romanos","st":"tema"},{"key":"2027-05-16|manha","iso":"2027-05-16","label":"Domingo manhã","title":"O Espírito prometido","meta":"At 2.1-21","st":""},{"key":"2027-10-31|manha","iso":"2027-10-31","label":"Domingo manhã","title":"Somente a graça","meta":"Ef 2.8-9 · Série: Reforma Protestante","st":""}];
const FUN = [['dirigente', 'Dirigir o culto'], ['leitura', 'Leitura bíblica'], ['oracao', 'Oração'], ['oferta', 'Ofertório'], ['louvor', 'Louvor'], ['ceia', 'Santa Ceia'], ['recepcao', 'Recepção']];
const FL = {}; FUN.forEach(([k, l]) => { FL[k] = l; });
const DISP = [['manha', 'Domingo manhã'], ['noite', 'Domingo noite'], ['semana', 'Quarta']];
// catálogo de elementos: [chave, nome, minutos, função de quem conduz ('' = sem escala, 'pastor' = o pastor), é música]
const CAT = [
['Abertura e adoração', [['preludio', 'Prelúdio', 5, '', 1], ['chamada', 'Chamada à adoração', 3, 'dirigente'], ['invocacao', 'Invocação', 2, 'dirigente'], ['saudacao', 'Saudação e acolhimento', 3, 'dirigente'], ['cantico', 'Cântico', 5, 'louvor', 1], ['louvor-momento', 'Momento de louvor', 15, 'louvor', 1], ['leitura-responsiva', 'Leitura responsiva', 4, 'dirigente'], ['doxologia', 'Doxologia', 2, 'louvor', 1]]],
['Orações', [['oracao', 'Oração', 3, 'oracao'], ['oracao-confissao', 'Oração de confissão', 4, 'oracao'], ['oracao-gratidao', 'Oração de gratidão', 3, 'oracao'], ['intercessao', 'Oração intercessória', 10, 'oracao'], ['oracao-pastoral', 'Oração pastoral', 5, 'pastor'], ['oracao-consagracao', 'Oração de consagração', 3, 'oracao']]],
['Palavra e proclamação', [['leitura', 'Leitura bíblica', 3, 'leitura'], ['declaracao-fe', 'Declaração de fé', 3, 'dirigente'], ['mensagem', 'Mensagem', 40, 'pastor'], ['testemunho', 'Testemunho', 5, ''], ['mensagem-musical', 'Mensagem musical', 5, 'louvor', 1]]],
['Participação e comunhão', [['oferta', 'Ofertório', 5, 'oferta'], ['ceia', 'Santa Ceia', 15, 'ceia'], ['batismo', 'Batismo', 20, 'pastor'], ['profissao-fe', 'Profissão de fé', 10, 'pastor'], ['recepcao-membros', 'Recepção de novos membros', 10, 'pastor'], ['apresentacao-criancas', 'Apresentação de crianças', 5, 'pastor'], ['dedicacao-criancas', 'Dedicação de crianças', 5, 'pastor']]],
['Comunicação', [['avisos', 'Avisos', 5, 'dirigente'], ['visitantes', 'Apresentação de visitantes', 3, 'recepcao']]],
['Resposta à Palavra', [['apelo', 'Apelo / Convite', 5, 'pastor'], ['consagracao', 'Momento de consagração', 5, 'pastor'], ['compromisso-missionario', 'Compromisso missionário', 5, 'pastor']]],
['Encerramento', [['bencao', 'Bênção', 2, 'pastor'], ['bencao-apostolica', 'Bênção apostólica', 2, 'pastor'], ['envio', 'Envio', 2, 'dirigente'], ['posludio', 'Poslúdio', 3, '', 1], ['outro', 'Outro', 5, '']]]
];
const ELC = st.elementos || readStore('pastorall-elementos', []);
const TL = {}, DMIN = {}, NEED = {}, MUS = {}, GRP = {};
CAT.forEach(([g, list]) => list.forEach(([k, l, m, f, mu]) => { TL[k] = l; DMIN[k] = m; GRP[k] = g; if (f && f !== 'pastor') NEED[k] = f; if (f === 'pastor') NEED[k] = 'pastor'; if (mu) MUS[k] = 1; }));
ELC.forEach((e) => { TL[e.k] = e.label; DMIN[e.k] = +e.min || 5; GRP[e.k] = 'Meus elementos'; });
const TIPOS = Object.keys(TL).map((k) => [k, TL[k]]);
const escala = (t) => NEED[t] && NEED[t] !== 'pastor' ? NEED[t] : '';
const MOM = [['abertura', 'Abertura'], ['adoracao', 'Adoração'], ['resposta', 'Resposta'], ['ceia', 'Santa Ceia'], ['final', 'Final']];
const ML = {}; MOM.forEach(([k, l]) => { ML[k] = l; });
const E = (tipo, min, mom, texto) => ({ tipo, min: min === undefined ? DMIN[tipo] : min, mom: mom || '', texto: texto || '' });
const MD_NOMES = [['manha', 'Domingo manhã'], ['noite', 'Domingo noite'], ['semana', 'Quarta'], ['especial', 'Culto especial'], ['ceia', 'Santa Ceia'], ['batismo', 'Batismo'], ['natal', 'Natal'], ['pascoa', 'Páscoa']];
const MDX0 = st.mdNomes || readStore('pastorall-modelos-nomes', {});
Object.keys(MDX0).forEach((k) => MD_NOMES.push([k, MDX0[k]]));
const MDN = {}; MD_NOMES.forEach(([k, l]) => { MDN[k] = l; });
const MD_DEF = {
manha: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('cantico', 5, 'adoracao'), E('oracao'), E('leitura'), E('oferta'), E('avisos'), E('mensagem-musical', 5, 'adoracao'), E('mensagem', 40), E('cantico', 5, 'resposta'), E('bencao')],
noite: [E('chamada'), E('cantico', 5, 'abertura'), E('cantico', 5, 'adoracao'), E('cantico', 5, 'adoracao'), E('oracao'), E('leitura'), E('oferta'), E('avisos'), E('mensagem', 35), E('cantico', 5, 'resposta'), E('bencao')],
semana: [E('cantico', 5, 'abertura'), E('oracao', 10), E('leitura'), E('mensagem', 30), E('intercessao', 15, '', 'Convite para ficar em pé ou vir ao altar'), E('cantico', 5, 'final'), E('bencao')],
ceia: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('cantico', 5, 'adoracao'), E('oracao'), E('leitura'), E('oferta'), E('avisos'), E('mensagem', 35), E('cantico', 5, 'ceia'), E('ceia'), E('bencao')],
batismo: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('oracao'), E('leitura'), E('avisos'), E('mensagem', 30), E('batismo'), E('cantico', 5, 'resposta'), E('bencao')],
natal: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('leitura', 5, '', 'Narrativa do nascimento'), E('cantico', 5, 'adoracao'), E('oracao'), E('oferta'), E('avisos'), E('mensagem', 30), E('cantico', 5, 'final'), E('bencao')],
especial: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('oracao'), E('cantico', 5, 'adoracao'), E('leitura'), E('outro', 10, '', 'Participação especial'), E('oferta'), E('avisos'), E('mensagem', 30), E('cantico', 5, 'final'), E('bencao')],
pascoa: [E('preludio'), E('chamada'), E('cantico', 5, 'abertura'), E('cantico', 5, 'adoracao'), E('oracao'), E('leitura'), E('oferta'), E('avisos'), E('mensagem', 35), E('cantico', 5, 'final'), E('bencao')]
};
const GRUPOS = { natal: ['natal', 'nascimento', 'manjedoura', 'belem', 'pastores', 'emanuel', 'encarnacao', 'verbo', 'advento', 'magos'], cruz: ['cruz', 'calvario', 'sangue', 'sacrificio', 'crucific'], graca: ['graca', 'perdao', 'justificacao', 'misericordia'], salvacao: ['salvacao', 'salvador', 'salvo'], ressurreicao: ['pascoa', 'ressurreicao', 'ressuscit', 'tumulo vazio'], fe: ['fe', 'confianca', 'confiar', 'crer'], promessas: ['promessa', 'promessas'], oracao: ['oracao', 'orar', 'clamor', 'intercessao'], 'espirito santo': ['espirito', 'pentecostes', 'avivamento'], provisao: ['provisao', 'suprira', 'suprir', 'cuidado', 'ansiedade', 'sustento'], fidelidade: ['fiel', 'fidelidade'], gratidao: ['gratidao', 'graças', 'ano novo'], adoracao: ['adoracao', 'louvor', 'majestade', 'gloria'], consagracao: ['consagracao', 'entrega', 'discipulado'], paz: ['paz', 'consolo', 'descanso'], palavra: ['palavra', 'escritura'] };
const PASS = { natal: ['Lc 2.8-20', 'Is 9.6-7'], cruz: ['Is 53.3-6', 'Sl 22.1-11'], graca: ['Ef 2.1-10', 'Sl 103.1-12'], salvacao: ['Jo 3.14-21', 'Sl 40.1-5'], ressurreicao: ['1Co 15.20-28', 'Sl 16.8-11'], fe: ['Hb 11.1-6', 'Sl 46'], promessas: ['2Co 1.18-22', 'Sl 145.13-21'], oracao: ['Fp 4.4-7', 'Sl 34.1-10'], 'espirito santo': ['At 2.1-13', 'Sl 104.27-34'], provisao: ['Mt 6.25-34', 'Sl 23'], fidelidade: ['Lm 3.19-26', 'Sl 89.1-8'], gratidao: ['Cl 3.12-17', 'Sl 100'], adoracao: ['Ap 4.8-11', 'Sl 95.1-7'], consagracao: ['Rm 12.1-2', 'Sl 24.1-6'], paz: ['Jo 14.25-27', 'Sl 4'], palavra: ['2Tm 3.14-17', 'Sl 19.7-11'], esperanca: ['Rm 15.4-13', 'Sl 42'], consolo: ['2Co 1.3-7', 'Sl 121'], familia: ['Ef 5.25-6.4', 'Sl 127'], missoes: ['Mt 28.16-20', 'Sl 96'], arrependimento: ['Lc 15.11-24', 'Sl 51.1-12'], unidade: ['Ef 4.1-6', 'Sl 133'], cura: ['Tg 5.13-16', 'Sl 103.1-5'], servico: ['Mc 10.42-45', 'Sl 100'] };
const GRUPOS2 = { esperanca: ['esperanca', 'animo', 'desanimo', 'renovo', 'renovar'], consolo: ['consolo', 'consolar', 'luto', 'enlutad', 'dor', 'sofrimento', 'tristeza', 'perda'], familia: ['familia', 'familias', 'casamento', 'casais', 'filhos', 'pais', 'maes', 'lar'], missoes: ['missoes', 'missao', 'evangelismo', 'evangelizar', 'alcancar', 'ide'], arrependimento: ['arrependimento', 'arrepender', 'confissao', 'volta', 'reconciliacao'], unidade: ['unidade', 'comunhao', 'uniao', 'irmaos'], cura: ['cura', 'enfermos', 'doentes', 'saude', 'enfermidade'], servico: ['servir', 'servico', 'voluntario', 'ministerio'] };
const BONITO = { oracao: 'oração', graca: 'graça', esperanca: 'esperança', familia: 'família', missoes: 'missões', salvacao: 'salvação', ressurreicao: 'ressurreição', fe: 'fé', provisao: 'provisão', gratidao: 'gratidão', adoracao: 'adoração', consagracao: 'consagração', servico: 'serviço', confianca: 'confiança', encarnacao: 'encarnação', criacao: 'criação', comunhao: 'comunhão', santidade: 'santidade', trindade: 'trindade', perdao: 'perdão', vitoria: 'vitória', 'espirito santo': 'Espírito Santo', palavra: 'Palavra' };
const bon = (t) => BONITO[t] || t;
const norm = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const has = (txt, w) => new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(txt);
const pf = readStore('pastorall-perfil', {}) || {}; const form = pf.form || pf;
const cultosPf = pf.cultos || [{ dia: 'Domingo', hora: '10:30' }, { dia: 'Domingo', hora: '19:00' }, { dia: 'Quarta', hora: '19:30' }];
const musicas0 = st.musicas || readStore('pastorall-musicas', DEF_MUS);
const membros0 = st.membros || readStore('pastorall-membros', LIMPO ? [] : DEF_MEMB);
const ativo = (m) => !m.situacao || m.situacao === 'ativo' || m.situacao === 'novo';
const equipe = membros0.filter((m) => ativo(m) && (m.servir || []).length);
const lits = st.lits || readStore('pastorall-liturgias', {});
const modelos = st.modelos || readStore('pastorall-modelos-culto', MD_DEF);
const index = readStore('pastorall-sermoes-index', IDX0);
const docs = readStore('pastorall-esbocos', {});
const ativs = readStore('pastorall-atividades', DEF_ATIV);
const saveK = (k, v, field) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} this.setState({ [field]: v }); };
const tab = st.tab || 'ordem';
const futuros = index.filter((r) => r.iso >= TODAY).slice(0, 24);
const culto = st.culto || (futuros[0] && futuros[0].key) || '';
const sel = index.find((r) => r.key === culto);
const lista = futuros.slice(); if (sel && !futuros.some((r) => r.key === sel.key)) lista.unshift(sel);
const posC = lista.findIndex((r) => r.key === culto);
const SITL = { rascunho: 'Rascunho', pronta: 'Pronta', enviada: 'Enviada' };
const cultos = lista.map((r) => { const d = docs[r.key]; const l = lits[r.key]; return { k: r.key, label: dow(r.iso) + ' ' + dm(r.iso) + ' · ' + r.label + ' · ' + ((d && d.titulo) || r.title) + (l ? ' · ' + SITL[l.status || 'rascunho'] : '') }; });
const selDoc = sel ? docs[sel.key] : null;
const sTitulo = (selDoc && selDoc.titulo) || (sel && sel.title) || 'Sem sermão definido';
const sMeta = sel ? ((selDoc && [selDoc.texto, selDoc.serie ? 'Série: ' + selDoc.serie : ''].filter(Boolean).join(' · ')) || sel.meta || '') : '';
const sTexto = sMeta.split(' · ')[0] && sMeta.split(' · ')[0].indexOf('Série') !== 0 ? sMeta.split(' · ')[0] : '';
const tipoCulto = sel ? (sel.key.endsWith('|noite') ? 'noite' : sel.key.endsWith('|semana') ? 'semana' : sel.key.endsWith('|especial') ? 'especial' : 'manha') : 'manha';
const cfgCulto = tipoCulto === 'especial' ? null : cultosPf.find((c) => tipoCulto === 'semana' ? c.dia === 'Quarta' : c.dia === 'Domingo' && (tipoCulto === 'noite' ? (c.hora || '') >= '17' : (c.hora || '') < '12'));
const horaIni = (cfgCulto && cfgCulto.hora) || '';
const limite = tipoCulto === 'semana' ? 90 : 120;
const serieDe = (iso, tipo, titulo) => { let ss = []; try { ss = JSON.parse(window.PStore.getItem('pastorall-series') || '[]') || []; } catch (e) { ss = []; } let ach = null; ss.forEach((u) => { if (u.base || ach) return; (u.sermoes || []).forEach((x) => { if (!ach && ((iso && x.iso === iso && (u.tipo || 'manha') === tipo) || (titulo && x.tema && x.tema.trim() === String(titulo).trim()))) ach = { desc: (x.desc || '').trim(), obj: (u.obj || '').trim(), nome: u.nome || '' }; }); }); return ach; };
const serieC = sel ? serieDe(sel.iso, tipoCulto, sTitulo) : null;
const objAuto = serieC ? [serieC.desc, serieC.obj].filter(Boolean).join(' · ') : '';
const objetivo = (lits[culto] && typeof lits[culto].objetivo === 'string') ? lits[culto].objetivo : objAuto;
const textoMsg = sel ? norm([objetivo, sTitulo, sMeta, selDoc ? (selDoc.html || '').replace(/<[^>]+>/g, ' ') : ''].join(' ')) : '';
Object.keys(GRUPOS2).forEach((g) => { GRUPOS[g] = GRUPOS2[g]; });
const objN = norm(objetivo);
const posTema = (g) => { let best = 1e9; (GRUPOS[g] || []).forEach((w) => { const m = new RegExp('(^|[^a-z])' + norm(w)).exec(objN); if (m && m.index < best) best = m.index; }); return best; };
const temasObj = objetivo ? Object.keys(GRUPOS).filter((g) => posTema(g) < 1e9).sort((a, b) => posTema(a) - posTema(b)) : [];
const sug = temasObj.length ? { temas: temasObj, texto: (PASS[temasObj[0]] || [])[0] || '', chamada: (PASS[temasObj[0]] || [])[1] ? 'Salmo de abertura: ' + PASS[temasObj[0]][1] : '' } : null;
const temaIn = (g) => (GRUPOS[g] || [g]).some((w) => has(textoMsg, norm(w)));
const autoModelo = () => {
if (!sel) return 'manha';
const mo = +sel.iso.slice(5, 7), dd = +sel.iso.slice(8, 10);
if (ativs.some((a) => a.data === sel.iso && /batism/i.test(a.titulo || ''))) return 'batismo';
if ((mo === 12 && dd >= 18 && dd <= 25) || temaIn('natal')) return tipoCulto === 'semana' ? 'semana' : 'natal';
if (temaIn('ressurreicao')) return 'pascoa';
if (tipoCulto === 'manha' && dd <= 7) return 'ceia';
return tipoCulto;
};
const lit = lits[culto] || { itens: [] };
const modelo = lit.modelo || autoModelo();
const allLits = () => (this.state && this.state.lits) || lits;
const putLit = (patch) => { const cur = allLits()[culto] || { itens: [] }; saveK('pastorall-liturgias', Object.assign({}, allLits(), { [culto]: Object.assign({}, cur, patch, { updated: Date.now() }) }), 'lits'); };
const curItens = () => ((allLits()[culto] || { itens: [] }).itens || []).slice();
const putItens = (a) => putLit({ itens: a });
// uso de músicas e pessoas
const usos = {}, mes = {};
Object.keys(lits).forEach((k) => { const d = k.slice(0, 10); (lits[k].itens || []).forEach((it) => { if (it.musicaId) { const m = 'm' + it.musicaId; if (!usos[m] || usos[m] < d) usos[m] = d; } if (it.respId) { const p = 'p' + it.respId; if (!usos[p] || usos[p] < d) usos[p] = d; } }); });
const mesSel = (sel ? sel.iso : TODAY).slice(0, 7);
Object.keys(lits).forEach((k) => { if (k.slice(0, 7) !== mesSel) return; const ids = {}; (lits[k].itens || []).forEach((it) => { if (it.respId) ids[it.respId] = 1; }); Object.keys(ids).forEach((id) => { mes[id] = (mes[id] || 0) + 1; }); });
const MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const usoTxt = (k) => usos[k] ? (usos[k] < TODAY ? 'Último: ' : 'Próximo: ') + dm(usos[k]) : '';
// avisos
const genAvisos = () => { if (!sel) return []; const ate = addDays(sel.iso, 14); return expand(ativs, sel.iso, ate).filter((a) => a.data && a.data >= sel.iso && a.data <= ate && !(a.data === sel.iso && a.tipo === 'culto')).filter((a) => !(a.data === sel.iso && a.hora && a.hora < (tipoCulto === 'noite' ? '18:00' : '12:00'))).sort((a, b) => (a.data + (a.hora || '')) < (b.data + (b.hora || '')) ? -1 : 1).map((a) => (a.data === sel.iso ? 'Hoje' : dow(a.data) + ' ' + dm(a.data)) + (a.hora ? ' · ' + a.hora.replace(':', 'h').replace('h00', 'h') : '') + ' · ' + (a.titulo || 'Atividade') + (a.local ? ' (' + a.local + ')' : '')); };
const avisosDe = (it) => Array.isArray(it.avisos) ? it.avisos : genAvisos();
// músicas: pontuação
const extra = [];
if (sel) { const mo = +sel.iso.slice(5, 7), dd = +sel.iso.slice(8, 10); if (mo === 12 && dd <= 25) extra.push('natal'); if (mo === 12 && dd >= 26) extra.push('gratidao', 'fidelidade'); }
const tagHit = (t) => { if (!t) return false; if (extra.indexOf(t) > -1) return true; if (t.length > 2 && has(textoMsg, t)) return true; return Object.keys(GRUPOS).some((g) => (norm(g) === t || GRUPOS[g].indexOf(t) > -1) && (extra.indexOf(norm(g)) > -1 || GRUPOS[g].some((w) => has(textoMsg, norm(w))))); };
const objHit = (t) => temasObj.some((g) => norm(g) === t || (GRUPOS[g] || []).indexOf(t) > -1) || (t.length > 2 && has(objN, t));
const scoreOf = (m, mom) => { const tags = norm(m.temas).split(',').map((t) => t.trim()); const hits = tags.filter(tagHit); return { sc: hits.length * 2 + (objetivo ? tags.filter(objHit).length * 3 : 0) + (m.momento === mom ? 1.5 : 0) - (m.nova ? 0.5 : 0), hits }; };
const recentLimit = sel ? addDays(sel.iso, -28) : TODAY;
const usadaRecente = (m) => sel && Object.keys(lits).some((k) => k !== culto && k.slice(0, 10) >= recentLimit && k.slice(0, 10) <= sel.iso && (lits[k].itens || []).some((it) => String(it.musicaId) === String(m.id)));
const ranking = (mom, excl, semNova) => musicas0.filter((m) => excl.indexOf(String(m.id)) === -1 && !usadaRecente(m) && !(semNova && m.nova)).map((m) => Object.assign({ m }, scoreOf(m, mom))).sort((a, b) => b.sc - a.sc);
const motivoDe = (c) => c.hits.length ? 'Combina com: ' + c.hits.map(bon).join(', ') + (c.m.nova ? ' · música nova' : '') : (c.m.nova ? 'Música nova' : '');
// pessoas
const prevKey = sel ? Object.keys(lits).filter((k) => k.slice(0, 10) < sel.iso).sort().pop() : null;
const serviuAntes = (id) => !!prevKey && (lits[prevKey].itens || []).some((it) => String(it.respId) === String(id));
const pode = (p, fn) => (p.servir || []).indexOf(fn) > -1 && (!(p.disp || []).length || (p.disp || []).indexOf(tipoCulto) > -1) && !(sel && (p.indisp || []).indexOf(sel.iso) > -1);
const DONS = { louvor: /cant|music|músic|violão|violao|teclad|piano|guitarr|bateria|baixo|louvor/i, leitura: /leitur|ler |oratór|orator|ensin/i, oracao: /ora[cç]|intercess/i, recepcao: /recep|hospital|acolh/i, dirigente: /lideran|dirig|comunica/i };
const livre = (p, fn) => !(p.servir || []).length && ativo(p) && DONS[fn] && DONS[fn].test(p.dons || '') && !(sel && (p.indisp || []).indexOf(sel.iso) > -1);
const swapT = (b, from, to, extra) => { const e = b.find((x) => x.tipo === from); if (e) Object.assign(e, { tipo: to, min: DMIN[to], texto: '' }, extra || {}); return b; };
const antesDe = (b, alvo, el) => { const i = b.findIndex((x) => x.tipo === alvo); b.splice(i > -1 ? i : b.length, 0, el); return b; };
const VARS = [
['Tradicional', (b) => b],
['Palavra em destaque', (b) => { const i = b.findIndex((e) => e.tipo === 'leitura'); if (i > -1 && b.some((e) => e.tipo === 'mensagem')) { const [l] = b.splice(i, 1); antesDe(b, 'mensagem', l); } swapT(b, 'chamada', 'leitura-responsiva'); return b; }],
['Oração e resposta', (b) => { swapT(b, 'oracao', 'oracao-confissao'); const i = b.findIndex((e) => e.tipo === 'oferta'); if (i > -1) { const [of] = b.splice(i, 1); b.splice(b.findIndex((e) => e.tipo === 'mensagem') + 1, 0, of); } return b; }],
['Testemunho', (b) => { antesDe(b, 'mensagem', E('testemunho')); const a = b.findIndex((e) => e.tipo === 'avisos'); if (a > -1) { const [av] = b.splice(a, 1); antesDe(b, 'bencao', av); } return b; }],
['Louvor contínuo', (b) => { const p = b.findIndex((e) => e.tipo === 'preludio'); if (p > -1) b.splice(p, 1); const c1 = b.findIndex((e) => e.tipo === 'cantico'); if (c1 > -1) { b[c1] = E('louvor-momento', 15, 'adoracao'); if (b[c1 + 1] && b[c1 + 1].tipo === 'cantico') b.splice(c1 + 1, 1); } antesDe(b, 'bencao', E('doxologia', 2, 'final')); return b; }],
['Celebração e envio', (b) => { const c = b.findIndex((e) => e.tipo === 'chamada'); b.splice(c > -1 ? c + 1 : 0, 0, E('invocacao')); swapT(b, 'bencao', 'bencao-apostolica'); b.push(E('envio')); return b; }]
];
const histVar = sel ? Object.keys(lits).filter((k) => k.slice(0, 10) < sel.iso && k.split('|')[1] === sel.key.split('|')[1] && lits[k].variacao !== undefined).sort() : [];
const varAuto = () => { let i = histVar.length % VARS.length; const ult = histVar.length ? lits[histVar[histVar.length - 1]].variacao : -1; if (i === ult) i = (i + 1) % VARS.length; return i; };
const gerarItens = (mdKey, vi) => {
const base = VARS[vi || 0][1]((modelos[mdKey] || MD_DEF[mdKey] || MD_DEF.manha).map((e0) => Object.assign({}, e0)));
const usadosM = [], usadosP = {}; let novaUsada = false; const porFn = {};
const pickP = (fn) => {
if (porFn[fn] !== undefined && (fn === 'dirigente' || fn === 'louvor')) return porFn[fn];
const ord = (a, b) => ((mes[a.id] || 0) - (mes[b.id] || 0)) || ((serviuAntes(a.id) ? 1 : 0) - (serviuAntes(b.id) ? 1 : 0)) || ((usos['p' + a.id] || '') < (usos['p' + b.id] || '') ? -1 : 1);
let c = equipe.filter((p) => pode(p, fn) && !usadosP[p.id]).sort(ord)[0]; let mot = '';
if (!c) { c = membros0.filter((p) => livre(p, fn) && !usadosP[p.id])[0]; if (c) mot = 'Sugerido pelos dons de ' + c.nome.split(' ')[0]; }
const r = c ? { id: String(c.id), mot } : { id: '', mot: '' }; if (c) usadosP[c.id] = 1; porFn[fn] = r; return r;
};
if (objetivo) {
const hasT = (t) => base.some((e) => e.tipo === t);
const mi = () => base.findIndex((e) => e.tipo === 'mensagem');
if (/(ora[cç]|intercess|cura|enferm|doente|altar|clamor)/i.test(objetivo) && !hasT('intercessao')) base.splice(mi() + 1, 0, E('intercessao', 10, '', 'Convite para ficar em pé ou vir ao altar'));
if (/(m[uú]sica especial|solo|cantata|mensagem musical|apresenta)/i.test(objetivo) && !hasT('mensagem-musical')) base.splice(Math.max(mi(), 0), 0, E('mensagem-musical', 5, 'adoracao'));
if (/testemunh/i.test(objetivo) && !hasT('testemunho')) base.splice(Math.max(mi(), 0), 0, E('testemunho'));
if (/(salva[cç]|convers|evangel|aceitar jesus|decis)/i.test(objetivo) && !hasT('apelo')) base.splice(mi() + 1, 0, E('apelo'));
if (/(miss[oõ]|mission)/i.test(objetivo) && !hasT('compromisso-missionario')) base.splice(mi() + 1, 0, E('compromisso-missionario'));
if (/(gratid|a[cç][aã]o de gra[cç]as|agradec)/i.test(objetivo) && !hasT('oracao-gratidao')) antesDe(base, 'oferta', E('oracao-gratidao'));
if (/(crian[cç])/i.test(objetivo) && !hasT('apresentacao-criancas')) antesDe(base, 'mensagem', E('apresentacao-criancas'));
}
return base.map((e0) => {
const it = { id: Date.now() + Math.random(), tipo: e0.tipo, min: e0.min, mom: e0.mom || '', musicaId: '', texto: e0.texto || '', respId: '', motivo: '' };
if (e0.tipo === 'leitura') it.texto = sTexto || (sug && sug.texto) || e0.texto || '';
if (e0.tipo === 'chamada' && sug && sug.chamada) it.texto = sug.chamada;
if (e0.tipo === 'intercessao' && !it.texto) it.texto = 'Convite para ficar em pé ou vir ao altar';
if (e0.tipo === 'avisos') it.avisos = genAvisos();
if (MUS[e0.tipo] && !((e0.tipo === 'preludio' || e0.tipo === 'posludio') && !e0.mom)) { const c = ranking(e0.mom || ({ doxologia: 'final', posludio: 'final' })[e0.tipo] || 'adoracao', usadosM, novaUsada)[0]; if (c) { usadosM.push(String(c.m.id)); if (c.m.nova) novaUsada = true; it.musicaId = String(c.m.id); it.motivo = motivoDe(c); } }
if (escala(e0.tipo)) { const r = pickP(escala(e0.tipo)); it.respId = r.id; if (r.mot) it.motivo = (it.motivo ? it.motivo + ' · ' : '') + r.mot; }
return it;
});
};
const gerar = (mdKey, auto) => { if (!sel) return; const vi = auto ? varAuto() : (((lit.variacao !== undefined ? lit.variacao : -1) + 1) % VARS.length); putLit({ itens: gerarItens(mdKey, vi), variacao: vi, modelo: lit.modelo || '', status: 'rascunho' }); if (!auto) this.setState({ aviso: 'Nova proposta: ' + VARS[vi][0] + ', com outras músicas.' }); };
if (sel && !lits[culto] && this._gen !== culto) { this._gen = culto; setTimeout(() => gerar(modelo, true), 0); }
const mById = {}; musicas0.forEach((m) => { mById[String(m.id)] = m; });
const pById = {}; membros0.forEach((p) => { pById[String(p.id)] = p; });
const hin = (m) => m.hinario && m.numero ? m.hinario + ' ' + m.numero + ' · ' : '';
const musLabel = (m) => hin(m) + m.titulo + (m.tom ? ' (' + m.tom + ')' : '');
const musOpts = musicas0.slice().sort((a, b) => (a.titulo || '').localeCompare(b.titulo || '')).map((m) => ({ k: String(m.id), label: musLabel(m) + (m.nova ? ' · nova' : '') }));
const partOpts = equipe.concat(curItens().filter((it) => it.respId && pById[String(it.respId)] && !equipe.some((p) => String(p.id) === String(it.respId))).map((it) => pById[String(it.respId)])).filter((p, i, a) => a.indexOf(p) === i).map((p) => ({ k: String(p.id), label: p.nome }));
const setIt = (idx, patch) => { const a = curItens(); a[idx] = Object.assign({}, a[idx], patch); putItens(a); };
const totalMin = (lit.itens || []).reduce((s0, it) => s0 + (+it.min || 0), 0);
const hm = (n) => (n >= 60 ? Math.floor(n / 60) + 'h' + String(n % 60).padStart(2, '0') : n + ' min');
const fimHora = (ini, n) => { if (!ini) return ''; const t = +ini.slice(0, 2) * 60 + +ini.slice(3, 5) + n; return String(Math.floor(t / 60) % 24).padStart(2, '0') + 'h' + String(t % 60).padStart(2, '0'); };
const passa = totalMin - limite;
const tempo = { txt: totalMin ? 'Duração estimada ' + hm(totalMin) + (horaIni ? ' · ' + horaIni.replace(':', 'h') + ' às ' + fimHora(horaIni, totalMin) : '') + (passa > 0 ? ' · passa ' + passa + ' min do previsto (' + hm(limite) + ')' : '') : 'Informe os minutos de cada elemento', cor: passa > 0 ? '#D16F39' : '#5E6A62' };
const contaResp = {}; (lit.itens || []).forEach((it) => { if (it.respId && it.tipo !== 'cantico' && it.tipo !== 'avisos' && it.tipo !== 'chamada') contaResp[it.respId] = (contaResp[it.respId] || 0) + 1; });
const fnsDe = {}; (lit.itens || []).forEach((it) => { if (it.respId) { const f = escala(it.tipo) || it.tipo; (fnsDe[it.respId] = fnsDe[it.respId] || {})[f] = 1; } });
const linhaIt = (it) => { const mu = it.musicaId && mById[String(it.musicaId)]; return it.tipo === 'mensagem' ? sTitulo : mu ? musLabel(mu) : (it.tipo === 'avisos' ? '' : it.texto || ''); };
const alertasDe = (it) => { const p = it.respId ? pById[String(it.respId)] : null; const al = []; if (!p) return al;
if (sel && (p.indisp || []).indexOf(sel.iso) > -1) al.push(p.nome.split(' ')[0] + ' marcou esta data como indisponível');
if (Object.keys(fnsDe[it.respId] || {}).length > 1) al.push(p.nome.split(' ')[0] + ' está em mais de uma função');
return al; };
const respNome = (it) => it.respId && pById[String(it.respId)] ? pById[String(it.respId)].nome : (NEED[it.tipo] === 'pastor' ? 'Pastor' : '');
const detalhe = (it) => it.tipo === 'avisos' ? (avisosDe(it).length ? avisosDe(it).length + ' da agenda' : '') : linhaIt(it);
const novoItem = (k) => ({ id: Date.now() + Math.random(), tipo: k, min: DMIN[k], mom: MUS[k] ? 'adoracao' : '', musicaId: '', texto: '', respId: '' });
const soltar = (at) => {
const d = this._drag; this._drag = null; this.setState({ dropAt: null });
if (!d) return;
const a = curItens();
if (d.row !== undefined) { if (d.row === at || d.row + 1 === at) return; const [x] = a.splice(d.row, 1); a.splice(d.row < at ? at - 1 : at, 0, x); putItens(a); return; }
if (d.el) { const pos = Math.min(at, a.length); a.splice(pos, 0, novoItem(d.el)); putItens(a); if (MUS[d.el]) setTimeout(() => trocarMus(pos, curItens()[pos]), 0); }
};
const itens = (lit.itens || []).map((it, idx) => { const al = alertasDe(it); return {
n: String(idx + 1), nome: TL[it.tipo] || 'Elemento', det: detalhe(it), temDet: !!detalhe(it), resp: respNome(it), alerta: al.join(' · '), temAlerta: !!al.length,
border: idx ? '1px solid #F0F0F0' : '0', open: () => this.setState({ editIdx: idx, share: false, picker: false }),
wrap: 'display: flex; align-items: center; gap: 6px; border-top: ' + (st.dropAt === idx ? '2px solid #D16F39' : idx ? '1px solid #F0F0F0' : '2px solid transparent'),
drag: (e) => { this._drag = { row: idx }; try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'row'); } catch (err) {} },
over: (e) => { e.preventDefault(); e.stopPropagation(); if ((this.state || {}).dropAt !== idx) this.setState({ dropAt: idx }); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); soltar(idx); },
confirmando: st.delAsk === idx, delLabel: st.delAsk === idx ? 'Confirmar exclusão' : 'Excluir da ordem',
delStyle: 'height: 32px; min-width: 32px; flex-shrink: 0; padding: 0 6px; border: 0; border-radius: 8px; display: flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer; font: inherit; ' + (st.delAsk === idx ? 'background: #D16F39; color: #FFFFFF' : 'background: transparent; color: #C9CECB'),
del: () => { if ((this.state || {}).delAsk !== idx) { this.setState({ delAsk: idx }); clearTimeout(this._dt); this._dt = setTimeout(() => this.setState({ delAsk: null }), 4000); return; } putItens(curItens().filter((_, j) => j !== idx)); this.setState({ delAsk: null }); }
}; });
const ei = st.editIdx; const eIt = ei !== undefined && ei !== null ? (lit.itens || [])[ei] : null;
const trocarMus = (idx, it) => { const outros = curItens().filter((_, j) => j !== idx).map((x) => String(x.musicaId)).filter(Boolean); const novaOutro = curItens().some((x, j) => j !== idx && x.musicaId && mById[String(x.musicaId)] && mById[String(x.musicaId)].nova); const rk = ranking(it.mom || (mById[String(it.musicaId)] || {}).momento || 'adoracao', outros, novaOutro); if (!rk.length) return; const pos = rk.findIndex((c) => String(c.m.id) === String(it.musicaId)); const c = rk[(pos + 1) % rk.length]; setIt(idx, { musicaId: String(c.m.id), motivo: motivoDe(c) }); };
const grupoOpts = CAT.map(([g, list]) => ({ label: g, itens: list.map(([k, l]) => ({ k, label: l })) })).concat(ELC.length ? [{ label: 'Meus elementos', itens: ELC.map((e) => ({ k: e.k, label: e.label })) }] : []);
const ed = eIt ? (() => {
const it = eIt, idx = ei;
const outros = curItens().filter((_, j) => j !== idx).map((x) => String(x.musicaId)).filter(Boolean);
const sugM = MUS[it.tipo] ? ranking(it.mom || (mById[String(it.musicaId)] || {}).momento || 'adoracao', outros, false).filter((c) => String(c.m.id) !== String(it.musicaId)).slice(0, 3).map((c) => ({ label: c.m.titulo, pick: () => setIt(idx, { musicaId: String(c.m.id), motivo: motivoDe(c) }) })) : [];
return {
titulo: TL[it.tipo] || 'Elemento', tipo: it.tipo, onTipo: (e) => setIt(idx, { tipo: e.target.value, motivo: '', min: DMIN[e.target.value] }),
ehMusica: !!MUS[it.tipo], musicaId: it.musicaId ? String(it.musicaId) : '', onMusica: (e) => setIt(idx, { musicaId: e.target.value, motivo: '' }), trocar: () => trocarMus(idx, it), sugM, temSugM: !!sugM.length, motivo: it.motivo || '', temMotivo: !!it.motivo,
ehMensagem: it.tipo === 'mensagem', mensagem: sTitulo + (sTexto ? ' · ' + sTexto : ''),
ehAvisos: it.tipo === 'avisos', avisosList: it.tipo === 'avisos' ? avisosDe(it).map((txt, j) => ({ txt, remove: () => setIt(idx, { avisos: avisosDe(it).filter((_, q) => q !== j) }) })) : [],
addAviso: (e) => { const v = (e.target.value || '').trim(); if (!v) return; e.target.value = ''; setIt(idx, { avisos: avisosDe(it).concat([v]) }); }, regerar: () => setIt(idx, { avisos: genAvisos() }),
ehTexto: !MUS[it.tipo] && it.tipo !== 'mensagem' && it.tipo !== 'avisos', texto: it.texto || '', onTexto: (e) => setIt(idx, { texto: e.target.value }),
ph: it.tipo === 'leitura' || it.tipo === 'leitura-responsiva' ? 'Passagem, ex.: Sl 121' : 'Detalhe (opcional)',
temResp: NEED[it.tipo] !== 'pastor', respId: it.respId ? String(it.respId) : '', onResp: (e) => setIt(idx, { respId: e.target.value, motivo: '' }),
min: String(it.min === undefined ? (DMIN[it.tipo] || 0) : it.min), onMin: (e) => setIt(idx, { min: Math.max(0, +e.target.value || 0) }),
alerta: alertasDe(it).join(' · '), temAlerta: !!alertasDe(it).length,
up: () => { if (!idx) return; const a = curItens(); const t = a[idx - 1]; a[idx - 1] = a[idx]; a[idx] = t; putItens(a); this.setState({ editIdx: idx - 1 }); },
down: () => { const a = curItens(); if (idx >= a.length - 1) return; const t = a[idx + 1]; a[idx + 1] = a[idx]; a[idx] = t; putItens(a); this.setState({ editIdx: idx + 1 }); },
remove: () => { putItens(curItens().filter((_, j) => j !== idx)); this.setState({ editIdx: null }); }
}; })() : {};
// sugestões do agente (no máximo 3, um toque aplica)
const sugs = [];
if (sel && (lit.itens || []).length) {
const has = (t) => (lit.itens || []).some((x) => x.tipo === t);
const addAntes = (alvo, tipo, texto) => { const a = curItens(); const i = a.findIndex((x) => x.tipo === alvo); a.splice(i > -1 ? i + (alvo === 'mensagem' && tipo !== 'mensagem-musical' && tipo !== 'testemunho' ? 1 : 0) : a.length, 0, { id: Date.now(), tipo, min: DMIN[tipo], mom: '', musicaId: '', texto: texto || '', respId: '' }); putItens(a); };
if (objetivo) {
if (/(ora[cç]|intercess|cura|enferm|altar)/i.test(objetivo) && !has('intercessao')) sugs.push({ label: '+ Oração intercessória', pick: () => addAntes('mensagem', 'intercessao', 'Convite para ficar em pé ou vir ao altar') });
if (/(salva[cç]|convers|evangel)/i.test(objetivo) && !has('apelo')) sugs.push({ label: '+ Apelo / Convite', pick: () => addAntes('mensagem', 'apelo') });
if (/testemunh/i.test(objetivo) && !has('testemunho')) sugs.push({ label: '+ Testemunho', pick: () => addAntes('mensagem', 'testemunho') });
if (sug && sug.texto && !sTexto && !(lit.itens || []).some((x) => x.tipo === 'leitura' && x.texto)) sugs.push({ label: 'Leitura: ' + sug.texto, pick: () => { const a = curItens(); const i = a.findIndex((x) => x.tipo === 'leitura'); if (i > -1) { a[i] = Object.assign({}, a[i], { texto: sug.texto }); putItens(a); } else addAntes('mensagem', 'leitura', sug.texto); } });
}
(lit.itens || []).forEach((x, i) => { if (sugs.length >= 3 || !x.musicaId || !mById[String(x.musicaId)]) return; const m = mById[String(x.musicaId)]; if (usadaRecente(m)) sugs.push({ label: 'Trocar “' + m.titulo + '” (usada há pouco)', pick: () => trocarMus(i, x) }); });
const semResp = (lit.itens || []).filter((x) => escala(x.tipo) && !x.respId);
if (semResp.length && equipe.length && sugs.length < 3) sugs.push({ label: 'Escalar a equipe (' + semResp.length + ')', pick: () => { const novos = gerarItens(lit.modelo || modelo, lit.variacao || 0); const a = curItens().map((x) => { if (x.respId || !escala(x.tipo)) return x; const f = novos.find((y) => y.tipo === x.tipo && y.respId); return f ? Object.assign({}, x, { respId: f.respId }) : x; }); putItens(a); } });
if (passa > 0 && sugs.length < 3) sugs.push({ label: 'Passa ' + passa + ' min: ver minutos', pick: () => this.setState({ editIdx: (lit.itens || []).reduce((bi, x, i, arr) => (+x.min || 0) > (+arr[bi].min || 0) ? i : bi, 0) }) });
}
// painel de elementos
const q0 = norm(st.pq || '');
const pickerGrupos = grupoOpts.map((g) => ({ label: g.label, itens: g.itens.filter((o) => !q0 || norm(o.label).indexOf(q0) > -1).map((o) => ({ label: o.label, pick: () => { const a = curItens(); const at = st.insAt !== undefined && st.insAt !== null ? st.insAt : a.length; a.splice(at, 0, { id: Date.now(), tipo: o.k, min: DMIN[o.k], mom: MUS[o.k] ? 'adoracao' : '', musicaId: '', texto: '', respId: '' }); putItens(a); if (MUS[o.k]) setTimeout(() => trocarMus(at, curItens()[at]), 0); this.setState({ picker: false, pq: '', editIdx: null }); } })) })).filter((g) => g.itens.length);
const cq0 = norm(st.cq || '');
const colGrupos = grupoOpts.map((g) => ({ label: g.label.toUpperCase(), itens: g.itens.filter((o) => !cq0 || norm(o.label).indexOf(cq0) > -1).map((o) => ({ label: o.label,
drag: (e) => { this._drag = { el: o.k }; try { e.dataTransfer.effectAllowed = 'copy'; e.dataTransfer.setData('text/plain', o.label); } catch (err) {} },
add: () => { const a = curItens(); a.push(novoItem(o.k)); putItens(a); if (MUS[o.k]) setTimeout(() => trocarMus(a.length - 1, curItens()[a.length - 1]), 0); } })) })).filter((g) => g.itens.length);
const novoEl = st.novoEl || { label: '', grupo: 'Meus elementos', min: '5' };
// equipe do culto / WhatsApp
const nomeDia = sel ? DOWL[parse(sel.iso).getDay()].toLowerCase() + ', ' + dm(sel.iso) : '';
const grupos = {}; (lit.itens || []).forEach((it) => { if (!it.respId) return; const g = grupos[it.respId] = grupos[it.respId] || []; const l = it.tipo === 'cantico' ? 'Louvor' : TL[it.tipo]; if (g.indexOf(l) === -1) g.push(l); });
const marcaEnviada = () => { if ((lit.status || 'rascunho') !== 'enviada') putLit({ status: 'enviada' }); };
const equipeCulto = Object.keys(grupos).filter((id) => pById[id]).map((id) => {
const p = pById[id]; const d = (p.telefone || '').replace(/\D/g, '');
const txt = 'Olá, ' + p.nome.split(' ')[0] + '! Você está escalado(a) para o culto de ' + nomeDia + ' (' + (sel ? sel.label : '') + (horaIni ? ', ' + horaIni.replace(':', 'h') : '') + '): ' + grupos[id].join(', ') + '. Mensagem: ' + sTitulo + (sTexto ? ' (' + sTexto + ')' : '') + '. Deus abençoe!' + (form.nome ? ' ' + form.nome : '');
return { nome: p.nome, funcoes: grupos[id].join(' · '), temZap: d.length >= 10, semZap: d.length < 10 && !p.email, hasMail: !!p.email, mail: 'mailto:' + (p.email || '') + '?subject=' + encodeURIComponent('Escala do culto de ' + nomeDia) + '&body=' + encodeURIComponent(txt), zap: 'https://wa.me/55' + d + '?text=' + encodeURIComponent(txt), enviado: marcaEnviada };
});
// texto e PDF
const ordemTexto = () => (sel ? 'ORDEM DE CULTO · ' + dm(sel.iso) + ' · ' + sel.label + (horaIni ? ' · ' + horaIni.replace(':', 'h') : '') + '\n' + sTitulo + (sMeta ? ' (' + sMeta + ')' : '') + '\n\n' : '') + (allLits()[culto] || { itens: [] }).itens.map((it, k) => {
const det = linhaIt(it); const resp = it.respId && pById[String(it.respId)] ? ' · ' + pById[String(it.respId)].nome : '';
return (k + 1) + '. ' + TL[it.tipo] + (det ? ': ' + det : '') + resp + (it.tipo === 'avisos' ? avisosDe(it).map((a) => '\n   • ' + a).join('') : '');
}).join('\n');
const W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const cw = (ch, bold) => { let c = ch.charCodeAt(0); if (c > 126) c = ch.normalize('NFD').charCodeAt(0); const w = (c >= 32 && c <= 126) ? W[c - 32] : 556; return bold ? w * 1.06 : w; };
const WIN = { '“': 0x93, '”': 0x94, '‘': 0x91, '’': 0x92, '–': 0x96, '—': 0x97, '…': 0x85, '•': 0x95 };
const enc = (t) => { let o = ''; for (const ch of t) { let c = WIN[ch] !== undefined ? WIN[ch] : ch.charCodeAt(0); if (c > 255) c = 63; if (c === 40 || c === 41 || c === 92) o += '\\' + String.fromCharCode(c); else if (c < 32 || c > 126) o += '\\' + c.toString(8).padStart(3, '0'); else o += String.fromCharCode(c); } return o; };
const VERDE = '0.176 0.251 0.220', LARANJA = '0.820 0.435 0.224', TXT = '0.08 0.14 0.10', CINZA = '0.40 0.45 0.42';
const blocos = () => {
const b = [];
if (form.igreja) b.push({ t: form.igreja.toUpperCase(), s: 8, c: LARANJA, b: true, gap: 0 });
b.push({ t: 'Ordem de Culto', s: 17, c: VERDE, b: true, gap: 2 });
if (sel) b.push({ t: DOWL[parse(sel.iso).getDay()] + ', ' + dm(sel.iso) + '/' + sel.iso.slice(0, 4) + ' · ' + sel.label + (horaIni ? ' · ' + horaIni.replace(':', 'h') : ''), s: 9, c: CINZA, gap: 2 });
b.push({ line: true, gap: 8 });
b.push({ t: 'Mensagem: ' + sTitulo, s: 10.5, c: VERDE, b: true, gap: 0 });
if (sMeta) b.push({ t: sMeta, s: 9, c: CINZA, gap: 1 });
b.push({ line: true, gap: 8 });
(allLits()[culto] || { itens: [] }).itens.forEach((it, k) => {
const det = linhaIt(it); const resp = it.respId && pById[String(it.respId)] ? pById[String(it.respId)].nome : '';
b.push({ t: (k + 1) + '.  ' + TL[it.tipo], s: 10.5, c: VERDE, b: true, gap: k ? 7 : 0, ind: 0 });
if (det) b.push({ t: det, s: 10, c: TXT, gap: 1, ind: 14 });
if (it.tipo === 'avisos') avisosDe(it).forEach((a) => b.push({ t: '•  ' + a, s: 9.5, c: TXT, gap: 1, ind: 14, hang: 9 }));
if (resp) b.push({ t: resp, s: 9, c: LARANJA, gap: 1, ind: 14 });
});
return b;
};
const layout = (bl, colW, k) => {
const out = []; let y = 0;
const wid = (x, st0) => [...x].reduce((a, ch) => a + cw(ch, st0.b), 0) * st0.s * k / 1000;
bl.forEach((st0) => {
y += (st0.gap || 0) * k;
if (st0.line) { out.push({ line: true, y }); y += 8 * k; return; }
const words = st0.t.split(' '); let cur = ''; const lines = [];
words.forEach((w) => { const maxw = colW - ((st0.ind || 0) + (lines.length ? (st0.hang || 0) : 0)) * k; const tl = cur ? cur + ' ' + w : w; if (wid(tl, st0) > maxw && cur) { lines.push(cur); cur = w; } else cur = tl; }); if (cur) lines.push(cur);
lines.forEach((ln, li) => { y += st0.s * k * 1.32; out.push({ t: ln, y, s: st0.s * k, c: st0.c, f: st0.b ? 'F2' : 'F1', x: ((st0.ind || 0) + (li ? (st0.hang || 0) : 0)) * k }); });
});
return { out, h: y };
};
const draw = (lay, x0, top, colW) => lay.out.map((o) => o.line ? '0.82 0.82 0.82 RG 0.5 w ' + x0 + ' ' + (top - o.y).toFixed(1) + ' m ' + (x0 + colW) + ' ' + (top - o.y).toFixed(1) + ' l S' : o.c + ' rg BT /' + o.f + ' ' + o.s.toFixed(2) + ' Tf ' + (x0 + o.x).toFixed(1) + ' ' + (top - o.y).toFixed(1) + ' Td (' + enc(o.t) + ') Tj ET');
const pdfBytes = (PW, PH, ops) => {
const content = ops.join('\n'); const objs = [];
const add = (s0) => { objs.push(s0); return objs.length; };
const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'), f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
const cid = add('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
const pg = add('<< /Type /Page /Parent 5 0 R /MediaBox [0 0 ' + PW + ' ' + PH.toFixed(0) + '] /Resources << /Font << /F1 ' + f1 + ' 0 R /F2 ' + f2 + ' 0 R >> >> /Contents ' + cid + ' 0 R >>');
add('<< /Type /Pages /Kids [' + pg + ' 0 R] /Count 1 >>'); const cat = add('<< /Type /Catalog /Pages 5 0 R >>');
let out = '%PDF-1.4\n'; const offs = [];
objs.forEach((o, i) => { offs.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
const xref = out.length;
out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + cat + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF';
const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255; return bytes;
};
const pdfPapel = () => {
const PW = 842, PH = 595, M = 36, colW = PW / 2 - 2 * M; const bl = blocos();
let k = 1.15, lay = layout(bl, colW, k); while (lay.h > PH - 2 * M && k > 0.55) { k -= 0.03; lay = layout(bl, colW, k); }
const ops = draw(lay, M, PH - M, colW).concat(draw(lay, PW / 2 + M, PH - M, colW));
ops.push('0.75 0.75 0.75 RG 0.5 w [3 3] 0 d ' + PW / 2 + ' 18 m ' + PW / 2 + ' ' + (PH - 18) + ' l S [] 0 d');
return pdfBytes(PW, PH, ops);
};
const pdfCelular = () => {
const PW = 360, M = 22, colW = PW - 2 * M; const lay = layout(blocos(), colW, 1.35);
const PH = Math.max(640, lay.h + 2 * M);
return pdfBytes(PW, PH, ['1 1 1 rg 0 0 ' + PW + ' ' + PH.toFixed(0) + ' re f'].concat(draw(lay, M, PH - M, colW)));
};
const baixar = (bytes, suf) => {
const blob = new Blob([bytes], { type: 'application/pdf' }); const url = URL.createObjectURL(blob);
const nome = 'Ordem de Culto ' + (sel ? sel.iso.slice(8, 10) + '-' + sel.iso.slice(5, 7) + '-' + sel.iso.slice(0, 4) + ' ' + sel.label : '') + suf + '.pdf';
const a = document.createElement('a'); a.href = url; a.download = nome.replace(/[^\w\sÀ-ÿ.-]/g, '').trim(); a.rel = 'noopener';
document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
};
// modelos
const mdTab = st.mdTab || 'manha';
const mdCur = () => (((this.state && this.state.modelos) || modelos)[mdTab] || MD_DEF[mdTab]).slice();
const putMd = (arr) => saveK('pastorall-modelos-culto', Object.assign({}, (this.state && this.state.modelos) || modelos, { [mdTab]: arr }), 'modelos');
const setMd = (idx, patch) => { const a = mdCur(); a[idx] = Object.assign({}, a[idx], patch); putMd(a); };
const mdList = modelos[mdTab] || MD_DEF[mdTab];
const mdItens = mdList.map((e0, idx) => ({
n: String(idx + 1), tipo: e0.tipo, mom: e0.mom || 'adoracao', min: String(e0.min || 0), border: idx ? '1px solid #F0F0F0' : '0', ehMusica: e0.tipo === 'cantico',
onTipo: (e) => setMd(idx, { tipo: e.target.value, min: DMIN[e.target.value], mom: e.target.value === 'cantico' ? 'adoracao' : '' }), onMom: (e) => setMd(idx, { mom: e.target.value }), onMin: (e) => setMd(idx, { min: Math.max(0, +e.target.value || 0) }),
up: () => { if (!idx) return; const a = mdCur(); const t = a[idx - 1]; a[idx - 1] = a[idx]; a[idx] = t; putMd(a); },
down: () => { const a = mdCur(); if (idx >= a.length - 1) return; const t = a[idx + 1]; a[idx + 1] = a[idx]; a[idx] = t; putMd(a); },
remove: () => putMd(mdCur().filter((_, j) => j !== idx))
}));
const mdMin = mdList.reduce((s0, e0) => s0 + (+e0.min || 0), 0);
// músicas
const qm = norm(st.qm || '');
const musicas = musicas0.filter((m) => !qm || norm([m.titulo, m.autor, m.temas, m.hinario, m.numero].join(' ')).indexOf(qm) > -1).sort((a, b) => (a.titulo || '').localeCompare(b.titulo || '')).map((m, k) => ({
titulo: hin(m) + (m.titulo || 'Sem título'), sub: [m.autor, m.tom ? 'Tom ' + m.tom : '', ML[m.momento], m.nova ? 'Nova' : ''].filter(Boolean).join(' · '),
temas: m.temas || '', uso: usoTxt('m' + m.id) || 'Ainda não usada', border: k ? '1px solid #F0F0F0' : '0',
open: () => this.setState({ formOpen: true, kind: 'musica', editId: m.id, confirmDel: false, nf: Object.assign({ titulo: '', autor: '', tom: '', temas: '', momento: 'adoracao', link: '', hinario: '', numero: '', nova: false }, m) })
}));
// participantes (vêm do Cadastro de Membros)
const parts = equipe.slice().sort((a, b) => (a.nome || '').localeCompare(b.nome || '')).map((p, k) => ({
nome: p.nome || 'Sem nome', ini: ini(p.nome), funcoes: (p.servir || []).map((f) => FL[f]).filter(Boolean).join(' · '),
sub: [(p.disp || []).length ? 'Disponível: ' + p.disp.map((d) => DISP.find((x) => x[0] === d)[1]).join(', ') : '', p.dons, (p.indisp || []).filter((d) => d >= TODAY).length ? 'Indisponível: ' + p.indisp.filter((d) => d >= TODAY).map(dm).join(', ') : ''].filter(Boolean).join(' · '),
uso: [(mes[p.id] ? mes[p.id] + '× em ' + MESL[+mesSel.slice(5, 7) - 1] : ''), usoTxt('p' + p.id)].filter(Boolean).join(' · ') || 'Ainda não serviu', border: k ? '1px solid #F0F0F0' : '0',
open: () => this.setState({ formOpen: true, kind: 'part', editId: p.id, confirmDel: false, nf: { membroId: String(p.id), servir: (p.servir || []).slice(), disp: (p.disp || []).slice(), dons: p.dons || '', indisp: (p.indisp || []).slice() } })
}));
const sugDons = membros0.filter((p) => ativo(p) && !(p.servir || []).length && (p.dons || '').trim()).map((p) => ({ nome: p.nome, dons: p.dons, open: () => this.setState({ formOpen: true, kind: 'part', editId: p.id, confirmDel: false, nf: { membroId: String(p.id), servir: [], disp: [], dons: p.dons || '', indisp: (p.indisp || []).slice() } }) }));
const nf = st.nf || {};
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
['titulo', 'autor', 'tom', 'temas', 'momento', 'link', 'hinario', 'numero', 'dons'].forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.value }); });
const kind = st.kind || 'musica';
const toggler = (field, opts) => opts.map(([k, label]) => { const on = (nf[field] || []).indexOf(k) > -1; return { label, pressed: String(on), style: tabStyle(on), toggle: () => { const cur = ((this.state && this.state.nf) || nf)[field] || []; setNf({ [field]: on ? cur.filter((x) => x !== k) : cur.concat([k]) }); } }; });
const irPara = (pg) => { try { window.PStore.setItem('pastorall-ir', pg); window.dispatchEvent(new Event('pastorall-ir')); } catch (e) {} };
const st0 = lit.status || 'rascunho';
const enviada = () => { if (st0 !== 'enviada') putLit({ status: 'enviada' }); };
const VOLTA = { musicas: 'Músicas', participantes: 'Equipe', modelos: 'Modelos' };
return {
voltar: () => this.setState({ tab: 'ordem' }), subTitulo: VOLTA[tab] || '',
irMusicas: () => this.setState({ tab: 'musicas' }), irEquipe: () => this.setState({ tab: 'participantes' }), irModelos: () => this.setState({ tab: 'modelos', mdTab: modelo }),
colGrupos, cq: st.cq || '', onCq: (e) => this.setState({ cq: e.target.value }),
overFim: (e) => { e.preventDefault(); const n = (lit.itens || []).length; if ((this.state || {}).dropAt !== n) this.setState({ dropAt: n }); },
dropFim: (e) => { e.preventDefault(); soltar((lit.itens || []).length); },
dragFim: () => { this._drag = null; if ((this.state || {}).dropAt !== null && (this.state || {}).dropAt !== undefined) this.setState({ dropAt: null }); },
gerarOrdem: () => { gerar(modelo, false); this.setState({ aviso: '' }); },
sugs, temSugs: !!sugs.length,
ed, editOpen: !!eIt, fecharEd: () => this.setState({ editIdx: null }), grupoOpts,
abrirPicker: () => this.setState({ picker: true, insAt: null, pq: '', editIdx: null, share: false }), fecharPicker: () => this.setState({ picker: false }), pickerOpen: !!st.picker,
pq: st.pq || '', onPq: (e) => this.setState({ pq: e.target.value }), pickerGrupos, semPicker: !pickerGrupos.length,
novoEl, onNovoEl: { label: (e) => this.setState({ novoEl: Object.assign({}, novoEl, { label: e.target.value }) }), min: (e) => this.setState({ novoEl: Object.assign({}, novoEl, { min: e.target.value }) }) },
criarEl: () => { const v = (this.state && this.state.novoEl) || novoEl; const label = (v.label || '').trim(); if (!label) return; const k = 'c' + Date.now(); saveK('pastorall-elementos', ELC.concat([{ k, label, min: +v.min || 5 }]), 'elementos'); const a = curItens(); a.push({ id: Date.now(), tipo: k, min: +v.min || 5, mom: '', musicaId: '', texto: '', respId: '' }); putItens(a); this.setState({ picker: false, novoEl: null }); },
totalTxt: totalMin ? hm(totalMin) + (horaIni ? ' · termina ' + fimHora(horaIni, totalMin) : '') + (passa > 0 ? ' · passa ' + passa + ' min' : '') : '', totalCor: passa > 0 ? '#D16F39' : '#5E6A62',
prontaLabel: st0 === 'enviada' ? '✓ Enviada à equipe' : st0 === 'pronta' ? '✓ Pronta' : 'Marcar como pronta',
prontaStyle: 'height: 44px; padding: 0 18px; border-radius: 12px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ' + (st0 === 'rascunho' ? 'border: 1px solid #2D4038; background: #FFFFFF; color: #2D4038' : 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF'),
togglePronta: () => putLit({ status: st0 === 'rascunho' ? 'pronta' : 'rascunho' }),
shareOpen: !!st.share, toggleShare: () => this.setState({ share: !st.share, salvarMd: false }),
shPapel: () => { baixar(pdfPapel(), ''); enviada(); this.setState({ share: false }); }, shCel: () => { baixar(pdfCelular(), ' celular'); enviada(); this.setState({ share: false }); },
shCopiar: () => { const t = ordemTexto(); this.setState({ share: false }); try { navigator.clipboard.writeText(t).then(() => { enviada(); this.setState({ aviso: 'Texto copiado. É só colar no grupo da equipe.' }); }, () => this.setState({ aviso: 'Não consegui copiar automaticamente.' })); } catch (err) { this.setState({ aviso: 'Não consegui copiar automaticamente.' }); } },
shEquipe: () => this.setState({ share: false, equipeOpen: true }), equipeOpen: !!st.equipeOpen, fecharEquipe: () => this.setState({ equipeOpen: false }),
salvarMdOpen: !!st.salvarMd, naoSalvarMd: !st.salvarMd, abrirSalvarMd: () => this.setState({ salvarMd: true, nomeMd: '' }), nomeMd: st.nomeMd || '', onNomeMd: (e) => this.setState({ nomeMd: e.target.value }),
salvarMd: () => { const nome = ((this.state && this.state.nomeMd) || '').trim(); if (!nome || !(lit.itens || []).length) return; const k = 'u' + Date.now(); saveK('pastorall-modelos-culto', Object.assign({}, (this.state && this.state.modelos) || modelos, { [k]: curItens().map((x) => ({ tipo: x.tipo, min: x.min, mom: x.mom || '', texto: x.tipo === 'leitura' || x.tipo === 'avisos' ? '' : (x.texto || '') })) }), 'modelos'); saveK('pastorall-modelos-nomes', Object.assign({}, MDX0, { [k]: nome }), 'mdNomes'); this.setState({ share: false, salvarMd: false, aviso: 'Modelo “' + nome + '” salvo. Ele aparece em Modelos.' }); },
tabOrdem: tab === 'ordem', naoOrdem: tab !== 'ordem', tabModelos: tab === 'modelos', tabMusicas: tab === 'musicas', tabParts: tab === 'participantes',
culto, cultos, onCulto: (e) => this.setState({ culto: e.target.value, aviso: '' }),
msg: { cabeca: sel ? (posC === 0 && sel.iso >= TODAY ? 'Próximo culto: ' : 'Culto: ') + sel.label + ' · ' + dm(sel.iso) + (horaIni ? ' · ' + horaIni.replace(':', 'h') : '') : 'Nenhum culto planejado', titulo: sel ? ((selDoc && selDoc.titulo) || sel.title || 'Tema ainda não planejado') : 'Planeje os sermões na Agenda Homilética', sub: sMeta || '' },
cultoAnt: () => { if (posC > 0) this.setState({ culto: lista[posC - 1].key, aviso: '' }); }, cultoProx: () => { if (posC < lista.length - 1) this.setState({ culto: lista[posC + 1].key, aviso: '' }); },
semAnt: posC <= 0, semProx: posC < 0 || posC >= lista.length - 1,
variacaoTxt: sel && lit.variacao !== undefined ? 'Proposta: ' + VARS[lit.variacao][0] + '. A estrutura muda a cada culto para não virar rotina.' : '',
situacoes: [['rascunho', 'Rascunho'], ['pronta', 'Pronta'], ['enviada', 'Enviada']].map(([k, label]) => { const on = (lit.status || 'rascunho') === k; return { label, pressed: String(on), style: tabStyle(on), pick: () => putLit({ status: k }) }; }),
tempo, modelo, modelosOpts: MD_NOMES.map(([k, label]) => ({ k, label: label + (k === autoModelo() ? ' (sugerido)' : '') })),
onModelo: (e) => { const v = e.target.value; const vi = lit.variacao !== undefined ? lit.variacao : varAuto(); putLit({ modelo: v, itens: gerarItens(v, vi), variacao: vi, status: 'rascunho' }); this.setState({ aviso: 'Liturgia refeita pelo modelo ' + MDN[v] + '.' }); },
gerar: () => gerar(modelo, false),
objetivo, onObjetivo: (e) => putLit({ objetivo: e.target.value }),
temSug: !!sug, sugTxt: sug ? 'O agente vai considerar: ' + sug.temas.slice(0, 3).map(bon).join(', ') + (sug.texto ? ' · Texto sugerido: ' + sug.texto : '') + (sug.chamada ? ' · ' + sug.chamada : '') : '',
gerarObj: () => { gerar(modelo, false); this.setState({ aviso: 'Proposta montada a partir do objetivo. Revise e ajuste.' }); },
pdfPapel: () => baixar(pdfPapel(), ''), pdfCel: () => baixar(pdfCelular(), ' celular'), _pdfPapel: pdfPapel, _pdfCel: pdfCelular, _texto: ordemTexto,
copiar: () => { const t = ordemTexto(); try { navigator.clipboard.writeText(t).then(() => this.setState({ aviso: 'Texto copiado. É só colar no grupo da equipe.' }), () => this.setState({ aviso: 'Não consegui copiar automaticamente.' })); } catch (err) { this.setState({ aviso: 'Não consegui copiar automaticamente.' }); } },
tipos: TIPOS.map(([k, label]) => ({ k, label })), momOpts: MOM.map(([k, label]) => ({ k, label })), musOpts, partOpts, itens, semItens: !itens.length,
addItem: () => putItens(curItens().concat([{ id: Date.now(), tipo: 'cantico', min: 5, mom: 'adoracao', musicaId: '', texto: '', respId: '' }])),
temAviso: !!st.aviso, aviso: st.aviso || '',
equipeCulto, semEquipeCulto: !equipeCulto.length, semEquipeTxt: equipe.length ? 'Ninguém escalado neste culto ainda.' : 'Ninguém escalado. Quando os membros tiverem funções marcadas no cadastro, o agente distribui e você avisa cada um por aqui.',
mdTabs: MD_NOMES.map(([k, label]) => ({ label, pressed: String(k === mdTab), style: tabStyle(k === mdTab), toggle: () => this.setState({ mdTab: k }) })),
mdItens, mdTotal: mdList.length + ' elementos · ' + hm(mdMin),
mdAdd: () => putMd(mdCur().concat([E('cantico', 5, 'adoracao')])),
mdReset: () => { if (MD_DEF[mdTab]) putMd(MD_DEF[mdTab].slice()); },
mdCustom: !MD_DEF[mdTab], mdPadrao: !!MD_DEF[mdTab],
mdExcluir: () => { const nm = Object.assign({}, MDX0); delete nm[mdTab]; saveK('pastorall-modelos-nomes', nm, 'mdNomes'); const mm = Object.assign({}, (this.state && this.state.modelos) || modelos); delete mm[mdTab]; saveK('pastorall-modelos-culto', mm, 'modelos'); this.setState({ mdTab: 'manha' }); },
mdUsar: () => { if (!sel) return; putLit({ modelo: mdTab, itens: gerarItens(mdTab, 0), variacao: 0, status: 'rascunho' }); this.setState({ tab: 'ordem', aviso: 'Ordem montada pelo modelo ' + MDN[mdTab] + '.' }); },
mdUsarLabel: sel ? 'Usar no culto de ' + dm(sel.iso) : 'Usar no culto',
qm: st.qm || '', onQm: (e) => this.setState({ qm: e.target.value }), musicas, semMusicas: !musicas.length,
novaMusica: () => this.setState({ formOpen: true, kind: 'musica', editId: null, confirmDel: false, nf: { titulo: '', autor: '', tom: '', temas: '', momento: 'adoracao', link: '', hinario: '', numero: '', nova: false } }),
parts, semParts: !parts.length, partResumo: equipe.length ? equipe.length + (equipe.length > 1 ? ' pessoas' : ' pessoa') + ' na equipe de culto' : 'A equipe vem do Cadastro de Membros',
sugDons, temSugDons: !!sugDons.length,
irCadastro: () => irPara('Cadastro de Membros'),
novoPart: () => this.setState({ formOpen: true, kind: 'part', editId: null, confirmDel: false, nf: { membroId: '', servir: [], disp: [], dons: '', indisp: [] } }),
escolherMembro: kind === 'part' && !st.editId,
membrosFora: membros0.filter((p) => ativo(p) && !(p.servir || []).length).sort((a, b) => (a.nome || '').localeCompare(b.nome || '')).map((p) => ({ k: String(p.id), label: p.nome })),
onMembro: (e) => { const p = pById[e.target.value]; setNf({ membroId: e.target.value, dons: (p && p.dons) || '', indisp: (p && p.indisp) || [] }); },
funcOpts: toggler('servir', FUN), dispOpts: toggler('disp', DISP),
indispList: (nf.indisp || []).slice().sort().map((d) => ({ label: dm(d) + '/' + d.slice(2, 4), remove: () => setNf({ indisp: (((this.state && this.state.nf) || nf).indisp || []).filter((x) => x !== d) }) })),
addIndisp: (e) => { const v = e.target.value; if (!v) return; const cur = ((this.state && this.state.nf) || nf).indisp || []; if (cur.indexOf(v) === -1) setNf({ indisp: cur.concat([v]) }); e.target.value = ''; },
formOpen: !!st.formOpen, formMusica: kind === 'musica', formPart: kind === 'part', editing: !!st.editId,
formTitle: kind === 'musica' ? (st.editId ? 'Editar música' : 'Nova música') : (st.editId ? (pById[String(st.editId)] || {}).nome || 'Participante' : 'Adicionar à equipe'),
nf, onNf, onNova: (e) => setNf({ nova: !!e.target.checked }),
closeForm: () => this.setState({ formOpen: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {}; const v = Object.assign({}, cur.nf || {});
if ((cur.kind || 'musica') === 'musica') {
const next = cur.editId ? musicas0.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : musicas0.concat([Object.assign(v, { id: Date.now() })]);
saveK('pastorall-musicas', next, 'musicas');
} else {
const id = cur.editId || +v.membroId || v.membroId; if (!id) { this.setState({ formOpen: false }); return; }
const next = membros0.map((m) => String(m.id) === String(id) ? Object.assign({}, m, { servir: v.servir || [], disp: v.disp || [], dons: v.dons || '', indisp: v.indisp || [] }) : m);
saveK('pastorall-membros', next, 'membros');
try { window.dispatchEvent(new Event('pastorall-membros-salva')); } catch (err) {}
}
this.setState({ formOpen: false });
},
delLabel: kind === 'part' ? (st.confirmDel ? 'Confirmar' : 'Tirar da equipe') : (st.confirmDel ? 'Confirmar exclusão' : 'Excluir'),
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {}; if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
if ((cur.kind || 'musica') === 'musica') saveK('pastorall-musicas', musicas0.filter((x) => x.id !== cur.editId), 'musicas');
else { saveK('pastorall-membros', membros0.map((m) => m.id === cur.editId ? Object.assign({}, m, { servir: [] }) : m), 'membros'); try { window.dispatchEvent(new Event('pastorall-membros-salva')); } catch (err) {} }
this.setState({ formOpen: false, confirmDel: false });
}
};
}
}

return Component;
} };
PAGES["Main"] = { tree: [["div",{"style":"display: flex; flex-direction: column; min-height: 100vh; background: #FAFAFA; color: #14231A; font-family: Inter, system-ui, sans-serif"},[["header",{"class":"pa-top","style":"position: relative; z-index: 40; height: 64px; flex-shrink: 0; box-sizing: border-box; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #FFFFFF; border-bottom: 1px solid #E5E5E5"},[["span",{"style":"display: flex; align-items: center; gap: 10px"},[["button",{"type":"button","class":"pa-burger","data-pa-menu":"1","aria-label":"Abrir menu"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M4 7h16M4 12h16M4 17h16"},[]]]]]],["span",{"style":"display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; color: #2D4038"},[["span",{"style":"width: 8px; height: 8px; border-radius: 50%; background: #D16F39"},[]],["span",{},["Pastor",["span",{"style":"color: #D16F39"},["all"]]]]]]]],["div",{"style":"display: flex; align-items: center; gap: 12px"},[["button",{"type":"button","aria-label":"Buscar","onClick":["$","openBusca"],"class":"pa-buscabtn","style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px"},[["svg",{"width":"17","height":"17","viewBox":"0 0 24 24","fill":"none","stroke":"#2D4038","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["circle",{"cx":"11","cy":"11","r":"7"},[]],["path",{"d":"M20 20l-3.5-3.5"},[]]]],["span",{"class":"pa-buscatxt"},["Buscar"]]]],["div",{"style":"position: relative"},[["button",{"type":"button","aria-label":"Notificações","aria-expanded":["$","notifExpanded"],"onClick":["$","toggleNotif"],"style":"position: relative; width: 40px; height: 40px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"},[]],["path",{"d":"M10 20a2 2 0 0 0 4 0"},[]]]],["sc-if",{"value":["$","temNotif"]},[["span",{"style":"position: absolute; top: -6px; right: -6px; min-width: 18px; height: 18px; padding: 0 5px; box-sizing: border-box; border-radius: 999px; background: #D16F39; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center"},[{"t":["$","notifCount"]}]]]]]],["sc-if",{"value":["$","notifOpen"]},[["div",{"role":"dialog","aria-label":"Notificações","style":"position: absolute; top: 48px; right: 0; width: 340px; max-width: 86vw; max-height: 70vh; overflow-y: auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 16px; box-shadow: 0 16px 40px rgba(20, 35, 26, 0.14); padding: 8px 16px"},[["h2",{"style":"margin: 0; padding: 10px 0 6px; font-size: 14px; font-weight: 700; color: #2D4038"},["Notificações"]],["sc-for",{"list":["$","notifs"],"as":"n"},[["button",{"type":"button","onClick":["$","n.go"],"style":"display: flex; gap: 10px; width: 100%; padding: 10px 0; border: 0; border-top: 1px solid #F0F0F0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 6px; height: 6px; margin-top: 7px; flex-shrink: 0; border-radius: 50%; background: #D16F39"},[]],["span",{"style":"display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-size: 13px; font-weight: 600"},[{"t":["$","n.txt"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","n.sub"]}]]]]]]]],["sc-if",{"value":["$","semNotif"]},[["p",{"style":"margin: 0; padding: 12px 0; font-size: 13px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nada por agora."]]]]]]]]]],["button",{"type":"button","class":"pa-oracao","onClick":["$","openOracao"],"style":"height: 40px; padding: 0 16px; border: 0; border-radius: 10px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Motivo de Oração"]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; flex: 1"},[["div",{"class":"pa-veu"},[]],["nav",{"aria-label":"Menu principal","class":"pa-nav","style":"flex: 1 1 220px; box-sizing: border-box; background: #FFFFFF; border-right: 1px solid #E5E5E5; padding: 32px 20px; display: flex; flex-direction: column; gap: 40px"},[["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["sc-for",{"list":["$","menu"],"as":"item"},[["sc-if",{"value":["$","item.active"]},[["button",{"type":"button","aria-current":"page","aria-expanded":["$","item.expanded"],"onClick":["$","item.pick"],"style":"display: flex; align-items: center; gap: 10px; width: 100%; padding: 11px 12px; border: 1px solid #2D4038; border-radius: 10px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 500; text-align: left; cursor: pointer"},[["span",{"style":"width: 4px; height: 4px; border-radius: 50%; background: #D16F39"},[]],{"t":["$","item.label"]},["sc-if",{"value":["$","item.hasSub"]},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":["$$",["margin-left: auto; transition: transform .2s; transform: rotate(",["$","item.rot"],"deg)"]]},[["path",{"d":"M6 9l6 6 6-6"},[]]]]]]]]]],["sc-if",{"value":["$","item.inactive"]},[["button",{"type":"button","class":"menu-item","aria-expanded":["$","item.expanded"],"onClick":["$","item.pick"],"style":"display: flex; align-items: center; gap: 10px; width: 100%; padding: 11px 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; text-align: left; cursor: pointer"},[["span",{"class":"menu-dot","style":"width: 4px; height: 4px; border-radius: 50%; background: #B5B5B5"},[]],{"t":["$","item.label"]},["sc-if",{"value":["$","item.hasSub"]},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":["$$",["margin-left: auto; transition: transform .2s; transform: rotate(",["$","item.rot"],"deg)"]]},[["path",{"d":"M6 9l6 6 6-6"},[]]]]]]]]]],["sc-if",{"value":["$","item.showSub"]},[["div",{"style":"display: flex; flex-direction: column; gap: 4px; margin: 8px 0 12px 14px; padding-left: 12px; border-left: 1px solid #E5E5E5"},[["sc-for",{"list":["$","item.subs"],"as":"sub"},[["sc-if",{"value":["$","sub.active"]},[["button",{"type":"button","aria-current":"page","onClick":["$","sub.pick"],"style":"display: flex; align-items: center; gap: 8px; width: 100%; padding: 12px 10px; border: 0; border-bottom: 1px solid #E5E5E5; border-radius: 0; background: transparent; color: #2D4038; font: inherit; font-size: 13px; font-weight: 600; text-align: left; cursor: pointer"},[["span",{"style":"width: 4px; height: 4px; border-radius: 50%; background: #D16F39"},[]],{"t":["$","sub.label"]}]]]],["sc-if",{"value":["$","sub.inactive"]},[["button",{"type":"button","class":"sub-item","onClick":["$","sub.pick"],"style":"display: flex; align-items: center; gap: 8px; width: 100%; padding: 12px 10px; border: 0; border-bottom: 1px solid #E5E5E5; border-radius: 0; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; text-align: left; cursor: pointer"},[["span",{"class":"sub-dot","style":"width: 4px; height: 4px; border-radius: 50%; background: #B5B5B5"},[]],{"t":["$","sub.label"]}]]]]]]]]]]]]]],["div",{"style":"margin-top: auto; padding-top: 16px; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","class":"profile-btn","onClick":["$","goPerfil"],"aria-current":["$","perfilCurrent"],"style":"display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px; border: 0; border-radius: 10px; background: transparent; font: inherit; text-align: left; cursor: pointer"},[["sc-if",{"value":["$","temFoto"]},[["img",{"src":["$","foto"],"alt":"","style":"width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%; object-fit: cover"},[]]]],["sc-if",{"value":["$","semFoto"]},[["span",{"style":"width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%; background: #2D4038; color: #FFFFFF; font-size: 13px; display: flex; align-items: center; justify-content: center"},[{"t":["$","initial"]}]]]],["span",{"style":"display: flex; flex-direction: column; gap: 2px; min-width: 0"},[["span",{"style":"font-size: 13px; color: #14231A; font-weight: 600"},[{"t":["$","pastorName"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},["Editar perfil"]]]]]],["button",{"type":"button","class":"pa-sair","data-pa-conta":"1"},["Conta e dados"]],["button",{"type":"button","class":"pa-sair","data-pa-lembretes":"1"},["Lembretes neste aparelho"]],["button",{"type":"button","class":"pa-sair","data-pa-sair":"1"},["Sair"]]]]]],["main",{"class":"pa-main","style":"flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 48px 40px 72px"},[["sc-if",{"value":["$","showHome"]},[["div",{"style":"max-width: 1160px"},[["div",{"class":"bento","style":"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px"},[["section",{"style":"grid-column: 1 / 3; grid-row: 1; background: #2D4038; color: #FFFFFF; border-radius: 20px; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; min-height: 180px; box-sizing: border-box"},[["span",{"style":"font-size: 13px; color: #C5D0CB"},[{"t":["$","hoje"]}]],["div",{"style":"display: flex; flex-direction: column; gap: 8px"},[["h1",{"style":"margin: 0; font-size: 34px; font-weight: 700; letter-spacing: -0.02em"},[{"t":["$$",[["$","saudacao"],", ",["$","greetName"],"."]]}]],["span",{"style":"font-size: 14px; color: #E3E9E6"},[{"t":["$","fraseSemana"]}]]]]]],["button",{"type":"button","onClick":["$","goAgenda"],"class":"serie-card","style":"grid-column: 3 / 5; grid-row: 1; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; box-sizing: border-box; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$$",["Você vai pregar · ",["$","sermao.when"]]]}]],["span",{"style":"display: flex; flex-direction: column; gap: 6px"},[["span",{"style":"font-size: 24px; font-weight: 700; letter-spacing: -0.01em; color: #2D4038"},[{"t":["$","sermao.title"]}]],["span",{"style":"font-size: 14px; color: #5E6A62"},[{"t":["$","sermao.meta"]}]],["span",{"style":"font-size: 13px; color: #D16F39; font-weight: 600"},[{"t":["$","sermao.lit"]}]]]]]],["div",{"style":"grid-column: 1 / 5; grid-row: 2; min-width: 0"},[["dc-import",{"name":"Agente"},[]]]],["section",{"style":"grid-column: 1 / 3; grid-row: 3; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 26px 28px; display: flex; flex-direction: column; box-sizing: border-box"},[["h2",{"style":"margin: 0; padding-bottom: 12px; font-size: 15px; font-weight: 700"},["Hoje"]],["sc-for",{"list":["$","hojeLista"],"as":"e"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 11px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 48px; flex-shrink: 0; font-size: 13px; font-weight: 600; color: #2D4038"},[{"t":["$","e.hora"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"},[["span",{"style":"font-size: 15px"},[{"t":["$","e.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","e.sub"]}]]]]]]]],["sc-if",{"value":["$","hojeVazio"]},[["p",{"style":"margin: 0; padding: 12px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nada marcado hoje. Bom dia para visitas e estudo."]]]]]],["section",{"style":"grid-column: 3 / 5; grid-row: 3; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 26px 28px; display: flex; flex-direction: column; box-sizing: border-box"},[["h2",{"style":"margin: 0; padding-bottom: 12px; font-size: 15px; font-weight: 700"},["Próximos 7 dias"]],["sc-for",{"list":["$","semana"],"as":"e"},[["div",{"style":"display: flex; gap: 16px; padding: 11px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 56px; flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","e.dia"]}]],["span",{"style":"flex: 1; min-width: 0; font-size: 14px"},[{"t":["$","e.titulo"]}]],["span",{"style":"font-size: 13px; color: #5E6A62; white-space: nowrap"},[{"t":["$","e.hora"]}]]]]]],["sc-if",{"value":["$","semanaVazia"]},[["p",{"style":"margin: 0; padding: 12px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nada agendado."]]]]]]]]]]]],["sc-if",{"value":["$","showAgenda"]},[["dc-import",{"name":"AgendaHomiletica"},[]]]],["sc-if",{"value":["$","showSeries"]},[["dc-import",{"name":"SeriesMensagens"},[]]]],["sc-if",{"value":["$","showAtividadesIgreja"]},[["dc-import",{"name":"AtividadesIgreja"},[]]]],["sc-if",{"value":["$","showCompromissosPastorais"]},[["dc-import",{"name":"CompromissosPastorais"},[]]]],["sc-if",{"value":["$","showDatasImportantes"]},[["dc-import",{"name":"DatasImportantes"},[]]]],["sc-if",{"value":["$","showTarefasLembretes"]},[["dc-import",{"name":"TarefasLembretes"},[]]]],["sc-if",{"value":["$","showAgendaPessoal"]},[["dc-import",{"name":"AgendaPessoal"},[]]]],["sc-if",{"value":["$","showCadastroMembros"]},[["dc-import",{"name":"CadastroMembros"},[]]]],["sc-if",{"value":["$","showAniversariantes"]},[["dc-import",{"name":"Aniversariantes"},[]]]],["sc-if",{"value":["$","showAcompanhamentoPastoral"]},[["dc-import",{"name":"AcompanhamentoPastoral"},[]]]],["sc-if",{"value":["$","showIntegracao"]},[["dc-import",{"name":"Integracao"},[]]]],["sc-if",{"value":["$","showTransferenciasDesligamentos"]},[["dc-import",{"name":"TransferenciasDesligamentos"},[]]]],["sc-if",{"value":["$","showMeusSermoes"]},[["dc-import",{"name":"MeusSermoes"},[]]]],["sc-if",{"value":["$","showEsbocos"]},[["dc-import",{"name":"Esbocos"},[]]]],["sc-if",{"value":["$","showVisao"]},[["dc-import",{"name":"VisaoGeral"},[]]]],["sc-if",{"value":["$","showIdeias"]},[["dc-import",{"name":"IdeiasSermoes"},[]]]],["sc-if",{"value":["$","showOracaoPg"]},[["dc-import",{"name":"MotivosOracao"},[]]]],["sc-if",{"value":["$","showLiturgia"]},[["dc-import",{"name":"Liturgia"},[]]]],["sc-if",{"value":["$","showPerfil"]},[["dc-import",{"name":"Perfil"},[]]]],["sc-if",{"value":["$","showSoon"]},[["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 8px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},[{"t":["$","page"]}]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Esta página ainda será construída."]]]]]]]]]],["sc-if",{"value":["$","buscaOpen"]},[["div",{"onClick":["$","fundoBusca"],"style":"position: fixed; inset: 0; z-index: 70; background: rgba(20, 35, 26, 0.35); display: flex; justify-content: center; align-items: flex-start; padding: 10vh 16px 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-label":"Buscar","style":"width: 100%; max-width: 600px; max-height: 76vh; display: flex; flex-direction: column; box-sizing: border-box; background: #FFFFFF; border-radius: 18px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18); overflow: hidden; font-family: Inter, system-ui, sans-serif"},[["div",{"style":"display: flex; align-items: center; gap: 10px; padding: 0 16px; border-bottom: 1px solid #F0F0F0"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"#2D4038","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true","style":"flex-shrink: 0"},[["circle",{"cx":"11","cy":"11","r":"7"},[]],["path",{"d":"M20 20l-3.5-3.5"},[]]]],["input",{"id":"pa-busca","type":"text","enterkeyhint":"search","value":["$","bq"],"onInput":["$","onBq"],"onKeyDown":["$","keyBq"],"placeholder":"Pessoa, sermão, compromisso…","autocomplete":"off","style":"flex: 1; height: 56px; border: 0; outline: none; font: inherit; font-size: 16px; color: #14231A; background: transparent; min-width: 0"},[]],["button",{"type":"button","onClick":["$","closeBusca"],"style":"height: 30px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 12px; cursor: pointer"},["Esc"]]]],["div",{"style":"overflow-y: auto; padding: 6px 8px 10px"},[["sc-for",{"list":["$","bres"],"as":"r"},[["button",{"type":"button","onClick":["$","r.go"],"style":["$","r.st"]},[["span",{"style":"display: flex; flex-direction: column; gap: 2px; min-width: 0"},[["span",{"style":"font-size: 14px; font-weight: 600; color: #14231A; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"},[{"t":["$","r.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"},[{"t":["$","r.sub"]}]]]],["span",{"style":["$$",["flex-shrink: 0; font-size: 12px; color: ",["$","r.cor"]]]},[{"t":["$","r.tipo"]}]]]]]],["sc-if",{"value":["$","bvazio"]},[["p",{"style":"margin: 0; padding: 18px 10px; font-size: 14px; color: #5E6A62"},[{"t":["$","bmsg"]}]]]]]]]]]]]],["sc-if",{"value":["$","oracaoOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 60; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"oracao-title","style":"width: 100%; max-width: 520px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18); font-family: Inter, system-ui, sans-serif"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"oracao-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},["Motivos de oração"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeOracao"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["form",{"onSubmit":["$","saveOracao"],"style":"display: flex; flex-direction: column; gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Por quem",["input",{"type":"text","list":"lista-oracao","value":["$","po.nome"],"onChange":["$","onPo.nome"],"placeholder":"Nome","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["datalist",{"id":"lista-oracao"},[["sc-for",{"list":["$","nomesMembros"],"as":"nm"},[["option",{"value":["$","nm"]},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Motivo",["textarea",{"value":["$","po.pedido"],"onChange":["$","onPo.pedido"],"rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["button",{"type":"submit","style":"align-self: flex-end; height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Registrar"]]]],["div",{"style":"display: flex; flex-direction: column"},[["h3",{"style":"margin: 0; padding: 8px 0; font-size: 14px; font-weight: 700; color: #2D4038"},[{"t":["$","oracaoTitulo"]}]],["sc-for",{"list":["$","pedidos"],"as":"pd"},[["label",{"style":"display: flex; gap: 10px; padding: 10px 0; border-top: 1px solid #F0F0F0; cursor: pointer"},[["input",{"type":"checkbox","checked":["$","pd.respondido"],"onChange":["$","pd.toggle"],"aria-label":"Marcar como respondido","style":"width: 18px; height: 18px; margin: 2px 0 0; flex-shrink: 0; accent-color: #2D4038"},[]],["span",{"style":"display: flex; flex-direction: column; gap: 2px"},[["span",{"style":["$","pd.nomeStyle"]},[{"t":["$","pd.nome"]}]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","pd.sub"]}]]]]]]]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {

this.loadProfile = () => {
let p = null;
try { p = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { p = null; }
this.setState({ profile: p || {} });
};
this.loadProfile();
window.addEventListener('pastorall-perfil-salvo', this.loadProfile);
this.onEsboco = () => this.setState({ page: 'Esboços', opened: Object.assign({}, (this.state && this.state.opened) || {}, { 'Sermões': true }) });
window.addEventListener('pastorall-abrir-esboco', this.onEsboco);
this.onLit = () => this.setState({ page: 'Ordem de Culto', opened: Object.assign({}, (this.state && this.state.opened) || {}, { 'Liturgia': true }) });
window.addEventListener('pastorall-abrir-liturgia', this.onLit);
this.onIr = () => { let pg = ''; try { pg = window.PStore.getItem('pastorall-ir') || ''; window.PStore.removeItem('pastorall-ir'); } catch (e) {} const G = { 'Cadastro de Membros': 'Membros', 'Atividades da Igreja': 'Calendário', 'Ordem de Culto': 'Liturgia', 'Motivos de Oração': 'Liturgia', 'Agenda Homilética': 'Sermões', 'Ideias de Sermões': 'Sermões', 'Esboços': 'Sermões', 'Compromissos Pastorais': 'Calendário', 'Agenda Pessoal': 'Calendário', 'Anotações': 'Calendário', 'Datas Importantes': 'Calendário', 'Visão geral': 'Calendário', 'Aniversariantes': 'Membros', 'Acompanhamento Pastoral': 'Membros' }; if (pg) this.setState({ page: pg, opened: Object.assign({}, (this.state && this.state.opened) || {}, G[pg] ? { [G[pg]]: true } : {}) }); };
window.addEventListener('pastorall-ir', this.onIr);
this.onOr = () => this.setState({ pedidos: null });
window.addEventListener('pastorall-oracao-salva', this.onOr);
this.onKeyBusca = (e) => { if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); this.setState({ buscaOpen: true, bq: '', bsel: 0, notifOpen: false }); setTimeout(() => { const el = document.getElementById('pa-busca'); if (el) el.focus(); }, 30); } };
window.addEventListener('keydown', this.onKeyBusca);
}
componentWillUnmount() {
if (this.onKeyBusca) window.removeEventListener('keydown', this.onKeyBusca);
if (this.loadProfile) window.removeEventListener('pastorall-perfil-salvo', this.loadProfile);
}
busca(st) {
const abrirB = () => { this.setState({ buscaOpen: true, bq: '', bsel: 0, notifOpen: false }); setTimeout(() => { const el = document.getElementById('pa-busca'); if (el) el.focus(); }, 30); };
const fechar = () => this.setState({ buscaOpen: false });
const base = { openBusca: abrirB, closeBusca: fechar, fundoBusca: (e) => { if (e && e.target === e.currentTarget) fechar(); }, buscaOpen: !!st.buscaOpen, bq: st.bq || '' };
if (!st.buscaOpen) return Object.assign(base, { bres: [], bvazio: false, bmsg: '', onBq: () => {}, keyBq: () => {} });
const N = (x) => String(x == null ? '' : x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const rd = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
const G = { 'Cadastro de Membros': 'Membros', 'Integração': 'Membros', 'Transferências e Desligamentos': 'Membros', 'Acompanhamento Pastoral': 'Membros', 'Aniversariantes': 'Membros', 'Compromissos Pastorais': 'Calendário', 'Atividades da Igreja': 'Calendário', 'Agenda Pessoal': 'Calendário', 'Anotações': 'Calendário', 'Datas Importantes': 'Calendário', 'Ideias de Sermões': 'Sermões', 'Esboços': 'Sermões', 'Motivos de Oração': 'Liturgia' };
const ir = (pg, key, id) => () => { try { if (key) window.PStore.setItem('pastorall-abrir', JSON.stringify({ key, id })); } catch (e) {} this.setState({ buscaOpen: false, page: pg, opened: Object.assign({}, (this.state && this.state.opened) || {}, G[pg] ? { [G[pg]]: true } : {}) }); };
const br = (d) => d && /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(8, 10) + '/' + d.slice(5, 7) + (d.slice(0, 4) !== '0000' ? '/' + d.slice(0, 4) : '') : '';
const FONTES = [
['pastorall-membros', 'Membro', 'Cadastro de Membros', (x) => x.nome, (x) => [x.telefone, x.situacao && x.situacao !== 'ativo' ? x.situacao : ''].filter(Boolean).join(' · ')],
['pastorall-integracao', 'Integração', 'Integração', (x) => x.nome, (x) => [x.etapa, x.origem].filter(Boolean).join(' · ')],
['pastorall-acomp', 'Acompanhamento', 'Acompanhamento Pastoral', (x) => x.nome, (x) => [br(x.data), x.notas].filter(Boolean).join(' · ')],
['pastorall-movimentos', 'Transferência', 'Transferências e Desligamentos', (x) => x.nome, (x) => [br(x.data), x.igreja].filter(Boolean).join(' · ')],
['pastorall-aniv-manual', 'Aniversário', 'Aniversariantes', (x) => x.nome, (x) => [br(x.nascimento), x.relacao].filter(Boolean).join(' · ')],
['pastorall-compromissos', 'Compromisso', 'Compromissos Pastorais', (x) => x.pessoa || 'Compromisso', (x) => [br(x.data), x.motivo, x.local].filter(Boolean).join(' · ')],
['pastorall-atividades', 'Igreja', 'Atividades da Igreja', (x) => x.titulo, (x) => [br(x.data), x.local].filter(Boolean).join(' · ')],
['pastorall-pessoal', 'Pessoal', 'Agenda Pessoal', (x) => x.titulo, (x) => [br(x.data), x.local].filter(Boolean).join(' · ')],
['pastorall-tarefas', 'Anotação', 'Anotações', (x) => x.titulo, (x) => [br(x.prazo), x.notas, x.feito ? 'feita' : ''].filter(Boolean).join(' · ')],
['pastorall-datas', 'Data', 'Datas Importantes', (x) => x.nome, (x) => br(x.data)],
['pastorall-oracao', 'Oração', 'Motivos de Oração', (x) => x.nome || 'Motivo de oração', (x) => [x.pedido, x.respondido ? 'respondido' : ''].filter(Boolean).join(' · ')]
];
const q = N(st.bq || '').trim();
const termos = q.split(/\s+/).filter(Boolean);
const out = [];
if (q.length >= 2) {
const tenta = (titulo, sub, tipo, cor, go, extra) => { const t = N(titulo), tudo = t + ' ' + N(sub) + ' ' + N(extra); if (!termos.every((w) => tudo.indexOf(w) > -1)) return; const sc = t.indexOf(q) === 0 ? 0 : t.indexOf(q) > -1 ? 1 : termos.every((w) => t.indexOf(w) > -1) ? 2 : 3; out.push({ sc, titulo: titulo || '(sem título)', sub, tipo, cor, go }); };
FONTES.forEach(([key, tipo, pg, ft, fs]) => { const L = rd(key, []); if (!Array.isArray(L)) return; L.forEach((x) => { if (!x || typeof x !== 'object') return; const extra = Object.keys(x).filter((k) => typeof x[k] === 'string' && !/^data:/.test(x[k])).map((k) => x[k]).join(' '); tenta(ft(x), fs(x), tipo, '#5E6A62', ir(pg, key, x.id), extra); }); });
const ab = (k, v, ev) => () => { try { window.PStore.setItem(k, JSON.stringify(v)); window.dispatchEvent(new Event(ev)); } catch (e) {} this.setState({ buscaOpen: false }); };
rd('pastorall-sermoes-index', []).forEach((r) => { if (r && r.title) tenta(r.title, [br(r.iso), r.meta].filter(Boolean).join(' · '), 'Sermão', '#D16F39', ab('pastorall-esboco-atual', { key: r.key, iso: r.iso, label: r.label, title: r.title, meta: r.meta || '' }, 'pastorall-abrir-esboco'), r.label); });
const ag = rd('pastorall-agenda', {}); ((ag && ag.ideias) || []).forEach((x) => { if (!x || typeof x !== 'object') return; const extra = Object.keys(x).filter((k) => typeof x[k] === 'string').map((k) => x[k]).join(' '); tenta(x.titulo || x.tema || x.title || 'Ideia', x.texto || x.passagem || x.notas || '', 'Ideia', '#D16F39', ir('Ideias de Sermões'), extra); });
out.sort((a, b) => a.sc - b.sc);
}
const sel = Math.min(st.bsel || 0, Math.max(0, out.length - 1));
const lista = out.slice(0, 40).map((r, i) => Object.assign(r, { st: 'display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 10px 12px; border: 0; border-radius: 10px; background: ' + (i === sel ? '#F1F4F2' : 'transparent') + '; font: inherit; text-align: left; cursor: pointer' }));
return Object.assign(base, {
bres: lista, bvazio: !lista.length, bmsg: q.length < 2 ? 'Digite ao menos duas letras.' : 'Nada encontrado.',
onBq: (e) => this.setState({ bq: e.target.value, bsel: 0 }),
keyBq: (e) => { if (e.key === 'Escape') { e.preventDefault(); fechar(); } else if (e.key === 'ArrowDown') { e.preventDefault(); this.setState({ bsel: Math.min(sel + 1, lista.length - 1) }); } else if (e.key === 'ArrowUp') { e.preventDefault(); this.setState({ bsel: Math.max(sel - 1, 0) }); } else if (e.key === 'Enter' && lista[sel]) { e.preventDefault(); lista[sel].go(); } }
});
}
renderVals() {
const st = this.state || {};
if (!this._pgLido) { this._pgLido = true; try { const qs = new URLSearchParams(window.location.search); const agq = qs.get('agente'); if (agq) { window.PStore.setItem('pastorall-agente-abrir', agq); window.sessionStorage.setItem('pastorall-pagina', 'Início'); window.history.replaceState(null, '', window.location.pathname); setTimeout(() => window.dispatchEvent(new Event('pastorall-agente-abrir')), 300); } } catch (e) {} try { const pv = window.sessionStorage.getItem('pastorall-pagina'); const GR = { 'Sermões': ['Agenda Homilética', 'Séries de Mensagens', 'Meus Sermões', 'Esboços', 'Ideias de Sermões'], 'Calendário': ['Visão geral', 'Atividades da Igreja', 'Compromissos Pastorais', 'Datas Importantes', 'Anotações', 'Agenda Pessoal'], 'Membros': ['Cadastro de Membros', 'Aniversariantes', 'Acompanhamento Pastoral', 'Integração', 'Transferências e Desligamentos'], 'Liturgia': ['Ordem de Culto', 'Motivos de Oração'] }; const g = Object.keys(GR).find((k) => GR[k].indexOf(pv) > -1); if (pv && (g || pv === 'Perfil' || pv === 'Início')) this._pgIni = { page: pv, opened: g ? { [g]: true } : {} }; } catch (e) {} }
const page = st.page || (this._pgIni && this._pgIni.page) || 'Início';
try { if (window.sessionStorage.getItem('pastorall-pagina') !== page) window.sessionStorage.setItem('pastorall-pagina', page); } catch (e) {}
const opened = st.opened || (this._pgIni && this._pgIni.opened) || {};
const items = [
{ label: 'Início' },
{ label: 'Sermões', subs: ['Agenda Homilética', 'Séries de Mensagens', 'Meus Sermões', 'Esboços', 'Ideias de Sermões'] },
{ label: 'Calendário', subs: ['Visão geral', 'Atividades da Igreja', 'Compromissos Pastorais', 'Datas Importantes', 'Anotações', 'Agenda Pessoal'] },
{ label: 'Membros', subs: ['Cadastro de Membros', 'Aniversariantes', 'Acompanhamento Pastoral', 'Integração', 'Transferências e Desligamentos'] },
{ label: 'Liturgia', subs: ['Ordem de Culto', 'Motivos de Oração'] }
];
const menu = items.map((it) => {
const hasSub = !!it.subs;
const isActive = hasSub ? it.subs.includes(page) : it.label === page;
const showSub = hasSub && !!opened[it.label];
return {
label: it.label,
hasSub,
active: isActive,
inactive: !isActive,
showSub,
expanded: hasSub ? String(showSub) : undefined,
rot: showSub ? 180 : 0,
pick: () => hasSub ? this.setState({ opened: Object.assign({}, opened, { [it.label]: !opened[it.label] }) }) : this.setState({ page: it.label }),
subs: (it.subs || []).map((label) => ({
label,
active: label === page,
inactive: label !== page,
pick: () => this.setState({ page: label, opened: Object.assign({}, opened, { [it.label]: true }) })
}))
};
});
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];

const TODAY = PA_TODAY();
const DOWS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const rd = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const pad2 = (n) => String(n).padStart(2, '0');
const addD = (s0, n) => { const [y, m, d] = s0.split('-').map(Number); const dt = new Date(y, m - 1, d + n); return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate()); };
const dmy = (s0) => DOWS[new Date(+s0.slice(0, 4), +s0.slice(5, 7) - 1, +s0.slice(8, 10)).getDay()] + ' ' + s0.slice(8, 10) + '/' + s0.slice(5, 7);
const go = (pg, grp) => () => this.setState({ page: pg, notifOpen: false, opened: Object.assign({}, opened, { [grp]: true }) });
const notifs = [];
const OFF = { d0: 0, d1: 1, d7: 7 };
rd('pastorall-tarefas', DEF_TAR).filter((t) => !t.feito).forEach((t) => {
if (t.prazo && t.prazo < TODAY) notifs.push({ txt: t.titulo || 'Anotação', sub: 'Atrasada desde ' + dmy(t.prazo) + ' · Anotações', go: go('Anotações', 'Calendário') });
else if (t.prazo && t.lembrete && t.lembrete !== '0' && addD(t.prazo, -OFF[t.lembrete]) <= TODAY) notifs.push({ txt: t.titulo || 'Anotação', sub: (t.prazo === TODAY ? 'Vence hoje' : 'Vence ' + dmy(t.prazo)) + ' · Anotações', go: go('Anotações', 'Calendário') });
});
rd('pastorall-compromissos', DEF_COMP).filter((x) => !x.feito && x.data && x.data <= TODAY).forEach((x) => {
notifs.push({ txt: x.pessoa || 'Compromisso', sub: (x.data === TODAY ? 'Hoje' + (x.hora ? ' às ' + x.hora.replace(':', 'h').replace('h00', 'h') : '') : 'Atrasado desde ' + dmy(x.data)) + ' · Compromissos', go: go('Compromissos Pastorais', 'Calendário') });
});
const anivs = rd('pastorall-membros', DEF_MEMB).filter((m) => m.nascimento && ['transferido', 'desligado'].indexOf(m.situacao) === -1).concat(rd('pastorall-aniv-manual', []));
anivs.filter((m) => m.nascimento && m.nascimento.slice(5) === TODAY.slice(5)).forEach((m) => notifs.push({ txt: 'Aniversário de ' + m.nome, sub: (+TODAY.slice(0, 4) - +m.nascimento.slice(0, 4)) + ' anos hoje · Aniversariantes', go: go('Aniversariantes', 'Membros') }));
const pedidosAll = st.pedidos || rd('pastorall-oracao', [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }]);
const savePed = (list) => { try { window.PStore.setItem('pastorall-oracao', JSON.stringify(list)); } catch (e) {} this.setState({ pedidos: list }); setTimeout(() => { try { window.dispatchEvent(new Event('pastorall-oracao-salva')); } catch (e) {} }, 0); };
const po = st.po || { nome: '', pedido: '' };
const setPo = (p) => this.setState({ po: Object.assign({}, (this.state && this.state.po) || po, p) });
const abertos = pedidosAll.filter((p) => !p.respondido).length;
const topo = {
notifs, temNotif: notifs.length > 0, semNotif: !notifs.length, notifCount: String(notifs.length),
notifOpen: !!st.notifOpen, notifExpanded: String(!!st.notifOpen),
toggleNotif: () => this.setState({ notifOpen: !st.notifOpen }),
...this.busca(st), oracaoOpen: !!st.oracaoOpen, openOracao: () => this.setState({ oracaoOpen: true, notifOpen: false }), closeOracao: () => this.setState({ oracaoOpen: false }),
po, onPo: { nome: (e) => setPo({ nome: e.target.value }), pedido: (e) => setPo({ pedido: e.target.value }) },
nomesMembros: rd('pastorall-membros', DEF_MEMB).map((m) => m.nome),
saveOracao: (e) => { if (e && e.preventDefault) e.preventDefault(); const v = (this.state && this.state.po) || po; if (!v.nome && !v.pedido) return; savePed([{ id: Date.now(), nome: v.nome, pedido: v.pedido, data: TODAY, respondido: false }].concat(pedidosAll)); this.setState({ po: { nome: '', pedido: '' } }); },
oracaoTitulo: abertos + (abertos === 1 ? ' motivo em oração' : ' motivos em oração'),
pedidos: pedidosAll.slice().sort((a, b) => (a.respondido === b.respondido ? ((a.data || '') < (b.data || '') ? 1 : -1) : a.respondido ? 1 : -1)).map((p) => ({
nome: p.nome || 'Sem nome', sub: (p.pedido || '') + (p.data ? ' · ' + p.data.slice(8, 10) + '/' + p.data.slice(5, 7) : '') + (p.respondido ? ' · Respondido' : ''),
respondido: !!p.respondido, nomeStyle: 'font-size: 14px; font-weight: 600; ' + (p.respondido ? 'color: #9AA19D; text-decoration: line-through' : 'color: #14231A'),
toggle: () => savePed(pedidosAll.map((x) => x.id === p.id ? Object.assign({}, x, { respondido: !x.respondido }) : x))
}))
};
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];
const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];

const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dObj = (s0) => new Date(+s0.slice(0, 4), +s0.slice(5, 7) - 1, +s0.slice(8, 10));
const hh = (h) => h ? h.replace(':', 'h').replace('h00', 'h') : '';
const hr = new Date().getHours();
const saudacao = hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite';
const td = dObj(TODAY);
const hoje = DOWL[td.getDay()] + ', ' + td.getDate() + ' de ' + MESL[td.getMonth()];
const fim = addD(TODAY, 6);
const pf2 = rd('pastorall-perfil', null);
const fixos = (pf2 && pf2.cultos) || DEF_FIXOS;
const ativ = rd('pastorall-atividades', DEF_ATIV), comp = rd('pastorall-compromissos', DEF_COMP), pess = rd('pastorall-pessoal', DEF_PESS);
const expM = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const lim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= lim && n < 1200) { if (d >= de) out.push(Object.assign({}, x, { data: d })); n++; if (x.rep === 'semanal') d = addD(d, 7); else if (x.rep === 'quinzenal') d = addD(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + String(nm).padStart(2, '0') + '-' + String(Math.min(dia0, last)).padStart(2, '0'); } } }); return out; };
const ev = [];
for (let k = 0; k < 7; k++) {
const d = addD(TODAY, k); const wd = dObj(d).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd) ev.push({ d, hora: f.hora || '', titulo: f.nome || 'Culto', tipo: 'culto' }); });
}
expM(ativ, TODAY, fim).forEach((x) => { if (x.data >= TODAY && x.data <= fim) ev.push({ d: x.data, hora: x.hora || '', titulo: x.titulo || 'Atividade', tipo: 'ativ' }); });
comp.forEach((x) => { if (!x.feito && x.data >= TODAY && x.data <= fim) ev.push({ d: x.data, hora: x.hora || '', titulo: x.pessoa || 'Compromisso', tipo: 'comp' }); });
ev.sort((p1, p2) => (p1.d + p1.hora) < (p2.d + p2.hora) ? -1 : 1);
let lastD = '';
const semana = ev.slice(0, 9).map((e) => { const show = e.d !== lastD; lastD = e.d; const o = dObj(e.d); return { dia: show ? DOWS[o.getDay()].charAt(0) + DOWS[o.getDay()].slice(1).toLowerCase() + ' ' + o.getDate() : '', titulo: e.titulo, hora: hh(e.hora) }; });
const nComp = ev.filter((e) => e.tipo === 'comp').length, nCult = ev.filter((e) => e.tipo === 'culto').length;
const pendComp = comp.filter((x) => !x.feito);
const atrasados = pendComp.filter((x) => x.data && x.data < TODAY).length;
const memb = rd('pastorall-membros', DEF_MEMB).filter((m) => m.nascimento && ['transferido', 'desligado'].indexOf(m.situacao) === -1).concat(rd('pastorall-aniv-manual', []));
const nextOcc = (n0) => { let n = TODAY.slice(0, 4) + n0.slice(4); if (n < TODAY) n = (+TODAY.slice(0, 4) + 1) + n0.slice(4); return n; };
const anivsH = memb.filter((m) => m.nascimento && m.nascimento.slice(0, 4) !== '0000').map((m) => ({ m, occ: nextOcc(m.nascimento) })).filter((x) => x.occ <= fim).sort((p1, p2) => p1.occ < p2.occ ? -1 : 1).map((x) => ({ dia: x.occ === TODAY ? 'Hoje' : dmy(x.occ).slice(0, 3).charAt(0) + dmy(x.occ).slice(1, 3).toLowerCase() + ' ' + (+x.occ.slice(8, 10)), nome: x.m.nome, anos: (+x.occ.slice(0, 4) - +x.m.nascimento.slice(0, 4)) + ' anos' }));
const tar = rd('pastorall-tarefas', DEF_TAR).filter((t) => !t.feito && t.prazo && t.prazo <= addD(TODAY, 3)).sort((p1, p2) => p1.prazo < p2.prazo ? -1 : 1).slice(0, 4);
const notas = tar.map((t) => ({ titulo: t.titulo || 'Anotação', dia: t.prazo === TODAY ? 'Hoje' : t.prazo < TODAY ? 'Atrasada' : dmy(t.prazo).slice(0, 3).charAt(0) + dmy(t.prazo).slice(1, 3).toLowerCase() + ' ' + (+t.prazo.slice(8, 10)), style: t.prazo < TODAY ? 'color: #D16F39; font-weight: 600' : 'color: #5E6A62' }));
const limpoM = (() => { try { return window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) { return false; } })();
const resumo = limpoM ? rd('pastorall-agenda-resumo', { cov: { ano: 2027, cobertos: 0, total: 0 } }) : rd('pastorall-agenda-resumo', { h1: { when: 'DOM 13/12 · Domingo manhã', title: 'Boas novas de grande alegria', meta: 'Lc 2.8-20 · Série: Advento' }, cov: { ano: 2027, cobertos: 15, total: 157 } });
const cv = resumo.cov || { ano: 2027, cobertos: 0, total: 0 };
const proxEv = ativ.filter((x) => x.data >= TODAY && x.tipo !== 'reuniao').sort((p1, p2) => (p1.data + (p1.hora || '')) < (p2.data + (p2.hora || '')) ? -1 : 1)[0];
const pedAbertos = (st.pedidos || rd('pastorall-oracao', limpoM ? [] : [{ respondido: false }, { respondido: false }])).filter((p) => !p.respondido).length;
const goTo = (pg, grp) => (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ page: pg, opened: Object.assign({}, opened, { [grp]: true }) }); };
// Central do dia
const HJ = [];
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === td.getDay()) HJ.push({ hora: f.hora || '', titulo: f.nome || 'Culto', sub: 'Culto' }); });
expM(ativ, TODAY, TODAY).forEach((x) => { if (x.data === TODAY) HJ.push({ hora: x.hora || '', titulo: x.titulo || 'Atividade', sub: ['Igreja', x.local].filter(Boolean).join(' · ') }); });
comp.forEach((x) => { if (!x.feito && x.data === TODAY) HJ.push({ hora: x.hora || '', titulo: x.pessoa || 'Compromisso', sub: [x.motivo, x.local].filter(Boolean).join(' · ') || 'Compromisso pastoral' }); });
expM(pess, TODAY, TODAY).forEach((x) => { if (x.data === TODAY) HJ.push({ hora: x.hora || '', titulo: x.titulo || 'Pessoal', sub: 'Agenda pessoal' }); });
HJ.sort((p1, p2) => (p1.hora || '99') < (p2.hora || '99') ? -1 : 1);
const hojeLista = HJ.map((x) => ({ hora: x.hora ? hh(x.hora) : '—', titulo: x.titulo, sub: x.sub }));
const idxH = rd('pastorall-sermoes-index', []).filter((r) => r && r.iso >= TODAY && r.iso <= fim);
const litsH = rd('pastorall-liturgias', {}), docsH = rd('pastorall-esbocos', {});
const ir = (k, v, ev) => { try { window.PStore.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); window.dispatchEvent(new Event(ev)); } catch (err) {} };
const quando = (iso) => iso === TODAY ? 'Hoje' : iso === addD(TODAY, 1) ? 'Amanhã' : DOWS[dObj(iso).getDay()].charAt(0) + DOWS[dObj(iso).getDay()].slice(1).toLowerCase() + ' ' + iso.slice(8, 10) + '/' + iso.slice(5, 7);
const pend = [];
idxH.forEach((r) => {
if (!r.title) pend.push({ cor: '#D16F39', titulo: 'Culto sem tema · ' + quando(r.iso), sub: r.label || 'Culto', botao: 'Planejar', acao: goTo('Agenda Homilética', 'Sermões') });
else if (!docsH[r.key]) pend.push({ cor: '#D16F39', titulo: 'Esboço de “' + r.title + '”', sub: quando(r.iso) + ' · ' + (r.label || ''), botao: 'Preparar', acao: () => ir('pastorall-esboco-atual', { key: r.key, iso: r.iso, label: r.label, title: r.title, meta: r.meta || '' }, 'pastorall-abrir-esboco') });
const l = litsH[r.key];
if (!l || (l.status || 'rascunho') === 'rascunho') pend.push({ cor: '#2D4038', titulo: 'Ordem de culto · ' + quando(r.iso), sub: (r.label || '') + ' · ' + (l ? 'em rascunho' : 'ainda não montada'), botao: 'Abrir', acao: () => ir('pastorall-liturgia-atual', r.key, 'pastorall-abrir-liturgia') });
});
const tarH = rd('pastorall-tarefas', []);
tarH.filter((t) => !t.feito && t.prazo && t.prazo <= TODAY).sort((p1, p2) => p1.prazo < p2.prazo ? -1 : 1).forEach((t) => pend.push({ cor: t.prazo < TODAY ? '#D16F39' : '#2D4038', titulo: t.titulo || 'Anotação', sub: t.prazo < TODAY ? 'Anotação atrasada · ' + quando(t.prazo) : 'Anotação para hoje', botao: '✓ Feito', acao: () => { const all = rd('pastorall-tarefas', []).map((y) => y.id === t.id ? Object.assign({}, y, { feito: true }) : y); try { window.PStore.setItem('pastorall-tarefas', JSON.stringify(all)); } catch (err) {} this.setState({ tick: Date.now() }); } }));
comp.filter((x) => !x.feito && x.data && x.data < TODAY).forEach((x) => pend.push({ cor: '#D16F39', titulo: (x.pessoa || 'Compromisso') + ' · sem registro', sub: 'Compromisso de ' + quando(x.data), botao: 'Registrar', acao: goTo('Compromissos Pastorais', 'Calendário') }));
const acompH = rd('pastorall-acomp', []);
const contatos = acompH.map((x) => ({ n: (x.nome || '').toLowerCase(), d: x.data })).concat(comp.filter((x) => x.feito).map((x) => ({ n: (x.pessoa || '').toLowerCase(), d: x.data })));
const ultimo = (m) => { const nm = (m.nome || '').toLowerCase().split(/\s+/).filter((w) => w.length > 2); let best = ''; contatos.forEach((c) => { if (c.d && nm.length && c.n.indexOf(nm[0]) > -1 && (nm.length < 2 || c.n.indexOf(nm[nm.length - 1]) > -1) && c.d > best) best = c.d; }); return best; };
const semContato = rd('pastorall-membros', []).filter((m) => ['ativo', 'novo'].indexOf(m.situacao || 'ativo') > -1).map((m) => { const u = ultimo(m); const dias = u ? Math.floor((dObj(TODAY) - dObj(u)) / 864e5) : (+m.id > 1e12 ? Math.floor((Date.now() - +m.id) / 864e5) : null); return { m, u, dias }; }).filter((x) => x.dias !== null && x.dias >= 60).sort((p1, p2) => p2.dias - p1.dias).slice(0, 3).map((x) => ({ nome: x.m.nome, dias: x.dias >= 365 ? '+1 ano' : x.dias + 'd', sub: x.u ? 'Último contato em ' + x.u.slice(8, 10) + '/' + x.u.slice(5, 7) : 'Nenhum contato registrado' }));
const pastorPf = (pf2 && pf2.form) || {};
const anivZap = (m) => { const d = String(m.telefone || '').replace(/\D/g, ''); return d.length >= 10 ? 'https://wa.me/55' + d + '?text=' + encodeURIComponent('Feliz aniversário, ' + (m.nome || '').split(' ')[0] + '! Que o Senhor te abençoe ricamente neste novo ano de vida.' + (pastorPf.chamado ? ' Pr. ' + pastorPf.chamado.trim() : '')) : ''; };
const anivsC = memb.filter((m) => m.nascimento).map((m) => ({ m, occ: nextOcc(m.nascimento) })).filter((x) => x.occ <= fim).sort((p1, p2) => p1.occ < p2.occ ? -1 : 1).slice(0, 4).map((x) => { const ano = x.m.nascimento.slice(0, 4); const z = anivZap(x.m); return { dia: x.occ === TODAY ? 'Hoje' : quando(x.occ).split(' ')[0] + ' ' + (+x.occ.slice(8, 10)), nome: x.m.nome, anos: 'Aniversário' + (ano !== '0000' ? ' · ' + (+x.occ.slice(0, 4) - +ano) + ' anos' : ''), zap: z, temZap: !!z }; });
const home = {
saudacao, hoje,
fraseSemana: 'Nos próximos 7 dias: ' + nCult + (nCult === 1 ? ' culto' : ' cultos') + ', ' + nComp + (nComp === 1 ? ' compromisso' : ' compromissos') + ' e ' + anivsC.length + (anivsC.length === 1 ? ' aniversariante' : ' aniversariantes') + '.',
sermao: Object.assign({ when: '—', title: 'Nada planejado ainda', meta: '' }, resumo.h1 || {}, { lit: (() => { const ix = rd('pastorall-sermoes-index', []).filter((r) => r.iso >= TODAY)[0]; if (!ix) return ''; const l = rd('pastorall-liturgias', {})[ix.key]; return 'Ordem de culto · ' + (l ? ({ rascunho: 'Rascunho', pronta: 'Pronta', enviada: 'Enviada à equipe' })[l.status || 'rascunho'] : 'Ainda não montada'); })() }),
compN: String(pendComp.length), compSub: atrasados ? atrasados + (atrasados === 1 ? ' atrasado' : ' atrasados') : 'em dia',
oracaoN: String(pedAbertos),
semana, semanaVazia: !semana.length,
evento: proxEv ? { titulo: proxEv.titulo, quando: DOWL[dObj(proxEv.data).getDay()] + ', ' + proxEv.data.slice(8, 10) + '/' + proxEv.data.slice(5, 7) + (proxEv.hora ? ' · ' + hh(proxEv.hora) : '') } : { titulo: 'Nenhum evento marcado', quando: '' },
cov: { ano: cv.ano, pct: cv.total ? Math.round(cv.cobertos / cv.total * 100) : 0, txt: cv.cobertos + ' de ' + cv.total + ' cultos com sermão' },
anivs: anivsC, semAniv: !anivsC.length, notas, semNotas: !notas.length,
hojeLista, hojeVazio: !hojeLista.length, pend: pend.slice(0, 7), semPend: !pend.length, pendResumo: pend.length ? pend.length + (pend.length === 1 ? ' item' : ' itens') : '',
semContato, oracaoTxt: pedAbertos === 1 ? 'motivo em oração' : 'motivos em oração', goOracao: goTo('Motivos de Oração', 'Liturgia'), goAcomp: goTo('Acompanhamento Pastoral', 'Membros'),
goComp: goTo('Compromissos Pastorais', 'Calendário'), goAniv: goTo('Aniversariantes', 'Membros'), goNotas: goTo('Anotações', 'Calendário')
};
const prof = (this.state && this.state.profile) || {};
const shown = (prof.chamado || prof.nome || '').trim();
return Object.assign(topo, home, {
pastorName: shown || '[NOME DO PASTOR]',
foto: prof.foto || (prof.form && prof.form.foto) || '', temFoto: !!(prof.foto || (prof.form && prof.form.foto)), semFoto: !(prof.foto || (prof.form && prof.form.foto)),
greetName: shown || 'Pastor',
initial: (shown.replace(/^(Pr\.?|Pra\.?|Pastor|Pastora)\s+/i, '').charAt(0) || 'P').toUpperCase(),
menu, page,
showHome: page === 'Início',
showAgenda: page === 'Agenda Homilética',
showPerfil: page === 'Perfil',
showSeries: page === 'Séries de Mensagens',
showMeusSermoes: page === 'Meus Sermões',
showEsbocos: page === 'Esboços',
showLiturgia: page === 'Ordem de Culto',
showIdeias: page === 'Ideias de Sermões',
showVisao: page === 'Visão geral',
showOracaoPg: page === 'Motivos de Oração',
showCadastroMembros: page === 'Cadastro de Membros',
showAniversariantes: page === 'Aniversariantes',
showAcompanhamentoPastoral: page === 'Acompanhamento Pastoral',
showIntegracao: page === 'Integração',
showTransferenciasDesligamentos: page === 'Transferências e Desligamentos',
showAtividadesIgreja: page === 'Atividades da Igreja',
showCompromissosPastorais: page === 'Compromissos Pastorais',
showDatasImportantes: page === 'Datas Importantes',
showTarefasLembretes: page === 'Anotações',
showAgendaPessoal: page === 'Agenda Pessoal',
perfilCurrent: page === 'Perfil' ? 'page' : undefined,
goPerfil: () => this.setState({ page: 'Perfil' }),
showSoon: ['Visão geral', 'Ideias de Sermões', 'Motivos de Oração', 'Início', 'Agenda Homilética', 'Perfil', 'Séries de Mensagens', 'Atividades da Igreja', 'Compromissos Pastorais', 'Datas Importantes', 'Anotações', 'Agenda Pessoal', 'Cadastro de Membros', 'Aniversariantes', 'Acompanhamento Pastoral', 'Integração', 'Transferências e Desligamentos', 'Meus Sermões', 'Esboços', 'Ordem de Culto'].indexOf(page) === -1,
goAgenda: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ page: 'Agenda Homilética', opened: Object.assign({}, opened, { 'Sermões': true }) }); }
});
}
}

return Component;
} };
PAGES["MeusSermoes"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Meus Sermões"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Todos os sermões. Clique para abrir no editor"]]]],["button",{"type":"button","onClick":["$","novo"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Novo sermão"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px"},[["input",{"type":"search","aria-label":"Buscar sermão","value":["$","q"],"onChange":["$","onQ"],"placeholder":"Buscar por título, texto ou série","style":"flex: 0 1 320px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]]]],["div",{"role":"group","aria-label":"Filtrar","style":"display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]]]]]],["div",{"style":"overflow-x: auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px"},[["table",{"class":"ser-t","style":"width: 100%; min-width: 760px; border-collapse: separate; border-spacing: 0; overflow: clip"},[["thead",{},[["tr",{},[["th",{"scope":"col","style":"width: 12%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Data"]],["th",{"scope":"col","style":"width: 34%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Título"]],["th",{"scope":"col","style":"width: 15%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Texto"]],["th",{"scope":"col","style":"width: 15%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Série"]],["th",{"scope":"col","style":"width: 12%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Situação"]],["th",{"scope":"col","style":"width: 12%; text-align: left; font-size: 12px; font-weight: 600; color: #5E6A62; padding: 12px 14px; border-bottom: 1px solid #E5E5E5; background: #FAFAFA"},["Editado"]]]]]],["tbody",{},[["sc-for",{"list":["$","linhas"],"as":"r"},[["tr",{},[["td",{"style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top"},[["div",{"style":"display: flex; flex-direction: column; gap: 2px"},[["span",{"style":"font-weight: 600; color: #2D4038"},[{"t":["$","r.data"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","r.culto"]}]]]]]],["th",{"scope":"row","style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top; text-align: left; font-weight: 600"},[["button",{"type":"button","class":"ativ-row","onClick":["$","r.open"],"style":"padding: 0; border: 0; background: transparent; font: inherit; color: #14231A; text-align: left; cursor: pointer"},[{"t":["$","r.titulo"]}]]]],["td",{"style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top; color: #5E6A62"},[{"t":["$","r.texto"]}]],["td",{"style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top; color: #5E6A62"},[{"t":["$","r.serie"]}]],["td",{"style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top"},[["span",{"style":["$","r.sitStyle"]},[{"t":["$","r.sit"]}]]]],["td",{"style":"padding: 14px; border-bottom: 1px solid #F0F0F0; font-size: 14px; vertical-align: top; font-size: 12px; color: #9AA19D"},[{"t":["$","r.editado"]}]]]]]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; font-size: 14px; color: #5E6A62"},["Nenhum sermão encontrado."]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const IDX0 = LIMPO ? [] : [{"key":"2026-12-02|semana","iso":"2026-12-02","label":"Quarta","title":"Alegrai-vos sempre no Senhor","meta":"Fp 4.4-7 · Série: Filipenses","st":"pregado"},{"key":"2026-12-06|manha","iso":"2026-12-06","label":"Domingo manhã","title":"Preparai o caminho do Senhor","meta":"Is 40.1-11 · Série: Advento","st":"pregado"},{"key":"2026-12-06|noite","iso":"2026-12-06","label":"Domingo noite","title":"Fiel é o que prometeu","meta":"Hb 10.19-25","st":"pregado"},{"key":"2026-12-09|semana","iso":"2026-12-09","label":"Quarta","title":"O segredo do contentamento","meta":"Fp 4.10-13 · Série: Filipenses","st":"pregado"},{"key":"2026-12-13|manha","iso":"2026-12-13","label":"Domingo manhã","title":"Boas novas de grande alegria","meta":"Lc 2.8-20 · Série: Advento","st":"pronto"},{"key":"2026-12-16|semana","iso":"2026-12-16","label":"Quarta","title":"Meu Deus suprirá","meta":"Fp 4.14-23 · Série: Filipenses","st":"preparo"},{"key":"2026-12-20|manha","iso":"2026-12-20","label":"Domingo manhã","title":"O Verbo se fez carne","meta":"Jo 1.1-14 · Série: Advento","st":"preparo"},{"key":"2026-12-20|noite","iso":"2026-12-20","label":"Domingo noite","title":"Tema a confirmar","meta":"Pr. [NOME DO CONVIDADO]","st":"convidado"},{"key":"2026-12-24|especial","iso":"2026-12-24","label":"Especial · Cantata de Natal","title":"Um menino nos nasceu","meta":"Is 9.6","st":"preparo"},{"key":"2026-12-31|especial","iso":"2026-12-31","label":"Especial · Passagem de ano","title":"Até aqui nos ajudou o Senhor","meta":"1Sm 7.12","st":"tema"},{"key":"2027-01-03|manha","iso":"2027-01-03","label":"Domingo manhã","title":"Não me envergonho do evangelho","meta":"Rm 1.16-17 · Série: Romanos","st":"tema"},{"key":"2027-01-10|manha","iso":"2027-01-10","label":"Domingo manhã","title":"A ira de Deus revelada","meta":"Rm 1.18-32 · Série: Romanos","st":"tema"},{"key":"2027-01-13|semana","iso":"2027-01-13","label":"Quarta","title":"Provações que amadurecem","meta":"Tg 1.2-12 · Série: Tiago","st":"tema"},{"key":"2027-01-17|manha","iso":"2027-01-17","label":"Domingo manhã","title":"Não há justo, nem um sequer","meta":"Rm 3.9-20 · Série: Romanos","st":"tema"},{"key":"2027-01-20|semana","iso":"2027-01-20","label":"Quarta","title":"Praticantes da Palavra","meta":"Tg 1.19-27 · Série: Tiago","st":"tema"},{"key":"2027-01-24|manha","iso":"2027-01-24","label":"Domingo manhã","title":"Justificados pela fé","meta":"Rm 3.21-31 · Série: Romanos","st":"tema"},{"key":"2027-01-27|semana","iso":"2027-01-27","label":"Quarta","title":"Sem acepção de pessoas","meta":"Tg 2.1-13 · Série: Tiago","st":"tema"},{"key":"2027-01-31|manha","iso":"2027-01-31","label":"Domingo manhã","title":"O exemplo de Abraão","meta":"Rm 4 · Série: Romanos","st":"tema"},{"key":"2027-02-03|semana","iso":"2027-02-03","label":"Quarta","title":"Fé que se vê","meta":"Tg 2.14-26 · Série: Tiago","st":"tema"},{"key":"2027-02-07|manha","iso":"2027-02-07","label":"Domingo manhã","title":"Paz com Deus","meta":"Rm 5.1-11 · Série: Romanos","st":"tema"},{"key":"2027-02-10|semana","iso":"2027-02-10","label":"Quarta","title":"O poder da língua","meta":"Tg 3.1-12 · Série: Tiago","st":"tema"},{"key":"2027-02-14|manha","iso":"2027-02-14","label":"Domingo manhã","title":"Onde abundou o pecado","meta":"Rm 5.12-21 · Série: Romanos","st":"tema"},{"key":"2027-02-21|manha","iso":"2027-02-21","label":"Domingo manhã","title":"Mortos para o pecado","meta":"Rm 6.1-14 · Série: Romanos","st":"tema"},{"key":"2027-05-16|manha","iso":"2027-05-16","label":"Domingo manhã","title":"O Espírito prometido","meta":"At 2.1-21","st":""},{"key":"2027-10-31|manha","iso":"2027-10-31","label":"Domingo manhã","title":"Somente a graça","meta":"Ef 2.8-9 · Série: Reforma Protestante","st":""}];
const index = readStore('pastorall-sermoes-index', IDX0);
const docs = st.docs || readStore('pastorall-esbocos', {});
const splitMeta = (meta) => { const parts = (meta || '').split(' · '); return { texto: parts.filter((p) => p && p.indexOf('Série: ') !== 0).join(' · '), serie: (parts.find((p) => p.indexOf('Série: ') === 0) || '').slice(7) }; };
const abrir = (key, info) => { try { window.PStore.setItem('pastorall-esboco-atual', JSON.stringify(Object.assign({ key }, info || {}))); window.dispatchEvent(new Event('pastorall-abrir-esboco')); } catch (e) {} };
const SIT = { planejado: 'Planejado', preparo: 'Em preparo', pronto: 'Pronto', pregado: 'Pregado' };
const sitOf = (d, iso, s0) => d && d.status === 'pregado' ? 'pregado' : (iso && iso < TODAY) ? 'pregado' : d && d.status ? d.status : (s0 === 'pronto' || s0 === 'preparo') ? s0 : 'planejado';

const q = (st.q || '').toLowerCase();
const f = st.f || 'todos';
const rows = [];
const seen = {};
index.forEach((r) => { seen[r.key] = true; const d = docs[r.key]; const sm = splitMeta(r.meta); rows.push({ s0: r.st, key: r.key, iso: r.iso, culto: r.label, titulo: (d && d.titulo) || r.title, texto: (d && d.texto) || sm.texto, serie: (d && d.serie !== undefined ? d.serie : sm.serie), d }); });
Object.keys(docs).forEach((k) => { if (seen[k]) return; const d = docs[k]; rows.push({ key: k, iso: d.iso || '', culto: d.label || ({ manha: 'Domingo manhã', noite: 'Domingo noite', semana: 'Quarta', especial: 'Especial' })[d.tipo] || 'Sem data', titulo: d.titulo || 'Sem título', texto: d.texto || '', serie: d.serie || '', d }); });
const STY = { planejado: 'color: #5E6A62', preparo: 'color: #D16F39; font-weight: 600', pronto: 'color: #2D4038; font-weight: 600', pregado: 'color: #9AA19D' };
const fmtEd = (t) => { if (!t) return '—'; const dt = new Date(t); return pad(dt.getDate()) + '/' + pad(dt.getMonth() + 1) + ' ' + pad(dt.getHours()) + 'h' + pad(dt.getMinutes()); };
const all = rows.map((r) => Object.assign(r, { sitK: sitOf(r.d, r.iso, r.s0) }));
const linhas = all.filter((r) => (f === 'todos' || r.sitK === f) && (!q || [r.titulo, r.texto, r.serie].join(' ').toLowerCase().indexOf(q) > -1))
.sort((a, b) => { const fa = !a.iso || a.iso >= TODAY, fb = !b.iso || b.iso >= TODAY; if (fa !== fb) return fa ? -1 : 1; const x = a.iso || '9999', y = b.iso || '9999'; return fa ? (x < y ? -1 : 1) : (x < y ? 1 : -1); })
.map((r) => ({
data: r.iso ? dow(r.iso) + ' ' + dm(r.iso) + '/' + r.iso.slice(2, 4) : 'Sem data', culto: r.culto,
titulo: r.titulo || 'Sem título', texto: r.texto || '—', serie: r.serie || '—',
sit: SIT[r.sitK], sitStyle: 'font-size: 13px; ' + STY[r.sitK],
editado: fmtEd(r.d && r.d.updated),
open: () => abrir(r.key, { iso: r.iso, label: r.culto, title: r.titulo, meta: [r.texto, r.serie ? 'Série: ' + r.serie : ''].filter(Boolean).join(' · ') })
}));
const n = (k) => all.filter((r) => r.sitK === k).length;
return {
q: st.q || '', onQ: (e) => this.setState({ q: e.target.value }),
chips: mkChips([['todos', 'Todos'], ['planejado', 'Planejados'], ['preparo', 'Em preparo'], ['pronto', 'Prontos'], ['pregado', 'Pregados']], f, 'f'),
linhas, vazio: !linhas.length,
resumo: all.length + ' sermões · ' + n('preparo') + ' em preparo · ' + n('pronto') + ' prontos',
novo: () => abrir('doc-' + Date.now(), { novo: true })
};
}
}

return Component;
} };
PAGES["MotivosOracao"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Motivos de Oração"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Tudo o que chega pelo botão do topo fica aqui"]]]],["form",{"onSubmit":["$","add"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Por quem orar","value":["$","qa.nome"],"onChange":["$","onQa.nome"],"placeholder":"Por quem","style":"flex: 1 1 160px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["input",{"type":"text","aria-label":"Motivo","value":["$","qa.pedido"],"onChange":["$","onQa.pedido"],"placeholder":"Motivo de oração","style":"flex: 3 1 240px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 16px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Adicionar"]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 16px 0 8px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; color: #2D4038"},["Em oração"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","abertosCount"]}]]]],["sc-for",{"list":["$","abertos"],"as":"p"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","aria-label":["$","p.checkLabel"],"title":["$","p.checkLabel"],"onClick":["$","p.toggle"],"style":["$","p.checkStyle"]},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M5 12l5 5L20 7"},[]]]]]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":["$","p.motivoStyle"]},[{"t":["$","p.pedido"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","p.sub"]}]]]],["button",{"type":"button","aria-label":["$","p.delLabel"],"title":["$","p.delLabel"],"onClick":["$","p.del"],"style":["$","p.delStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]]]],["sc-if",{"value":["$","p.confirmando"]},[["span",{"style":"font-size: 12px; font-weight: 600"},["Excluir?"]]]]]]]]]],["sc-if",{"value":["$","semAbertos"]},[["p",{"style":"margin: 0; padding: 14px 0; font-size: 14px; color: #5E6A62; border-top: 1px solid #F0F0F0"},["Nenhum motivo em oração agora."]]]]]],["sc-if",{"value":["$","temRespondidos"]},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 0 24px"},[["button",{"type":"button","onClick":["$","toggleResp"],"aria-expanded":["$","respAberto"],"style":"display: flex; align-items: center; gap: 8px; width: 100%; padding: 16px 0; border: 0; background: transparent; font: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 14px; color: #D16F39"},[{"t":["$","seta"]}]],["span",{"style":"flex: 1; font-size: 16px; font-weight: 700; color: #2D4038"},["Respondidos"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","respCount"]}]]]],["sc-if",{"value":["$","respAberto"]},[["div",{"style":"padding-bottom: 10px"},[["sc-for",{"list":["$","respondidos"],"as":"p"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","aria-label":["$","p.checkLabel"],"title":["$","p.checkLabel"],"onClick":["$","p.toggle"],"style":["$","p.checkStyle"]},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M5 12l5 5L20 7"},[]]]]]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"},[["span",{"style":["$","p.motivoStyle"]},[{"t":["$","p.pedido"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","p.sub"]}]]]],["button",{"type":"button","aria-label":["$","p.delLabel"],"title":["$","p.delLabel"],"onClick":["$","p.del"],"style":["$","p.delStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]]]],["sc-if",{"value":["$","p.confirmando"]},[["span",{"style":"font-size: 12px; font-weight: 600"},["Excluir?"]]]]]]]]]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() { this.onSalva = () => this.setState({ lista: null }); window.addEventListener('pastorall-oracao-salva', this.onSalva); }
componentWillUnmount() { window.removeEventListener('pastorall-oracao-salva', this.onSalva); }
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const lista = st.lista || readStore('pastorall-oracao', LIMPO ? [] : DEF_ORACAO);
const gravar = (l) => { try { window.PStore.setItem('pastorall-oracao', JSON.stringify(l)); window.dispatchEvent(new Event('pastorall-oracao-salva')); } catch (e) {} this.setState({ lista: l }); };
const cur = () => (this.state && this.state.lista) || lista;
const mk = (x) => ({
pedido: x.pedido || 'Sem descrição', sub: [x.nome, x.data ? 'desde ' + dm(x.data) : '', x.respondido && x.respondidoEm ? 'respondido em ' + dm(x.respondidoEm) : ''].filter(Boolean).join(' · '),
motivoStyle: 'font-size: 15px; font-weight: 600; ' + (x.respondido ? 'color: #5E6A62' : 'color: #14231A'),
checkLabel: x.respondido ? 'Voltar para em oração' : 'Marcar como respondido',
checkStyle: 'width: 28px; height: 28px; flex-shrink: 0; padding: 0; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; ' + (x.respondido ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF' : 'border: 1.5px solid #C9CECB; background: #FFFFFF; color: transparent'),
toggle: () => gravar(cur().map((y) => y.id === x.id ? Object.assign({}, y, { respondido: !y.respondido, respondidoEm: !y.respondido ? TODAY : '' }) : y)),
confirmando: st.delAsk === x.id, delLabel: st.delAsk === x.id ? 'Confirmar exclusão' : 'Apagar',
delStyle: 'height: 30px; min-width: 30px; flex-shrink: 0; padding: 0 6px; border: 0; border-radius: 8px; display: flex; align-items: center; gap: 4px; cursor: pointer; font: inherit; ' + (st.delAsk === x.id ? 'background: #D16F39; color: #FFFFFF' : 'background: transparent; color: #9AA19D'),
del: () => { if ((this.state || {}).delAsk !== x.id) { this.setState({ delAsk: x.id }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ delAsk: null }), 4000); return; } this.setState({ delAsk: null }); gravar(cur().filter((y) => y.id !== x.id)); }
});
const abertos = lista.filter((x) => !x.respondido).sort((a, b) => (b.data || '') < (a.data || '') ? -1 : 1).map(mk);
const respondidos = lista.filter((x) => x.respondido).sort((a, b) => (b.respondidoEm || b.data || '') < (a.respondidoEm || a.data || '') ? -1 : 1).map(mk);
const qa = st.qa || { nome: '', pedido: '' };
const setQa = (p) => this.setState({ qa: Object.assign({}, (this.state && this.state.qa) || qa, p) });
const ra = !!st.resp;
return {
abertos, semAbertos: !abertos.length, abertosCount: abertos.length + (abertos.length === 1 ? ' motivo' : ' motivos'),
respondidos, temRespondidos: !!respondidos.length, respCount: String(respondidos.length), respAberto: ra, seta: ra ? '▾' : '▸', toggleResp: () => this.setState({ resp: !ra }),
qa, onQa: { nome: (e) => setQa({ nome: e.target.value }), pedido: (e) => setQa({ pedido: e.target.value }) },
add: (e) => { if (e && e.preventDefault) e.preventDefault(); const q = (this.state && this.state.qa) || qa; if (!q.nome && !q.pedido) return; gravar([{ id: Date.now(), nome: q.nome, pedido: q.pedido, data: TODAY, respondido: false }].concat(cur())); this.setState({ qa: { nome: '', pedido: '' } }); }
};
}
}

return Component;
} };
PAGES["Perfil"] = { tree: [["form",{"onSubmit":["$","save"],"style":"max-width: 860px; display: flex; flex-direction: column; gap: 24px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Perfil"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Seus dados e a configuração da igreja"]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 20px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700"},["Pastor"]],["div",{"style":"display: flex; align-items: center; gap: 16px"},[["sc-if",{"value":["$","temFoto"]},[["img",{"src":["$","foto"],"alt":"Foto do perfil","style":"width: 64px; height: 64px; border-radius: 50%; object-fit: cover"},[]]]],["sc-if",{"value":["$","semFoto"]},[["div",{"style":"width: 64px; height: 64px; border-radius: 50%; background: #2D4038; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 600"},[{"t":["$","initial"]}]]]],["label",{"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #2D4038; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center"},["Trocar foto",["input",{"type":"file","accept":"image/*","onChange":["$","onFoto"],"style":"position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden"},[]]]],["sc-if",{"value":["$","temFoto"]},[["button",{"type":"button","onClick":["$","tirarFoto"],"style":"height: 34px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},["Remover"]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome completo",["input",{"type":"text","value":["$","f.nome"],"onChange":["$","on.nome"],"placeholder":"[NOME DO PASTOR]","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Como quer ser chamado",["input",{"type":"text","value":["$","f.chamado"],"onChange":["$","on.chamado"],"placeholder":"Ex.: Pr. João","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["E-mail",["input",{"type":"email","value":["$","f.email"],"onChange":["$","on.email"],"placeholder":"seu@email.com","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["WhatsApp",["input",{"type":"tel","value":["$","f.whats"],"onChange":["$","on.whats"],"placeholder":"(00) 00000-0000","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Dia de folga",["select",{"value":["$","f.folga"],"onChange":["$","on.folga"],"style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF"},[["option",{"value":""},["Sem folga fixa"]],["option",{},["Segunda"]],["option",{},["Terça"]],["option",{},["Quarta"]],["option",{},["Quinta"]],["option",{},["Sexta"]],["option",{},["Sábado"]],["option",{},["Domingo"]]]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 20px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700"},["Igreja"]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nome da igreja",["input",{"type":"text","value":["$","f.igreja"],"onChange":["$","on.igreja"],"placeholder":"[NOME DA IGREJA]","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Cidade e estado",["input",{"type":"text","value":["$","f.cidade"],"onChange":["$","on.cidade"],"placeholder":"Ex.: Cuiabá, MT","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Convenção",["input",{"type":"text","value":["$","f.convencao"],"onChange":["$","on.convencao"],"placeholder":"Ex.: Convenção Batista Brasileira","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Endereço do templo",["input",{"type":"text","value":["$","f.endereco"],"onChange":["$","on.endereco"],"placeholder":"Rua, número, bairro","style":"height: 42px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700"},["Cultos fixos"]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Os cultos que se repetem toda semana. Eles aparecem sozinhos na Agenda Homilética, no Calendário e no Início."]]]],["div",{"style":"display: flex; flex-direction: column"},[["sc-for",{"list":["$","cultos"],"as":"c"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; padding: 14px 0; border-top: 1px solid #F0F0F0"},[["label",{"style":"flex: 2 1 200px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: #5E6A62"},["Nome do culto",["input",{"type":"text","value":["$","c.nome"],"onChange":["$","c.onNome"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["label",{"style":"flex: 1 1 130px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: #5E6A62"},["Dia",["select",{"value":["$","c.dia"],"onChange":["$","c.onDia"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF"},[["option",{},["Domingo"]],["option",{},["Segunda"]],["option",{},["Terça"]],["option",{},["Quarta"]],["option",{},["Quinta"]],["option",{},["Sexta"]],["option",{},["Sábado"]]]]]],["label",{"style":"flex: 0 1 110px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: #5E6A62"},["Horário",["input",{"type":"time","value":["$","c.hora"],"onChange":["$","c.onHora"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A"},[]]]],["button",{"type":"button","aria-label":"Remover culto","onClick":["$","c.remove"],"style":"width: 40px; height: 40px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","add"],"style":"align-self: flex-start; height: 36px; padding: 0 14px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["+ Adicionar culto"]],["span",{"style":"font-size: 12px; color: #5E6A62; padding-top: 12px; border-top: 1px solid #F0F0F0"},["Cultos especiais, como Natal, retiros ou um sábado diferente, são marcados direto na Agenda ou no Calendário."]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 12px"},[["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700"},["Seus dados"]],["span",{"style":"font-size: 13px; color: #5E6A62"},["Backup em arquivo, cópias automáticas diárias e troca de senha."]],["button",{"type":"button","data-pa-conta":"1","style":"align-self: flex-start; height: 40px; padding: 0 16px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Abrir conta e dados"]]]],["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 12px"},[["sc-if",{"value":["$","saved"]},[["span",{"role":"status","style":"font-size: 13px; color: #2D4038; font-weight: 600"},["Alterações salvas"]]]],["button",{"type":"button","onClick":["$","save"],"style":"height: 44px; padding: 0 20px; border: 0; border-radius: 10px; background: #2D4038; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar alterações"]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let p = null;
try { p = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { p = null; }
if (p) this.setState({ form: p.form || p, cultos: p.cultos || null });
}
renderVals() {
const st = this.state || {};
const KEYS = ['nome', 'chamado', 'email', 'whats', 'folga', 'igreja', 'cidade', 'convencao', 'endereco', 'foto'];
const form = st.form || {};
const f = {}; const on = {};
KEYS.forEach((k) => {
f[k] = form[k] !== undefined ? form[k] : (k === 'folga' ? 'Segunda' : '');
on[k] = (e) => this.setState({ saved: false, form: Object.assign({}, (this.state && this.state.form) || {}, { [k]: e.target.value }) });
});
const list = st.cultos || [
{ id: 1, nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' },
{ id: 2, nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' },
{ id: 3, nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }
];
const set = (id, patch) => this.setState({ saved: false, cultos: list.map((c) => c.id === id ? Object.assign({}, c, patch) : c) });
const cultos = list.map((c) => ({
nome: c.nome, dia: c.dia, hora: c.hora,
onNome: (e) => set(c.id, { nome: e.target.value }),
onDia: (e) => set(c.id, { dia: e.target.value }),
onHora: (e) => set(c.id, { hora: e.target.value }),
remove: () => this.setState({ saved: false, cultos: list.filter((x) => x.id !== c.id) })
}));
const shown = (f.chamado || f.nome).trim();
const STORES = ['pastorall-atividades', 'pastorall-compromissos', 'pastorall-pessoal', 'pastorall-tarefas', 'pastorall-datas', 'pastorall-membros', 'pastorall-aniv-manual', 'pastorall-acomp', 'pastorall-integracao', 'pastorall-movimentos', 'pastorall-oracao', 'pastorall-series'];
let limpo = false; try { limpo = window.PStore.getItem('pastorall-limpo') === '1'; } catch (err) {}
const persistForm = (patchForm) => {
const curF = Object.assign({}, form, patchForm);
let old = {}; try { old = JSON.parse(window.PStore.getItem('pastorall-perfil') || '{}') || {}; } catch (err) {}
const data = Object.assign({}, old, { form: curF, cultos: list, nome: curF.nome || '', chamado: curF.chamado || '', foto: curF.foto || '' });
try { window.PStore.setItem('pastorall-perfil', JSON.stringify(data)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-perfil-salvo')); } catch (err) {}
};
return {
foto: f.foto, temFoto: !!f.foto, semFoto: !f.foto,
onFoto: (e) => {
const file = e.target.files && e.target.files[0]; if (!file) return;
const rdr = new FileReader();
rdr.onload = () => { const img = new Image(); img.onload = () => { const cv = document.createElement('canvas'); const z = 160; cv.width = z; cv.height = z; const sc = Math.max(z / img.width, z / img.height); const w = img.width * sc, h = img.height * sc; cv.getContext('2d').drawImage(img, (z - w) / 2, (z - h) / 2, w, h); const url = cv.toDataURL('image/jpeg', 0.85); this.setState({ saved: false, form: Object.assign({}, (this.state && this.state.form) || {}, { foto: url }) }); persistForm({ foto: url }); }; img.src = rdr.result; };
rdr.readAsDataURL(file);
},
tirarFoto: () => { this.setState({ form: Object.assign({}, (this.state && this.state.form) || {}, { foto: '' }) }); persistForm({ foto: '' }); },
exemploTxt: limpo ? 'Você está usando o sistema com a base limpa.' : 'O sistema está com nomes, datas e sermões de exemplo. Apague tudo para começar a usar de verdade. O seu perfil e os cultos fixos ficam.',
limparLabel: st.confirmLimpar ? 'Confirmar: apagar todos os exemplos' : 'Começar do zero',
limparStyle: 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; ' + (st.confirmLimpar ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF' : 'border: 1px solid #D16F39; background: #FFFFFF; color: #D16F39'),
dadosMsg: st.dadosMsg || '',
limpar: () => {
if (!st.confirmLimpar) { this.setState({ confirmLimpar: true, dadosMsg: '' }); return; }
try {
STORES.forEach((k) => window.PStore.setItem(k, '[]'));
window.PStore.setItem('pastorall-agenda', JSON.stringify({ plans: {}, removed: {}, extras: [], ideias: [] }));
window.PStore.removeItem('pastorall-agenda-resumo');
window.PStore.setItem('pastorall-limpo', '1');
} catch (err) {}
this.setState({ confirmLimpar: false, dadosMsg: 'Pronto. A base está limpa.' });
},
restaurar: () => {
try { const keys = []; for (let i = 0; i < window.PStore.length; i++) { const k = window.PStore.key(i); if (k && k.indexOf('pastorall-') === 0 && k !== 'pastorall-perfil') keys.push(k); } keys.forEach((k) => window.PStore.removeItem(k)); } catch (err) {}
this.setState({ confirmLimpar: false, dadosMsg: 'Exemplos restaurados.' });
},
f, on, cultos,
initial: (shown.replace(/^(Pr\.?|Pra\.?|Pastor|Pastora)\s+/i, '').charAt(0) || 'P').toUpperCase(),
saved: !!st.saved,
add: () => this.setState({ saved: false, cultos: list.concat([{ id: Date.now(), nome: '', dia: 'Domingo', hora: '' }]) }),
save: (e) => {
if (e && e.preventDefault) e.preventDefault();
const data = { form: Object.assign({}, form), cultos: list, nome: form.nome || '', chamado: form.chamado || '', foto: form.foto || '' };
try { window.PStore.setItem('pastorall-perfil', JSON.stringify(data)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-perfil-salvo')); } catch (err) {}
this.setState({ saved: true });
}
};
}
}

return Component;
} };
PAGES["SeriesMensagens"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Séries de Mensagens"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Suas séries"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova série"]]]],["div",{"role":"group","aria-label":"Situação","style":"align-self: flex-start; display: flex; flex-wrap: wrap; gap: 8px"},[["sc-for",{"list":["$","tabs"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; align-items: start"},[["sc-for",{"list":["$","cards"],"as":"c"},[["button",{"type":"button","class":"serie-card","onClick":["$","c.open"],"style":"display: flex; flex-direction: column; gap: 16px; padding: 24px; border: 1px solid #E5E5E5; border-radius: 20px; background: #FFFFFF; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["div",{"style":"display: flex; width: 100%; justify-content: space-between; align-items: flex-start; gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 4px; min-width: 0"},[["span",{"style":"font-size: 11px; letter-spacing: 0.06em; color: #D16F39; font-weight: 600"},[{"t":["$","c.mes"]}]],["span",{"style":"font-size: 17px; font-weight: 700; color: #2D4038"},[{"t":["$","c.nome"]}]]]],["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"#9AA19D","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":"flex-shrink: 0; margin-top: 4px"},[["path",{"d":"M9 6l6 6-6 6"},[]]]]]],["div",{"style":"display: flex; width: 100%; flex-direction: column; gap: 8px"},[["div",{"style":"height: 4px; border-radius: 999px; background: #EEEEEE"},[["div",{"style":["$$",["width: ",["$","c.pct"],"%; height: 4px; border-radius: 999px; background: #D16F39"]]},[]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","c.prog"]}]]]]]]]]]],["sc-if",{"value":["$","empty"]},[["span",{"style":"font-size: 14px; color: #5E6A62"},["Nenhuma série aqui."]]]],["sc-if",{"value":["$","showDetail"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"serie-title","style":"width: 100%; max-width: 480px; max-height: 85vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: flex-start; gap: 12px"},[["div",{"style":"display: flex; flex: 1; min-width: 0; flex-direction: column; gap: 6px"},[["sc-if",{"value":["$","nameIdle"]},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["h2",{"id":"serie-title","style":"margin: 0; font-size: 22px; font-weight: 700; color: #2D4038"},[{"t":["$","det.nome"]}]],["button",{"type":"button","aria-label":"Editar série","onClick":["$","editName"],"style":"width: 28px; height: 28px; flex-shrink: 0; padding: 0; border: 0; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"13","height":"13","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M4 20h4L19 9l-4-4L4 16z"},[]]]]]]]]]],["sc-if",{"value":["$","nameEditing"]},[["form",{"onSubmit":["$","saveName"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Tema da série","value":["$","nameDraft"],"onChange":["$","onNameDraft"],"style":"flex: 1 1 100%; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 15px; font-weight: 600; color: #2D4038"},[]],["textarea",{"aria-label":"Objetivo da série","value":["$","objDraft"],"onChange":["$","onObjDraft"],"rows":"2","placeholder":"Objetivo da série","style":"flex: 1 1 100%; width: 100%; min-height: 60px; padding: 8px 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; line-height: 1.45; color: #14231A; background: #FFFFFF; box-sizing: border-box; resize: vertical"},[]],["span",{"style":"flex: 1"},[]],["button",{"type":"button","onClick":["$","cancelName"],"style":"height: 38px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 38px; padding: 0 14px; border: 0; border-radius: 8px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","det.sub"]}]],["sc-if",{"value":["$","det.temObj"]},[["p",{"style":"margin: 4px 0 0; font-size: 14px; line-height: 1.45; color: #14231A"},[{"t":["$","det.obj"]}]]]]]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeDetail"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: flex; flex-direction: column"},[["sc-for",{"list":["$","det.itens"],"as":"i"},[["div",{"style":["$","i.style"]},[["span",{"style":"width: 70px; flex-shrink: 0; font-size: 13px; color: #5E6A62"},[{"t":["$","i.data"]}]],["span",{"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"},[["span",{"style":["$","i.temaStyle"]},[{"t":["$","i.tema"]}]],["sc-if",{"value":["$","i.temDesc"]},[["span",{"style":"font-size: 13px; line-height: 1.4; color: #5E6A62"},[{"t":["$","i.desc"]}]]]]]],["sc-if",{"value":["$","i.canEdit"]},[["button",{"type":"button","aria-label":"Editar sermão","onClick":["$","i.edit"],"style":"width: 28px; height: 24px; flex-shrink: 0; padding: 0; border: 0; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"13","height":"13","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M4 20h4L19 9l-4-4L4 16z"},[]]]]]]]],["sc-if",{"value":["$","i.canEdit"]},[["button",{"type":"button","aria-label":"Excluir sermão","onClick":["$","i.del"],"style":"width: 28px; height: 24px; flex-shrink: 0; padding: 0; border: 0; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"13","height":"13","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-if",{"value":["$","i.canPlan"]},[["button",{"type":"button","onClick":["$","i.plan"],"style":"height: 24px; padding: 0 9px; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Planejar"]]]]]],["sc-if",{"value":["$","i.planning"]},[["form",{"onSubmit":["$","savePlan"],"style":"display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; margin-bottom: 8px; background: #FAFAFA; border-radius: 10px"},[["input",{"type":"text","aria-label":"Tema do sermão","value":["$","pf.tema"],"onChange":["$","onPf.tema"],"placeholder":"Tema","style":"flex: 2 1 160px; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box"},[]],["sc-if",{"value":["$","pfTemData"]},[["input",{"type":"date","aria-label":"Data","value":["$","pf.data"],"onChange":["$","onPf.data"],"style":"flex: 1 1 140px; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box"},[]]]],["input",{"type":"text","aria-label":"Texto bíblico","value":["$","pf.texto"],"onChange":["$","onPf.texto"],"placeholder":"Texto","style":"flex: 1 1 100px; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box"},[]],["input",{"type":"text","aria-label":"Descrição breve","value":["$","pf.desc"],"onChange":["$","onPf.desc"],"placeholder":"Descrição breve","style":"flex: 1 1 100%; height: 38px; min-width: 0; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box"},[]],["div",{"style":"display: flex; gap: 8px; margin-left: auto"},[["button",{"type":"button","onClick":["$","cancelPlan"],"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 34px; padding: 0 14px; border: 0; border-radius: 8px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px"},[["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","det.prog"]}]],["span",{"style":"display: flex; gap: 8px; margin-left: auto"},[["sc-if",{"value":["$","podeMover"]},[["button",{"type":"button","onClick":["$","abrirMover"],"style":"height: 30px; padding: 0 10px; border: 1px solid #2D4038; border-radius: 8px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 12px; cursor: pointer"},["Mudar datas"]]]],["button",{"type":"button","onClick":["$","delSerie"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]]]],["sc-if",{"value":["$","movendo"]},[["form",{"onSubmit":["$","aplicarMover"],"style":"display: flex; flex-direction: column; gap: 10px; padding: 14px; background: #FAFAFA; border-radius: 12px"},[["label",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 14px; color: #14231A"},["Primeira mensagem em ",["input",{"type":"date","aria-label":"Primeira mensagem em","value":["$","moverData"],"onChange":["$","onMoverData"],"style":"flex: 0 1 170px; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box"},[]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","moverResumo"]}]],["div",{"style":"display: flex; gap: 8px; justify-content: flex-end"},[["button",{"type":"button","onClick":["$","cancelMover"],"style":"height: 34px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 34px; padding: 0 14px; border: 0; border-radius: 8px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Aplicar"]]]]]]]]]]]]]],["sc-if",{"value":["$","newOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"nova-title","onSubmit":["$","saveNew"],"style":"width: 100%; max-width: 620px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"nova-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},["Nova série"]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeNew"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tema da série",["input",{"type":"text","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"Ex.: Efésios","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Objetivo da série",["textarea",{"value":["$","nf.obj"],"onChange":["$","onNf.obj"],"rows":"2","placeholder":"Em poucas palavras, o que a série quer produzir na igreja","style":"width: 100%; min-height: 60px; padding: 8px 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; line-height: 1.45; color: #14231A; background: #FFFFFF; box-sizing: border-box; resize: vertical"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Dia de culto",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"manha"},["Domingo manhã"]],["option",{"value":"noite"},["Domingo noite"]],["option",{"value":"semana"},["Quarta"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Início",["input",{"type":"date","value":["$","nf.ini"],"onChange":["$","onNf.ini"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Fim (opcional)",["input",{"type":"date","value":["$","nf.ate"],"min":["$","nf.ini"],"onChange":["$","onNf.ate"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 8px; padding-top: 4px"},[["div",{"style":"display: flex; justify-content: space-between; gap: 8px"},[["span",{"style":"font-size: 13px; color: #5E6A62"},["Sermões"]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","slotsHint"]}]]]],["sc-for",{"list":["$","rows"],"as":"r"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["span",{"style":"width: 72px; flex-shrink: 0; font-size: 12px; color: #2D4038; font-weight: 600"},[{"t":["$","r.data"]}]],["input",{"type":"text","aria-label":"Tema do sermão","value":["$","r.tema"],"onChange":["$","r.onTema"],"placeholder":"Tema","style":"flex: 2 1 160px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%; width: auto"},[]],["input",{"type":"text","aria-label":"Texto bíblico","value":["$","r.texto"],"onChange":["$","r.onTexto"],"placeholder":"Texto","style":"flex: 1 1 100px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%; width: auto"},[]],["button",{"type":"button","aria-label":"Remover sermão","onClick":["$","r.remove"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 0; background: transparent; color: #9AA19D; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]],["input",{"type":"text","aria-label":"Descrição breve","value":["$","r.desc"],"onChange":["$","r.onDesc"],"placeholder":"Descrição breve","style":"flex: 1 1 100%; height: 36px; margin-left: 80px; min-width: 0; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; font-size: 13px"},[]]]]]],["sc-if",{"value":["$","canAdd"]},[["button",{"type":"button","onClick":["$","addRow"],"style":"align-self: flex-start; height: 28px; padding: 0 10px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer"},["+ Sermão"]]]]]],["sc-if",{"value":["$","hasConflict"]},[["span",{"role":"status","style":"font-size: 13px; color: #D16F39"},[{"t":["$","conflictMsg"]}]]]],["div",{"style":"display: flex; gap: 10px; justify-content: flex-end; padding-top: 4px"},[["button",{"type":"button","onClick":["$","closeNew"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Salvar"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let u = [];
try { u = JSON.parse(window.PStore.getItem('pastorall-series') || '[]') || []; } catch (e) { u = []; }
this.setState({ userSeries: u });
}
seqDatas(inicio, tipo, n) {
if (!/^\d{4}-\d{2}-\d{2}$/.test(inicio || '')) return [];
const wd = tipo === 'semana' ? 3 : 0;
const [y, m, d] = inicio.split('-').map(Number);
const dt = new Date(y, m - 1, d);
while (dt.getDay() !== wd) dt.setDate(dt.getDate() + 1);
const p2 = (x) => String(x).padStart(2, '0');
const out = [];
for (let i = 0; i < n; i++) { out.push(dt.getFullYear() + '-' + p2(dt.getMonth() + 1) + '-' + p2(dt.getDate())); dt.setDate(dt.getDate() + 7); }
return out;
}
ajustaSerie(u) {
const isos = (u.sermoes || []).map((x) => x.iso).filter(Boolean).sort();
if (!isos.length) return;
u.mes = isos[0].slice(0, 7);
const ult = isos[isos.length - 1].slice(0, 7);
u.dur = ult > u.mes ? 2 : 1;
u.fim = u.ate && u.ate.slice(0, 7) > ult ? u.ate.slice(0, 7) : ult;
u.ini = isos[0];
try {
const ag = JSON.parse(window.PStore.getItem('pastorall-agenda') || 'null');
if (ag && ag.plans) {
const temas = (u.sermoes || []).map((x) => (x.tema || '').trim()).filter(Boolean);
let mudou = false;
Object.keys(ag.plans).forEach((k) => { const tp = k.split('|')[1]; const pl = ag.plans[k]; if (tp === (u.tipo || 'manha') && pl && temas.indexOf((pl.title || '').trim()) > -1) { delete ag.plans[k]; mudou = true; } });
if (mudou) window.PStore.setItem('pastorall-agenda', JSON.stringify(ag));
}
} catch (err) {}
}
renderVals() {
const st = this.state || {};
const tab = st.tab || 'andamento';
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const CULTO = { manha: 'Domingo manhã', noite: 'Domingo noite', semana: 'Quarta' };
const CURTO = { 'Domingo manhã': 'DOM MANHÃ', 'Domingo noite': 'DOM NOITE', 'Quarta': 'QUARTA' };
const MES3 = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const retranca = (mes, dur, culto, fim) => {
if (!mes) return 'SEM MÊS · ' + (CURTO[culto] || '');
const [y, m] = mes.split('-').map(Number);
let txt;
if (fim && fim > mes) { const [y2, m2] = fim.split('-').map(Number); txt = y2 === y ? MES3[m - 1] + '–' + MES3[m2 - 1] + ' ' + y : MES3[m - 1] + ' ' + y + '–' + MES3[m2 - 1] + ' ' + y2; }
else if (fim) txt = MES[m - 1].toUpperCase() + ' ' + y;
else if (dur === 2) { const m2 = m === 12 ? 1 : m + 1, y2 = m === 12 ? y + 1 : y; txt = y2 === y ? MES3[m - 1] + '–' + MES3[m2 - 1] + ' ' + y : MES3[m - 1] + ' ' + y + '–' + MES3[m2 - 1] + ' ' + y2; }
else txt = MES[m - 1].toUpperCase() + ' ' + y;
return txt + ' · ' + (CURTO[culto] || '');
};
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const datesFor = (mes, tipo, dur) => {
if (!mes) return [];
const [y, m] = mes.split('-').map(Number);
const wd = tipo === 'semana' ? 3 : 0;
const end = new Date(y, m - 1 + (dur === 2 ? 2 : 1), 0);
const out = [];
for (let dt = new Date(y, m - 1, 1); dt <= end; dt.setDate(dt.getDate() + 1)) {
if (dt.getDay() === wd) out.push(dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()));
}
return out;
};
const lbl = (iso) => { const [y, m, d] = iso.split('-'); return DOW[new Date(+y, +m - 1, +d).getDay()] + ' ' + d + '/' + m; };
const I = (data, tema, feito) => ({ data, tema, feito });
const base = [
{ nome: 'Advento', tipo: 'manha', mes: '2026-11', dur: 2, culto: 'Domingo manhã', periodo: '29/11 a 20/12/2026', grupo: 'andamento', total: 4, itens: [I('DOM 29/11', 'Ele vem!', true), I('DOM 06/12', 'Preparai o caminho do Senhor', true), I('DOM 13/12', 'Boas novas de grande alegria'), I('DOM 20/12', 'O Verbo se fez carne')] },
{ nome: 'Filipenses', tipo: 'semana', mes: '2026-11', dur: 2, culto: 'Quarta', periodo: '04/11 a 16/12/2026', grupo: 'andamento', total: 7, itens: [I('QUA 02/12', 'Alegrai-vos sempre no Senhor', true), I('QUA 09/12', 'O segredo do contentamento', true), I('QUA 16/12', 'Meu Deus suprirá')], antes: 4 },
{ nome: 'Romanos', tipo: 'manha', mes: '2027-01', dur: 2, culto: 'Domingo manhã', periodo: 'a partir de 03/01/2027', grupo: 'proximas', total: 8, itens: [I('DOM 03/01', 'Não me envergonho do evangelho'), I('DOM 10/01', 'A ira de Deus revelada'), I('DOM 17/01', 'Não há justo, nem um sequer'), I('DOM 24/01', 'Justificados pela fé'), I('DOM 31/01', 'O exemplo de Abraão'), I('DOM 07/02', 'Paz com Deus'), I('DOM 14/02', 'Onde abundou o pecado'), I('DOM 21/02', 'Mortos para o pecado')] },
{ nome: 'Tiago', tipo: 'semana', mes: '2027-01', dur: 2, culto: 'Quarta', periodo: 'a partir de 13/01/2027', grupo: 'proximas', total: 6, itens: [I('QUA 13/01', 'Provações que amadurecem'), I('QUA 20/01', 'Praticantes da Palavra'), I('QUA 27/01', 'Sem acepção de pessoas'), I('QUA 03/02', 'Fé que se vê'), I('QUA 10/02', 'O poder da língua')] },
{ nome: 'Reforma Protestante', tipo: 'manha', mes: '2027-10', dur: 1, culto: 'Domingo manhã', periodo: 'a partir de 31/10/2027', grupo: 'proximas', total: 1, itens: [I('DOM 31/10', 'Somente a graça')] },
{ nome: 'Salmos de Davi', tipo: 'noite', mes: '2026-08', dur: 2, culto: 'Domingo noite', periodo: '02/08 a 27/09/2026', grupo: 'concluidas', total: 8, itens: [], antes: 8 },
{ nome: 'Gálatas', tipo: 'semana', mes: '2026-03', dur: 2, culto: 'Quarta', periodo: '04/03 a 29/04/2026', grupo: 'concluidas', total: 8, itens: [], antes: 8 }
];
let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const userSeries = st.userSeries || [];
const persist = (next, extra) => {
try { window.PStore.setItem('pastorall-series', JSON.stringify(next)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-series-salva')); } catch (err) {}
this.setState(Object.assign({ userSeries: next }, extra || {}));
};
const clone = () => (userSeries || []).map((u) => Object.assign({}, u, { sermoes: (u.sermoes || []).slice(), removed: (u.removed || []).slice(), edits: Object.assign({}, u.edits || {}) }));
const baseEntry = (next, ref) => { let e = next.find((u) => u.base && u.nome === ref.nome); if (!e) { e = { base: true, nome: ref.nome, tipo: ref.tipo, mes: ref.mes, dur: ref.dur, sermoes: [], removed: [], edits: {} }; next.push(e); } return e; };
const toIso = (label, mes) => { const mt = /(\d{2})\/(\d{2})/.exec(label || ''); if (!mt || !mes) return ''; const [y0, m0] = mes.split('-').map(Number); const mm = +mt[2]; const yy = mm < m0 ? y0 + 1 : y0; return yy + '-' + mt[2] + '-' + mt[1]; };
base.forEach((sr, bi) => {
const ov = userSeries.find((u) => u.base && u.nome === sr.nome) || {};
const edits = ov.edits || {};
sr.key = sr.nome;
if (ov.rename) sr.nome = ov.rename;
sr.deleted = !!ov.deleted;
sr.itens = sr.itens.map((i) => { const iso = toIso(i.data, sr.mes); const ed = edits[iso]; return Object.assign({ iso }, i, ed ? { tema: ed.tema || 'Sem tema', texto: ed.texto } : {}); }).filter((i) => (ov.removed || []).indexOf(i.iso) === -1);
userSeries.forEach((u, ui) => { if (u.base && u.nome === sr.key) (u.sermoes || []).forEach((x) => sr.itens.push({ data: lbl(x.iso), iso: x.iso, tema: x.tema || 'Sem tema', texto: x.texto, feito: x.iso < TODAY })); });
sr.itens.sort((p, q) => p.iso < q.iso ? -1 : 1);
sr.ref = { base: true, nome: sr.key, tipo: sr.tipo, mes: sr.mes, dur: sr.dur };
});
const fromUser = [];
userSeries.forEach((u, ui) => {
if (u.base) return;
const sermoes = u.sermoes || [];
const [y, m] = (u.mes || '').split('-');
const slots = u.ini && u.ate ? this.seqDatas(u.ini, u.tipo || 'manha', 80).filter((d) => d <= u.ate) : datesFor(u.mes, u.tipo || 'manha', u.dur || 1);
fromUser.push({
nome: u.nome || 'Série sem nome',
tipo: u.tipo || 'manha', mes: u.mes || '', dur: u.dur || 1, fim: u.fim || '', obj: u.obj || '',
culto: CULTO[u.tipo] || 'Domingo manhã',
periodo: u.mes ? MES[+m - 1] + ' de ' + y : 'sem mês definido',
grupo: u.mes && u.mes > TODAY.slice(0, 7) ? 'proximas' : 'andamento',
total: u.ate ? Math.max(1, sermoes.length, slots.length) : u.fim ? Math.max(1, sermoes.length) : Math.max(1, sermoes.length, slots.length), ini: u.ini || '', ate: u.ate || '',
itens: sermoes.map((x) => ({ data: x.iso ? lbl(x.iso) : '—', iso: x.iso || '', tema: x.tema || 'Sem tema', feito: !!(x.iso && x.iso < TODAY), texto: x.texto, desc: x.desc || '' })).sort((p, q) => p.iso < q.iso ? -1 : 1),
ref: { userIdx: ui }
});
});
const groupOf = (sr) => {
if (!sr.mes) return 'andamento';
const slots = datesFor(sr.mes, sr.tipo, sr.dur);
const usedIso = sr.itens.map((i) => i.iso).filter(Boolean).sort();
const end = usedIso.length && usedIso[usedIso.length - 1] > (slots[slots.length - 1] || '') ? usedIso[usedIso.length - 1] : (slots[slots.length - 1] || '');
if (end && end < TODAY) return 'concluidas';
const ini0 = sr.ini || usedIso[0] || '';
if (ini0) return ini0 > TODAY ? 'proximas' : 'andamento';
if (sr.mes <= TODAY.slice(0, 7)) return 'andamento';
return 'proximas';
};
const list = (LIMPO ? [] : base.filter((sr) => !sr.deleted)).concat(fromUser);
list.forEach((sr) => { sr.grupo = groupOf(sr); });
const stats = (sr) => {
const pregados = (sr.antes || 0) + sr.itens.filter((i) => i.feito).length;
const planejados = sr.itens.filter((i) => !i.feito).length;
const faltam = Math.max(0, sr.total - pregados - planejados);
const parts = [pregados + ' de ' + sr.total + ' pregados'];
if (planejados) parts.push(planejados + (planejados === 1 ? ' planejado' : ' planejados'));
if (faltam) parts.push(faltam + ' a planejar');
const aviso = planejados ? planejados + (planejados === 1 ? ' planejado' : ' planejados') : (sr.grupo === 'concluidas' ? 'Concluída' : 'Nada planejado ainda');
return { pct: Math.min(100, Math.round((pregados + planejados) / sr.total * 100)), prog: parts.join(' · '), faltam, aviso };
};
const cards = list.filter((sr) => sr.grupo === tab).map((sr, k) => {
const x = stats(sr);
const [my, mm] = (sr.mes || '').split('-');
return { nome: sr.nome, mes: retranca(sr.mes, sr.dur, sr.culto, sr.fim), sub: sr.culto, pct: x.pct, prog: x.aviso, open: () => this.setState({ detail: list.indexOf(sr) + 1, confirmDel: false }) };
});
const T = [['andamento', 'Em andamento'], ['proximas', 'Próximas'], ['concluidas', 'Concluídas']];
const tabs = T.map(([key, label]) => {
const on = key === tab;
return { label, pressed: String(on), pick: () => this.setState({ tab: key }),
style: 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62') };
});
let det = {};
const sel = st.detail ? list[st.detail - 1] : null;
if (sel) {
const x = stats(sel);
const rowS = 'display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #F0F0F0';
const ps0 = st.planSlot || null;
const itens = sel.itens.map((i) => ({ desc: i.desc || '', temDesc: !!(i.desc || '').trim(), canPlan: false, canEdit: !!i.iso && !(ps0 && ps0.iso === i.iso), planning: !!(ps0 && i.iso && ps0.iso === i.iso), edit: () => this.setState({ planSlot: { iso: i.iso, ref: sel.ref, mode: 'edit' }, pf: { tema: i.tema === 'Sem tema' ? '' : i.tema, texto: i.texto || '', data: i.iso, desc: i.desc || '' } }),
del: () => {
const next = clone();
if (sel.ref.userIdx !== undefined) next[sel.ref.userIdx].sermoes = next[sel.ref.userIdx].sermoes.filter((x) => x.iso !== i.iso);
else { const e = baseEntry(next, sel.ref); const n0 = e.sermoes.length; e.sermoes = e.sermoes.filter((x) => x.iso !== i.iso); if (e.sermoes.length === n0) e.removed = (e.removed || []).concat([i.iso]); delete e.edits[i.iso]; }
persist(next, { planSlot: null });
}, data: i.data, tema: i.tema + (i.texto ? ' · ' + i.texto : ''), style: rowS + (i.feito ? '; opacity: 0.55' : ''), temaStyle: 'font-size: 14px; font-weight: 600; color: #14231A' }));
const used = sel.itens.map((i) => i.iso);
const lastUsed = used.filter(Boolean).sort().pop() || '';
const free0 = (sel.ini && sel.ate ? this.seqDatas(sel.ini, sel.tipo, 80).filter((d) => d <= sel.ate) : datesFor(sel.mes, sel.tipo, sel.dur)).filter((d) => used.indexOf(d) === -1 && d >= TODAY);
const free = free0.filter((d) => d > lastUsed).concat(free0.filter((d) => d <= lastUsed));
const ps = st.planSlot || null;
for (let k = 0; k < x.faltam; k++) {
const iso = free[k] || '';
itens.push({ canEdit: false, data: iso ? lbl(iso) : '—', tema: 'A planejar', style: rowS + '; align-items: center', temaStyle: 'font-size: 14px; color: #9AA19D',
canPlan: !!iso && !(ps && ps.iso === iso), planning: !!(ps && iso && ps.iso === iso),
plan: () => this.setState({ planSlot: { iso, ref: sel.ref }, pf: { tema: '', texto: '', desc: '' } }) });
}
if (sel.antes) itens.unshift({ canPlan: false, canEdit: false, planning: false, data: '', tema: sel.itens.length ? '+ ' + sel.antes + ' mensagens anteriores' : sel.antes + ' mensagens pregadas', style: rowS + '; opacity: 0.55', temaStyle: 'font-size: 13px; color: #5E6A62' });
det = { obj: sel.obj || '', temObj: !!(sel.obj || '').trim(), nome: sel.nome, sub: retranca(sel.mes, sel.dur, sel.culto, sel.fim), prog: x.prog, itens };
}
const empty0 = { nome: '', ini: '', ate: '', tipo: 'manha', iniAuto: true, sermoes: [{ tema: '', texto: '' }] };
const nf = st.nf || empty0;
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const NOME_DIA = { manha: 'domingos', noite: 'domingos', semana: 'quartas' };
const occupied = [];
list.forEach((sr) => sr.itens.forEach((i) => { if (i.iso && i.iso >= TODAY) occupied.push({ iso: i.iso, tipo: sr.tipo, ref: sr.ref }); }));
const amanha = (() => { const [y, m, d] = TODAY.split('-').map(Number); const dt = new Date(y, m - 1, d + 1); return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()); })();
const proxLivre = (tipo) => { const occ = occupied.filter((o) => o.tipo === tipo).map((o) => o.iso); return this.seqDatas(amanha, tipo, 120).find((d) => occ.indexOf(d) === -1) || ''; };
const datasNova = (v, n) => { if (!v.ini) return []; if (v.ate) return this.seqDatas(v.ini, v.tipo, 80).filter((d) => d <= v.ate); return this.seqDatas(v.ini, v.tipo, Math.max(1, n)); };
const onNf = { obj: (e) => setNf({ obj: e.target.value }), nome: (e) => setNf({ nome: e.target.value }), ini: (e) => { const v = e.target.value; const cur = (this.state && this.state.nf) || nf; setNf({ ini: v, iniAuto: false, ate: cur.ate && cur.ate < v ? '' : cur.ate }); }, ate: (e) => setNf({ ate: e.target.value }), tipo: (e) => { const t = e.target.value; const cur = (this.state && this.state.nf) || nf; setNf(cur.iniAuto !== false ? { tipo: t, ini: proxLivre(t) } : { tipo: t }); } };
const dts = datasNova(nf, nf.sermoes.length);
const conflictsFor = (v, n) => { const d = datasNova(v, n).slice(0, n); return occupied.filter((o) => o.tipo === v.tipo && d.indexOf(o.iso) > -1); };
const conflicts = conflictsFor(nf, nf.sermoes.filter((x) => x.tema || x.texto).length || nf.sermoes.length);
const rows = nf.sermoes.map((x, k) => {
const upd = (patch) => { const cur = ((this.state && this.state.nf) || nf).sermoes.slice(); cur[k] = Object.assign({}, cur[k], patch); setNf({ sermoes: cur }); };
return {
data: dts[k] ? lbl(dts[k]) : '—', tema: x.tema, texto: x.texto,
onTema: (e) => upd({ tema: e.target.value }),
onTexto: (e) => upd({ texto: e.target.value }),
onDesc: (e) => upd({ desc: e.target.value }), desc: x.desc || '',
remove: () => { const cur = ((this.state && this.state.nf) || nf).sermoes.filter((_, q) => q !== k); setNf({ sermoes: cur.length ? cur : [{ tema: '', texto: '' }] }); }
};
});
return {
tabs, cards, empty: !cards.length,
showDetail: !!sel, det, closeDetail: () => this.setState({ detail: null, planSlot: null, nameEdit: false, confirmDel: false, mover: false }),
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir série',
delStyle: 'height: 30px; padding: 0 10px; border-radius: 8px; font: inherit; font-size: 12px; cursor: pointer; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delSerie: () => {
if (!sel) return;
if (!(this.state && this.state.confirmDel)) { this.setState({ confirmDel: true }); return; }
const next = clone();
if (sel.ref.userIdx !== undefined) next.splice(sel.ref.userIdx, 1);
else baseEntry(next, sel.ref).deleted = true;
persist(next, { detail: null, confirmDel: false, planSlot: null });
},
nameIdle: !st.nameEdit, nameEditing: !!st.nameEdit, nameDraft: st.nameDraft || '',
editName: () => this.setState({ nameEdit: true, nameDraft: sel ? sel.nome : '', objDraft: sel ? (sel.obj || '') : '' }),
objDraft: st.objDraft || '',
onObjDraft: (e) => this.setState({ objDraft: e.target.value }),
cancelName: () => this.setState({ nameEdit: false }),
onNameDraft: (e) => this.setState({ nameDraft: e.target.value }),
saveName: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
if (!sel) return;
const nm = cur.nameDraft || '';
const next = (cur.userSeries || []).map((u) => Object.assign({}, u));
if (sel.ref.userIdx !== undefined) { next[sel.ref.userIdx].nome = nm; next[sel.ref.userIdx].obj = cur.objDraft || ''; }
else { let entry = next.find((u) => u.base && u.nome === sel.ref.nome); if (!entry) { entry = { base: true, nome: sel.ref.nome, tipo: sel.ref.tipo, mes: sel.ref.mes, dur: sel.ref.dur, sermoes: [] }; next.push(entry); } entry.rename = nm || sel.ref.nome; }
try { window.PStore.setItem('pastorall-series', JSON.stringify(next)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-series-salva')); } catch (err) {}
this.setState({ userSeries: next, nameEdit: false });
},
pf: st.pf || { tema: '', texto: '' },
podeMover: !!(sel && sel.ref && sel.ref.userIdx !== undefined && sel.itens.length),
movendo: !!st.mover,
abrirMover: () => { if (!sel) return; const prim = (sel.itens.find((i) => i.iso && i.iso >= TODAY) || sel.itens[0] || {}).iso || TODAY; this.setState({ mover: true, moverData: prim, planSlot: null, confirmDel: false }); },
cancelMover: () => this.setState({ mover: false }),
moverData: st.moverData || '',
onMoverData: (e) => this.setState({ moverData: e.target.value }),
moverResumo: (() => { if (!st.mover || !sel || !st.moverData) return ''; const d = this.seqDatas(st.moverData, sel.tipo, sel.itens.length); if (!d.length) return ''; const br = (x) => x.slice(8, 10) + '/' + x.slice(5, 7) + '/' + x.slice(0, 4); return sel.itens.length + (sel.itens.length === 1 ? ' mensagem' : ' mensagens') + ', toda ' + (sel.tipo === 'semana' ? 'quarta' : 'domingo') + ', de ' + br(d[0]) + ' a ' + br(d[d.length - 1]) + '. A ordem continua a mesma.'; })(),
aplicarMover: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
if (!sel || sel.ref.userIdx === undefined || !cur.moverData) return;
const next = (cur.userSeries || []).map((u) => Object.assign({}, u, { sermoes: (u.sermoes || []).slice() }));
const u = next[sel.ref.userIdx];
const ord = u.sermoes.slice().sort((p, q) => (p.iso || '9') < (q.iso || '9') ? -1 : 1);
const d = this.seqDatas(cur.moverData, u.tipo || 'manha', ord.length);
u.sermoes = ord.map((x, i) => Object.assign({}, x, { iso: d[i] }));
u.ate = '';
this.ajustaSerie(u);
try { window.PStore.setItem('pastorall-series', JSON.stringify(next)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-series-salva')); } catch (err) {}
this.setState({ userSeries: next, mover: false });
},
onPf: {
tema: (e) => this.setState({ pf: Object.assign({}, (this.state && this.state.pf) || {}, { tema: e.target.value }) }),
texto: (e) => this.setState({ pf: Object.assign({}, (this.state && this.state.pf) || {}, { texto: e.target.value }) }),
data: (e) => this.setState({ pf: Object.assign({}, (this.state && this.state.pf) || {}, { data: e.target.value }) }),
desc: (e) => this.setState({ pf: Object.assign({}, (this.state && this.state.pf) || {}, { desc: e.target.value }) })
},
pfTemData: !!(st.planSlot && st.planSlot.mode === 'edit' && st.planSlot.ref && st.planSlot.ref.userIdx !== undefined),
cancelPlan: () => this.setState({ planSlot: null }),
savePlan: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const slot = cur.planSlot; if (!slot) return;
const v = cur.pf || {};
const item = { tema: v.tema || '', texto: v.texto || '', desc: v.desc || '', iso: slot.iso };
const next = (cur.userSeries || []).map((u) => Object.assign({}, u, { sermoes: (u.sermoes || []).slice() }));
const getBase = () => { let entry = next.find((u) => u.base && u.nome === slot.ref.nome); if (!entry) { entry = { base: true, nome: slot.ref.nome, tipo: slot.ref.tipo, mes: slot.ref.mes, dur: slot.ref.dur, sermoes: [] }; next.push(entry); } return entry; };
if (slot.mode === 'edit') {
const arr = slot.ref.userIdx !== undefined ? next[slot.ref.userIdx].sermoes : getBase().sermoes;
const k = arr.findIndex((x) => x.iso === slot.iso);
if (k > -1 && slot.ref.userIdx !== undefined && v.data && /^\d{4}-\d{2}-\d{2}$/.test(v.data) && v.data !== slot.iso) {
item.iso = v.data;
const j = arr.findIndex((x, xi) => xi !== k && x.iso === v.data);
if (j > -1) arr[j] = Object.assign({}, arr[j], { iso: slot.iso });
arr[k] = item;
this.ajustaSerie(next[slot.ref.userIdx]);
} else if (k > -1) arr[k] = item;
else { const b = getBase(); b.edits = Object.assign({}, b.edits || {}, { [slot.iso]: { tema: item.tema, texto: item.texto } }); }
} else if (slot.ref.userIdx !== undefined) next[slot.ref.userIdx].sermoes.push(item);
else getBase().sermoes.push(item);
try { window.PStore.setItem('pastorall-series', JSON.stringify(next)); } catch (err) {}
try { window.dispatchEvent(new Event('pastorall-series-salva')); } catch (err) {}
this.setState({ userSeries: next, planSlot: null });
},
nf, onNf, rows, newOpen: !!st.newOpen,
hasConflict: conflicts.length > 0,
conflictMsg: conflicts.length ? (conflicts.length === 1 ? '1 desses cultos já tem sermão (' : conflicts.length + ' desses cultos já têm sermão (') + conflicts.map((c) => lbl(c.iso)).join(', ') + '). Ao salvar, serão substituídos.' : '',
canAdd: !nf.ate || nf.sermoes.length < dts.length,
slotsHint: nf.ate ? dts.length + ' ' + NOME_DIA[nf.tipo] + ' até ' + nf.ate.slice(8, 10) + '/' + nf.ate.slice(5, 7) : (nf.ini ? 'Uma por semana' : ''),
addRow: () => { const cur = (this.state && this.state.nf) || nf; const lim = cur.ate ? datasNova(cur, 80).length : 80; if (cur.sermoes.length < lim) setNf({ sermoes: cur.sermoes.concat([{ tema: '', texto: '' }]) }); },
openNew: () => this.setState({ newOpen: true, nf: Object.assign({}, empty0, { ini: proxLivre('manha') }) }),
closeNew: () => this.setState({ newOpen: false }),
saveNew: (e) => {
if (e && e.preventDefault) e.preventDefault();
const v = (this.state && this.state.nf) || nf;
const filled = v.sermoes.filter((x) => x.tema || x.texto || x.desc);
const ds = datasNova(v, filled.length);
const ini = v.ini || ds[0] || '';
const serie = { nome: v.nome, obj: v.obj || '', tipo: v.tipo, ini, ate: v.ate || '', mes: ini.slice(0, 7), dur: 1, fim: (v.ate || ini).slice(0, 7), sermoes: filled.map((x, k) => ({ tema: x.tema, texto: x.texto, desc: x.desc || '', iso: ds[k] || '' })) };
if (filled.length) this.ajustaSerie(serie);
const next = clone();
conflictsFor(v, filled.length).forEach((c) => {
if (c.ref.userIdx !== undefined) next[c.ref.userIdx].sermoes = next[c.ref.userIdx].sermoes.filter((x) => x.iso !== c.iso);
else { const e = baseEntry(next, c.ref); const n0 = e.sermoes.length; e.sermoes = e.sermoes.filter((x) => x.iso !== c.iso); if (e.sermoes.length === n0) e.removed = (e.removed || []).concat([c.iso]); delete e.edits[c.iso]; }
});
next.push(serie);
persist(next, { newOpen: false, tab: serie.ini && serie.ini > TODAY ? 'proximas' : 'andamento' });
}
};
}
}

return Component;
} };
PAGES["TarefasLembretes"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Anotações"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Tarefas com prazo e lembretes"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova anotação"]]]],["sc-if",{"value":["$","temAvisos"]},[["section",{"role":"status","style":"border: 1px solid #D16F39; border-radius: 16px; padding: 16px 20px; display: flex; flex-direction: column; gap: 8px; background: #FFFFFF"},[["span",{"style":"display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #D16F39"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"},[]],["path",{"d":"M10 20a2 2 0 0 0 4 0"},[]]]],"Lembretes de hoje"]],["sc-for",{"list":["$","avisos"],"as":"a"},[["span",{"style":"font-size: 14px"},[{"t":["$","a.txt"]}]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["form",{"onSubmit":["$","quickAdd"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nova tarefa","value":["$","qa.titulo"],"onChange":["$","onQa.titulo"],"placeholder":"Escreva e tecle Enter","style":"flex: 3 1 240px; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["input",{"type":"date","aria-label":"Prazo","value":["$","qa.prazo"],"onChange":["$","onQa.prazo"],"style":"flex: 1 1 150px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 16px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Adicionar"]]]],["sc-for",{"list":["$","grupos"],"as":"g"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; padding: 16px 0 8px"},[["h2",{"style":["$","g.titleStyle"]},[{"t":["$","g.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","g.count"]}]]]],["sc-for",{"list":["$","g.itens"],"as":"i"},[["div",{"style":"display: flex; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid #F0F0F0"},[["button",{"type":"button","aria-label":["$","i.checkLabel"],"aria-pressed":["$","i.feitoTxt"],"onClick":["$","i.toggle"],"style":["$","i.checkStyle"]},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M5 12l5 5L20 7"},[]]]]]],["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":["$","i.titleStyle"]},[{"t":["$","i.titulo"]}]],["sc-if",{"value":["$","i.hasNota"]},[["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.notas"]}]]]]]],["sc-if",{"value":["$","i.temLembrete"]},[["span",{"title":["$","i.lembrete"],"style":"display: flex; color: #9AA19D"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"},[]],["path",{"d":"M10 20a2 2 0 0 0 4 0"},[]]]]]]]],["span",{"style":["$","i.prazoStyle"]},[{"t":["$","i.prazo"]}]],["button",{"type":"button","aria-label":["$","i.delLabel"],"title":["$","i.delLabel"],"onClick":["$","i.del"],"style":["$","i.delStyle"]},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]]]],["sc-if",{"value":["$","i.confirmando"]},[["span",{"style":"font-size: 12px; font-weight: 600"},["Excluir?"]]]]]]]]]]]]]],["sc-if",{"value":["$","temFeitas"]},[["button",{"type":"button","onClick":["$","toggleFeitas"],"style":"align-self: flex-start; height: 32px; padding: 0 12px; border: 0; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","feitasLabel"]}]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Segmento",["select",{"value":["$","nf.cat"],"onChange":["$","onNf.cat"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo segmento"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Tarefa",["input",{"type":"text","value":["$","nf.titulo"],"onChange":["$","onNf.titulo"],"placeholder":"Ex.: Enviar pauta da reunião","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Prazo",["input",{"type":"date","value":["$","nf.prazo"],"onChange":["$","onNf.prazo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Horário",["input",{"type":"time","value":["$","nf.hora"],"onChange":["$","onNf.hora"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Lembrete",["select",{"value":["$","nf.lembrete"],"onChange":["$","onNf.lembrete"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["option",{"value":"0"},["Sem lembrete"]],["option",{"value":"d0"},["No dia"]],["option",{"value":"d1"},["1 dia antes"]],["option",{"value":"d7"},["1 semana antes"]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Anotações",["textarea",{"value":["$","nf.notas"],"onChange":["$","onNf.notas"],"placeholder":"","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; align-items: center; gap: 10px; font-size: 14px; color: #14231A"},[["input",{"type":"checkbox","checked":["$","nf.feito"],"onChange":["$","onNf.feito"],"style":"width: 18px; height: 18px; margin: 0; accent-color: #D16F39"},[]],"Concluída"]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-tarefas') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-tarefas-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-tarefas') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }

}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-tarefas-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-tarefas', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-tarefas')) window.PStore.setItem('pastorall-tarefas', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-tarefas') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_TAR;
const EMPTY = () => ({ titulo: '', cat: 'ministerio', prazo: '', hora: '', lembrete: 'd1', notas: '', feito: false });
const c = this.crud(st, DEFAULTS, EMPTY, 'tarefa', [['ministerio', 'Ministério'], ['administracao', 'Administração'], ['pessoal', 'Pessoal']], 'cat');
c.formTitle = st.editId ? 'Editar anotação' : 'Nova anotação';
const LB = { '0': '', d0: 'Lembrete no dia', d1: 'Lembrete 1 dia antes', d7: 'Lembrete 1 semana antes' };
const OFF = { d0: 0, d1: 1, d7: 7 };
const amanha = addDays(TODAY, 1), semana = addDays(TODAY, 7);
const toggle = (x) => this.setState({ items: ((this.state && this.state.items) || c.items).map((y) => y.id === x.id ? Object.assign({}, y, { feito: !y.feito }) : y) });
const mk = (x) => {
const atras = !x.feito && x.prazo && x.prazo < TODAY;
return {
titulo: x.titulo || 'Sem título', notas: x.notas || '', hasNota: !!x.notas, feito: !!x.feito,
titleStyle: 'font-size: 14px; font-weight: 600; ' + (x.feito ? 'color: #9AA19D; text-decoration: line-through' : 'color: #14231A'),
prazo: !x.prazo ? '' : x.prazo === TODAY ? 'Hoje' : x.prazo === amanha ? 'Amanhã' : dow(x.prazo) + ' ' + dm(x.prazo),
prazoStyle: 'flex-shrink: 0; font-size: 12px; white-space: nowrap; ' + (atras ? 'color: #D16F39; font-weight: 600' : 'color: #5E6A62'),
temLembrete: !!(x.lembrete && x.lembrete !== '0') && !x.feito, lembrete: LB[x.lembrete] || '',
toggle: () => toggle(x), open: () => c.openEdit(x),
feitoTxt: String(!!x.feito), checkLabel: x.feito ? 'Marcar como pendente' : 'Marcar como concluída',
checkStyle: 'width: 26px; height: 26px; flex-shrink: 0; padding: 0; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; ' + (x.feito ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF' : 'border: 1.5px solid #C9CECB; background: #FFFFFF; color: transparent'),
confirmando: st.delAsk === x.id, delLabel: st.delAsk === x.id ? 'Confirmar exclusão' : 'Excluir anotação',
delStyle: 'height: 30px; min-width: 30px; flex-shrink: 0; padding: 0 6px; border: 0; border-radius: 8px; display: flex; align-items: center; gap: 4px; cursor: pointer; font: inherit; ' + (st.delAsk === x.id ? 'background: #D16F39; color: #FFFFFF' : 'background: transparent; color: #9AA19D'),
del: () => { if ((this.state || {}).delAsk !== x.id) { this.setState({ delAsk: x.id }); clearTimeout(this._delT); this._delT = setTimeout(() => this.setState({ delAsk: null }), 4000); return; } this.setState({ delAsk: null, items: ((this.state && this.state.items) || c.items).filter((y) => y.id !== x.id) }); }
};
};
const filter = st.f || 'todos';
const pend = c.items.filter((x) => !x.feito && (filter === 'todos' || (x.cat || 'ministerio') === filter)).sort((a, b) => (a.prazo || '9') < (b.prazo || '9') ? -1 : 1);
const G = (titulo, list, alert) => ({ titulo, count: list.length + (list.length === 1 ? ' anotação' : ' anotações'), titleStyle: 'margin: 0; font-size: 16px; font-weight: 700; color: ' + (alert ? '#D16F39' : '#2D4038'), itens: list.map(mk) });
const grupos = [G('Pendentes', pend)].filter((g) => g.itens.length);
const feitas = c.items.filter((x) => x.feito && (filter === 'todos' || (x.cat || 'ministerio') === filter));
if (st.showFeitas && feitas.length) grupos.push(G('Concluídas', feitas));
const avisos = pend.filter((x) => x.prazo && x.lembrete && x.lembrete !== '0' && addDays(x.prazo, -OFF[x.lembrete]) <= TODAY && x.prazo >= TODAY).map((x) => ({ txt: (x.titulo || 'Sem título') + ' · ' + (x.prazo === TODAY ? 'vence hoje' : 'vence ' + dow(x.prazo) + ' ' + dm(x.prazo)) }));
const qa = st.qa || { titulo: '', prazo: '' };
const setQa = (p) => this.setState({ qa: Object.assign({}, (this.state && this.state.qa) || qa, p) });
return Object.assign(c, {
grupos, avisos, temAvisos: !!avisos.length,
temFeitas: !!feitas.length, feitasLabel: st.showFeitas ? 'Ocultar concluídas' : 'Mostrar concluídas (' + feitas.length + ')',
toggleFeitas: () => this.setState({ showFeitas: !st.showFeitas }),
qa, onQa: { titulo: (e) => setQa({ titulo: e.target.value }), prazo: (e) => setQa({ prazo: e.target.value }) },
quickAdd: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {}; const q = cur.qa || qa;
if (!q.titulo && !q.prazo) return;
this.setState({ items: (cur.items || c.items).concat([Object.assign(EMPTY(), { id: Date.now(), titulo: q.titulo, prazo: q.prazo, cat: filter !== 'todos' ? filter : 'ministerio', lembrete: q.prazo ? 'd1' : '0' })]), qa: { titulo: '', prazo: '' } });
}
});
}
}

return Component;
} };
PAGES["TransferenciasDesligamentos"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Transferências e Desligamentos"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Histórico de movimentações de membresia"]]]],["button",{"type":"button","onClick":["$","openNew"],"style":"height: 32px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 8px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Nova movimentação"]]]],["span",{"style":"font-size: 13px; color: #5E6A62"},[{"t":["$","resumo"]}]],["div",{"style":"display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"group","aria-label":"Segmentos","style":"display: flex; flex-wrap: wrap; align-items: center; gap: 8px"},[["sc-for",{"list":["$","chips"],"as":"f"},[["span",{"style":"display: inline-flex; align-items: center; gap: 2px"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.pick"],"style":["$","f.style"]},[{"t":["$","f.label"]}]],["sc-if",{"value":["$","f.canDel"]},[["button",{"type":"button","aria-label":"Excluir segmento","onClick":["$","f.del"],"style":"width: 24px; height: 24px; padding: 0; border: 0; background: transparent; color: #D16F39; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]]]]]],["button",{"type":"button","onClick":["$","startCat"],"style":"height: 36px; padding: 0 12px; border: 1px dashed #D16F39; border-radius: 999px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; cursor: pointer"},["+ Segmento"]],["button",{"type":"button","onClick":["$","toggleManage"],"style":"height: 36px; padding: 0 10px; border: 0; background: transparent; color: #9AA19D; font: inherit; font-size: 13px; cursor: pointer"},[{"t":["$","manageLabel"]}]]]],["sc-if",{"value":["$","addingCat"]},[["form",{"onSubmit":["$","saveCat"],"style":"display: flex; flex-wrap: wrap; gap: 8px"},[["input",{"type":"text","aria-label":"Nome do segmento","value":["$","catDraft"],"onChange":["$","onCatDraft"],"placeholder":"Ex.: Treinamento","style":"flex: 0 1 240px; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"submit","style":"height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]],["button",{"type":"button","onClick":["$","cancelCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Cancelar"]]]]]]]],["sc-for",{"list":["$","grupos"],"as":"g"},[["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 10px"},[["h2",{"style":"margin: 0; padding: 16px 0 8px; font-size: 16px; font-weight: 700; color: #2D4038"},[{"t":["$","g.titulo"]}]],["sc-for",{"list":["$","g.itens"],"as":"i"},[["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; padding: 14px 0; border-top: 1px solid #F0F0F0"},[["span",{"style":"width: 58px; flex-shrink: 0; font-size: 13px; font-weight: 700; color: #2D4038"},[{"t":["$","i.data"]}]],["button",{"type":"button","class":"ativ-row","onClick":["$","i.open"],"style":"flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":["$","i.tipoStyle"]},[{"t":["$","i.tipo"]}]],["span",{"style":"font-size: 15px; font-weight: 600"},[{"t":["$","i.nome"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.sub"]}]]]],["sc-if",{"value":["$","i.temCarta"]},[["button",{"type":"button","onClick":["$","i.carta"],"style":"height: 24px; padding: 0 9px; flex-shrink: 0; border: 1px solid #D16F39; border-radius: 6px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer"},["Gerar carta"]]]]]]]]]]]],["sc-if",{"value":["$","vazio"]},[["p",{"style":"margin: 0; font-size: 14px; color: #5E6A62"},["Nenhuma movimentação."]]]],["datalist",{"id":"lista-membros-mov"},[["sc-for",{"list":["$","nomes"],"as":"n"},[["option",{"value":["$","n"]},[]]]]]],["sc-if",{"value":["$","formOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["form",{"role":"dialog","aria-modal":"true","aria-labelledby":"form-title","onSubmit":["$","saveForm"],"style":"width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"form-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","formTitle"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeForm"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Membro",["input",{"type":"text","list":"lista-membros-mov","value":["$","nf.nome"],"onChange":["$","onNf.nome"],"placeholder":"Nome","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Movimentação",["select",{"value":["$","nf.tipo"],"onChange":["$","onNf.tipo"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[["sc-for",{"list":["$","catOpts"],"as":"o"},[["option",{"value":["$","o.k"]},[{"t":["$","o.label"]}]]]]]]]],["sc-if",{"value":["$","formCatIdle"]},[["button",{"type":"button","onClick":["$","startFormCat"],"style":"align-self: flex-start; padding: 0; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 12px; cursor: pointer"},["+ novo movimentação"]]]],["sc-if",{"value":["$","formCatOpen"]},[["div",{"style":"display: flex; gap: 6px"},[["input",{"type":"text","aria-label":"+ novo movimentação","value":["$","catDraft"],"onChange":["$","onCatDraft"],"onKeyDown":["$","onCatKey"],"placeholder":"Nome","style":"flex: 1; min-width: 0; height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: auto"},[]],["button",{"type":"button","onClick":["$","saveFormCat"],"style":"height: 40px; padding: 0 12px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["Adicionar"]]]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Data",["input",{"type":"date","value":["$","nf.data"],"onChange":["$","onNf.data"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Igreja de origem ou destino",["input",{"type":"text","value":["$","nf.igreja"],"onChange":["$","onNf.igreja"],"placeholder":"Ex.: Igreja Batista Central de Várzea Grande","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"},[["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Assembleia que aprovou",["input",{"type":"date","value":["$","nf.assembleia"],"onChange":["$","onNf.assembleia"],"style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Nº da ata",["input",{"type":"text","value":["$","nf.ata"],"onChange":["$","onNf.ata"],"placeholder":"","style":"height: 40px; padding: 0 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%"},[]]]]]],["label",{"style":"display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #5E6A62"},["Observações",["textarea",{"value":["$","nf.obs"],"onChange":["$","onNf.obs"],"placeholder":"","rows":"3","style":"padding: 10px; border: 1px solid #E5E5E5; border-radius: 10px; font: inherit; font-size: 14px; color: #14231A; resize: vertical; box-sizing: border-box; width: 100%"},[]]]],["span",{"style":"font-size: 12px; color: #5E6A62"},["Saídas atualizam a situação no Cadastro de Membros. Entradas por transferência incluem a pessoa no cadastro."]],["sc-if",{"value":["$","hasChoque"]},[["div",{"role":"alert","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid #D16F39; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Choque de horário"]],["sc-for",{"list":["$","choques"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["sc-if",{"value":["$","hasProx"]},[["div",{"role":"status","style":"display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #FBEEE6; border-radius: 10px"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #D16F39"},["Muito próximo de"]],["sc-for",{"list":["$","proximos"],"as":"q"},[["span",{"style":"font-size: 13px"},[{"t":["$","q"]}]]]]]]]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; align-items: center; padding-top: 4px"},[["sc-if",{"value":["$","editing"]},[["button",{"type":"button","onClick":["$","delItem"],"style":["$","delStyle"]},[{"t":["$","delLabel"]}]]]],["button",{"type":"button","onClick":["$","closeForm"],"style":"height: 40px; padding: 0 16px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 14px; cursor: pointer"},["Cancelar"]],["button",{"type":"submit","style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},[{"t":["$","saveLabel"]}]]]]]]]]]],["sc-if",{"value":["$","cartaOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 24px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"carta-title","style":"width: 100%; max-width: 620px; max-height: 88vh; overflow-y: auto; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px"},[["h2",{"id":"carta-title","style":"margin: 0; font-size: 20px; font-weight: 700; color: #2D4038"},[{"t":["$","carta.titulo"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","closeCarta"],"style":"width: 32px; height: 32px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-if",{"value":["$","carta.faltaPerfil"]},[["span",{"style":"font-size: 13px; color: #D16F39"},["Complete o Perfil (nome da igreja, cidade e seu nome) para a carta sair completa."]]]],["div",{"style":"border: 1px solid #E5E5E5; border-radius: 12px; padding: 32px; font-family: Georgia, 'Times New Roman', serif; font-size: 15px; line-height: 1.65; color: #14231A; white-space: pre-line"},[{"t":["$","carta.texto"]}]],["div",{"style":"display: flex; gap: 10px; justify-content: flex-end; align-items: center"},[["span",{"style":"font-size: 13px; color: #2D4038"},[{"t":["$","copiado"]}]],["button",{"type":"button","onClick":["$","copiar"],"style":"height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: #D16F39; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer"},["Copiar texto"]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
componentDidMount() {
let it = null;
try { it = JSON.parse(window.PStore.getItem('pastorall-movimentos') || 'null'); } catch (e) { it = null; }
if (it) this.setState({ items: it });
let ct = null;
try { ct = JSON.parse(window.PStore.getItem('pastorall-movimentos-cats') || 'null'); } catch (e) { ct = null; }
if (ct) this.setState({ cats: ct });
let nv = null; try { nv = JSON.parse(window.PStore.getItem('pastorall-novo') || 'null'); } catch (e) { nv = null; }
if (nv && nv.key === 'pastorall-movimentos') { try { window.PStore.removeItem('pastorall-novo'); } catch (e) {} this._novo = nv; }
let pend = null; try { pend = JSON.parse(window.PStore.getItem('pastorall-movimentos-pendentes') || 'null'); } catch (e) { pend = null; }
if (pend && pend.length) { try { window.PStore.removeItem('pastorall-movimentos-pendentes'); } catch (e) {} this.setState({ pend }); }
}
componentDidUpdate(pp, ps) {
const a = this.state || {}, b = ps || {};
if (a.cats && a.cats !== b.cats) { try { window.PStore.setItem('pastorall-movimentos-cats', JSON.stringify(a.cats)); } catch (e) {} }
if (a.items && a.items !== b.items) { try { window.PStore.setItem('pastorall-movimentos', JSON.stringify(a.items)); } catch (e) {}  }
}
crud(st, DEFAULTS, EMPTY, singular, DEFCATS, CATF) {
const items = st.items || DEFAULTS;
if (!st.items && !this._seeded) { this._seeded = true; try { if (!window.PStore.getItem('pastorall-movimentos')) window.PStore.setItem('pastorall-movimentos', JSON.stringify(DEFAULTS)); } catch (e) {} }
const cats = st.cats || DEFCATS || [];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('seg' + Date.now());
const catLabel = (k) => { const f = cats.find((x) => x[0] === k); return f ? f[1] : (k ? k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' ') : ''); };
const addCat = (label) => { const t = (label || '').trim(); if (!t) return null; const cur = (this.state && this.state.cats) || cats; const k = slug(t); if (!cur.some((x) => x[0] === k)) this.setState({ cats: cur.concat([[k, t]]) }); return k; };
const filterKey = st.f || 'todos';
const manage = !!st.manage;
const chipStyle0 = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
let ab = null; try { ab = JSON.parse(window.PStore.getItem('pastorall-abrir') || 'null'); } catch (e) { ab = null; }
if (ab && ab.key === 'pastorall-movimentos') { try { window.PStore.removeItem('pastorall-abrir'); } catch (e) {} const it = items.find((x) => String(x.id) === String(ab.id)); if (it) setTimeout(() => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }), 0); }
if (this._novo) { const nv = this._novo; this._novo = null; setTimeout(() => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), { [nv.campo || 'data']: nv.data }, nv.hora ? { hora: nv.hora } : {}, nv.patch || {}) }), 0); }
const nf = st.nf || EMPTY();
const setNf = (patch) => this.setState({ nf: Object.assign({}, (this.state && this.state.nf) || nf, patch) });
const onNf = {};
Object.keys(EMPTY()).forEach((k) => { onNf[k] = (e) => setNf({ [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); });
return {
items, nf, onNf, cats, catLabel, filterKey,
catOpts: cats.map(([k, label]) => ({ k, label })),
chips: [{ label: 'Todos', pressed: String(filterKey === 'todos'), style: chipStyle0(filterKey === 'todos'), pick: () => this.setState({ f: 'todos' }), canDel: false, del: null }].concat(cats.map(([k, label]) => ({
label, pressed: String(filterKey === k), style: chipStyle0(filterKey === k), pick: () => this.setState({ f: k }), canDel: manage,
del: () => { const cur = (this.state && this.state.cats) || cats; this.setState({ cats: cur.filter((x) => x[0] !== k), f: filterKey === k ? 'todos' : filterKey }); }
}))),
manageLabel: manage ? 'Concluir' : 'Editar segmentos',
toggleManage: () => this.setState({ manage: !manage }),
addingCat: !!st.addingCat, catDraft: st.catDraft || '',
onCatDraft: (e) => this.setState({ catDraft: e.target.value }),
startCat: () => this.setState({ addingCat: true, catDraft: '' }),
cancelCat: () => this.setState({ addingCat: false }),
saveCat: (e) => { if (e && e.preventDefault) e.preventDefault(); addCat((this.state && this.state.catDraft) || ''); this.setState({ addingCat: false, catDraft: '' }); },
formCatOpen: !!st.formCat, formCatIdle: !st.formCat,
startFormCat: () => this.setState({ formCat: true, catDraft: '' }),
saveFormCat: () => { const k = addCat((this.state && this.state.catDraft) || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
formOpen: !!st.formOpen, editing: !!st.editId,
formTitle: st.editId ? 'Editar ' + singular : 'Novo ' + singular,
hasChoque: false, hasProx: false, choques: [], proximos: [], saveLabel: 'Salvar',
openNew: () => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: EMPTY() }),
openNewAt: (patch) => this.setState({ formOpen: true, editId: null, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), patch) }),
onCatKey: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const k = addCat(e.target.value || ''); const patch = { formCat: false, catDraft: '' }; if (k && CATF) patch.nf = Object.assign({}, (this.state && this.state.nf) || nf, { [CATF]: k }); this.setState(patch); },
openEdit: (it) => this.setState({ formOpen: true, editId: it.id, confirmDel: false, formCat: false, nf: Object.assign(EMPTY(), it) }),
closeForm: () => this.setState({ formOpen: false, confirmDel: false }),
saveForm: (e) => {
if (e && e.preventDefault) e.preventDefault();
const cur = this.state || {};
const v = Object.assign({}, cur.nf || nf);
const list = cur.items || items;
const next = cur.editId ? list.map((x) => x.id === cur.editId ? Object.assign({}, x, v, { id: x.id }) : x) : list.concat([Object.assign(v, { id: Date.now() })]);
this.setState({ items: next, formOpen: false });
},
delLabel: st.confirmDel ? 'Confirmar exclusão' : 'Excluir',
delStyle: 'height: 40px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 14px; cursor: pointer; margin-right: auto; ' + (st.confirmDel ? 'border: 1px solid #D16F39; background: #D16F39; color: #FFFFFF; font-weight: 600' : 'border: 0; background: transparent; color: #9AA19D'),
delItem: () => {
const cur = this.state || {};
if (!cur.confirmDel) { this.setState({ confirmDel: true }); return; }
this.setState({ items: (cur.items || items).filter((x) => x.id !== cur.editId), formOpen: false, confirmDel: false });
}
};
}
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

const DEFAULTS = DEF_MOV;
const EMPTY = () => ({ nome: '', tipo: 'entrada-transferencia', data: TODAY, igreja: '', assembleia: '', ata: '', obs: '' });
const c = this.crud(st, DEFAULTS, EMPTY, 'movimentação', [['entrada-transferencia', 'Entrada por transferência'], ['entrada-batismo', 'Entrada por batismo'], ['entrada-aclamacao', 'Entrada por aclamação'], ['entrada-reintegracao', 'Entrada por reintegração'], ['saida-transferencia', 'Saída por transferência'], ['desligamento', 'Desligamento'], ['falecimento', 'Falecimento']], 'tipo');
c.formTitle = st.editId ? 'Editar movimentação' : 'Nova movimentação';
const isIn = (t) => (t || '').indexOf('entrada') === 0;
if (st.pend && st.pend.length && !this._merging) { this._merging = true; const merged = c.items.concat(st.pend); setTimeout(() => { this._merging = false; this.setState({ items: merged, pend: null }); }, 0); }
const filter = c.filterKey;
const fil = c.items.filter((x) => filter === 'todos' || x.tipo === filter).sort((a, b) => (a.data || '') < (b.data || '') ? 1 : -1);
const byY = {};
fil.forEach((x) => { const k = (x.data || '').slice(0, 4) || 'Sem data'; (byY[k] = byY[k] || []).push(x); });
const pf = readStore('pastorall-perfil', {}) || {};
const form = pf.form || pf;
const MESL = MES.map((m) => m.toLowerCase());
const longa = (s) => s ? (+s.slice(8, 10)) + ' de ' + MESL[+s.slice(5, 7) - 1] + ' de ' + s.slice(0, 4) : '___ de __________ de ____';
const mkCarta = (x) => {
const igreja = form.igreja || '[NOME DA IGREJA]', cidade = form.cidade || '[CIDADE]', pastor = form.nome || form.chamado || '[NOME DO PASTOR]';
const conv = form.convencao ? ', filiada à ' + form.convencao : '';
const end = form.endereco ? '\n' + form.endereco : '';
const ata = x.ata ? ', conforme ata nº ' + x.ata : '';
const ass = x.assembleia ? ' realizada em ' + longa(x.assembleia) : '';
const outra = x.igreja || '[IGREJA DE DESTINO]';
if (isIn(x.tipo)) return { titulo: 'Carta de admissão', texto:
igreja + end + '\n' + cidade + ', ' + longa(TODAY) + '\n\nÀ ' + (x.igreja || '[IGREJA DE ORIGEM]') + '\n\nAmados irmãos em Cristo,\n\nA ' + igreja + conv + ', comunica que recebeu em comunhão ' + (x.nome || '[NOME]') + ', por ' + (x.tipo === 'entrada-transferencia' ? 'carta de transferência dessa amada igreja' : x.tipo === 'entrada-batismo' ? 'batismo' : x.tipo === 'entrada-reintegracao' ? 'reintegração' : 'aclamação') + ', em assembleia' + ass + ata + '.\n\nAgradecemos o cuidado pastoral dispensado até aqui e rogamos a Deus que continue abençoando o vosso ministério.\n\nNo amor de Cristo,\n\n\n' + pastor + '\nPastor da ' + igreja };
return { titulo: 'Carta de transferência', texto:
igreja + end + '\n' + cidade + ', ' + longa(TODAY) + '\n\nÀ ' + outra + '\n\nAmados irmãos em Cristo,\n\nA ' + igreja + conv + ', em assembleia' + ass + ata + ', concedeu carta de transferência a ' + (x.nome || '[NOME]') + ', membro desta igreja' + (x.data ? ' até ' + longa(x.data) : '') + ', em plena comunhão.\n\nRecomendamos o(a) irmão(ã) ao vosso cuidado e comunhão, certos de que será recebido(a) com o amor de Cristo.\n\nNo amor de Cristo,\n\n\n' + pastor + '\nPastor da ' + igreja, faltaPerfil: false };
};
let abrirC = ''; try { abrirC = window.PStore.getItem('pastorall-abrir-carta') || ''; } catch (e) {}
if (abrirC) { try { window.PStore.removeItem('pastorall-abrir-carta'); } catch (e) {} let todosM = []; try { todosM = JSON.parse(window.PStore.getItem('pastorall-movimentos') || '[]') || []; } catch (e) { todosM = []; } const xc = (c.items || []).concat(todosM).find((y) => String(y.id) === abrirC); if (xc) setTimeout(() => this.setState({ carta: Object.assign(mkCarta(xc), { faltaPerfil: !(form.igreja && form.cidade && (form.nome || form.chamado)) }), copiado: '' }), 0); }
const grupos = Object.keys(byY).sort().reverse().map((y) => ({
titulo: y,
itens: byY[y].map((x) => ({
data: x.data ? dm(x.data) : '—',
tipo: (c.catLabel(x.tipo) || '').toUpperCase(),
tipoStyle: 'font-size: 11px; letter-spacing: 0.06em; font-weight: 600; color: ' + (isIn(x.tipo) ? '#2D4038' : '#D16F39'),
nome: x.nome || 'Sem nome',
sub: [x.igreja, x.ata ? 'Ata nº ' + x.ata : '', x.obs].filter(Boolean).join(' · ') || '—',
temCarta: ['entrada-transferencia', 'saida-transferencia', 'entrada-batismo', 'entrada-aclamacao', 'entrada-reintegracao'].indexOf(x.tipo) > -1,
carta: () => this.setState({ carta: Object.assign(mkCarta(x), { faltaPerfil: !(form.igreja && form.cidade && (form.nome || form.chamado)) }), copiado: '' }),
open: () => c.openEdit(x)
}))
}));
const ano = TODAY.slice(0, 4);
const doAno = c.items.filter((x) => (x.data || '').slice(0, 4) === ano);
const nIn = doAno.filter((x) => isIn(x.tipo)).length;
const membros = readStore('pastorall-membros', DEF_MEMB);
const SIT = { 'saida-transferencia': 'transferido', desligamento: 'desligado', falecimento: 'desligado' };
const sv = c.saveForm;
c.saveForm = (e) => {
const cur = this.state || {}; const v = cur.nf || c.nf;
sv(e);
const mem = readStore('pastorall-membros', DEF_MEMB);
const nm = (v.nome || '').toLowerCase();
if (!nm) return;
if (SIT[v.tipo]) writeStore('pastorall-membros', mem.map((m) => (m.nome || '').toLowerCase() === nm ? Object.assign({}, m, { situacao: SIT[v.tipo] }) : m), 'pastorall-membros-salva');
else if (isIn(v.tipo) && !mem.some((m) => (m.nome || '').toLowerCase() === nm)) writeStore('pastorall-membros', mem.concat([{ id: Date.now(), nome: v.nome, nascimento: '', telefone: '', email: '', endereco: '', estadoCivil: '', batismo: '', admissao: v.data || TODAY, situacao: 'ativo', obs: 'Entrada registrada em Transferências' }]), 'pastorall-membros-salva');
};
return Object.assign(c, {
grupos, vazio: !grupos.length,
resumo: 'Em ' + ano + ': ' + nIn + (nIn === 1 ? ' entrada' : ' entradas') + ' · ' + (doAno.length - nIn) + (doAno.length - nIn === 1 ? ' saída' : ' saídas'),
nomes: membros.map((m) => m.nome),
cartaOpen: !!st.carta, carta: st.carta || {}, copiado: st.copiado || '',
closeCarta: () => this.setState({ carta: null }),
copiar: () => { const t = (st.carta || {}).texto || ''; try { navigator.clipboard.writeText(t).then(() => this.setState({ copiado: 'Copiado' }), () => this.setState({ copiado: 'Selecione o texto e copie' })); } catch (err) { this.setState({ copiado: 'Selecione o texto e copie' }); } }
});
}
}

return Component;
} };
PAGES["VisaoGeral"] = { tree: [["div",{"style":"max-width: 1160px; display: flex; flex-direction: column; gap: 28px; font-family: Inter, system-ui, sans-serif; color: #14231A"},[["header",{"style":"display: flex; flex-direction: column; gap: 6px"},[["h1",{"style":"margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; color: #2D4038"},["Visão geral"]],["span",{"style":"font-size: 14px; color: #5E6A62"},["Tudo da agenda num lugar só"]]]],["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px"},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["button",{"type":"button","aria-label":"Anterior","onClick":["$","prev"],"style":"width: 36px; height: 36px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center"},["‹"]],["span",{"style":"min-width: 170px; text-align: center; font-size: 15px; font-weight: 600; color: #D16F39"},[{"t":["$","periodo"]}]],["button",{"type":"button","aria-label":"Próximo","onClick":["$","next"],"style":"width: 36px; height: 36px; flex-shrink: 0; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #2D4038; font: inherit; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center"},["›"]],["button",{"type":"button","onClick":["$","hoje"],"style":"height: 36px; padding: 0 12px; border: 1px solid #E5E5E5; border-radius: 10px; background: #FFFFFF; color: #5E6A62; font: inherit; font-size: 13px; cursor: pointer"},["Hoje"]]]],["div",{"role":"group","aria-label":"Período","style":"display: flex; gap: 6px"},[["sc-for",{"list":["$","views"],"as":"t"},[["button",{"type":"button","aria-pressed":["$","t.pressed"],"onClick":["$","t.pick"],"style":["$","t.style"]},[{"t":["$","t.label"]}]]]]]]]],["div",{"role":"group","aria-label":"Mostrar","style":"display: flex; flex-wrap: wrap; gap: 6px"},[["sc-for",{"list":["$","fontes"],"as":"f"},[["button",{"type":"button","aria-pressed":["$","f.pressed"],"onClick":["$","f.toggle"],"style":["$","f.style"]},[["span",{"style":["$$",["display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ",["$","f.cor"],"; margin-right: 6px"]]},[]],{"t":["$","f.label"]}]]]]]],["section",{"style":"background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 6px 24px 12px"},[["sc-for",{"list":["$","dias"],"as":"d"},[["div",{"style":["$$",["display: flex; flex-direction: column; padding: 12px 0; border-top: ",["$","d.border"]]]},[["div",{"style":"display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 4px"},[["span",{"style":["$","d.tituloStyle"]},[{"t":["$","d.titulo"]}]],["button",{"type":"button","onClick":["$","d.novo"],"aria-label":["$","d.novoLabel"],"style":"height: 28px; padding: 0 10px; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer"},["+ Registrar"]]]],["sc-for",{"list":["$","d.itens"],"as":"i"},[["sc-if",{"value":["$","i.livre"]},[["button",{"type":"button","onClick":["$","i.novo"],"style":"display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer; padding: 6px 0"},[["span",{"style":"width: 92px; flex-shrink: 0; font-size: 12px; color: #9AA19D"},[{"t":["$","i.hora"]}]],["span",{"style":"flex: 1; font-size: 13px; color: #9AA19D; border-left: 2px dashed #E5E5E5; padding-left: 10px"},[{"t":["$$",["Livre · ",["$","i.titulo"]]]}]]]]]],["sc-if",{"value":["$","i.ocupado"]},[["button",{"type":"button","class":"ativ-row","onClick":["$","i.abrir"],"style":"display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left; cursor: pointer"},[["span",{"style":"width: 92px; flex-shrink: 0; font-size: 13px; font-weight: 600; color: #2D4038"},[{"t":["$","i.hora"]}]],["span",{"style":["$$",["flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; border-left: 3px solid ",["$","i.cor"],"; padding-left: 10px"]]},[["span",{"style":"font-size: 14px; font-weight: 600"},[{"t":["$","i.titulo"]}]],["span",{"style":"font-size: 12px; color: #5E6A62"},[{"t":["$","i.sub"]}]]]]]]]]]],["sc-if",{"value":["$","d.vazio"]},[["span",{"style":"font-size: 13px; color: #C9CECB; padding: 4px 0"},["Livre"]]]]]]]]]],["sc-if",{"value":["$","novoOpen"]},[["div",{"style":"position: fixed; inset: 0; z-index: 50; background: rgba(20, 35, 26, 0.35); display: flex; align-items: center; justify-content: center; padding: 16px"},[["div",{"role":"dialog","aria-modal":"true","aria-labelledby":"nv-t","style":"width: 100%; max-width: 380px; box-sizing: border-box; background: #FFFFFF; border-radius: 20px; padding: 24px; display: grid; gap: 10px; box-shadow: 0 20px 60px rgba(20, 35, 26, 0.18)"},[["div",{"style":"display: flex; justify-content: space-between; align-items: center"},[["h2",{"id":"nv-t","style":"margin: 0; font-size: 18px; font-weight: 700; color: #2D4038"},[{"t":["$","novoTitulo"]}]],["button",{"type":"button","aria-label":"Fechar","onClick":["$","fecharNovo"],"style":"width: 32px; height: 32px; border: 1px solid #E5E5E5; border-radius: 8px; background: #FFFFFF; color: #5E6A62; cursor: pointer; display: flex; align-items: center; justify-content: center"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]]]],["sc-for",{"list":["$","opcoes"],"as":"o"},[["button",{"type":"button","onClick":["$","o.pick"],"style":"display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 12px; background: #FFFFFF; font: inherit; font-size: 15px; color: #14231A; text-align: left; cursor: pointer"},[["span",{"style":["$$",["width: 10px; height: 10px; border-radius: 50%; background: ",["$","o.cor"]]]},[]],{"t":["$","o.label"]}]]]]]]]]]]]]], make: (DCLogic) => {

class Component extends DCLogic {
renderVals() {
const st = this.state || {};
const TODAY = PA_TODAY();
const DOW = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const DOWL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
const parse = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const dt = parse(s); dt.setDate(dt.getDate() + n); return iso(dt); };
const dow = (s) => DOW[parse(s).getDay()];
const expand = (list, de, ate) => { const out = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const fim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= fim && n < 1200) { if (d >= de && (x.excecoes || []).indexOf(d) === -1) out.push(Object.assign({}, x, { data: d, _rep: true })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(ny, nm, 0).getDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };
const REPL = { semanal: 'toda semana', quinzenal: 'a cada 2 semanas', mensal: 'todo mês' };
const dm = (s) => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const chipStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');
const tabStyle = (on) => 'height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'border: 1px solid #2D4038; background: #2D4038; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #5E6A62');

const DEF_FIXOS = [{ nome: 'Culto da manhã', dia: 'Domingo', hora: '10:30' }, { nome: 'Culto da noite', dia: 'Domingo', hora: '19:00' }, { nome: 'Culto de oração e estudo', dia: 'Quarta', hora: '19:30' }];
const DEF_ATIV = [
{ id: 1, titulo: 'Ensaio da Cantata', tipo: 'programacao', data: '2026-12-12', hora: '16:00', local: 'Templo', resp: 'Ministério de música', sermao: false },
{ id: 2, titulo: 'Reunião da diaconia', tipo: 'reuniao', data: '2026-12-15', hora: '19:30', local: 'Sala 2', resp: '', sermao: false },
{ id: 3, titulo: 'Cantata de Natal', tipo: 'culto', data: '2026-12-24', hora: '20:00', local: 'Templo', resp: 'Ministério de música', sermao: true },
{ id: 4, titulo: 'Culto de passagem de ano', tipo: 'culto', data: '2026-12-31', hora: '22:00', local: 'Templo', resp: '', sermao: true },
{ id: 5, titulo: 'Confraternização de fim de ano', tipo: 'evento', data: '2026-12-19', hora: '19:00', local: 'Salão social', resp: 'Comissão de eventos', sermao: false },
{ id: 6, titulo: 'Assembleia ordinária', tipo: 'reuniao', data: '2027-01-24', hora: '11:45', local: 'Templo', resp: 'Secretaria', sermao: false },
{ id: 7, titulo: 'Retiro de Carnaval', tipo: 'evento', data: '2027-02-06', hora: '08:00', local: 'Chácara Betel', resp: 'Ministério de jovens', sermao: true }
];
const DEF_COMP = [
{ id: 1, tipo: 'visita', pessoa: 'Sr. Antônio Mendes', data: '2026-12-10', hora: '16:00', local: 'Residência', motivo: 'Idoso, mora sozinho', feito: false, registro: '' },
{ id: 2, tipo: 'visita', pessoa: 'Irmã Zélia Santos', data: '2026-12-12', hora: '15:00', local: 'Hospital Regional', motivo: 'Internação', feito: false, registro: '' },
{ id: 3, tipo: 'visita', pessoa: 'Família Ribeiro', data: '2026-12-14', hora: '19:00', local: 'Residência', motivo: 'Luto', feito: false, registro: '' },
{ id: 4, tipo: 'aconselhamento', pessoa: 'Casal Andrade', data: '2026-12-15', hora: '14:00', local: 'Gabinete pastoral', motivo: 'Aconselhamento conjugal', feito: false, registro: '' },
{ id: 5, tipo: 'atendimento', pessoa: 'Marcos Lima', data: '2026-12-15', hora: '18:00', local: 'Gabinete pastoral', motivo: 'Preparação para o batismo', feito: false, registro: '' },
{ id: 6, tipo: 'visita', pessoa: 'Família Oliveira', data: '2026-12-17', hora: '18:30', local: 'Residência', motivo: 'Acolhimento de visitantes', feito: false, registro: '' },
{ id: 7, tipo: 'reuniao', pessoa: 'Ministério de louvor', data: '2026-12-18', hora: '20:00', local: 'Sala 2', motivo: 'Planejamento 2027', feito: false, registro: '' },
{ id: 8, tipo: 'visita', pessoa: 'Família Souza', data: '2026-12-11', hora: '17:00', local: 'Residência', motivo: 'Enfermidade', feito: true, registro: 'Oramos pela recuperação do Sr. José. Retornar em 15 dias.' },
{ id: 9, tipo: 'aconselhamento', pessoa: 'Lucas Ferreira', data: '2026-12-08', hora: '10:00', local: 'Gabinete pastoral', motivo: 'Orientação vocacional', feito: true, registro: 'Conversa sobre chamado ministerial. Indicar leitura.' },
{ id: 10, tipo: 'visita', pessoa: 'Dona Cida Alves', data: '2026-12-05', hora: '15:00', local: 'Residência', motivo: 'Aniversário de 90 anos', feito: true, registro: 'Levamos a Santa Ceia. Muito alegre.' }
];
const DEF_PESS = [
{ id: 1, titulo: 'Almoço em família', cat: 'familia', data: '2026-12-13', hora: '13:00', local: 'Casa dos sogros', notas: '' },
{ id: 2, titulo: 'Consulta médica de rotina', cat: 'saude', data: '2026-12-16', hora: '09:00', local: 'Clínica Vida', notas: 'Levar exames' },
{ id: 3, titulo: 'Apresentação de Natal das crianças', cat: 'familia', data: '2026-12-17', hora: '18:00', local: 'Escola', notas: '' },
{ id: 4, titulo: 'Caminhada', cat: 'saude', data: '2026-12-15', hora: '06:30', local: 'Parque', notas: '' },
{ id: 5, titulo: 'Jantar a dois', cat: 'familia', data: '2026-12-18', hora: '20:00', local: '', notas: 'Reservar mesa' },
{ id: 6, titulo: 'Leitura e descanso', cat: 'descanso', data: '2026-12-14', hora: '15:00', local: '', notas: '' },
{ id: 7, titulo: 'Viagem de férias', cat: 'descanso', data: '2027-01-11', hora: '', local: 'Chapada dos Guimarães', notas: '' },
{ id: 8, titulo: 'Sessão de psicanálise', cat: 'sessao-psicanalitica', data: '2026-12-16', hora: '11:00', local: 'Consultório', notas: '' },
{ id: 9, titulo: 'Leitura: Teologia Sistemática', cat: 'estudos', data: '2026-12-15', hora: '08:00', local: 'Escritório', notas: '' }
];


const DEF_MEMB = [
{ id: 101, nome: 'Ana Paula Ferreira', nascimento: '1985-12-12', telefone: '65999110001', email: '', endereco: 'Rua das Flores, 120', estadoCivil: 'casada', batismo: '2003-05-18', admissao: '2003-05-18', situacao: 'ativo', obs: '' },
{ id: 102, nome: 'João Batista Rocha', nascimento: '1970-12-14', telefone: '65999110002', email: '', endereco: '', estadoCivil: 'casado', batismo: '1988-11-20', admissao: '1995-03-12', situacao: 'ativo', obs: 'Diácono' },
{ id: 103, nome: 'Débora Martins', nascimento: '1992-12-17', telefone: '65999110003', email: '', endereco: '', estadoCivil: 'solteira', batismo: '2008-04-06', admissao: '2008-04-06', situacao: 'ativo', obs: '' },
{ id: 104, conjuge: 'Renata Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Carlos Andrade', nascimento: '1976-03-02', telefone: '65999110004', email: '', endereco: '', estadoCivil: 'casado', batismo: '1999-08-15', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 105, conjuge: 'Carlos Andrade', casamento: '2001-12-20', filhos: 'Laura, Pedro', nome: 'Renata Andrade', nascimento: '1979-07-21', telefone: '65999110005', email: '', endereco: '', estadoCivil: 'casada', batismo: '2000-08-13', admissao: '2010-02-07', situacao: 'ativo', obs: '' },
{ id: 106, nome: 'Zélia Santos', nascimento: '1948-01-25', telefone: '65999110006', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1966-09-04', admissao: '1966-09-04', situacao: 'ativo', obs: '' },
{ id: 107, nome: 'Antônio Mendes', nascimento: '1942-09-10', telefone: '65999110007', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1960-12-11', admissao: '1970-01-10', situacao: 'ativo', obs: 'Mora sozinho' },
{ id: 108, nome: 'Lucas Ferreira', nascimento: '2004-01-09', telefone: '65999110008', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '2019-06-09', admissao: '2019-06-09', situacao: 'ativo', obs: '' },
{ id: 109, nome: 'Cida Alves', nascimento: '1936-12-05', telefone: '65999110009', email: '', endereco: '', estadoCivil: 'viúva', batismo: '1955-03-27', admissao: '1962-04-15', situacao: 'ativo', obs: '' },
{ id: 110, nome: 'Marcos Lima', nascimento: '1998-02-18', telefone: '65999110010', email: '', endereco: '', estadoCivil: 'solteiro', batismo: '', admissao: '', situacao: 'ativo', obs: 'Novo convertido · preparação para o batismo' },
{ id: 111, nome: 'Paulo Ribeiro', nascimento: '1965-05-30', telefone: '65999110011', email: '', endereco: '', estadoCivil: 'viúvo', batismo: '1984-10-21', admissao: '1990-06-03', situacao: 'ativo', obs: 'Luto recente' },
{ id: 112, nome: 'Helena Costa', nascimento: '1958-10-02', telefone: '65999110012', email: '', endereco: '', estadoCivil: 'casada', batismo: '1975-12-07', admissao: '1975-12-07', situacao: 'inativo', obs: 'Não frequenta desde março' }
];
const DEF_TAR = [
{ id: 1, titulo: 'Responder e-mail da convenção', prazo: '2026-12-10', hora: '', lembrete: 'd0', notas: '', feito: false },
{ id: 2, titulo: 'Ligar para a família Ribeiro', prazo: '2026-12-12', hora: '', lembrete: 'd0', notas: 'Confirmar visita de segunda', feito: false },
{ id: 3, titulo: 'Enviar pauta da reunião da diaconia', prazo: '2026-12-14', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 4, titulo: 'Terminar esboço do sermão de 20/12', prazo: '2026-12-18', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 5, titulo: 'Revisar ordem de culto da Cantata', prazo: '2026-12-22', hora: '', lembrete: 'd1', notas: '', feito: false },
{ id: 6, titulo: 'Relatório pastoral para a assembleia', prazo: '2027-01-20', hora: '', lembrete: 'd7', notas: '', feito: false },
{ id: 7, titulo: 'Comprar livros para o estudo de Tiago', prazo: '', hora: '', lembrete: '0', notas: '', feito: false },
{ id: 8, titulo: 'Ligar para a família Souza', prazo: '2026-12-11', hora: '', lembrete: '0', notas: '', feito: true }
];
const DEF_ACOMP = [
{ id: 1, nome: 'Paulo Ribeiro', tipo: 'conversa', data: '2026-12-09', notas: 'Perdeu a esposa há três semanas. Muito abatido, mas firme na fé.', proximo: 'Visitar com a família no dia 14' },
{ id: 2, nome: 'Marcos Lima', tipo: 'acompanhamento', data: '2026-12-01', notas: 'Terceiro encontro do discipulado para o batismo. Dúvidas sobre a Ceia.', proximo: 'Estudar 1 Coríntios 11' },
{ id: 3, nome: 'Carlos Andrade', tipo: 'conversa', data: '2026-11-22', notas: 'Pediu conversa sobre o casamento. Agendado aconselhamento com o casal.', proximo: '' },
{ id: 4, nome: 'Zélia Santos', tipo: 'visita', data: '2026-10-30', notas: 'Visita em casa. Pressão alta, pediu oração.', proximo: '' },
{ id: 5, nome: 'Débora Martins', tipo: 'oracao', data: '2026-11-15', notas: 'Oração pela entrevista de emprego.', proximo: 'Perguntar o resultado' }
];
const DEF_MOV = [
{ id: 1, nome: 'Bruno e Talita Reis', tipo: 'entrada-transferencia', data: '2026-11-29', igreja: 'Primeira Igreja Batista em Rondonópolis', assembleia: '2026-11-29', ata: '412', obs: '' },
{ id: 2, nome: 'Fernanda Lopes', tipo: 'saida-transferencia', data: '2026-10-25', igreja: 'Igreja Batista Memorial de Goiânia', assembleia: '2026-10-25', ata: '411', obs: 'Mudança de cidade por trabalho' },
{ id: 3, nome: 'Rogério Campos', tipo: 'desligamento', data: '2026-08-30', igreja: '', assembleia: '2026-08-30', ata: '409', obs: 'A pedido' },
{ id: 4, nome: 'Geraldo Pinto', tipo: 'falecimento', data: '2026-07-14', igreja: '', assembleia: '', ata: '', obs: '' },
{ id: 5, nome: 'Camila Duarte', tipo: 'entrada-batismo', data: '2026-06-07', igreja: '', assembleia: '2026-05-31', ata: '406', obs: '' }
];
const DEF_INT = [
{ id: 1, nome: 'Família Oliveira', telefone: '65999220001', etapa: 'visitante', desde: '2026-11-29', resp: 'Diác. João', origem: 'Convite de vizinhos', igreja: '', notas: '' },
{ id: 2, nome: 'Rafael Souza', telefone: '65999220002', etapa: 'visitante', desde: '2026-12-06', resp: '', origem: 'Redes sociais', igreja: '', notas: '' },
{ id: 3, nome: 'Juliana Prado', telefone: '65999220003', etapa: 'frequentador', desde: '2026-10-18', resp: 'Irmã Ana Paula', origem: 'Cantata 2025', igreja: '', notas: '' },
{ id: 4, nome: 'Pedro Henrique Dias', telefone: '65999220004', etapa: 'classe', desde: '2026-11-08', resp: 'Diác. Paulo', origem: 'Frequentador desde 2025', igreja: '', notas: '', aulas: '3', totalAulas: '6' },
{ id: 5, nome: 'Marcos Lima', telefone: '65999110010', etapa: 'batismo', desde: '2026-09-07', resp: 'Pastor', origem: 'Evangelismo', igreja: '', notas: '', dataBatismo: '2027-01-10', horaBatismo: '' },
{ id: 6, nome: 'Bruno e Talita Reis', telefone: '65999220005', etapa: 'transferencia', desde: '2026-11-08', resp: '', origem: '', igreja: 'Primeira Igreja Batista em Rondonópolis', notas: 'Aguardando carta da igreja de origem' },
{ id: 7, nome: 'Sônia Melo', telefone: '65999220007', etapa: 'reintegracao', desde: '2026-11-15', resp: 'Pastor', origem: 'Afastada desde 2021', igreja: '', notas: '' }
];
const DEF_ORACAO = [{ id: 1, nome: 'Zélia Santos', pedido: 'Recuperação da saúde', data: '2026-12-10', respondido: false }, { id: 2, nome: 'Débora Martins', pedido: 'Nova oportunidade de emprego', data: '2026-11-15', respondido: false }];
const dmyField = (c, k) => {
const nf0 = c.nf || {}; const v = nf0[k] || '';
const cur = { dia: nf0[k + '_d'] !== undefined ? nf0[k + '_d'] : v.slice(8, 10), mes: nf0[k + '_m'] !== undefined ? nf0[k + '_m'] : v.slice(5, 7), ano: nf0[k + '_a'] !== undefined ? nf0[k + '_a'] : (v.slice(0, 4) === '0000' ? '' : v.slice(0, 4)) };
const put = (p) => { const n = Object.assign({}, cur, p); const a = /^\d{4}$/.test(n.ano || '') ? n.ano : '0000'; const val = n.dia && n.mes ? a + '-' + n.mes + '-' + String(n.dia).padStart(2, '0') : ''; const base = (this.state && this.state.nf) || nf0; this.setState({ nf: Object.assign({}, base, { [k]: val, [k + '_d']: n.dia, [k + '_m']: n.mes, [k + '_a']: n.ano }) }); };
return { dia: cur.dia ? String(+cur.dia).padStart(2, '0') : '', mes: cur.mes, ano: cur.ano,
dias: Array.from({ length: 31 }, (_, i) => ({ k: String(i + 1).padStart(2, '0'), label: String(i + 1) })),
meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((l, i) => ({ k: String(i + 1).padStart(2, '0'), label: l })),
onDia: (e) => put({ dia: e.target.value }), onMes: (e) => put({ mes: e.target.value }), onAno: (e) => put({ ano: (e.target.value || '').trim() }) };
};
const readStore = (k, d) => { try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
const writeStore = (k, v, ev) => { try { window.PStore.setItem(k, JSON.stringify(v)); } catch (e) {} if (ev) { try { window.dispatchEvent(new Event(ev)); } catch (e) {} } };
const idade = (nasc, ref) => { if (!nasc || nasc.slice(0, 4) === '0000') return null; const r = ref || TODAY; let a = +r.slice(0, 4) - +nasc.slice(0, 4); if (r.slice(5) < nasc.slice(5)) a--; return a; };
const sameP = (a, b) => { const A = (a || '').toLowerCase(), B = (b || '').toLowerCase(); if (!A || !B) return false; if (A === B) return true; const w = B.split(/\s+/).filter((x) => x.length > 2); return w.length >= 2 && A.indexOf(w[0]) > -1 && A.indexOf(w[w.length - 1]) > -1; };
const ini = (nome) => (nome || '?').trim().split(/\s+/).filter((w) => w.length > 2 || w === w.toUpperCase()).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const GLOBAL_EV = (selfKey, selfItems) => {
const read = (k, d) => { if (k === selfKey) return selfItems; try { const v = JSON.parse(window.PStore.getItem(k) || 'null'); return v || d; } catch (e) { return d; } };
let pf = null; try { pf = JSON.parse(window.PStore.getItem('pastorall-perfil') || 'null'); } catch (e) { pf = null; }
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const folgaDia = pf && pf.form && pf.form.folga !== undefined ? pf.form.folga : 'Segunda';
const toMin = (h) => { const [a, b] = (h || '').split(':').map(Number); return a * 60 + (b || 0); };
const ativ = read('pastorall-atividades', DEF_ATIV), comp = read('pastorall-compromissos', DEF_COMP), pess = read('pastorall-pessoal', DEF_PESS);
const on = (date) => {
const out = [];
const wd = parse(date).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) === wd && f.hora) out.push({ src: 'Culto fixo', key: 'fixo', id: f.nome, titulo: f.nome || 'Culto', ini: toMin(f.hora), dur: 120 }); });
expand(ativ, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Atividades', key: 'pastorall-atividades', id: x.id, titulo: x.titulo || 'Atividade', ini: toMin(x.hora), dur: +x.dur || (x.tipo === 'culto' ? 120 : 60) }); });
comp.forEach((x) => { if (!x.feito && x.data === date && x.hora) out.push({ src: 'Compromissos', key: 'pastorall-compromissos', id: x.id, titulo: x.pessoa || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || 60 }); });
expand(pess, date, date).forEach((x) => { if (x.hora) out.push({ src: 'Agenda pessoal', key: 'pastorall-pessoal', id: x.id, titulo: x.titulo || 'Compromisso', ini: toMin(x.hora), dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60) }); });
return out;
};
const HM = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const check = (date, hora, dur, selfId) => {
if (!date) return { choques: [], proximos: [] };
const folgaHit = selfKey !== 'pastorall-pessoal' && folgaDia && DOWL.indexOf(folgaDia) === parse(date).getDay();
if (!hora) return { choques: folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos: [] };
const a0 = toMin(hora), a1 = a0 + dur;
const choques = folgaHit ? ['É o seu dia de folga (' + folgaDia.toLowerCase() + ')'] : [], proximos = [];
on(date).filter((e) => !(e.key === selfKey && e.id === selfId)).forEach((e) => {
const b0 = e.ini, b1 = e.ini + e.dur;
const txt = e.titulo + ' · ' + HM(b0) + ' (' + e.src + ')';
if (a0 < b1 && b0 < a1) choques.push(txt);
else { const gap = a0 >= b1 ? a0 - b1 : b0 - a1; if (gap < 60) proximos.push(txt + ' · ' + gap + ' min de intervalo'); }
});
return { choques, proximos };
};
return { check };
};
const applyCheck = (c, ck) => Object.assign(c, { choques: ck.choques, proximos: ck.proximos, hasChoque: !!ck.choques.length, hasProx: !ck.choques.length && !!ck.proximos.length, saveLabel: ck.choques.length ? 'Salvar mesmo assim' : 'Salvar' });
const alertOf = (ck) => ck.choques.length ? 'Choque de horário' : ck.proximos.length ? 'Horário apertado' : '';
const mkChips = (opts, cur, key) => opts.map(([k, label]) => ({ label, pressed: String(k === cur), style: chipStyle(k === cur), pick: () => this.setState({ [key]: k }) }));

let LIMPO = false; try { LIMPO = window.PStore.getItem('pastorall-limpo') === '1'; } catch (e) {}
const view = st.view || 'semana';
const off = st.off || 0;
const FONTES = [['cultos', 'Cultos', '#2D4038'], ['igreja', 'Igreja', '#6E8C7E'], ['comp', 'Compromissos', '#D16F39'], ['pessoal', 'Pessoal', '#9AA19D'], ['datas', 'Aniversários e datas', '#E9A47E'], ['notas', 'Anotações', '#5E6A62']];
const COR = {}; FONTES.forEach(([k, , c]) => { COR[k] = c; });
const ocultas = st.ocultas || {};
const ini0 = view === 'dia' ? addDays(TODAY, off) : addDays(TODAY, off * 7);
const ndias = view === 'dia' ? 1 : 7;
const fim = addDays(ini0, ndias - 1);
const pf = readStore('pastorall-perfil', {}) || {};
const fixos = (pf && pf.cultos) || DEF_FIXOS;
const ativ = readStore('pastorall-atividades', LIMPO ? [] : DEF_ATIV), comp = readStore('pastorall-compromissos', LIMPO ? [] : DEF_COMP), pess = readStore('pastorall-pessoal', LIMPO ? [] : DEF_PESS);
const tar = readStore('pastorall-tarefas', LIMPO ? [] : DEF_TAR);
const memb = readStore('pastorall-membros', LIMPO ? [] : DEF_MEMB).filter((m) => ['transferido', 'desligado'].indexOf(m.situacao) === -1);
const anivM = readStore('pastorall-aniv-manual', []), datasI = readStore('pastorall-datas', []);
const idx = readStore('pastorall-sermoes-index', []);
const docs = readStore('pastorall-esbocos', {});
const toMin = (h) => { const p0 = (h || '').split(':').map(Number); return p0[0] * 60 + (p0[1] || 0); };
const durTxt = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '') + ' disponíveis';
const H = (m) => Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '');
const ir = (pg) => { try { window.PStore.setItem('pastorall-ir', pg); window.dispatchEvent(new Event('pastorall-ir')); } catch (e) {} };
const tipoCulto = (f) => f.dia === 'Domingo' ? ((f.hora || '') < '12' ? 'manha' : 'noite') : f.dia === 'Quarta' ? 'semana' : 'especial';
const all = [];
for (let k = 0; k < ndias; k++) {
const d = addDays(ini0, k); const wd = parse(d).getDay();
fixos.forEach((f) => { if (DOWL.indexOf(f.dia) !== wd) return; const r = idx.find((x) => x.key === d + '|' + tipoCulto(f)); const tema = r ? ((docs[r.key] && docs[r.key].titulo) || r.title) : ''; all.push({ fonte: 'cultos', d, hora: f.hora || '', dur: 120, titulo: f.nome || 'Culto', sub: tema ? 'Mensagem: ' + tema : 'Culto fixo', pg: r ? 'Agenda Homilética' : 'Perfil' }); });
memb.concat(anivM).forEach((m) => { if (m.nascimento && m.nascimento.slice(5) === d.slice(5)) { const a = m.nascimento.slice(0, 4); all.push({ fonte: 'datas', d, hora: '', titulo: 'Aniversário de ' + m.nome, sub: a !== '0000' ? (+d.slice(0, 4) - +a) + ' anos' : '', pg: 'Aniversariantes' }); } });
datasI.forEach((x) => { if (x.data && x.data.slice(5) === d.slice(5)) all.push({ fonte: 'datas', d, hora: '', titulo: x.nome || 'Data especial', sub: x.tipo === 'casamento' ? 'Aniversário de casamento' : x.tipo === 'aniversario' ? 'Aniversário' : 'Data especial', pg: 'Datas Importantes' }); });
}
expand(ativ, ini0, fim).forEach((x) => all.push({ fonte: 'igreja', d: x.data, hora: x.hora || '', dur: +x.dur || (x.tipo === 'culto' ? 120 : 60), titulo: x.titulo || 'Atividade', sub: [x.local, x.rep ? '↻ ' + REPL[x.rep] : ''].filter(Boolean).join(' · ') || 'Atividade da igreja', pg: 'Atividades da Igreja' }));
comp.forEach((x) => { if (x.data >= ini0 && x.data <= fim) all.push({ fonte: 'comp', d: x.data, hora: x.hora || '', dur: +x.dur || 60, titulo: x.pessoa || 'Compromisso', sub: (x.feito ? 'Realizado · ' : '') + ([x.motivo, x.local].filter(Boolean).join(' · ') || 'Compromisso pastoral'), pg: 'Compromissos Pastorais' }); });
expand(pess, ini0, fim).forEach((x) => all.push({ fonte: 'pessoal', d: x.data, hora: x.hora || '', dur: +x.dur || (x.cat === 'sessao-psicanalitica' ? 50 : 60), titulo: x.titulo || 'Pessoal', sub: [x.local, x.rep ? '↻ ' + REPL[x.rep] : ''].filter(Boolean).join(' · ') || 'Agenda pessoal', pg: 'Agenda Pessoal' }));
tar.forEach((t) => { if (!t.feito && t.prazo >= ini0 && t.prazo <= fim) all.push({ fonte: 'notas', d: t.prazo, hora: t.hora || '', titulo: t.titulo || 'Anotação', sub: 'Prazo da anotação', pg: 'Anotações' }); });
const vis = all.filter((x) => !ocultas[x.fonte]);
const OPC = [['Atividade da igreja', 'pastorall-atividades', 'data', 'Atividades da Igreja', COR.igreja], ['Compromisso pastoral', 'pastorall-compromissos', 'data', 'Compromissos Pastorais', COR.comp], ['Agenda pessoal', 'pastorall-pessoal', 'data', 'Agenda Pessoal', COR.pessoal], ['Anotação', 'pastorall-tarefas', 'prazo', 'Anotações', COR.notas]];
const abrirNovo = (d, hora) => this.setState({ novo: { d, hora: hora || '' } });
const dias = [];
for (let k = 0; k < ndias; k++) {
const d = addDays(ini0, k); const wd = parse(d).getDay();
const doDia = vis.filter((x) => x.d === d).sort((a, b) => (a.hora || '00') < (b.hora || '00') ? -1 : 1);
const itens = [];
const semHora = doDia.filter((x) => !x.hora), comHora = doDia.filter((x) => x.hora);
semHora.forEach((x) => itens.push({ ocupado: true, livre: false, hora: 'Dia todo', titulo: x.titulo, sub: x.sub, cor: COR[x.fonte], abrir: () => ir(x.pg) }));
let cursor = 8 * 60; const FIM = 21 * 60; let fimAnt = -1;
comHora.forEach((x) => {
const a = toMin(x.hora), b = a + (x.dur || 0);
if (view === 'dia' && a - cursor >= 60) itens.push({ ocupado: false, livre: true, hora: H(cursor) + '–' + H(a), titulo: durTxt(a - cursor), novo: ((h0) => () => abrirNovo(d, h0))(pad(Math.floor(cursor / 60)) + ':' + pad(cursor % 60)) });
itens.push({ ocupado: true, livre: false, hora: H(a) + (x.dur ? '–' + H(b) : ''), titulo: x.titulo, sub: (a < fimAnt ? 'Choque de horário · ' : '') + x.sub, cor: a < fimAnt ? '#D16F39' : COR[x.fonte], abrir: () => ir(x.pg) });
if (b > cursor) cursor = b; if (b > fimAnt) fimAnt = b;
});
if (view === 'dia' && FIM - cursor >= 60) itens.push({ ocupado: false, livre: true, hora: H(cursor) + '–' + H(FIM), titulo: durTxt(FIM - cursor), novo: ((h0) => () => abrirNovo(d, h0))(pad(Math.floor(cursor / 60)) + ':' + pad(cursor % 60)) });
dias.push({
titulo: (d === TODAY ? 'Hoje · ' : '') + DOWL[wd] + ', ' + dm(d), tituloStyle: 'font-size: 14px; font-weight: 700; color: ' + (d === TODAY ? '#D16F39' : '#2D4038'),
border: k ? '1px solid #F0F0F0' : '0', itens, vazio: !itens.length, novo: () => abrirNovo(d), novoLabel: 'Registrar em ' + dm(d)
});
}
const nv = st.novo;
return {
periodo: view === 'dia' ? (ini0 === TODAY ? 'Hoje, ' : DOWL[parse(ini0).getDay()] + ', ') + dm(ini0) : dm(ini0) + ' a ' + dm(fim),
prev: () => this.setState({ off: off - 1 }), next: () => this.setState({ off: off + 1 }), hoje: () => this.setState({ off: 0 }),
views: [['dia', 'Dia'], ['semana', 'Semana']].map(([k, label]) => ({ label, pressed: String(k === view), style: tabStyle(k === view), pick: () => this.setState({ view: k, off: 0 }) })),
fontes: FONTES.map(([k, label, cor]) => { const on = !ocultas[k]; return { label, cor, pressed: String(on), style: 'height: 32px; padding: 0 12px; border-radius: 999px; font: inherit; font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; ' + (on ? 'border: 1px solid #E5E5E5; background: #FFFFFF; color: #14231A' : 'border: 1px dashed #E5E5E5; background: transparent; color: #9AA19D; text-decoration: line-through'), toggle: () => this.setState({ ocultas: Object.assign({}, ocultas, { [k]: on }) }) }; }),
dias,
novoOpen: !!nv, novoTitulo: nv ? 'Registrar em ' + dm(nv.d) + (nv.hora ? ' · ' + nv.hora.replace(':', 'h') : '') : '', fecharNovo: () => this.setState({ novo: null }),
opcoes: OPC.map(([label, key, campo, pg, cor]) => ({ label, cor, pick: () => { const n = (this.state || {}).novo || {}; try { window.PStore.setItem('pastorall-novo', JSON.stringify({ key, campo, data: n.d, hora: n.hora })); } catch (e) {} this.setState({ novo: null }); ir(pg); } }))
};
}
}

return Component;
} };