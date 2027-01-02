# Makes the pictures and the sound that the samples use. Needs numpy, pandas, matplotlib and pillow.
# The wine table is the UCI "Wine Quality" red wine file, saved here as winequality-red.csv (not kept in the repository).
import numpy as np, wave, io, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
from PIL import Image
plt.rcParams.update({'font.size':11,'svg.fonttype':'path'})
# 1. a drawn picture, salt and pepper noise, and two filters
W,H=360,225; y,x=np.mgrid[0:H,0:W].astype(float)
im=205-60*y/H
im[(x-265)**2+(y-58)**2<26**2]=245
im=np.where(y>118-38*np.exp(-((x-90)/60)**2)-22*np.exp(-((x-230)/45)**2),105,im)
im=np.where(y>140,70+14*np.sin(y/2.2+x/40),im)
hull=(y>158)&(y<178)&(x>120+(y-158)*.9)&(x<230-(y-158)*.9); im[hull]=28
sail=(y>78)&(y<154)&(x>172)&(x<172+(y-78)*.62); im[sail]=235
sail2=(y>92)&(y<154)&(x<167)&(x>167-(y-92)*.55); im[sail2]=215
im[(y>70)&(y<160)&(abs(x-169.5)<1.6)]=25
rng=np.random.default_rng(3); noisy=im.copy(); r=rng.random(im.shape); noisy[r<.05]=0; noisy[r>.95]=255
def win(a,k=1):
    p=np.pad(a,k,mode='edge'); return np.stack([p[i:i+H,j:j+W] for i in range(2*k+1) for j in range(2*k+1)])
g=np.array([1,2,1,2,4,2,1,2,1])/16
out={'noisy':noisy,'median':np.median(win(noisy),axis=0),'gauss':np.tensordot(g,win(noisy),1)}
for n,a in out.items(): Image.fromarray(np.clip(a,0,255).astype('uint8')).quantize(32).save(n+'.png',optimize=True)
for n,a in out.items(): print(n,'average error',round(float(abs(a-im).mean()),2))
# 2. three vowels: a buzz, as from the vocal cords, through three resonances, as from the mouth
fs=16000; sig=[]
V=[('ah',(730,1090,2440)),('ee',(270,2290,3010)),('oo',(300,870,2240))]
for _,F in V:
    n=int(.55*fs); t=np.arange(n)/fs; f0=125-12*t/t[-1]; ph=np.cumsum(f0)/fs; s=np.diff(np.floor(ph),prepend=0)
    for f,b in zip(F,(80,100,140)):
        R=np.exp(-np.pi*b/fs); a1,a2=2*R*np.cos(2*np.pi*f/fs),-R*R; o=np.zeros(n); p=q=0.
        for i in range(n): v=(1-a1-a2)*s[i]+a1*p+a2*q; o[i]=v; q,p=p,v
        s=o
    s=np.append(s[0],np.diff(s)); e=np.minimum(1,np.minimum(t/.04,(t[-1]-t)/.07)); s=s*e; sig+=[s/abs(s).max()*.6,np.zeros(int(.1*fs))]
s=np.concatenate(sig); pcm=(s*32767).astype('<i2')
with wave.open('vowels.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(fs);w.writeframes(pcm.tobytes())
N=400; hop=40; pad=np.pad(s,N//2); fr=np.stack([pad[i:i+N]*np.hanning(N) for i in range(0,len(s),hop)])
S=20*np.log10(abs(np.fft.rfft(fr,1024))+1e-4).T[:int(3500/fs*1024)][::-1]; S=np.clip((S-S.max()+55)/55,0,1)
Image.fromarray((255-S*235).astype('uint8')).resize((650,180)).quantize(24).save('spectrogram.png',optimize=True)
k=len(s)//325; env=[abs(s[i*k:(i+1)*k]).max() for i in range(325)]
open('wave.txt','w').write(' '.join(f'{v:.2f}' for v in env)); print('seconds',len(s)/fs)
