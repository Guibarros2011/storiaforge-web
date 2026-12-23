"""Publica uma única unidade a partir da cópia versionada."""
import subprocess,sys,tempfile,shutil,argparse
from pathlib import Path
from preparar import ROOT,SITES,prepare

parser=argparse.ArgumentParser()
parser.add_argument("site",choices=SITES)
parser.add_argument("--producao",action="store_true")
args=parser.parse_args()
def git(*a):
    return subprocess.check_output(['git','-C',str(ROOT),*a],text=True).strip()
if git('status','--porcelain'):sys.exit('Revise e registre as alterações antes de publicar.')
if args.producao:
    if args.site=='admin':sys.exit('A migração do Admin requer rotação da senha e validação das integrações.')
    if git('branch','--show-current')!='main' or git('rev-parse','HEAD')!=git('rev-parse','origin/main'):
        sys.exit('Sincronize a main antes de publicar.')
subprocess.run([sys.executable,'-B',str(ROOT/'tests/servicos.py')],check=True)
wrangler=shutil.which('wrangler.cmd') or shutil.which('wrangler')
if not wrangler:sys.exit('Instale Wrangler e autentique-se na conta da StoriaForge.')
with tempfile.TemporaryDirectory() as tmp:
    dest=prepare(args.site,Path(tmp)/args.site)
    cmd=[wrangler,'pages','deploy','public','--project-name',SITES[args.site]['pages'],
         '--branch','main' if args.producao else 'previa-central',
         '--commit-hash',git('rev-parse','HEAD'),'--commit-message','StoriaForge '+args.site]
    subprocess.run(cmd,cwd=dest.parent,check=True)

