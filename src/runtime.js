import { h, Component } from 'preact';
import { PAGES } from './pages.js';

export class DCLogic {}

const lookup = (path, scope) => {
  path = (path || '').trim();
  if (path === 'true') return true;
  if (path === 'false') return false;
  const seg = path.split('.');
  let v;
  for (let i = scope.length - 1; i >= 0; i--) {
    if (scope[i] && Object.prototype.hasOwnProperty.call(scope[i], seg[0])) { v = scope[i][seg[0]]; break; }
  }
  for (let k = 1; k < seg.length; k++) { if (v == null) return undefined; v = v[seg[k]]; }
  return v;
};

const val = (a, scope) => {
  if (!Array.isArray(a)) return a;
  if (a[0] === '$') return lookup(a[1], scope);
  return a[1].map((p) => (typeof p === 'string' ? p : (() => { const x = lookup(p[1], scope); return x == null ? '' : String(x); })())).join('');
};

const BOOL = { checked: 1, disabled: 1, selected: 1, readOnly: 1, multiple: 1, required: 1, hidden: 1, open: 1, autofocus: 1 };

function render(nodes, scope, out) {
  for (let n = 0; n < nodes.length; n++) {
    const node = nodes[n];
    if (typeof node === 'string') { out.push(node); continue; }
    if (!Array.isArray(node)) { const x = val(node.t, scope); out.push(x == null ? '' : String(x)); continue; }
    const [tag, attrs, kids] = node;
    if (tag === 'sc-if') { if (val(attrs.value, scope)) render(kids, scope, out); continue; }
    if (tag === 'sc-for') {
      const list = val(attrs.list, scope) || [];
      const as = attrs.as || 'item';
      list.forEach((item) => { const sub = []; render(kids, scope.concat([{ [as]: item }]), sub); out.push(...sub); });
      continue;
    }
    if (tag === 'dc-import') { const nm = attrs.name; out.push(h(Host, { page: nm, key: 'imp-' + nm })); continue; }
    const props = {};
    for (const k in attrs) {
      let v = val(attrs[k], scope);
      if (k.startsWith('on') && k.length > 2) {
        if (typeof v !== 'function') continue;
        let ev = k;
        if (k === 'onChange' && tag === 'input' && attrs.type === 'search') ev = 'onInput';
        props[ev] = v;
        continue;
      }
      if (k === 'ref') { if (typeof v === 'function') props.ref = v; continue; }
      if (BOOL[k]) { v = v === true || v === 'true' || v === '' || v === k; }
      if (k === 'value' && v == null) v = '';
      props[k] = v;
    }
    if (tag === 'select' && props.value !== undefined) {
      const sv = props.value; delete props.value;
      const sub = []; render(kids, scope, sub);
      props.value = sv;
      out.push(h(tag, props, sub));
      continue;
    }
    const sub = [];
    render(kids, scope, sub);
    out.push(h(tag, props, sub.length ? sub : undefined));
  }
}

const classes = {};
const getClass = (name) => {
  if (!classes[name]) {
    const def = PAGES[name];
    if (!def) throw new Error('Página não encontrada: ' + name);
    classes[name] = def.make(DCLogic);
  }
  return classes[name];
};

export class Host extends Component {
  constructor(props) {
    super(props);
    const Cls = getClass(props.page);
    const logic = new Cls();
    logic.props = {};
    logic.state = logic.state || {};
    this.prevState = logic.state;
    logic.setState = (p) => {
      const cur = logic.state || {};
      const patch = typeof p === 'function' ? p(cur) : p;
      if (!patch) return;
      logic.state = Object.assign({}, cur, patch);
      if (!this.queued) { this.queued = true; Promise.resolve().then(() => { this.queued = false; if (this.alive) this.forceUpdate(); }); }
    };
    logic.forceUpdate = () => this.forceUpdate();
    this.logic = logic;
    this.alive = true;
    Host.instances.add(this);
  }
  componentDidMount() { if (this.logic.componentDidMount) this.logic.componentDidMount(); }
  componentDidUpdate() {
    const prev = this.prevState; this.prevState = this.logic.state;
    if (this.logic.componentDidUpdate) this.logic.componentDidUpdate({}, prev);
    if (this.props.onUpdate) this.props.onUpdate(this.logic, prev);
  }
  componentWillUnmount() { this.alive = false; Host.instances.delete(this); if (this.logic.componentWillUnmount) this.logic.componentWillUnmount(); }
  render() {
    let vals;
    try { vals = this.logic.renderVals() || {}; } catch (e) { console.error(this.props.page, e); return h('div', { style: 'padding: 24px; color: #D16F39; font-family: Inter, sans-serif' }, 'Algo deu errado nesta página. Recarregue o aplicativo.'); }
    const tree = PAGES[this.props.page].tree;
    const out = [];
    render(tree, [vals], out);
    return out.length === 1 ? out[0] : h('div', { style: 'display: contents' }, out);
  }
}
Host.instances = new Set();
Host.refreshAll = () => Host.instances.forEach((x) => { if (x.alive) x.forceUpdate(); });
