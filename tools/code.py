"""Writes design/code/ from tools/parts/*.html and the real CSS, so the two never drift apart.
tools/build.py runs it. Standard library only."""
import glob, json, os, re, sys

def read(f): return open(f, encoding='utf-8').read()
def write(f, text):
    if not os.path.exists(f) or read(f) != text: open(f, 'w', encoding='utf-8').write(text)
def fail(why): sys.exit('tools/code.py: ' + why)

def parse(css):
    """[(prelude, body)]; body is a string, or a list for @media, @supports and @container."""
    out, i = [], 0
    while (a := css.find('{', i)) >= 0:
        depth, j = 1, a + 1
        while depth: depth += {'{': 1, '}': -1}.get(css[j], 0); j += 1
        head, body = css[i:a].strip(), css[a + 1:j - 1].strip()
        out.append((head, parse(body) if re.match(r'@(media|supports|container|layer)\b', head) else body)); i = j
    return out

def split(s):
    parts, depth, last = [], 0, 0
    for i, c in enumerate(s):
        depth += (c in '([') - (c in ')]')
        if c == ',' and not depth: parts.append(s[last:i]); last = i + 1
    return [p.strip() for p in parts + [s[last:]]]

def fits(sel, used):
    """Can this selector match, given the classes the markup uses?"""
    rest, i = '', 0
    while m := re.compile(r':(is|where|not|has)\(').search(sel, i):
        depth, j = 1, m.end()
        while depth: depth += {'(': 1, ')': -1}.get(sel[j], 0); j += 1
        if m[1] in ('is', 'where') and not any(fits(a, used) for a in split(sel[m.end():j - 1])): return False
        rest += sel[i:m.start()]; i = j
    rest = re.sub(r'\[[^\]]*\]', '', rest + sel[i:])
    return set(re.findall(r'\.([a-zA-Z][\w-]*)', rest)) <= used

def pick(rules, used):
    kept = []
    for head, body in rules:
        if isinstance(body, list):
            inner = pick(body, used)
            if inner: kept.append((head, inner))
        elif head.startswith('@'): kept.append((head, body))
        else:
            sels = [s for s in split(head) if fits(s, used)]
            if sels: kept.append((','.join(sels), body))
    return kept

def frames(rules, text):
    out = []
    for head, body in rules:
        if head.startswith('@keyframes'):
            if not re.search(r'animation[^;}]*\b' + re.escape(head.split()[1]) + r'\b', text): continue
        elif isinstance(body, list):
            body = frames(body, text)
            if not body: continue
        out.append((head, body))
    return out

def text(rules): return '\n'.join(f'{h}{{{text(b) if isinstance(b, list) else b}}}' for h, b in rules)

source = re.sub(r'/\*.*?\*/', '', read('stretch.css') + read('more.css'), flags=re.S).replace('url(fonts/', 'url(../../fonts/')
rules = parse(source)
exists = set(re.findall(r'\.(st(?:-[\w-]+)?)\b', source))

# classes that stretch.js and more.js add while running
ADDS = {'st-seg': 'st-pill has-pill is-more', 'st-tabs': 'st-pill has-pill is-more', 'st-rows': 'st-glide has-glide is-on',
        'st-side': 'st-pill has-pill', 'st-shell': 'is-folded'}
DATE = 'st-date st-cal st-cal-days st-dialog st-acts st-btn st-hide is-quiet is-main is-icon'

names = sorted(os.path.basename(f)[:-3] for f in glob.glob('parts/*.md'))
missing = [n for n in names if not os.path.exists(f'tools/parts/{n}.html')]
if missing: fail('no source file for ' + ', '.join(f'tools/parts/{n}.html' for n in missing))
os.makedirs('design/code', exist_ok=True)
for f in sorted(glob.glob('tools/parts/*.html')):
    name, markup = os.path.basename(f)[:-5], read(f).strip()
    used = {'st'} | {c for v in re.findall(r'\bclass="([^"]*)"', markup) for c in v.split()}
    unknown = sorted(c for c in used if c.startswith('st-') and c not in exists)
    if unknown: fail(f'{f} uses {", ".join(unknown)}, which is not in stretch.css or more.css')
    for c in list(used): used |= set(ADDS.get(c, '').split())
    if 'data-date' in markup: used |= set(DATE.split())
    own = ''
    if m := re.match(r'<style>\n?(.*?)\n?</style>\n?', markup, re.S): own, markup = m[1] + '\n', markup[m.end():]
    chosen = pick(rules, used)
    css = text(frames(chosen, text(chosen)))
    if 'stretch.js' not in re.sub(r'<!--.*?-->', '', markup, flags=re.S): markup = markup.rstrip('\n') + '''\n<script type="module">import { sounds } from "https://getstretch.ethembeldagli.dev/sound.js"; sounds(); // sound and vibration</script>'''
    about = 'one whole screen showing how parts fit together. Guide: design/parts.md' if name == 'screen' else f'exact code for {name.replace("-", " ")}. Guide: parts/{name}.md'
    write(f'design/code/{name}.html', f'''<!DOCTYPE html>
<!-- Stretch: {about}. Made by tools/code.py, don't edit. -->
<html lang="en">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Stretch: {name.replace("-", " ")}</title>
<style>
{css}
body.st{{min-height:100vh;padding:var(--s4);display:flex;flex-direction:column;gap:var(--s4)}}
{own}</style>
<body class="st">
{markup}
''')

