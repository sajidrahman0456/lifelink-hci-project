from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
OUT=Path(__file__).resolve().parent/'wireframes'; OUT.mkdir(exist_ok=True)
W,H=1280,820
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(s,b=False): return ImageFont.truetype(BOLD if b else FONT,s)
def base(title,sub):
 im=Image.new('RGB',(W,H),'#f1f1f1'); d=ImageDraw.Draw(im)
 d.rectangle((0,0,W,55),fill='#ffffff'); d.text((28,16),'LOW-FIDELITY WIREFRAME',font=font(16,True),fill='#333333'); d.text((W-360,19),'LifeLink / HCI Semester Project',font=font(12),fill='#777777')
 d.text((28,76),title,font=font(29,True),fill='#262626'); d.text((28,119),sub,font=font(14),fill='#666666')
 return im,d
def rect(d,box,fill='#ffffff',outline='#8c8c8c',r=10,w=2): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=w)
def text(d,xy,s,size=13,b=False,fill='#555555'): d.text(xy,s,font=font(size,b),fill=fill)
def line(d,xy,fill='#b5b5b5',w=2): d.line(xy,fill=fill,width=w)
def dashboard():
 im,d=base('Dashboard wireframe','Primary navigation, quick actions, status overview, and recent community requests.')
 # app area
 rect(d,(25,160,250,790),'#e5e5e5','#777777',12); rect(d,(45,180,225,232),'#fafafa'); text(d,(65,194),'LIFELINK LOGO',14,True)
 text(d,(50,260),'WORKSPACE',10,True,'#888888')
 for i,t in enumerate(['Overview','Find donors','Become a donor','Request blood','Blood requests','How it works']):
  y=288+i*51; rect(d,(42,y,229,y+37),'#f8f8f8' if i==0 else '#e5e5e5','#b5b5b5',7,1); text(d,(57,y+10),t,12, i==0)
 rect(d,(275,160,1255,214),'#ffffff'); text(d,(300,177),'TOP BAR / PAGE TITLE',13,True)
 rect(d,(275,232,1255,420),'#ffffff'); text(d,(300,255),'WELCOME / INTRODUCTION',12,True); text(d,(300,292),'Headline and short purpose statement',19,True); rect(d,(300,348,475,389),'#ededed'); text(d,(327,360),'FIND A DONOR',11,True); rect(d,(490,348,665,389),'#ededed'); text(d,(516,360),'BECOME A DONOR',11,True); rect(d,(940,250,1208,400),'#eeeeee'); text(d,(1000,316),'ILLUSTRATION',14,True)
 for i,(n,l) in enumerate([('08','Donor profiles'),('02','Urgent requests'),('03','Fulfilled')]):
  x=275+i*330; rect(d,(x,438,x+310,545)); text(d,(x+20,454),'STATISTIC',10,True,'#888888'); text(d,(x+20,475),n,28,True,'#333333'); text(d,(x+20,517),l,12)
 rect(d,(275,562,900,785)); text(d,(298,582),'QUICK ACTIONS',12,True)
 for i,t in enumerate(['Request blood','Find donor','Join as donor']):
  x=300+i*190; rect(d,(x,620,x+170,710),'#f5f5f5'); text(d,(x+16,645),t,12,True); text(d,(x+16,674),'Action description',10)
 text(d,(300,740),'Recent blood requests / request status list',11)
 rect(d,(920,562,1255,785)); text(d,(945,583),'DONATION JOURNEY',12,True)
 for i,t in enumerate(['1. Find your match','2. Connect safely','3. Donate at a center']): text(d,(945,630+i*43),t,11,True)
 return im
