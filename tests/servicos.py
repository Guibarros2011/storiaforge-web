"""Contratos de estrutura. Nenhum teste envia formulários ou chama APIs externas."""
import tempfile,sys,subprocess,re,zipfile,hashlib,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from preparar import ROOT, SITES, prepare
with tempfile.TemporaryDirectory() as d:
    for host,config in SITES.items():
        out=prepare(host,Path(d)/host)
        for f in out.rglob('*'):
            if not f.is_file():continue
            assert f.stat().st_size and f.stat().st_size<25*1024*1024,f
            assert f.name not in ('.env','.dev.vars') and not f.name.startswith('.git'),f
        for f in (out.parent/'functions').rglob('*.js'):
            subprocess.run(['node','--input-type=module','--check'],input=f.read_bytes(),check=True)
        if host=='ateliers':
            assert 'env.TESTE_GUILHERME_SENHA' in (out.parent/'functions/ilustrador/teste-guilherme.js').read_text(encoding='utf8')
            with zipfile.ZipFile(out/'ilustrador/ilustrador-0.2.zip') as z:
                assert not any('Ensaios/' in n for n in z.namelist())
                assert len([n for n in z.namelist() if n.endswith('/SKILL.md')])==12
            for name in ['escritor','escritor/figurinhas2026','cineasta','compositor','ilustrador','criador-de-jogos']:
                assert (out/name/'index.html').exists(),name
            assert (out/'cineasta/ateliercinema.zip').read_bytes()==(ROOT/'public/ateliers/ateliercinema/ateliercinema.zip').read_bytes()
            t=(out/'escritor/figurinhas2026/index.html').read_text(encoding='utf8')
            assert t.count('<article id="cena-')==26
        if host=='admin':
            assert 'var SENHA =' not in (out/'admin.html').read_text(encoding='utf-8')
            assert 'env.ADMIN_PASSWORD' in (out.parent/'functions/api/admin.js').read_text(encoding='utf-8')
        if host=='pedrorocha':assert len(list((out/'imagens/slides').rglob('*.jpg')))==36
        print(host,len([x for x in out.rglob('*') if x.is_file()]),'arquivos públicos')

