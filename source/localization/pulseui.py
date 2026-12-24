"""Localized canvas labels for the Pulse workspace. All modifications happen at build time."""
from common import tw
# Columns: actual quoted label in the scene, Simplified Chinese, Japanese, Korean.
# Traditional Chinese uses Taiwan vocabulary updates below. A vertical line inside
# a CAD toolbar label is the renderer's line-break marker.
ROWS="""MCP online  127.0.0.1:51152;MCP 在线  127.0.0.1:51152;MCP 接続中  127.0.0.1:51152;MCP 온라인  127.0.0.1:51152
MCP online 127.0.0.1:51152;MCP 在线 127.0.0.1:51152;MCP 接続中 127.0.0.1:51152;MCP 온라인 127.0.0.1:51152
Show Log;查看日志;ログ表示;로그 보기
New Sandbox;新建沙盒;サンドボックス作成;새 샌드박스
Name;名称;名前;이름
OS;系统;OS;운영 체제
Status;状态;状態;상태
RAM;内存;メモリ;메모리
Disk;磁盘;ディスク;디스크
Network;网络;ネットワーク;네트워크
Running;运行中;実行中;실행 중
Starting;启动中;起動中;시작 중
Stopped;已停止;停止中;중지됨
4 cores;4 核;4 コア;4코어
Open;打开;開く;열기
Start;启动;起動;시작
Windowed;窗口模式;ウインドウ表示;창 모드
Fullscreen;全屏;フルスクリーン;전체 화면
Built-in Retina Display;内建视网膜显示屏;内蔵Retinaディスプレイ;내장 Retina 디스플레이
Display 1;显示器 1;画面 1;화면 1
Display 2;显示器 2;画面 2;화면 2
Exit Swarm Manager;退出 Swarm Manager;Swarm Manager 終了;Swarm Manager 종료
Auto;自动;自動;자동
Main;主屏;メイン;메인
Start VMs;启动 VM;VM 起動;VM 시작
Recycle Bin;回收站;ごみ箱;휴지통
Search;搜索;検索;검색
9:41 AM;上午 9:41;9:41;오전 9:41
12/21/2026;2026/12/21;2026/12/21;2026.12.21
Dec 21  9:41 AM;12月21日  9:41;12月21日  9:41;12월 21일  오전 9:41
Mon Dec 21  9:41 AM;12月21日 周一  上午9:41;12月21日(月)  9:41;12월 21일 (월) 오전 9:41
Agent ;智能体 ;担当 ;에이전트 
Shell;Shell;シェル;셸
Edit;编辑;編集;편집
View;显示;表示;보기
Window;窗口;ウインドウ;윈도우
Help;帮助;ヘルプ;도움말
File;文件;ファイル;파일
Go;前往;移動;이동
Trim;修剪;トリム;트리밍
Mark;标记;マーク;표시
Clip;片段;クリップ;클립
Modify;修改;変更;수정
S O U N D   I N   M O T I O N;声   随   律   动;音 が 、 動 き 出 す;움 직 이 는   사 운 드
File    Edit    View    Insert    Tools    Window    Help;文件    编辑    视图    插入    工具    窗口    帮助;ファイル  編集  表示  挿入  ツール  ウィンドウ  ヘルプ;파일    편집    보기    삽입    도구    창    도움말
Insert|Component;插入|零部件;部品の|挿入;부품|삽입
Mate;配合;合致;메이트
Linear|Pattern;线性|阵列;直線|パターン;선형|패턴
Smart|Fasteners;智能|扣件;スマート|締結部品;스마트|체결부품
Move|Component;移动|零部件;部品の|移動;부품|이동
Reference|Geometry;参考|几何体;参照|ジオメトリ;참조|형상
Exploded|View;爆炸|视图;分解図;분해도
Bill of|Materials;材料|明细表;部品表;자재|명세서
Section|View;剖面|视图;断面図;단면도
Hide / Show;隐藏/显示;表示切替;표시/숨김
Rebuild;重建;再構築;재생성
Assembly;装配体;アセンブリ;어셈블리
Layout        Sketch        Markup        Evaluate        DimXpert        SOLIDWORKS Add-Ins;布局        草图        标注        评估        DimXpert        SOLIDWORKS 插件;レイアウト     スケッチ     マークアップ     評価     DimXpert     SOLIDWORKS アドイン;레이아웃       스케치       마크업       평가       DimXpert       SOLIDWORKS 추가 기능
Filter;筛选;フィルター;필터
History;历史记录;履歴;기록
Sensors;传感器;センサー;센서
Annotations;注解;アノテーション;주석
Front Plane;前视基准面;正面;정면
Top Plane;上视基准面;平面;윗면
Right Plane;右视基准面;右側面;우측면
Origin;原点;原点;원점
Model      Motion Study 1;模型      运动算例 1;モデル      モーション スタディ 1;모델      모션 스터디 1
Fully Defined       Editing Assembly       MMGS;完全定义       编辑装配体       MMGS;完全定義      アセンブリ編集中      MMGS;완전 정의      어셈블리 편집 중      MMGS
Baffle;障板;バッフル;배플
Diaphragm;振膜;振動板;진동판
Voice coil;音圈;ボイスコイル;보이스 코일
Magnet;磁铁;磁石;자석
Chassis;底架;シャーシ;섀시
Audio PCB;音频电路板;オーディオ基板;오디오 기판
Amplifiers;放大器;アンプ;증폭기
SMD array;贴片元件阵列;SMD 配列;SMD 배열
Torx screw;梅花螺钉;トルクスねじ;별 나사
Insert Component;插入零部件;部品の挿入;부품 삽입
Sketch1;草图1;スケッチ1;스케치1
Circle;圆;円;원
Diameter;直径;直径;지름
Linear Pattern;线性阵列;直線パターン;선형 패턴
Circular Pattern;圆周阵列;円形パターン;원형 패턴
Speaker leads;扬声器引线;スピーカー配線;스피커 배선
Section A   /   Right channel;剖面 A   /   右声道;断面 A   /   右チャンネル;단면 A   /   오른쪽 채널
Left driver;左单元;左ドライバー;왼쪽 드라이버
Speaker;扬声器;スピーカー;스피커
Battery;电池;バッテリー;배터리
Mounting kit;安装套件;取付キット;장착 키트
  AUDIO;  音频;  音声;  오디오
AUDIO SYSTEM     REV B    R;音频系统     REV B    R;音響システム    REV B    R;오디오 시스템   REV B    R
RECHARGEABLE Li-POLYMER;可充电锂聚合物电池;充電式リチウムポリマー電池;충전식 리튬 폴리머 배터리
Headband;头梁;ヘッドバンド;헤드밴드
Guide rails;导轨;ガイドレール;가이드 레일
Ear cushion L;耳垫 左;左イヤーパッド;왼쪽 이어패드
Housing L;壳体 左;左ハウジング;왼쪽 하우징
Outer shell L;外壳 左;左カバー;왼쪽 커버
Ear cushion R;耳垫 右;右イヤーパッド;오른쪽 이어패드
Housing R;壳体 右;右ハウジング;오른쪽 하우징
Outer shell R;外壳 右;右カバー;오른쪽 커버
Right driver;右单元;右ドライバー;오른쪽 드라이버
Ear cushion;耳垫;イヤーパッド;이어패드
Housing;壳体;ハウジング;하우징
Outer shell;外壳;カバー;커버
 components; 个零部件; 部品;개 부품
Exploded View;爆炸视图;分解図;분해도
Explode Steps;爆炸步骤;分解ステップ;분해 단계
Direction;方向;方向;방향
 axis; 轴; 軸;축
Configurations;配置;構成;설정
ExplView1;爆炸视图1;分解図1;분해도1
Step ;步骤 ;手順 ;단계 
Zoom to Fit;缩放到合适大小;全体表示;화면에 맞추기
Rotate View;旋转视图;ビュー回転;뷰 회전
View Orientation;视图方向;表示方向;보기 방향
Collapse;收拢;分解解除;접기
Explode;爆炸;分解;분해
Image Editor      View    Image        Render Result                  Slot 1      Combined;图像编辑器      视图    图像        渲染结果                  槽位 1      合成;画像エディター      ビュー    画像        レンダー結果            スロット 1      統合;이미지 에디터      뷰    이미지        렌더 결과                  슬롯 1      결합
Object Mode     View     Select     Add     Object                    Global           Options;物体模式      视图     选择     添加     物体                    全局           选项;オブジェクトモード    ビュー    選択    追加    オブジェクト           グローバル       オプション;오브젝트 모드     뷰     선택     추가     오브젝트                    글로벌           옵션
File    Edit    Render    Window    Help;文件      编辑      渲染      窗口      帮助;ファイル  編集  レンダー  ウィンドウ  ヘルプ;파일      편집      렌더      창      도움말
Layout;布局;配置;레이아웃
Modeling;建模;モデリング;모델링
Shading;着色;シェーディング;셰이딩
Animation;动画;アニメーション;애니메이션
Rendering;渲染;レンダリング;렌더링
Camera Perspective;摄像机透视;カメラ透視投影;카메라 투시
User Perspective;用户透视;ユーザー透視投影;사용자 투시
Scene Collection;场景集合;シーンコレクション;장면 컬렉션
Band;头梁;バンド;헤드밴드
Yokes;支架;ヨーク;지지대
Pads;耳垫;パッド;패드
Ear cups;耳罩;イヤーカップ;이어컵
Covers;外壳;カバー;커버
Mirror;镜像;ミラー;미러
Axis;轴向;軸;축
Subdivision;细分曲面;細分化;세분화
Viewport      ;视口      ;ビューポート    ;뷰포트      
Collection  |  ;集合  |  ;コレクション  |  ;컬렉션  |  
Cushions;耳垫;クッション;쿠션
Enclosure;壳体;ハウジング;하우징
Copper;铜;銅;구리
Mesh;网格;メッシュ;메시
Material Slots;材质槽;マテリアルスロット;재질 슬롯
Transform;变换;トランスフォーム;변환
Rotation;旋转;回転;회전
Scale;缩放;スケール;크기
Playback     Keying     View             ◀◀    ◀    ▶   ▶▶                Start    1        End   120;播放     插帧     视图             ◀◀    ◀    ▶   ▶▶                开始    1        结束   120;再生    キー挿入    ビュー           ◀◀    ◀    ▶   ▶▶               開始    1        終了   120;재생     키 설정     뷰             ◀◀    ◀    ▶   ▶▶                시작    1        끝   120
Render Image;渲染图像;画像をレンダリング;이미지 렌더링
Render Animation;渲染动画;アニメーションをレンダリング;애니메이션 렌더링
Playback;播放;再生;재생
Form;造型;形状;외형
Driver;发声单元;ドライバー;드라이버
Power;电源;電源;전원
Orbit;环绕;回転;회전
PULSE  /  Launch film;PULSE  /  发布短片;PULSE  /  発表映像;PULSE  /  출시 영상
All Clips       ⌕    ≡;所有片段       ⌕    ≡;すべてのクリップ    ⌕    ≡;모든 클립       ⌕    ≡
  ▾  Launch;  ▾  发布;  ▾  発表;  ▾  출시
     Video;     视频;     ビデオ;     비디오
     Music;     音乐;     音楽;     음악
     Titles;     字幕;     タイトル;     자막
     Renders;     渲染;     レンダー;     렌더
T   Basic Title;T   基本字幕;T   基本タイトル;T   기본 타이틀
Titles;字幕;タイトル;자막
Fit     View ▾;适合    显示 ▾;全体  表示 ▾;맞춤    보기 ▾
Index     ▣     ⊟     ⊕     ↗    ⌄;索引     ▣     ⊟     ⊕     ↗    ⌄;索引     ▣     ⊟     ⊕     ↗    ⌄;인덱스     ▣     ⊟     ⊕     ↗    ⌄
‹     ▣    Launch film       15:00    ›;‹     ▣    发布短片       15:00    ›;‹     ▣    発表映像       15:00    ›;‹     ▣    출시 영상       15:00    ›
Basic Title;基本字幕;基本タイトル;기본 타이틀
 fr; 帧; コマ; 프레임
Compositing;合成;合成;합성
Crop;裁剪;クロップ;자르기
Distort;扭曲;歪み;왜곡
Stabilization;防抖;手ぶれ補正;흔들림 보정
Rolling Shutter;滚动快门;ローリングシャッター;롤링 셔터
Blend Mode       Normal    ▾;混合模式       正常    ▾;合成モード        標準    ▾;혼합 모드       표준    ▾
Opacity;不透明度;不透明度;불투명도
Scale              100%     ◆;缩放              100%     ◆;スケール           100%     ◆;크기              100%     ◆
Export File…;导出文件…;ファイルを書き出す…;파일 내보내기…
Add Destination…;添加目的位置…;書き出し先を追加…;대상 추가…
This scene needs WebGL 2. Enable hardware acceleration to view it.;此场景需要 WebGL 2。请启用硬件加速。;このシーンの表示には WebGL 2 が必要です。ハードウェアアクセラレーションを有効にしてください。;이 장면을 보려면 WebGL 2가 필요합니다. 하드웨어 가속을 켜세요."""