# values for apps that are not the web
def find(pattern, file):
    m = re.search(pattern, read(file))
    if not m: fail(f'{file} no longer says what "{pattern}" looks for')
    return m
num = lambda v: int(float(v)) if float(v) == int(float(v)) else float(v)
root = read('stretch.css')
def token(name): return find(r'--' + name + r':([\d.]+)rem', 'stretch.css')[1]
px = lambda name: num(float(token(name)) * 16)
def colours(theme):
    block = find(r'color-scheme:' + theme + r';([^}]*)\}', 'stretch.css')[1]
    return {k.replace('-', '_'): v if len(v) == 7 else '#' + ''.join(x * 2 for x in v[1:]) for k, v in re.findall(r'--([\w-]+):(#\w+)', block)}
types = {}
for row in re.findall(r'^\| (?!Style|---)(.+?) \|$', read('design/type.md'), re.M):
    style, size, weight, width, height, spacing = row.split(' | ')
    size = {'size': size} if 'clamp' in size else {'size_rem': num(size.replace('rem', '')), 'size_px': num(float(size.replace('rem', '')) * 16)}
    types[re.split(r'[,:]', style)[0].lower()] = {**size, 'weight': int(weight), 'width_percent': int(width),
        'line_height_ratio': num(height), 'letter_spacing_em': num(spacing.replace('em', ''))}
if not types: fail('design/type.md has no type table')
decay, wave, mix, end = map(float, find(r'1 - e\^\(-([\d.]+)t\) \* \(cos ([\d.]+)t \+ ([\d.]+) sin [\d.]+t\)` for t from 0 to ([\d.]+)', 'design/motion.md').groups())
ms = int(find(r'Spring: (\d+) ms', 'design/motion.md')[1])
k = end / (ms / 1000)  # from the formula's time to seconds
shape = lambda pattern: int(find(pattern, 'design/shape.md')[1])
write('design/code/values.json', json.dumps({
    'about': "Every Stretch value. Made by tools/code.py, don't edit. px means a point or dp in native apps.",
    'colours_dark': colours('dark'), 'colours_light': colours('light'),
    'spacing_px': [px(f's{i}') for i in range(1, 9)],
    'corners_px': {'card': px('r-card'), 'control': px('r-control'), 'inner': px('r-inner'), 'inner_padding': px('pad')},
    'sizes_px': {'control_height': px('control'), 'big_action_height': shape(r'big action is (\d+) px'),
        'row_min_height': shape(r'rows are at least (\d+) px'), 'touch_target_min': shape(r'smaller than (\d+) px'),
        'table_row_height': shape(r'table row is (\d+) px')},
    'font': {'family': 'Google Sans Flex', 'fallback': 'system-ui'}, 'type': types,
    'spring': {'stiffness': round((wave * k) ** 2 + (decay * k) ** 2), 'damping_per_s': round(2 * decay * k), 'mass': 1,
        'duration_ms': ms, 'css_linear': find(r'--spring:(linear\([\d.,]+\))', 'stretch.css')[1]},
    'ease_out_cubic_bezier': [num(x) for x in find(r'--out:cubic-bezier\(([^)]*)\)', 'stretch.css')[1].split(',')],
    'timing_ms': {'colour': num(float(find(r'--fast:([\d.]+)s', 'stretch.css')[1]) * 1000), 'move': num(float(find(r'--move:([\d.]+)s', 'stretch.css')[1]) * 1000),
        'appear': 600, 'press': 120, 'stagger': int(find(r'--step:(\d+)ms', 'stretch.css')[1])},
    'pressed_scale': float(find(r'scale to ([\d.]+) in', 'design/motion.md')[1]),
}, indent=1) + '\n')

# every guide points to its code
for n in names:
    f, line = f'parts/{n}.md', f'Exact code: [design/code/{n}.html](../design/code/{n}.html).'
    if line not in read(f): write(f, read(f).rstrip('\n') + f'\n\n{line}\n')
