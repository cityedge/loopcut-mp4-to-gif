from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import re
base = Path(__file__).resolve().parent
# Working checkout keeps release documents separately; the public repository
# keeps them at its root. Both layouts build from the same source files.
release = base / 'release' if (base / 'release' / 'README.md').is_file() else base
vendor = base/'vendor'
license = (vendor/'LICENSE.md').read_text(encoding='utf-8')
worker = ["'use strict';", '/* gifenc 1.0.3 — https://github.com/mattdesl/gifenc\n'+license+'*/', 'const modules = Object.create(null);']
worker.insert(2, """/* MIT notices for projects credited by gifenc; the MIT permission and warranty terms above apply.
gif.js — Copyright (c) 2013-2018 Johan Nordberg
gif-codec — Copyright (c) 2018 Giovanni Cappellotto
*/""")
for name in ['stream','constants','lzwEncode','index']:
    code = (vendor/(name+'.js')).read_text(encoding='utf-8')
    code = re.sub(r'^import\s+([\w]+|\{[^}]*\})\s+from\s+"\./([\w-]+)\.js";', lambda m: f"const {m[1]} = modules['{m[2]}']" + (";" if m[1].startswith('{') else ".default;"),code,flags=re.M)
    named = re.findall(r'^export function (\w+)',code,re.M)
    code = re.sub(r'^export function','function',code,flags=re.M)
    group = re.search(r'^export \{([^}]*)\};',code,re.M)
    if group:
        named += [x.strip() for x in group[1].split(',') if x.strip()]
        code = code.replace(group[0],'')
    if 'export default ' in code:
        code = code.replace('export default ','const defaultValue = ')
        named.append('default: defaultValue')
    worker.append(f"modules['{name}'] = (() => {{\n{code}\nreturn {{{', '.join(named)}}};\n}})();")
key_source = (base/'color-key.js').read_text(encoding='utf-8')
worker.extend([key_source,(base/'native-quantizer.js').read_text(encoding='utf-8'),(base/'worker.js').read_text(encoding='utf-8')])
app = (base/'app.js').read_text(encoding='utf-8').replace("'use strict';", "'use strict';\n" + key_source, 1)
app = "'use strict';\n" + (base/'gif-player.js').read_text(encoding='utf-8') + '\n' + app
app_license = (release/'LICENSE').read_text(encoding='utf-8').strip()
out = (base/'shell.html').read_text(encoding='utf-8').replace('APP_LICENSE_PLACEHOLDER',app_license).replace('WORKER_PLACEHOLDER','\n'.join(worker)).replace('APP_PLACEHOLDER',app)

dist = base / 'dist'
dist.mkdir(exist_ok=True)
html = dist / 'index.html'
html.write_bytes(out.encode('utf-8'))
(base / 'index.html').write_bytes(html.read_bytes())

version = re.search(r'^# Loopcut (v[0-9]+[.][0-9]+[.][0-9]+)\s*$', (release / 'README.md').read_text(encoding='utf-8'), re.M).group(1)
# Explicit lists keep local environments, private media and temporary QA output
# out of both packages. Missing release inputs fail the build.
documents = ('README.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'CHANGELOG.md')
sources = ('shell.html', 'app.js', 'gif-player.js', 'color-key.js',
           'native-quantizer.js', 'worker.js', 'build.py', '.gitignore')
vendor_files = ('index.js', 'stream.js', 'constants.js', 'lzwEncode.js', 'LICENSE.md')
qa_files = ('index.html', 'native-quantizer.cjs', 'test-landscape.mp4',
            'test-portrait.mp4', 'test-key.mp4', 'width-square.mp4',
            'width-tall.mp4', 'odd-dimensions.mp4', 'original-fhd.mp4', 'original-4k.mp4')
common = [(html, 'index.html')] + [(release / name, name) for name in documents]
developer = [(base / name, name) for name in sources]
developer += [(vendor / name, 'vendor/' + name) for name in vendor_files]
developer += [(base / 'qa' / name, 'qa/' + name) for name in qa_files]
print(html)
for kind, files in [('Standalone', common), ('GitHub', common + developer)]:
    package = dist / f'Loopcut-{version}-{kind}.zip'
    with ZipFile(package, 'w', compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for source, name in files:
            archive.write(source, name)
    print(package)