def donors():
 im,d=base('Find donors wireframe','Search and filter the donor directory using blood group, city, and availability.')
 rect(d,(25,160,250,790),'#e5e5e5','#777777',12); rect(d,(45,180,225,232),'#fafafa'); text(d,(65,194),'LIFELINK LOGO',14,True)
 for i,t in enumerate(['Overview','Find donors','Become a donor','Request blood','Blood requests','How it works']):
  y=270+i*51; rect(d,(42,y,229,y+37),'#f5f5f5' if i==1 else '#e5e5e5','#b5b5b5',7,1); text(d,(57,y+10),t,12,i==1)
 rect(d,(275,160,1255,214)); text(d,(300,178),'TOP BAR / PAGE TITLE',13,True)
 text(d,(300,240),'Find a helping hand',25,True); text(d,(300,280),'Short description of the donor directory',12)
 rect(d,(275,318,1255,445)); text(d,(300,338),'SEARCH & FILTER PANEL',12,True)
 rect(d,(300,373,545,416)); text(d,(318,387),'Keyword search',11)
 for i,t in enumerate(['Blood group','City','Availability']):
  x=560+i*190; rect(d,(x,373,x+175,416)); text(d,(x+14,387),t,11)
 rect(d,(1140,373,1228,416),'#ededed'); text(d,(1160,387),'Clear',11,True)
 text(d,(300,463),'MATCHING DONOR PROFILES',11,True)
 for i in range(6):
  col=i%3; row=i//3; x=275+col*330; y=490+row*145
  rect(d,(x,y,x+310,y+128)); rect(d,(x+16,y+16,x+60,y+60),'#e8e8e8'); text(d,(x+75,y+18),'DONOR NAME',11,True); text(d,(x+75,y+41),'City / status',10)
  line(d,(x+16,y+75,x+294,y+75)); text(d,(x+17,y+88),'Blood group | last donation',10); rect(d,(x+170,y+94,x+294,y+119),'#f3f3f3'); text(d,(x+190,y+100),'View contact',9,True)
 return im
def forms():
 im,d=base('Form wireframe','Consistent labels, input controls, help text, consent, validation, and a supporting information panel.')
 rect(d,(25,160,250,790),'#e5e5e5','#777777',12); rect(d,(45,180,225,232),'#fafafa'); text(d,(65,194),'LIFELINK LOGO',14,True)
 for i,t in enumerate(['Overview','Find donors','Become a donor','Request blood','Blood requests','How it works']):
  y=270+i*51; rect(d,(42,y,229,y+37),'#f5f5f5' if i==2 else '#e5e5e5','#b5b5b5',7,1); text(d,(57,y+10),t,12,i==2)
 rect(d,(275,160,1255,214)); text(d,(300,178),'TOP BAR / PAGE TITLE',13,True)
 text(d,(300,238),'Become a volunteer donor',25,True); text(d,(300,278),'Short description and privacy note',12)
 rect(d,(275,315,935,785)); text(d,(300,337),'DONOR REGISTRATION FORM',13,True)
 fields=[('Full name *',(300,375,900,420)),('Blood group *',(300,453,580,498)),('City *',(600,453,900,498)),('Phone number *',(300,530,580,575)),('Age *',(600,530,900,575)),('Last donation',(300,607,580,652)),('Contact time',(600,607,900,652))]
 for label,box in fields:
  text(d,(box[0],box[1]-19),label,10,True); rect(d,box,'#ffffff','#a8a8a8',6,1)
 rect(d,(300,674,900,715),'#f0f0f0'); text(d,(320,686),'Availability checkbox and consent checkbox',10)
 rect(d,(300,730,480,770),'#dedede'); text(d,(330,743),'SAVE PROFILE',10,True); text(d,(500,745),'Reset form',10)
 rect(d,(955,315,1255,520),'#eeeeee'); text(d,(982,345),'SUPPORTING PANEL',12,True); text(d,(982,395),'Illustration / safety reminder',10)
 rect(d,(955,535,1255,785)); text(d,(982,565),'PRIVACY & NEXT STEPS',12,True); text(d,(982,610),'Helpful explanation and local data note',10)
 return im
for name,fn in [('01-dashboard-wireframe',dashboard),('02-donor-search-wireframe',donors),('03-donor-form-wireframe',forms)]:
 im=fn(); im.save(OUT/f'{name}.png')
print('Created 3 low-fidelity wireframes.')
