import json,os,subprocess,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/voz/kokoro-v1.0.onnx','/home/claude/voz/voices-v1.0.bin');os.makedirs('voz',exist_ok=True)
V=['am_michael','af_heart']
for x in json.load(open('isa-lines.json')):
    o=f"voz/{x['f']}.mp3"
    if os.path.exists(o): continue
    t=x['t'].replace('…','.').replace('JuanPa','Huanpa').replace('Juan Pablo','Huan Pablo').replace('O, S, O, R, I, O','O. S. O. R. I. O')
    a,r=k.create(t,voice=V[x['v']],speed=.95 if x['v']==0 else 1.02,lang='en-us')
    a=np.concatenate([np.zeros(int(r*.08)),a,np.zeros(int(r*.12))]);a=a/max(1e-4,abs(a).max())*.85
    sf.write('/tmp/t.wav',a,r);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/t.wav','-ac','1','-b:a','48k',o],check=True)
print('fin')
