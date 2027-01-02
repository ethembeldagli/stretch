"""Puts design/ into PROMPT.md, lists every guide in GUIDES.md, and checks for values that went stale.
Run it after any change: python3 tools/build.py"""
import glob, re, runpy, sys

NAMES = {'uses': 'What you are making', 'systems': 'Whole systems', 'themes': 'Programs with their own themes',
         'languages': 'Languages and toolkits', 'parts': 'Single parts', 'games': 'Games', 'devices': 'Devices with a screen',
         'places': 'Workplaces', 'situations': 'People and situations'}
ORDER = ['idea', 'colours', 'type', 'shape', 'motion', 'parts', 'sizes', 'speed', 'platforms', 'always', 'never']
SOURCE = ('The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), '
          '[shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). If this page differs, those files are right.')

def read(f): return open(f, encoding='utf-8').read()
def write(f, text):
    if text != (read(f) if glob.glob(f) else None): open(f, 'w', encoding='utf-8').write(text)

# 1. the prompt
have = [f[7:-3] for f in glob.glob('design/*.md') if f != 'design/README.md']
design = '\n\n'.join('#' + read(f'design/{n}.md').strip() for n in sorted(have, key=lambda n: (ORDER.index(n) if n in ORDER else len(ORDER), n)))
write('PROMPT.md', read('tools/prompt.md').replace('{{design}}', design))

# the same prompt as a skill for Claude Code and as a rule for Cursor
ABOUT = 'The Stretch design system. Use it when the user asks for Stretch, or to design, build or restyle an interface with Stretch.'
BASE = 'The guides named here are at https://raw.githubusercontent.com/ethembeldagli/stretch/main/ followed by their name.'
prompt = read('PROMPT.md')
write('skills/stretch/SKILL.md', f'---\nname: stretch\ndescription: {ABOUT}\n---\n\n{BASE} What I ask for comes with this skill, or after it.\n\n{prompt}')
write('rules/stretch.mdc', f'---\ndescription: {ABOUT}\nglobs:\nalwaysApply: false\n---\n\n{BASE}\n\n{prompt}')

# 2. the list, and the link to the design in every guide
out, problems = ['# All guides', '', 'Open only the ones you need. If nothing fits, use [anything.md](anything.md).', ''], []
colours = dict((m[0], m[1:]) for m in re.findall(r'^\| ([\w-]+) \| (#\w+) \| (#\w+)', read('design/colours.md'), re.M))
known = {c.lower() for pair in colours.values() for c in pair}
for folder, name in NAMES.items():
    files = sorted(glob.glob(folder + '/*.md'))
    if not files: continue
    out += ['## ' + name, '']
    for f in files:
        text = read(f); title, rest = text.split('\n', 1)
        if '../design/README.md' not in text: write(f, f'{title}\n\n{SOURCE}\n{rest}')
        out.append(f"- [{title.lstrip('# ').strip()}]({f})")
        old = {c for c in re.findall(r'#[0-9a-f]{6}\b', text.lower())} - known
        if old: problems.append(f'{f} uses {", ".join(sorted(old))}, which is not in design/colours.md')
    out.append('')
write('GUIDES.md', '\n'.join(out))

# 3. the exact code in design/code/
runpy.run_path('tools/code.py')

# 4. the code must agree with design/colours.md
long = lambda c: '#' + ''.join(x * 2 for x in c[1:]) if len(c) == 4 else c
for theme, block in re.findall(r'color-scheme:(dark|light);([^}]*)\}', read('stretch.css')):
    for key, value in re.findall(r'--([\w-]+):(#\w+)', block):
        want = colours.get(key, ('', ''))[theme == 'light']
        if long(value) != want: problems.append(f'stretch.css {theme} {key} is {value}, design/colours.md says {want or "nothing"}')
print('\n'.join(problems) or 'All good.'); sys.exit(bool(problems))
