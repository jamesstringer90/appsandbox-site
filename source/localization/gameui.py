"""Translate the game playtest's HUD, editor, messages, and video overlays.
Keep Godot identifiers, game title, names, file paths and capture keys intact.
"""
from common import tw

HUD = """
GROUND|着地|接地|지상
FALL|下落|落下|낙하
YARD|庭院|中庭|안뜰
BRIDGE|桥梁|橋|다리
GATE|大门|門|정문
Below the map|掉出地图|マップの下に落下|맵 아래로 추락
Clear the courtyard|清理庭院|中庭を制圧|안뜰 적 처치
Clear the bridge|清理桥面|橋を制圧|다리 위 적 처치
Collect the key|拾取钥匙|鍵を拾う|열쇠 획득
Approach the gate|靠近大门|門に近づく|정문에 접근
Unlock the gate|打开门锁|門の鍵を開ける|정문 잠금 해제
Cross the threshold|穿过大门|門をくぐる|문턱 넘기
Gate cleared|已穿过大门|門を通過|정문 통과
"""

EDITOR = """
Scene   Project   Debug   Editor   Help|场景   项目   调试   编辑器   帮助|シーン  プロジェクト  デバッグ  エディター  ヘルプ|씬   프로젝트   디버그   편집기   도움말
Script     Game     AssetLib|脚本     游戏     资源库|スクリプト    ゲーム    アセット|스크립트     게임     애셋 라이브러리
Scene|场景|シーン|씬
Import|导入|インポート|가져오기
Filter Nodes|筛选节点|ノードを絞り込む|노드 필터
FileSystem|文件系统|ファイル|파일 시스템
Search Files|搜索文件|ファイルを検索|파일 검색
Favorites|收藏夹|お気に入り|즐겨찾기
↖     ✥     ⟳     ⤢     |     ▦     ⋮      Transform ▾    View ▾|↖     ✥     ⟳     ⤢     ｜     ▦     ⋮      变换 ▾    视图 ▾|↖     ✥     ⟳     ⤢     ｜     ▦     ⋮      変換 ▾    表示 ▾|↖     ✥     ⟳     ⤢     ｜     ▦     ⋮      변환 ▾    보기 ▾
Perspective ▾|透视 ▾|透視投影 ▾|원근 ▾
Inspector|检查器|インスペクター|인스펙터
Node   History|节点   历史|ノード   履歴|노드   기록
Filter Properties|筛选属性|プロパティを絞り込む|속성 필터
Range|范围|範囲|범위
Attenuation|衰减|減衰|감쇠
Shadow Mode|阴影模式|シャドウ方式|그림자 모드
Dual P.  ▾|双抛物面 ▾|双放物面 ▾|이중 포물면 ▾
Color|颜色|色|색상
Energy|能量|エネルギー|에너지
Indirect Energy|间接光能量|間接光の強度|간접 에너지
Specular|高光|鏡面反射|반사광
Shadow|阴影|影|그림자
Enabled|启用|有効|활성화
☑  On|☑  开|☑  オン|☑  켜기
Distance Fade|距离淡出|距離フェード|거리 페이드
Transform|变换|トランスフォーム|변환
Visibility|可见性|可視性|가시성
Node|节点|ノード|노드
Position|位置|位置|위치
Rotation|旋转|回転|회전
Scale|缩放|スケール|크기
Process|处理|処理|처리
Physics Interpolation|物理插值|物理補間|물리 보간
Script|脚本|スクリプト|스크립트
Output     Debugger     Audio     Animation     Shader Editor|输出     调试器     音频     动画     着色器编辑器|出力     デバッガー     オーディオ     アニメーション     シェーダーエディター|출력     디버거     오디오     애니메이션     셰이더 편집기
i’m checking it out right now|我现在就去看看！|今すぐ確認するね！|지금 바로 확인해 볼게!
@Mika fixed it! just pushed a new build|@Mika 修好了！刚推送了新版。|@Mika 直ったよ！新版を公開したよ。|@Mika 고쳤어! 새 빌드 올렸어.
let me know if it works for you|你试试看，告诉我结果吧。|試して、どうだったか教えてね。|잘 되는지 확인해 줘!
⌄    COMMUNITY|⌄    社区|⌄    コミュニティ|⌄    커뮤니티
announcements|公告|お知らせ|공지사항
general|聊天|雑談|일반
bug-reports|问题反馈|バグ報告|버그-제보
suggestions|建议|提案|건의사항
screenshots|截图|スクリーンショット|스크린샷
off-topic|闲聊|その他|자유-채팅
⌄    VOICE|⌄    语音|⌄    ボイス|⌄    음성
◀))   Game night|◀))   游戏之夜|◀))   ゲーム会|◀))   게임의 밤
Online|在线|オンライン|온라인
Search|搜索|検索|검색
DEV|开发|開発|개발
NEW|新消息|新着|신규
is the update out yet?|更新上线了吗？|もう更新来た？|업데이트 나왔어?
just went live!|刚上线！|今出したよ！|방금 올렸어!
got it. controller feels good now|收到了，手柄手感好多了|入れたよ。コントローラー快適！|받았어. 패드 조작감 좋아졌네
just tried the new map|刚试了下新地图|新マップやってみたよ|새 맵 해 봤는데
the courtyard looks sick|庭院也太酷了吧|中庭がめっちゃかっこいい|안뜰 진짜 멋지다
yeah love the new lighting|对啊，新光照真不错|だよね、新しい照明がいい|맞아, 새 조명 맘에 들어
thanks! did the lighting last night|谢啦！昨晚刚调好光照|ありがとう！照明は昨晩作ったよ|고마워! 어젯밤에 조명 작업했어
i just fell through the floor lol|我刚穿过地板掉下去了哈哈|床をすり抜けて落ちたんだけど笑|나 방금 바닥 뚫고 떨어졌어 ㅋㅋ
right by the gate on the new map|就在新地图的大门旁边|新マップの門のすぐ横で|새 맵 정문 바로 옆에서
also why are the flags pink now?|还有，旗子怎么变粉色了？|あと、なんで旗がピンクなの？|근데 깃발은 왜 분홍색이야?
Message #bug-reports|给 #问题反馈 发消息|#バグ報告 へメッセージを送信|#버그-제보에 메시지 보내기
Level design – YouTube|关卡设计 – YouTube|レベルデザイン – YouTube|레벨 디자인 – YouTube
level design|关卡设计|レベルデザイン|레벨 디자인
SCALE|比例|縮尺|스케일
LIGHTING|光照|照明|조명
VALUES|明暗|明暗|명도
Guide Players With Light|用光照引导玩家|光でプレイヤーを導く|빛으로 플레이어의 길 안내하기
Subscribe|订阅|登録|구독
Share|分享|共有|공유
Why your world|为什么你的场景|世界が小さく|게임 세계가
feels small|看起来很小|見える理由|작아 보이는 이유
Guide Players|如何用光照|光でプレイヤーを|빛으로
With Light|引导玩家|導く方法|플레이어 이끌기
Grayscale tests|关卡美术的|ステージの|레벨 아트
for level art|灰度测试|グレースケールテスト|회색조 테스트
3 weeks ago|3 周前|3 週間前|3주 전
2 days ago|2 天前|2 日前|2일 전
1 month ago|1 个月前|1 か月前|1개월 전
Light the doorway first.|先照亮门口。|まず入口を照らそう。|먼저 문을 밝혀 봅시다.
Add a light to each flame.|给每处火焰加一个光源。|炎ごとに光源を追加しよう。|불꽃마다 광원을 추가하세요.
Keep the doorway brightest.|让门口保持最亮。|入口を一番明るく保とう。|문을 가장 밝게 유지하세요.
Check how far the light spreads.|检查光照范围。|光の届く範囲を確認しよう。|빛이 어디까지 닿는지 확인하세요.
Work back along the bridge.|沿桥往回布置光源。|橋を戻りながら光源を置こう。|다리를 따라 돌아오며 배치하세요.
Check the contrast.|检查明暗对比。|コントラストを確認しよう。|대비를 확인하세요.
Dim the lights near spawn.|调暗出生点附近的灯。|開始地点付近の光を弱めよう。|시작 지점 근처 조명을 낮추세요.
Walk the path to the door.|沿这条路走到门前。|道をたどって扉まで歩こう。|길을 따라 문까지 걸어 보세요.
Which door would you choose?|你会选哪扇门？|どの扉を選びますか？|어느 문을 고르시겠어요?
Dim the side doors first.|先调暗两侧的门。|まず両脇の扉を暗くしよう。|먼저 양옆의 문을 어둡게 하세요.
Use small lights to mark the path.|用小光源标出路线。|小さな光で道を示そう。|작은 조명으로 길을 표시하세요.
Keep the brightest light at the exit.|让出口处的光最亮。|出口の光を一番明るくしよう。|출구에 가장 밝은 빛을 두세요.
Check both versions from spawn.|从出生点对比两个版本。|開始地点から両方を見比べよう。|시작 지점에서 두 버전을 비교하세요.
Walk the route without markers.|去掉路标，再走一遍。|目印なしで歩いてみよう。|표시 없이 길을 걸어 보세요.
Does it still work in grayscale?|换成灰度图还能看清吗？|白黒でも道がわかりますか？|회색조에서도 길이 보이나요?
Check it from another angle.|换个角度看看。|別の角度から確認しよう。|다른 각도에서도 확인하세요.
Light the path in small steps.|一点点照亮这条路。|少しずつ道を照らそう。|길을 조금씩 밝혀 보세요.
Compare the view from the left.|从左侧对比效果。|左側から見比べよう。|왼쪽에서 비교해 보세요.
Try entering from the right.|试着从右侧进入。|右から入ってみよう。|오른쪽에서 들어가 보세요.
Check the contrast without color.|去掉颜色，检查明暗对比。|色を消して明暗差を確認しよう。|색을 빼고 대비를 확인하세요.
Follow the light to the exit.|跟着光走到出口。|光をたどって出口へ。|빛을 따라 출구로 가세요.
BEFORE|调整前|変更前|변경 전
AFTER|调整后|変更後|변경 후
LEVEL DESIGN|关卡设计|レベルデザイン|레벨 디자인
01   DOORWAY|01   门口|01   入口|01   입구
02   FIRES|02   火焰|02   炎|02   불꽃
03   FOCAL POINT|03   视觉焦点|03   視線の中心|03   시선 집중
04   ROUTE|04   路线|04   ルート|04   경로
05   VALUES|05   明暗|05   明暗|05   명도
06   BALANCE|06   平衡|06   バランス|06   균형
07   WALKTHROUGH|07   实地走查|07   実際に歩く|07   직접 걷기
01   EXIT TEST|01   出口测试|01   出口のテスト|01   출구 테스트
02   CONTRAST|02   对比度|02   コントラスト|02   대비
03   LIGHT PATH|03   光照路线|03   光の道|03   빛의 경로
04   FOCAL POINT|04   视觉焦点|04   視線の中心|04   시선 집중
05   PLAYTEST|05   试玩|05   プレイテスト|05   플레이 테스트
06   VALUE CHECK|06   明暗检查|06   明暗の確認|06   명도 확인
07   SECOND ANGLE|07   第二视角|07   別の視点|07   다른 시점
08   LIGHT SPACING|08   光源间距|08   光源の間隔|08   조명 간격
09   SIDE ENTRY|09   侧面进入|09   横から入る|09   옆에서 진입
10   CONTRAST|10   对比度|10   コントラスト|10   대비
11   FINAL WALK|11   最后走查|11   最終確認|11   최종 확인
"""

