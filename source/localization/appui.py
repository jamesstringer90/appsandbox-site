"""Localize the self-contained WebView used by the App Sandbox walkthroughs."""
import html,json,re
from common import tw
WORDS="""Windowed|窗口模式|ウィンドウ|창 모드
Fullscreen|全屏|全画面|전체 화면
Main|主窗口|メイン|기본
Choose another VM title to swap|选择另一台虚拟机的标题进行交换|入れ替える VM のタイトルを選択|바꿀 다른 VM 제목 선택
Show Log|查看日志|ログを表示|로그 보기
Start VMs|启动虚拟机|VM を起動|VM 시작
New Sandbox|新建沙盒|新規サンドボックス|새 샌드박스
Name|名称|名前|이름
OS|系统|OS|OS
Status|状态|状態|상태
RAM|内存|メモリ|메모리
Disk|磁盘|ディスク|디스크
Network|网络|ネットワーク|네트워크
Snapshot|快照|スナップショット|스냅샷
Start|启动|起動|시작
No sandboxes yet|还没有沙盒|サンドボックスがありません|샌드박스가 없습니다
Create your first sandbox|创建第一个沙盒|最初のサンドボックスを作成|첫 샌드박스 만들기
Connect an AI client|连接 AI 客户端|AI クライアントを接続|AI 클라이언트 연결
Client on this computer|本机客户端|この PC のクライアント|이 컴퓨터의 클라이언트
ChatGPT desktop|ChatGPT 桌面版|ChatGPT デスクトップ版|ChatGPT 데스크톱
GitHub Copilot in VS Code|VS Code 中的 GitHub Copilot|VS Code の GitHub Copilot|VS Code의 GitHub Copilot
Other MCP client|其他 MCP 客户端|その他の MCP クライアント|다른 MCP 클라이언트
Streamable HTTP server URL|Streamable HTTP 服务器 URL|Streamable HTTP サーバー URL|Streamable HTTP 서버 URL
Copy URL|复制 URL|URL をコピー|URL 복사
Try a read-only tool call|试用只读工具|読み取り専用ツールを試す|읽기 전용 도구 테스트
Use the App Sandbox vm_list tool to list my VMs and their current states. Make no changes.|请用 App Sandbox 的 vm_list 工具列出我的虚拟机及其当前状态，不要做任何更改。|App Sandbox の vm_list ツールで VM と現在の状態を一覧表示してください。何も変更しないでください。|App Sandbox의 vm_list 도구로 내 VM과 현재 상태를 보여 줘. 아무것도 변경하지 마.
Copy prompt|复制提示词|プロンプトをコピー|프롬프트 복사
Connection file|连接文件|接続情報ファイル|연결 파일
Copy path|复制路径|パスをコピー|경로 복사
Keep the token private. It grants control of your VMs. The server accepts connections only from this computer.|请妥善保管令牌，持有者可以控制虚拟机。服务器只接受本机连接。|トークンは VM を制御できるため非公開にしてください。接続はこのコンピューターからのみ受け付けます。|토큰은 VM 제어 권한을 부여하므로 비공개로 유지하세요. 서버는 이 컴퓨터의 연결만 허용합니다.
Done|完成|完了|완료
App Sandbox Log|App Sandbox 日志|App Sandbox ログ|App Sandbox 로그
Close|关闭|閉じる|닫기
Virtual Machine Platform Required|需要虚拟机平台|仮想マシン プラットフォームが必要です|가상 머신 플랫폼 필요
App Sandbox requires the|App Sandbox 需要启用|App Sandbox で VM を作成・実行するには|App Sandbox에서 VM을 만들고 실행하려면
Virtual Machine Platform|虚拟机平台|仮想マシン プラットフォーム|가상 머신 플랫폼
Windows feature to create and run VMs. This feature is not currently enabled.|才能创建和运行虚拟机。目前尚未启用此 Windows 功能。|が必要です。この Windows 機能は現在無効です。|기능이 필요합니다. 현재 이 Windows 기능이 꺼져 있습니다.
Cancel|取消|キャンセル|취소
Enable|启用|有効にする|사용
Sandbox name|沙盒名称|サンドボックス名|샌드박스 이름
Installation image|安装镜像|インストールイメージ|설치 이미지
Automatic download|自动下载|自動ダウンロード|자동 다운로드
Browse…|浏览…|参照…|찾아보기…
or|或|または|또는
Template|模板|テンプレート|템플릿
(None)|（无）|（なし）|(없음)
Distribution:|发行版|ディストリビューション|배포판
Downloaded on first create (~600 MB), cached on the host|首次创建时下载（约 600 MB），缓存在主机上|初回作成時に約 600 MB をダウンロードしホストに保存|처음 만들 때 약 600 MB를 받아 호스트에 캐시
Hardware|硬件|ハードウェア|하드웨어
CPU cores|CPU 核心数|CPU コア数|CPU 코어
Memory (MB)|内存 (MB)|メモリ (MB)|메모리 (MB)
Disk (GB)|磁盘 (GB)|ディスク (GB)|디스크 (GB)
Location…|位置…|保存先…|위치…
Graphics|图形|グラフィックス|그래픽
None|无|なし|없음
Default GPU|默认 GPU|既定の GPU|기본 GPU
Template builds use Software (WARP).|创建模板时使用软件渲染 (WARP)。|テンプレートの作成にはソフトウェア (WARP) を使います。|템플릿 빌드에는 소프트웨어(WARP)를 사용합니다.
Dedicated GPU memory (MiB)|专用显存 (MiB)|専用 GPU メモリ (MiB)|전용 GPU 메모리 (MiB)
External|外部|外部|외부
Internal|内部|内部|내부
Adapter|适配器|アダプター|어댑터
Guest access|客户机访问|ゲストアクセス|게스트 액세스
Username|用户名|ユーザー名|사용자 이름
Password|密码|パスワード|암호
Confirm password|确认密码|パスワードの確認|암호 확인
Test mode|测试模式|テストモード|테스트 모드
SSH server|SSH 服务器|SSH サーバー|SSH 서버
Deploy SSH key|部署 SSH 密钥|SSH 鍵を配布|SSH 키 배포
Build Template|创建模板|テンプレート作成|템플릿 빌드
Create Sandbox|创建沙盒|サンドボックス作成|샌드박스 만들기
HDD Location|磁盘位置|ディスク保存先|디스크 위치
Choose an existing folder. Disks are stored in a subfolder named after the VM.|选择已有文件夹。磁盘将保存在以虚拟机命名的子文件夹中。|既存のフォルダーを選びます。VM 名のサブフォルダーにディスクを保存します。|기존 폴더를 선택하세요. 디스크는 VM 이름의 하위 폴더에 저장됩니다.
Folder:|文件夹|フォルダー|폴더
Browse...|浏览…|参照…|찾아보기…
Save|保存|保存|저장
Edit|编辑|編集|편집
RAM Size:|内存大小|メモリ容量|메모리 크기
CPU Cores:|CPU 核心数|CPU コア数|CPU 코어
Disk Size:|磁盘大小|ディスク容量|디스크 크기
Dedicated GPU memory:|专用显存|専用 GPU メモリ|전용 GPU 메모리
Network:|网络|ネットワーク|네트워크
Snapshots|快照|スナップショット|스냅샷
New Snapshot|新建快照|新規スナップショット|새 스냅샷
Rename|重命名|名前の変更|이름 바꾸기
Delete|删除|削除|삭제
Confirm|确认|確認|확인
Don't show this again|不再显示|次回から表示しない|다시 표시하지 않기
Name:|名称|名前|이름
Adapter or switch|适配器或交换机|アダプターまたはスイッチ|어댑터 또는 스위치
Launch Swarm Manager|启动 Swarm Manager|Swarm Manager を起動|Swarm Manager 시작
Operating system|操作系统|OS|운영 체제
Path to ISO|ISO 路径|ISO のパス|ISO 경로
Main pane size|主窗格大小|メイン画面のサイズ|기본 창 크기
Disk location|磁盘位置|ディスクの保存先|디스크 위치
Exposes the VM's sshd on a host-loopback port, tunnelled over vsock|通过 vsock 隧道将虚拟机的 sshd 映射到主机的回环端口|VM の sshd を vsock 経由でホストのループバックポートに公開|vsock 터널로 VM의 sshd를 호스트 루프백 포트에 연결
Deploy the AppSandbox SSH public key so you can connect with key auth (requires SSH Server)|部署 AppSandbox SSH 公钥以使用密钥认证（需要 SSH 服务器）|鍵認証で接続するための AppSandbox SSH 公開鍵を配布（SSH サーバーが必要）|키 인증용 AppSandbox SSH 공개 키 배포(SSH 서버 필요)
Snapshots and branches|快照和分支|スナップショットとブランチ|스냅샷 및 브랜치
Requires the desktop app|需要桌面应用|デスクトップアプリが必要です|데스크톱 앱 필요
Disable Secure Boot and enable test-signing (required to load the test-signed guest drivers)|禁用安全启动，启用测试签名（加载测试签名客户机驱动程序所需）|セキュアブートを無効にし、テスト署名を有効化（テスト署名付きゲストドライバーの読み込みに必要）|보안 부팅을 끄고 테스트 서명 사용(테스트 서명된 게스트 드라이버 로드에 필요)
Hold to show passwords|按住显示密码|押している間パスワードを表示|길게 눌러 암호 표시
Enter fullscreen|进入全屏|全画面表示|전체 화면으로 보기
Exit fullscreen|退出全屏|全画面表示を終了|전체 화면 종료
Swarm Manager layout|Swarm Manager 布局|Swarm Manager の配置|Swarm Manager 레이아웃
MCP connection details|MCP 连接详情|MCP 接続情報|MCP 연결 정보
No activity this session.|本次会话暂无活动。|このセッションの履歴はありません。|이 세션에 활동이 없습니다.
Starting|正在启动|起動中|시작 중
Staging files…|正在准备文件…|ファイルを準備中…|파일 준비 중…
Building Template|正在创建模板|テンプレート作成中|템플릿 빌드 중
Building Disk|正在创建磁盘|ディスク作成中|디스크 생성 중
Shutting Down|正在关机|終了処理中|종료 중
Initializing display|正在初始化显示|画面の初期化中|화면 초기화 중
Connecting display|正在连接显示|画面に接続中|화면 연결 중
Running|运行中|実行中|실행 중
Stopped|已停止|停止中|중지됨
Virtual CPU cores|虚拟 CPU 核心数|仮想 CPU コア数|가상 CPU 코어
Virtual disk size|虚拟磁盘大小|仮想ディスク容量|가상 디스크 크기
Network mode|网络模式|ネットワークモード|네트워크 모드
Agent connected|代理已连接|エージェント接続済み|에이전트 연결됨
Agent disconnected|代理已断开|エージェント切断済み|에이전트 연결 끊김
Agent offline|代理离线|エージェントはオフライン|에이전트 오프라인
Unknown version|版本未知|バージョン不明|알 수 없는 버전
Connect|连接|接続|연결
Open the VM display|打开虚拟机画面|VM の画面を開く|VM 화면 열기
Start the VM|启动虚拟机|VM を起動|VM 시작
Open|打开|開く|열기
Show all viewers|显示所有查看器|すべてのビューアーを表示|모든 뷰어 표시
Enlarge viewer|放大查看器|ビューアーを拡大|뷰어 확대
Installing OpenSSH in the guest…|正在客户机中安装 OpenSSH…|ゲストに OpenSSH をインストール中…|게스트에 OpenSSH 설치 중…
SSH install failed|SSH 安装失败|SSH インストール失敗|SSH 설치 실패
SSH unavailable|SSH 不可用|SSH 利用不可|SSH 사용 불가
Shutdown|关机|シャットダウン|종료
Shut down gracefully|正常关机|通常のシャットダウン|정상 종료
Cancel Template Build|取消创建模板|テンプレート作成を中止|템플릿 빌드 취소
Force Stop|强制停止|強制停止|강제 중지
Force stop immediately|立即强制停止|今すぐ強制停止|즉시 강제 중지
Window Options|窗口选项|ウィンドウ設定|창 옵션
Edit settings when stopped|停止后编辑设置|停止中に設定を編集|중지된 상태에서 설정 편집
Delete sandbox and disks|删除沙盒及磁盘|サンドボックスとディスクを削除|샌드박스와 디스크 삭제
Choose VMs to start|选择要启动的虚拟机|起動する VM を選択|시작할 VM 선택
No stopped VMs|没有已停止的虚拟机|停止中の VM はありません|중지된 VM 없음
No snapshots|无快照|なし|없음
No running VMs|没有运行中的虚拟机|実行中の VM はありません|실행 중인 VM 없음
Exit Swarm Manager|退出 Swarm Manager|Swarm Manager を終了|Swarm Manager 나가기
Auto|自动|自動|자동
Grid|网格|グリッド|그리드
Columns|分栏|列|열
Stacked rows|上下排列|行|행
Main left|主窗口在左|左をメインに|왼쪽 기본
Main right|主窗口在右|右をメインに|오른쪽 기본
Main top|主窗口在上|上をメインに|위쪽 기본
Main bottom|主窗口在下|下をメインに|아래쪽 기본
Drop on a viewer to swap|拖放到查看器上进行交换|ビューアーにドロップして交換|뷰어 위에 놓아 교체
Software (WARP)|软件渲染 (WARP)|ソフトウェア (WARP)|소프트웨어(WARP)
Software|软件渲染|ソフトウェア|소프트웨어
Checking...|正在检查…|確認中…|확인 중…
Unavailable|不可用|利用不可|사용 불가
(Auto)|（自动）|（自動）|(자동)
Delete template|删除模板|テンプレートを削除|템플릿 삭제
Confirm Delete|确认删除|削除の確認|삭제 확인
Error|错误|エラー|오류
MCP online|MCP 在线|MCP オンライン|MCP 온라인
MCP offline|MCP 离线|MCP オフライン|MCP 오프라인
The local MCP server is unavailable|本机 MCP 服务器不可用|ローカル MCP サーバーを利用できません|로컬 MCP 서버를 사용할 수 없습니다
Copied to clipboard|已复制到剪贴板|クリップボードにコピーしました|클립보드에 복사됨
Press ⌘C to copy|按 ⌘C 复制|⌘C でコピー|⌘C로 복사
Press Ctrl+C to copy|按 Ctrl+C 复制|Ctrl+C でコピー|Ctrl+C로 복사"""
GUIDE="""In ChatGPT desktop, go to Settings → MCP servers → Add server. Choose Streamable HTTP, name the server appsandbox and paste the URL above.|在 ChatGPT 桌面版中打开设置 → MCP 服务器 → 添加服务器。选择 Streamable HTTP，命名为 appsandbox，粘贴上方的 URL。|ChatGPT デスクトップ版で「設定」→「MCP サーバー」→「サーバーの追加」を開きます。Streamable HTTP を選び、名前を appsandbox にして上の URL を貼り付けます。|ChatGPT 데스크톱에서 설정 → MCP 서버 → 서버 추가로 이동하세요. Streamable HTTP를 선택하고 이름을 appsandbox로 지정한 뒤 위 URL을 붙여 넣으세요.
Add an HTTP header named Authorization. Enter Bearer followed by a space and the token value from the connection file below. If your app lacks custom headers, use the Codex CLI guide instead.|添加 Authorization 请求头。输入 Bearer、一个空格和下方连接文件中的令牌值。如果应用不支持自定义请求头，请参阅 Codex CLI 指南。|Authorization ヘッダーに Bearer、半角スペース、下の接続ファイル内のトークンを順に入力します。カスタムヘッダーが使えない場合は Codex CLI の手順に従います。|Authorization 헤더에 Bearer, 공백 한 칸, 아래 연결 파일의 토큰을 순서대로 입력하세요. 사용자 지정 헤더를 지원하지 않으면 Codex CLI 가이드를 따르세요.
Save and select Restart. Type /mcp in the composer to check the connection. ChatGPT web cannot connect directly to this local address.|保存后选择重启。输入 /mcp 检查连接。ChatGPT 网页版无法直接连接此本地地址。|保存して再起動し、入力欄で /mcp を実行して接続を確認します。ウェブ版 ChatGPT からこのローカルアドレスへは直接接続できません。|저장한 후 다시 시작하고 입력창에 /mcp를 입력해 연결을 확인하세요. ChatGPT 웹에서는 이 로컬 주소에 직접 연결할 수 없습니다.
, register the server once for your Codex user account.| 中为你的 Codex 帐户注册服务器，只需执行一次。| で Codex アカウントごとに一度だけサーバーを登録します。|에서 Codex 사용자 계정에 서버를 한 번 등록하세요.
, open your project folder and run this once. Keep the single quotes so Claude Code reads the token when it starts.| 中打开项目文件夹并执行一次。保留单引号，让 Claude Code 在启动时读取令牌。| でプロジェクトフォルダーを開き、一度だけ実行します。起動時に Claude Code がトークンを読み取れるよう、シングルクォートは残します。|에서 프로젝트 폴더를 열고 한 번 실행하세요. Claude Code가 시작할 때 토큰을 읽도록 작은따옴표를 유지하세요.
Open ~/.copilot/mcp-config.json in VS Code, or create it in your home folder. If you set COPILOT_HOME, use that folder instead. Merge the appsandbox entry into any existing mcpServers section.|在 VS Code 中打开或创建 ~/.copilot/mcp-config.json。如已设置 COPILOT_HOME，请使用该文件夹。在已有的 mcpServers 中添加 appsandbox。|VS Code で ~/.copilot/mcp-config.json を開くか作成します。COPILOT_HOME を設定した場合はそのフォルダーを使います。既存の mcpServers に appsandbox を追加します。|VS Code에서 ~/.copilot/mcp-config.json을 열거나 만드세요. COPILOT_HOME을 설정했다면 해당 폴더를 사용하세요. 기존 mcpServers에 appsandbox를 추가하세요.
Add an MCP server called appsandbox. Choose Streamable HTTP and paste the server URL above.|添加名为 appsandbox 的 MCP 服务器，选择 Streamable HTTP 并粘贴上方的服务器 URL。|appsandbox という名前で MCP サーバーを追加し、Streamable HTTP を選んで上のサーバー URL を貼り付けます。|appsandbox라는 MCP 서버를 추가하고 Streamable HTTP를 선택한 뒤 위 서버 URL을 붙여 넣으세요.
Open the connection file below. Set the Authorization header to Bearer followed by a space and the token value without quotes.|打开下方的连接文件。在 Authorization 请求头中输入 Bearer、一个空格和令牌值，不加引号。|下の接続ファイルを開き、Authorization ヘッダーに Bearer、半角スペース、トークン値の順で引用符を付けずに入力します。|아래 연결 파일을 열고 Authorization 헤더에 Bearer, 공백 한 칸, 토큰 값을 따옴표 없이 입력하세요.
Save the server and enable its tools in a new chat. Cloud connectors, including ChatGPT web and Claude remote connectors, cannot reach this local address directly.|保存后在新对话中启用工具。ChatGPT 网页版、Claude 远程连接器等云端连接器无法直接访问该本地地址。|サーバーを保存し、新しいチャットでツールを有効にします。ウェブ版 ChatGPT や Claude のリモートコネクターなどからこのローカルアドレスへは直接接続できません。|서버를 저장하고 새 채팅에서 도구를 켜세요. ChatGPT 웹 및 Claude 원격 커넥터 등 클라우드 커넥터는 이 로컬 주소에 직접 연결할 수 없습니다.
Open a local Copilot session. Run Chat: Open Customizations and enable appsandbox under MCP Servers.|在本地 Copilot 会话中运行 Chat: Open Customizations，在 MCP Servers 中启用 appsandbox。|ローカルの Copilot セッションで Chat: Open Customizations を実行し、MCP Servers で appsandbox を有効にします。|로컬 Copilot 세션에서 Chat: Open Customizations를 실행하고 MCP Servers에서 appsandbox를 켜세요.
Type /mcp in the client and check that appsandbox is connected.|在客户端中输入 /mcp，确认 appsandbox 已连接。|クライアントで /mcp を実行し、appsandbox が接続済みか確認します。|클라이언트에서 /mcp를 입력해 appsandbox 연결을 확인하세요.
App Sandbox generates a new token each time it starts.|App Sandbox 每次启动时都会生成新令牌。|App Sandbox は起動のたびに新しいトークンを生成します。|App Sandbox는 시작할 때마다 새 토큰을 만듭니다.
Rerun the launch command to refresh it.|重新运行启动命令即可刷新。|起動コマンドを再実行して更新してください。|시작 명령을 다시 실행해 갱신하세요.
Update the header after each restart.|每次重启后请更新请求头。|再起動のたびにヘッダーを更新してください。|다시 시작할 때마다 헤더를 갱신하세요.
If the port changes, update the server URL too.|如果端口改变，还需更新服务器 URL。|ポートが変わったらサーバー URL も更新してください。|포트가 바뀌면 서버 URL도 갱신하세요.
Default and minimum:|默认值及最小值|既定値・最小値|기본 및 최솟값
Default:|默认值|既定値|기본값
Host:|主机|ホスト|호스트
Free:|可用|空き|여유
HDD Location:|磁盘位置|保存先|디스크 위치
Base|基础盘|基本ディスク|기본 디스크
Booting|正在启动|起動中|부팅 중
guest|客户机|ゲスト|게스트
Installing macOS 27|正在安装 macOS 27|macOS 27 をインストール中|macOS 27 설치 중
Installing Windows 11|正在安装 Windows 11|Windows 11 をインストール中|Windows 11 설치 중
Installing Ubuntu 26.04 LTS|正在安装 Ubuntu 26.04 LTS|Ubuntu 26.04 LTS をインストール中|Ubuntu 26.04 LTS 설치 중
Display|显示器|ディスプレイ|디스플레이
No activity this session.|本次会话尚无活动。|このセッションの履歴はありません。|이 세션에 활동이 없습니다."""
def localize(b,lang):
 if lang=='en':return b
 def tr(c,j,k):
  return tw(c) if lang=='zh-TW' else {'zh-CN':c,'ja':j,'ko':k}[lang]
 data=json.loads(b.split('=',1)[1].strip().rstrip(';'))
 table={}
 for line in (WORDS+'\n'+GUIDE+'\n'+EXTRA).splitlines():
  key,*opts=line.split('|')
  table[key]=tr(*opts)
 def change(v):
  token=html.unescape(v.strip())
  return v.replace(v.strip(),html.escape(table[token],quote=False)) if token in table else v
 def block(s):
  if s.startswith('<script>'):
   for key,val in table.items():
    if key in ('or','guest','Display'):continue
    for q in ["'",'"']:
     if q in key:continue
     for a,c in [('',''),('',' '),(' ','')]:
      s=s.replace(q+a+key+c+q,q+a+val+c+q)
   for key,vals in {
     'In ':('在 ','',''),
     'Run this in ':('在 ','',''),
     'Quit VS Code completely. In ':('完全退出 VS Code。在 ','VS Code を終了し、','VS Code를 완전히 종료하고 '),
     ', open your project folder and run this':(' 中打开项目文件夹，',' でプロジェクトフォルダーを開き、','에서 프로젝트 폴더를 열고 '),
     ' to load the current token and launch the client.':(' 中运行此命令以加载当前令牌并启动客户端。',' で次を実行し、最新のトークンでクライアントを起動します。','에서 이 명령을 실행해 현재 토큰으로 클라이언트를 시작하세요.'),
     ' cores | VMs using: ':(' 核 | 虚拟机已用 ',' コア｜VM 使用中 ',' 코어 | VM 사용 중 '),
     ' MB | VMs using: ':(' MB | 虚拟机已用 ',' MB｜VM 使用中 ',' MB | VM 사용 중 '),
     ' GB | Minimum: ':(' GB | 最小值 ',' GB｜最小 ',' GB | 최솟값 '),
     ' | VMs allocated: ':(' | 虚拟机已分配 ','｜VM 割り当て ',' | VM 할당 '),
     ' core':(' 核',' コア',' 코어'),
     ' cores':(' 核',' コア',' 코어'),
     ' MB of memory':(' MB 内存',' MB メモリ',' MB 메모리'),
     'Display ':('显示器 ','ディスプレイ ','디스플레이 '),
     ' (key deployed)':('（已部署密钥）','（鍵配布済み）',' (키 배포됨)'),
     ' — Drag to swap, or click two titles':(' — 拖动交换或依次点击两个标题',' — ドラッグするか、タイトルを 2 つクリックして交換',' — 드래그하거나 제목 두 개를 클릭해 교체'),
     'Open SSH terminal on localhost:':('打开 SSH 终端 localhost:','SSH ターミナルを開く localhost:','SSH 터미널 열기 localhost:'),
     'Connection details for ':('连接详情 ','接続情報 ','연결 정보 '),
     'Swap ':('交换 ','入れ替え ','교체 '),
     ' with another viewer':(' 与其他查看器',' と別のビューアー',' 및 다른 뷰어'),
    }.items():s=s.replace("'"+key+"'","'"+tr(*vals)+"'")
   s=s.replace("button.textContent = 'Copy ' + label;", "button.textContent = label==='config' ? '"+tr('复制配置','設定をコピー','구성 복사')+"' : '"+tr('复制命令','コマンドをコピー','명령 복사')+"';")
   s=s.replace("field.setAttribute('aria-label', label);","field.setAttribute('aria-label', label==='config' ? '"+tr('配置','設定','구성')+"' : '"+tr('命令','コマンド','명령')+"');")
   s=s.replace('>(None)</span>','>'+table['(None)']+'</span>').replace('aria-label="Disk progress"','aria-label="'+tr('磁盘进度','ディスクの進捗','디스크 진행률')+'"')
   s=s.replace("count ? '"+table['Start']+" ' + count + (count === 1 ? ' VM' : ' VMs')", "count ? "+tr("'启动 ' + count + ' 台虚拟机'", "count + ' 台の VM を起動'", "'VM ' + count + '개 시작'"))
   s=s.replace("return '(' + n + ' template' + (n === 1 ? '' : 's') + ' available)';", "return n+'"+tr(' 个可用模板',' 件のテンプレート','개 템플릿')+"';")
   s=s.replace(tr(' 中打开项目文件夹，',' でプロジェクトフォルダーを開き、','에서 프로젝트 폴더를 열고 '),tr(' 的项目文件夹',' のプロジェクトフォルダー','의 프로젝트 폴더'))
   return s
  s=re.sub(r'>([^<>]+)<',lambda m:'>'+change(m[1])+'<',s)
  return re.sub(r'((?:aria-label|title|placeholder)=")([^"]+)"',lambda m:m[1]+change(m[2])+'"',s)
 h=data['library'].replace('<html lang="en">','<html lang="'+lang+'">')
 h=''.join(block(s) for s in re.split(r'(<script>.*?</script>)',h,flags=re.S))
 h=h.replace('No activity this session.',table['No activity this session.'])
 data['library']=h
 return 'window.previewUI = '+json.dumps(data,ensure_ascii=False)+';\n'
