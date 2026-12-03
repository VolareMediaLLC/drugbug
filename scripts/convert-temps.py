# Convert Celsius to Fahrenheit in question text and call vitals (Dec 3 2026). Skips unit-conversion teaching items (they mention Celsius or 5/9).
import re,sys,glob,json,random
def f(c): 
    v=round(c*9/5+32,1); return str(int(v)) if v==int(v) else str(v)
def d(c):
    v=round(c*1.8,1); return str(int(v)) if v==int(v) else str(v)
UNIT=r"(?:°|º)\s?C\b|degrees\s+C\b|deg\.?\s+C\b"
DELTA=re.compile(r"(rises?|rose|raise[sd]?|drops?|dropped|falls?|fell|increases?|increased|decreases?|decreased|changes?|changed|by|rise of|drop of|more than|at least|over)\s+(?:of\s+)?(?:about\s+)?$",re.I)
RANGE=re.compile(r"(\d+(?:\.\d+)?)(\s*(?:to|-|–|and)\s*)(\d+(?:\.\d+)?)(\s*)("+UNIT+")")
SINGLE=re.compile(r"(\d+(?:\.\d+)?)(\s*)("+UNIT+")")
PAREN=re.compile(r"\s*\((?:[^()]*?)(?:°|º|degrees\s+)\s?C\b[^()]*?\)")
def unit(u): return re.sub(r"C\b","F",u) 
def skip(text,pos):
    w=text[max(0,pos-200):pos+200]
    return bool(re.search(r"Celsius|5/9|\(°F ?- ?32\)",w,re.I))
def conv(text):
    n=[0]
    # 1. drop a Celsius parenthetical right after a Fahrenheit value
    def pr(m):
        before=text_holder[0][max(0,m.start()-60):m.start()]
        if re.search(r"(°|º)\s?F\b|degrees\s+F\b",before) and not skip(text_holder[0],m.start()): n[0]+=1; return ""
        return m.group(0)
    text_holder=[text]; text=PAREN.sub(pr,text); text_holder[0]=text
    def rg(m):
        if skip(text_holder[0],m.start()): return m.group(0)
        a,b=float(m.group(1)),float(m.group(3)); n[0]+=1
        return f(a)+m.group(2)+f(b)+m.group(4)+unit(m.group(5))
    text=RANGE.sub(rg,text); text_holder[0]=text
    def sg(m):
        if skip(text_holder[0],m.start()): return m.group(0)
        c=float(m.group(1)); pre=text_holder[0][max(0,m.start()-24):m.start()]
        n[0]+=1
        if c<=6 and DELTA.search(pre): return d(c)+m.group(2)+unit(m.group(3))
        return f(c)+m.group(2)+unit(m.group(3))
    text=SINGLE.sub(sg,text)
    return text,n[0]
if __name__=="__main__":
    tot=0
    for p in sys.argv[1:]:
        s=open(p,encoding="utf-8").read(); t,n=conv(s)
        if n: open(p,"w",encoding="utf-8").write(t); print(p,n); tot+=n
    print("total",tot)