def localize(b,lang):
 if lang == 'en':return b
 idx={'zh-CN':1,'zh-TW':1,'ja':2,'ko':3}[lang]
 def translate(src,table):
  for line in table.strip().splitlines():
   row=line.rsplit('|',3)
   key=row[0]
   val=tw(row[idx]) if lang=='zh-TW' else row[idx]
   src=src.replace("'"+key+"'","'"+val.replace("'","\\'")+"'")
  return src
 start=b.index('function display(s,props)')
 mid=b.index('function drawWorkspace(',start)
 end=b.index('const checkpoints=',mid)
 hud=translate(b[start:mid],HUD)
 editor=translate(b[mid:end],EDITOR)
 # Keep the source timing for the animated chat words, even when translated strings are shorter.
 editor=editor.replace("const answer=replyLines.join('\\n')","const answer=replyLines.join('\\n'),timing='_____ _____ ___ ____ ______ _ ___ _____\\n___ __ ____ __ __ _____ ___ ___'")
 editor=editor.replace("for(const ch of answer){","for(const ch of timing){")
 editor=editor.replace("const copy=posted?'':answer.slice(0,n)", """const first=timing.indexOf('\\n')
  n=n<=first?Math.floor(n/first*replyLines[0].length):replyLines[0].length+1+Math.floor((n-first-1)/(timing.length-first-1)*replyLines[1].length)
  const copy=posted?'':answer.slice(0,n)""")
 editor=editor.replace("answer.slice(0,count)","answer.slice(0,Math.floor(Math.min(1,count/29)*answer.length))")
 # Center the short labels within their original hit areas and constrain wide localized tabs.
 for orig,new in [('230,512,17,650','254,512,17,650'),('430,512,18,600','438,512,18,600'),('782,y-13,13','781,y-13,12')]:
  editor=editor.replace(orig,new)
 if lang=='ja':
  editor=editor.replace("label(name,x+9,y+20,14,", "label(name,x+9,y+20,w===88?11:14,")
  editor=editor.replace("スクリーンショット","スクショ").replace("シーン  プロジェクト  デバッグ  エディター  ヘルプ","シーン プロジェクト デバッグ エディタ ヘルプ")
 if lang=='ko':
  editor=editor.replace("이중 포물면 ▾","쌍포물면 ▾")
 return b[:start]+hud+editor+b[end:]