TW={
 'Recycle Bin':'資源回收筒','Built-in Retina Display':'內建 Retina 顯示器',
 'Network':'網路','New Sandbox':'新增沙箱','Show Log':'顯示記錄','MCP online  127.0.0.1:51152':'MCP 上線  127.0.0.1:51152',
 'MCP online 127.0.0.1:51152':'MCP 上線 127.0.0.1:51152','Search':'搜尋','Go':'前往','File':'檔案',
 'Main':'主畫面','Display 1':'顯示器 1','Display 2':'顯示器 2','Exit Swarm Manager':'離開 Swarm Manager',
 'Layout':'佈局','Shading':'著色','Rendering':'算圖','Render Image':'算繪影像','Render Animation':'算繪動畫',
 'Agent ':'代理程式 ','Assembly':'組合件','Linear Pattern':'線性複製排列','Circular Pattern':'環狀複製排列',
 'Mirror':'鏡射','Smart|Fasteners':'智慧型|扣件','Insert|Component':'插入|零組件','Move|Component':'移動|零組件',
 'Window':'視窗','4 cores':'4 核心','All Clips       ⌕    ≡':'所有剪輯       ⌕    ≡',
 'Image Editor      View    Image        Render Result                  Slot 1      Combined':'影像編輯器      檢視    影像        算繪結果                  插槽 1      合成',
 'File    Edit    Render    Window    Help':'檔案      編輯      算繪      視窗      輔助說明',
 'Help':'輔助說明','Insert Component':'插入零組件',' components':' 個零組件','Linear|Pattern':'線性|複製排列',
 'Fully Defined       Editing Assembly       MMGS':'完全定義       編輯組合件       MMGS',
 'Exploded View':'爆炸視圖','Exploded|View':'爆炸|視圖','ExplView1':'爆炸視圖1',
 'Voice coil':'音圈','Audio PCB':'音訊電路板','Baffle':'障板','Diaphragm':'振膜',
 'Camera Perspective':'攝影機透視','Scene Collection':'場景集合','     Video':'     影片',
 'Add Destination…':'加入目的位置…','Export File…':'輸出檔案…','Stabilization':'防手震',
 '     Renders':'     算圖','Ear cups':'耳罩','Ear cushion':'耳墊',
}
def table(lang):
 idx={'zh-CN':1,'zh-TW':1,'ja':2,'ko':3}[lang]
 vals={}
 for row in ROWS.splitlines():
  c=row.split(';')
  assert len(c)==4,repr(c)
  k=c[0]
  assert k not in vals,k
  vals[k]=TW.get(k,tw(c[1])) if lang=='zh-TW' else c[idx]
 return vals