EXTRA="""Dedicated GPU memory must be at least|专用显存下限|専用 GPU メモリの下限|전용 GPU 메모리 최솟값
Choose a whole number of MiB within the supported limit.|请在允许范围内输入整数，单位为 MiB。|対応範囲内で MiB 単位の整数を指定してください。|허용 범위에서 MiB 단위 정수를 입력하세요.
Disk folder cannot contain control characters.|磁盘目录不能包含控制字符。|保存先に制御文字は使えません。|디스크 폴더에 제어 문자를 쓸 수 없습니다.
Disk folder must be an absolute path.|磁盘目录必须是绝对路径。|保存先は絶対パスで指定してください。|디스크 폴더는 절대 경로로 지정하세요.
Disk folder contains invalid characters.|磁盘目录包含无效字符。|保存先に無効な文字があります。|디스크 폴더에 잘못된 문자가 있습니다.
Templates require a Windows or macOS guest.|模板需要 Windows 或 macOS 客户机。|テンプレートには Windows または macOS ゲストが必要です。|템플릿에는 Windows 또는 macOS 게스트가 필요합니다.
Select an OS image to build a new template.|选择系统镜像以创建新模板。|新規テンプレート用の OS イメージを選択してください。|새 템플릿에 사용할 OS 이미지를 선택하세요.
Passwords do not match.|密码不一致。|パスワードが一致しません。|암호가 일치하지 않습니다.
Disk size must be a whole number of at least|磁盘容量须为整数，最小值|ディスク容量は整数で指定します。最小値|디스크 크기는 정수여야 합니다. 최솟값
RAM must be an even number of at least 4096 MB.|内存须为不小于 4096 MB 的偶数。|メモリは 4096 MB 以上の偶数で指定してください。|메모리는 4096 MB 이상의 짝수여야 합니다.
CPU cores must be a whole number of at least 1.|CPU 核心数须为正整数。|CPU コア数は 1 以上の整数で指定してください。|CPU 코어 수는 1 이상의 정수여야 합니다.
Disk folder is unavailable.|磁盘目录不可用。|保存先が利用できません。|디스크 폴더를 사용할 수 없습니다.
Checking disk folder...|正在检查磁盘目录…|保存先を確認中…|디스크 폴더 확인 중…
Select an OS image or an available template.|请选择系统镜像或可用模板。|OS イメージまたはテンプレートを選択してください。|OS 이미지나 사용 가능한 템플릿을 선택하세요.
VM name is required.|请输入虚拟机名称。|VM 名を入力してください。|VM 이름을 입력하세요.
VM name cannot exceed 63 characters (macOS LocalHostName limit).|虚拟机名称不能超过 63 个字符（macOS LocalHostName 限制）。|VM 名は 63 文字までです（macOS LocalHostName の制限）。|VM 이름은 최대 63자입니다(macOS LocalHostName 제한).
VM name cannot exceed 63 characters (Ubuntu hostname limit).|虚拟机名称不能超过 63 个字符（Ubuntu 主机名限制）。|VM 名は 63 文字までです（Ubuntu ホスト名の制限）。|VM 이름은 최대 63자입니다(Ubuntu 호스트 이름 제한).
Ubuntu hostname must be lowercase.|Ubuntu 主机名须为小写。|Ubuntu のホスト名は小文字で指定します。|Ubuntu 호스트 이름은 소문자로 입력하세요.
VM name cannot exceed 15 characters (NetBIOS limit).|虚拟机名称不能超过 15 个字符（NetBIOS 限制）。|VM 名は 15 文字までです（NetBIOS の制限）。|VM 이름은 최대 15자입니다(NetBIOS 제한).
VM name can only contain letters, digits, and hyphens.|虚拟机名称只能包含英文字母、数字和连字符。|VM 名には英数字とハイフンのみ使えます。|VM 이름에는 영문자, 숫자, 하이픈만 쓸 수 있습니다.
VM name cannot be only digits.|虚拟机名称不能全为数字。|数字だけの VM 名は使えません。|VM 이름은 숫자로만 구성할 수 없습니다.
VM name cannot start or end with a hyphen.|虚拟机名称不能以连字符开头或结尾。|VM 名の最初と最後にはハイフンを使えません。|VM 이름은 하이픈으로 시작하거나 끝날 수 없습니다.
A VM with this name already exists.|同名虚拟机已存在。|同名の VM があります。|같은 이름의 VM이 있습니다.
A template with this name already exists.|同名模板已存在。|同名のテンプレートがあります。|같은 이름의 템플릿이 있습니다.
Username is required.|请输入用户名。|ユーザー名を指定してください。|사용자 이름을 입력하세요.
Username must be a string.|用户名须为字符串。|ユーザー名は文字列で指定します。|사용자 이름은 문자열이어야 합니다.
Username cannot contain NUL characters.|用户名不能包含 NUL 字符。|ユーザー名に NUL 文字は使えません。|사용자 이름에 NUL 문자를 쓸 수 없습니다.
Username contains invalid Unicode.|用户名含有无效的 Unicode 字符。|ユーザー名に無効な Unicode 文字があります。|사용자 이름에 잘못된 유니코드가 있습니다.
Username cannot exceed 32 characters (Ubuntu limit).|Ubuntu 用户名不能超过 32 个字符。|Ubuntu のユーザー名は 32 文字までです。|Ubuntu 사용자 이름은 최대 32자입니다.
Ubuntu username: lowercase letters, digits, _ and - only; start with a letter or _.|Ubuntu 用户名仅可用小写英文字母、数字、_ 和 -，且须以字母或 _ 开头。|Ubuntu ユーザー名は英小文字、数字、_、- のみで、先頭は英小文字か _ です。|Ubuntu 사용자 이름에는 영문 소문자, 숫자, _, - 만 쓸 수 있으며 영문 소문자 또는 _ 로 시작해야 합니다.
Username is a reserved name.|这是保留用户名。|予約済みのユーザー名です。|예약된 사용자 이름입니다.
Username is too long (max 63 UTF-8 bytes in AppSandbox).|用户名过长（最多 63 个 UTF-8 字节）。|ユーザー名は UTF-8 で 63 バイトまでです。|사용자 이름은 UTF-8로 최대 63바이트입니다.
Username cannot contain spaces (macOS short account name).|macOS 短用户名不能包含空格。|macOS の短いアカウント名に空白は使えません。|macOS 단축 계정 이름에는 공백을 넣을 수 없습니다.
Username contains invalid characters.|用户名包含无效字符。|ユーザー名に無効な文字があります。|사용자 이름에 잘못된 문자가 있습니다.
Username cannot be . or .. (macOS short account name).|macOS 短用户名不能为 . 或 ..。|macOS の短いアカウント名に . や .. は使えません。|macOS 단축 계정 이름은 . 또는 .. 일 수 없습니다.
Username cannot exceed 20 characters.|用户名不能超过 20 个字符。|ユーザー名は 20 文字までです。|사용자 이름은 최대 20자입니다.
Username cannot be only dots or spaces.|用户名不能只有句点或空格。|ピリオドや空白だけのユーザー名は使えません。|사용자 이름은 마침표나 공백만으로 구성할 수 없습니다.
Username cannot end with a period.|用户名不能以句点结尾。|ユーザー名の最後にピリオドは使えません。|사용자 이름은 마침표로 끝날 수 없습니다.
Username cannot match the VM name (Windows computer name).|用户名不能与虚拟机名称相同。|ユーザー名は VM 名と別の名前にしてください。|사용자 이름은 VM 이름과 달라야 합니다.
Password is required.|请输入密码。|パスワードを入力してください。|암호를 입력하세요.
Password cannot contain NUL characters.|密码不能含有 NUL 字符。|パスワードに NUL 文字は使えません。|암호에 NUL 문자를 쓸 수 없습니다.
Password contains invalid Unicode.|密码含有无效的 Unicode 字符。|パスワードに無効な Unicode 文字があります。|암호에 잘못된 유니코드가 있습니다.
Password must be at least 6 characters (Ubuntu minimum).|Ubuntu 密码至少需要 6 个字符。|Ubuntu のパスワードは 6 文字以上です。|Ubuntu 암호는 최소 6자입니다.
Password is too long (max 255 bytes).|密码不能超过 255 字节。|パスワードは 255 バイトまでです。|암호는 최대 255바이트입니다.
Password must be at least 4 characters (macOS minimum).|macOS 密码至少需要 4 个字符。|macOS のパスワードは 4 文字以上です。|macOS 암호는 최소 4자입니다.
Password is too long (max 127 UTF-8 bytes in AppSandbox).|密码不能超过 127 个 UTF-8 字节。|パスワードは UTF-8 で 127 バイトまでです。|암호는 UTF-8로 최대 127바이트입니다.
Password is too long (max 127 characters for Windows).|Windows 密码不能超过 127 个字符。|Windows のパスワードは 127 文字までです。|Windows 암호는 최대 127자입니다.
RAM must be a whole number of at least|内存须为整数，最小值|メモリは整数で指定します。最小値|메모리는 정수여야 합니다. 최솟값
Disk growth requires a VM without snapshots or branches.|虚拟机存在快照或分支时，无法扩容。|スナップショットやブランチのある VM のディスクは拡張できません。|스냅샷이나 브랜치가 있으면 디스크를 확장할 수 없습니다.
Only fully installed, stopped VMs can be edited.|只能编辑已安装完成且已停止的虚拟机。|インストール済みで停止中の VM のみ編集できます。|설치를 마치고 중지된 VM만 편집할 수 있습니다.
These settings changed in another interface. Reopen this editor to review the latest values.|设置已在其他界面更改，请重新打开此编辑器查看最新值。|他の画面で設定が変わりました。開き直して最新の値を確認してください。|다른 화면에서 설정이 바뀌었습니다. 편집기를 다시 열어 최신 값을 확인하세요.
The VM is no longer available.|此虚拟机已不可用。|この VM は利用できなくなりました。|이 VM은 더 이상 사용할 수 없습니다.
Increase Disk Size?|要扩容吗？|ディスクを拡張しますか？|디스크 크기를 늘릴까요?
Increase Disk Size|扩容|ディスクを拡張|디스크 확장
Cancel Disk Size Increase|取消扩容|拡張を取り消す|디스크 확장 취소
Increasing disk size…|正在扩容…|ディスクを拡張中…|디스크 확장 중…
Stop & Delete|停止并删除|停止して削除|중지 후 삭제
Current:|当前|現在|현재
Stop the VM to select a different disk or manage snapshots.|请先停止虚拟机，再切换磁盘或管理快照。|ディスクの切り替えやスナップショットの管理の前に VM を停止します。|다른 디스크를 선택하거나 스냅샷을 관리하려면 VM을 중지하세요.
No snapshots. This VM uses its original disk.|没有快照，虚拟机使用原始磁盘。|スナップショットがないため、元のディスクを使います。|스냅샷이 없어 원본 디스크를 사용합니다.
The next start resumes the current disk. A frozen disk will start in a new branch.|下次从当前磁盘启动。冻结的磁盘将创建新分支。|次回は現在のディスクから再開します。凍結済みのディスクは新しいブランチで起動します。|다음 시작 시 현재 디스크에서 재개합니다. 동결된 디스크는 새 브랜치에서 시작합니다.
The next start resumes this branch.|下次将从此分支启动。|次回はこのブランチから再開します。|다음 시작 시 이 브랜치에서 재개합니다.
The next start creates a new branch from this disk.|下次启动时将从此磁盘新建分支。|次回の起動時にこのディスクから新しいブランチを作成します。|다음 시작 시 이 디스크에서 새 브랜치를 만듭니다.
New branch on start|启动时新建分支|起動時に新規ブランチを作成|시작할 때 새 브랜치 만들기
Original disk|原始磁盘|元のディスク|원본 디스크
Snapshots changed. Select the disk again.|快照已更改，请重新选择磁盘。|スナップショットが変わりました。ディスクを選び直してください。|스냅샷이 바뀌었습니다. 디스크를 다시 선택하세요.
Create|创建|作成|만들기
Snapshot name:|快照名称|スナップショット名|스냅샷 이름
Enter a new name:|输入新名称|新しい名前を入力|새 이름 입력
Delete Branch|删除分支|ブランチを削除|브랜치 삭제
Delete Snapshot|删除快照|スナップショットを削除|스냅샷 삭제
New Branch|新建分支|新規ブランチ|새 브랜치
Boot|启动|起動|부팅
Branch name:|分支名|ブランチ名|브랜치 이름
Snapshots Changed|快照已更改|スナップショットの変更|스냅샷 변경됨
Select the disk again before starting the VM.|请重新选择磁盘后再启动虚拟机。|ディスクを選び直してから VM を起動してください。|VM을 시작하기 전에 디스크를 다시 선택하세요."""
