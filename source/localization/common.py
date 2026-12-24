from extract import *
from opencc import OpenCC
from functools import lru_cache
import shutil,sys
out=P('../dist')
langs={'en':'English','zh-CN':'简体中文','zh-TW':'繁體中文','ja':'日本語','ko':'한국어'}
files={'zh-CN':'zh','zh-TW':'zh','ja':'ja','ko':'ko'}
bank=json.loads(P('strings.json').read_text())
byid={v:k for k,v in bank.items()}
cc=OpenCC('s2twp')
@lru_cache(maxsize=None)
def tw(s):
 s=cc.convert(s)
 for a,b in [('智慧體','代理程式'),('手柄','遊戲控制器'),('顯示卡驅動程式','顯示卡驅動程式'),('顯示卡驅動','顯示卡驅動程式'),('驅動程式程式','驅動程式'),('本地','本機'),('遠端訪問','遠端存取'),('安裝映象','安裝映像檔'),('映象','映像檔'),('全屏','全螢幕'),('後臺','背景'),('平臺','平台'),('實時','即時'),('許可證','授權條款'),('開源','開放原始碼'),('免費開放原始碼','免費且開放原始碼'),('模板','範本'),('反饋','回饋'),('快捷鍵','快速鍵'),('身份','身分'),('軟體包','軟體套件'),('客戶機','客體系統'),('客戶端','用戶端'),('構建','建置'),('滑鼠右鍵點選','滑鼠右鍵按一下'),('右鍵點選','按一下滑鼠右鍵選取'),('硬碟空間','磁碟空間'),('令牌','權杖'),('記憶體體','記憶體'),('滑鼠和鍵盤','滑鼠和鍵盤'),('預設值值','預設值'),('程式碼庫','存放庫'),('日誌','記錄'),('英特爾','Intel'),('家庭版','家用版'),('磁碟分割槽','磁碟分割區'),('會話','工作階段'),('視訊記憶體','顯示記憶體'),('滑鼠游標','滑鼠指標'),('剪貼簿','剪貼簿'),('文件檔案','文件')]:s=s.replace(a,b)
 for a,b in [('客體系統系統','客體作業系統'),('訪問','存取'),('復現','重現'),('回復玩家','回覆玩家'),('賬號','帳號'),('安裝包','安裝套件'),('滑塊','滑桿'),('當前','目前'),('全域性','全貌'),('遊戲控制器','控制器'),('紋理','貼圖'),('重啟','重新啟動'),('正常透過','順利通行'),('能透過嗎','能走過去嗎'),('已透過大門','已穿過大門'),('復測透過','重新測試通過'),('修復標為透過','修正標示為通過測試'),('是否透過','是否通過'),('測試透過','測試通過'),('工具欄','工具列'),('迴環地址','回送位址'),('該地址','該位址'),('按一下滑鼠右鍵選取','用滑鼠右鍵按一下'),('“','「'),('”','」')]:s=s.replace(a,b)
 return s
def load(lang):
 if lang=='en':return {}
 i={'zh-CN':1,'zh-TW':1,'ja':2,'ko':3}[lang]
 t={}
 for row in P('runtime').read_text().splitlines():
  items=row.split('|')
  assert len(items)==4,row
  t[items[0]]=items[i]
 for f in [files[lang],files[lang]+'api',files[lang]+'fix']:
  if P(f).exists():
   for row in P(f).read_text().splitlines():
    if not row.strip():continue
    k,_,v=row.strip().partition(' ')
    t[byid[int(k)]]='' if v=='~' else v
 if lang=='zh-TW':
  t={k:tw(v) for k,v in t.items()}
  t.update({'@line1':'給 AI 代理程式','@line2':'一個專屬桌面','@line3':'你的桌面依然由你掌控。','@lang':'語言','Notepad':'記事本','TextEdit':'文字編輯','Text Editor':'文字編輯器'})
  from regional import taiwan
  taiwan(t,byid)
 return t
def save(name,s):
 p=out/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
def base():
 for d in ['styles','assets','licenses','motion','sdk','media','source','desktop','gaming/playtest']:
  shutil.copytree(src/d,out/d,dirs_exist_ok=True)
 for p in ['design.js','design.css','connect/guide.js','connect/guide.css','LICENSE','llms.txt','checksums.json']:
  (out/p).parent.mkdir(exist_ok=True);shutil.copyfile(src/p,out/p)
