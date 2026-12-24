"""Gera um diretório novo para uma publicação isolada. Não altera public/."""
import argparse,json,shutil,tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SITES=json.loads((ROOT/'sites.json').read_text(encoding='utf-8'))
PORTAL='https://www.storiaforge.com/'
def prepare(host,target):
    site=SITES[host]
    source=ROOT/site['root']
    domain='https://'+host+'.storiaforge.com/'
    out=target/'public'
    if target.exists(): raise FileExistsError(target)
    if host in ('caleb','viacrucis','boanova'):
        old=Path(site['source']).name
        shutil.copytree(ROOT/site['source'],out)
        for f in out.rglob('*.html'):
            t=f.read_text(encoding='utf-8')
            t=t.replace('https://storiaforge.com/'+old+'/',domain).replace('https://www.storiaforge.com/'+old+'/',domain)
            for prefix in ['../','/']:
                t=t.replace('href="'+prefix+'#projetos"','href="'+PORTAL+'#projetos"')
            f.write_bytes(t.encode())
    elif host=='ateliers':
        shutil.copytree(ROOT/'public/ateliers',out)
        shutil.copytree(ROOT/'public/atelierliterario',out/'escritor')
        shutil.copytree(source/'functions',target/'functions')
        (out/'ateliercinema').rename(out/'cineasta')
        for f in out.rglob('*.html'):
            t=f.read_text(encoding='utf-8')
            t=t.replace('https://www.storiaforge.com/ateliers/ateliercinema/',domain+'cineasta/').replace('https://www.storiaforge.com/ateliers/',domain).replace('https://www.storiaforge.com/atelierliterario/',domain+'escritor/')
            t=t.replace('href="/"','href="'+PORTAL+'"').replace('/ateliers/ateliercinema/','/cineasta/').replace('/atelierliterario/','/escritor/').replace('/ateliers/','/')
            t=t.replace('storiaforge.com/ateliers','ateliers.storiaforge.com')
            if f.parent==out:
                for a,b in [('Atelier Literário','Atelier do Escritor'),('Atelier Ilustrador','Atelier do Ilustrador'),('Atelier Compositor','Atelier do Compositor'),('AtelierCinema','Atelier do Cineasta'),('Atelier Gamer','Atelier do Criador de Jogos')]:t=t.replace(a,b)
                for title,slug in [('Compositor','compositor'),('Criador de Jogos','criador-de-jogos')]:
                    block=t.split('<h3>Atelier do '+title+'</h3>')[1].split('</section>')[0]
                    desc=block.split('<p>')[1].split('</p>')[0]
                    status='Planejado' if slug=='criador-de-jogos' else 'Em desenvolvimento'
                    dest=out/slug
                    dest.mkdir()
                    (dest/'index.html').write_bytes(f'''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Atelier do {title} · StoriaForge</title><link rel="stylesheet" href="/escritor/atelier.css"><link rel="stylesheet" href="/estudio.css"><header><div class="wrap row"><a class="brand" href="{PORTAL}">Storia<i>Forge</i></a><a href="/">Todos os ateliers</a></div></header><main class="wrap paper"><small>{status}</small><h2>Atelier do {title}</h2><p>{desc}</p><a class="darklink" href="/escritor/figurinhas2026/">Conhecer Figurinhas 2026 →</a></main></html>'''.encode())
                    t=t.replace(block,block.replace('</p>',f'</p><a class="link darklink" href="/{slug}/">Conhecer o atelier →</a>'))
            if f.parent==out/'cineasta':
                t=t.replace('Atelier<em>Cinema</em>','Atelier do<br><em>Cineasta</em>')
            if f.parent==out/'escritor':
                t=t.replace('Atelier<br><em>Literário</em>','Atelier do<br><em>Escritor</em>')
            f.write_bytes(t.encode())
        (out/'_redirects').write_bytes(b'/atelierliterario/* /escritor/:splat 302\n/ateliercinema/* /cineasta/:splat 302\n/ateliers/ateliercinema/* /cineasta/:splat 302\n/ateliers/ / 302\n')
    else:
        shutil.copytree(source/'public',out)
        if (source/'functions').is_dir():shutil.copytree(source/'functions',target/'functions')
    if not list(out.glob('*.html')):raise ValueError(host)
    return out
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('site',choices=[*SITES,'todos'])
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    for name in SITES if args.site=='todos' else [args.site]:
        print(prepare(name,args.output/name))

