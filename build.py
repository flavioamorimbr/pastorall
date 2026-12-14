import json, re, glob, os
from html.parser import HTMLParser

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'prototipo')
VOID = {'input', 'br', 'img', 'meta', 'link', 'hr', 'source', 'col', 'area', 'wbr', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'}
CAMEL = {'viewbox': 'viewBox', 'contenteditable': 'contentEditable', 'onclick': 'onClick', 'onchange': 'onChange', 'oninput': 'onInput',
         'onsubmit': 'onSubmit', 'onmousedown': 'onMouseDown', 'onmouseup': 'onMouseUp', 'onkeyup': 'onKeyUp', 'onkeydown': 'onKeyDown',
         'onblur': 'onBlur', 'onfocus': 'onFocus', 'tabindex': 'tabIndex', 'readonly': 'readOnly', 'maxlength': 'maxLength', 'colspan': 'colSpan', 'rowspan': 'rowSpan'}
HOLE = re.compile(r'\{\{\s*([^}]*?)\s*\}\}')


def compile_val(v):
    if v is None:
        return True
    parts = HOLE.split(v)
    if len(parts) == 1:
        return v
    if len(parts) == 3 and parts[0] == '' and parts[2] == '':
        return ['$', parts[1]]
    out = []
    for i, p in enumerate(parts):
        if i % 2:
            out.append(['$', p])
        elif p:
            out.append(p)
    return ['$$', out]


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = ['#root', {}, []]
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        a = {}
        for k, v in attrs:
            if k.startswith('hint-'):
                continue
            a[CAMEL.get(k, k)] = compile_val(v)
        node = [tag, a, []]
        self.stack[-1][2].append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.stack.pop()

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        if not data.strip() and '\n' in data:
            return
        v = compile_val(data)
        self.stack[-1][2].append(v if isinstance(v, str) else {'t': v})


def today_fix(code):
    code = re.sub(r"const TODAY = '\d{4}-\d{2}-\d{2}'", 'const TODAY = PA_TODAY()', code)
    code = code.replace('const BASE_Y = 2026, BASE_M = 11;', 'const BASE_Y = PA_Y(), BASE_M = PA_M();')
    code = code.replace('new Date(2026, 11, 12 + 7 * off)', 'new Date(PA_Y(), PA_M(), PA_D() + 7 * off)')
    code = code.replace('new Date(2026, 0, 1), new Date(2027, 11, 31)', 'new Date(PA_Y() - 1, 0, 1), new Date(PA_Y() + 1, 11, 31)')
    code = code.replace('new Date(2026, 11, 12)', 'new Date(PA_Y(), PA_M(), PA_D())')
    code = code.replace('new Date(2026, 11 + mo, 1)', 'new Date(PA_Y(), PA_M() + mo, 1)')
    code = code.replace('window.localStorage', 'window.PStore')
    return code


BURGER = '<button type="button" class="pa-burger" data-pa-menu="1" aria-label="Abrir menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'


def main_tweaks(t):
    t = t.replace('<nav aria-label="Menu principal" style=', '<nav aria-label="Menu principal" class="pa-nav" style=', 1)
    t = t.replace('<main style=', '<main class="pa-main" style=', 1)
    t = t.replace('<button type="button" onClick="{{openOracao}}" style=', '<button type="button" class="pa-oracao" onClick="{{openOracao}}" style=', 1)
    t = t.replace('<header style=', '<header class="pa-top" style=', 1)
    t = t.replace('<nav aria-label="Menu principal"', '<div class="pa-veu"></div><nav aria-label="Menu principal"', 1)
    a = t.index('</nav>')
    b = t.rindex('</div>', 0, a)
    t = t[:b] + '<button type="button" class="pa-sair" data-pa-conta="1">Conta e dados</button><button type="button" class="pa-sair" data-pa-lembretes="1">Lembretes neste aparelho</button><button type="button" class="pa-sair" data-pa-sair="1">Sair</button>' + t[b:]
    i = t.index('<header class="pa-top" style=')
    j = t.index('>', i) + 1
    t = t[:j] + '<span style="display: flex; align-items: center; gap: 10px">' + BURGER + t[j:]
    k = t.index('</span></span>', j) + len('</span></span>')
    t = t[:k] + '</span>' + t[k:]
    return t


css, pages = [], []
stores = None
for f in sorted(glob.glob(SRC + '/*.dc.html')):
    name = os.path.basename(f)[:-8]
    s = open(f, encoding='utf-8').read()
    helmet = s[s.index('<helmet>') + 8:s.index('</helmet>')]
    for st in re.findall(r'<style>(.*?)</style>', helmet, re.S):
        st = st.strip()
        if st and st not in css:
            css.append(st)
    tpl = s[s.index('</helmet>') + 9:s.index('</x-dc>')]
    if name == 'Main':
        tpl = main_tweaks(tpl)
    if name == 'Perfil':
        a = tpl.index('<h2 style="margin: 0; font-size: 16px; font-weight: 700">Dados de exemplo</h2>')
        a = tpl.rindex('<section', 0, a)
        z = tpl.index('</section>', a) + len('</section>')
        tpl = tpl[:a] + '<section style="background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 12px"><h2 style="margin: 0; font-size: 16px; font-weight: 700">Seus dados</h2><span style="font-size: 13px; color: #5E6A62">Backup em arquivo, cópias automáticas diárias e troca de senha.</span><button type="button" data-pa-conta="1" style="align-self: flex-start; height: 40px; padding: 0 16px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer">Abrir conta e dados</button></section>' + tpl[z:]
    m = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S)
    code = today_fix(m.group(1))
    if name == 'Perfil':
        stores = re.search(r"const STORES = (\[[^\]]*\])", code).group(1)
    p = P()
    p.feed(tpl)
    p.close()
    pages.append((name, json.dumps(p.root[2], ensure_ascii=False, separators=(',', ':')), code))

out = ['// gerado por build.py a partir do protótipo', 'export const STORES = ' + stores.replace("'", '"') + ';',
       'export const CSS = ' + json.dumps('\n'.join(css), ensure_ascii=False) + ';', 'export const PAGES = {};']
for name, tree, code in pages:
    out.append('PAGES[%s] = { tree: %s, make: (DCLogic) => {\n%s\nreturn Component;\n} };' % (json.dumps(name), tree, code))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src', 'pages.js'), 'w', encoding='utf-8').write('\n'.join(out))
print(len(pages), 'páginas', sum(len(x[1]) + len(x[2]) for x in pages) // 1024, 'KB')