def localize(b,lang):
 if lang=='en':return b
 lookup=table(lang)
 # Only labels, never code identifiers, key names, or the animation's timing.
 for k,v in lookup.items():
  b=b.replace("'"+k+"'", "'"+v.replace("'","\\'")+"'")
 # Terminal doubles as a menu key and as a branch condition for the laptop.
 title={'zh-CN':'终端','zh-TW':'終端機','ja':'ターミナル','ko':'터미널'}[lang]
 b=b.replace("c.fillText(title,x,center+.7);","const caption=title==='Terminal'?'"+title+"':title;c.fillText(caption,x,center+.7);").replace('c.measureText(title).width','c.measureText(caption).width')
 # Clamp only the slots of labels that might clip when CJK fallback fonts vary.
 for a,z in [
   ('5*str.length+8','Math.min([29,38,36,42,66][j],7.4*str.length)+8'),
   ('text(X,70,str,7.4,light,600)','text(X,70,str,7.4,light,600,[29,38,36,42,66][j])'),
   ('c.fillText(\''+lookup['Agent ']+'\'+id,16,21)','c.fillText(\''+lookup['Agent ']+'\'+id,16,21,41)'),
   ('text(874,y+2,name,7.3,light)','text(874,y+2,name,7.3,light,500,51)'),
   ('12,ink,650);\n  const cols','12,ink,650,98);\n  const cols'),
   ('12,muted);icon(3,418','12,muted,500,173);icon(3,418'),
   ('6.5,muted);\n  icon(1,782','6.5,muted,500,111);\n  icon(1,782'),
   ('6.5,muted,600);icon(3,877','6.5,muted,600,34);icon(3,877'),
   ('6.4,ink,650);','6.4,ink,650,52);'),
   ('6.6,ink,650);','6.6,ink,650,77);'),
   ('6.6,muted);pill(299','6.6,muted,500,17);pill(299'),
   ('6.5,lo);\n rect(632,329','6.5,lo,500,45);\n rect(632,329'),
   ('5.8,lo);\n line(873','5.8,lo,500,22);\n line(873'),
   ('6.6,lo);\n const rows','6.6,lo,500,74);\n const rows'),
   ('8,light)}\n if(render)','8,light,500,106)}\n if(render)'),
   ("6,hi)}\n","6,hi,500,25)}\n"),
 ]:
  b=b.replace(a,z)
 return b
