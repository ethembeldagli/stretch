"""Writes GUIDES.md, the list of every guide. Run it after adding one: python3 tools/index.py"""
import glob, os
NAMES = {'uses': 'What you are making', 'systems': 'Whole systems', 'themes': 'Programs with their own themes',
         'languages': 'Languages and toolkits', 'parts': 'Single parts', 'games': 'Games', 'devices': 'Devices with a screen',
         'places': 'Workplaces', 'situations': 'People and situations'}
out = ['# All guides', '', 'Open only the ones you need. If nothing fits, use [anything.md](anything.md).', '']
for folder, name in NAMES.items():
    files = sorted(glob.glob(folder + '/*.md'))
    if not files: continue
    out += ['## ' + name, '']
    out += [f"- [{open(f, encoding='utf-8').readline().lstrip('# ').strip()}]({f.replace(os.sep, '/')})" for f in files]
    out.append('')
open('GUIDES.md', 'w', encoding='utf-8').write('\n'.join(out))
