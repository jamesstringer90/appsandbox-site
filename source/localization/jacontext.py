# Context for short strings reused around inline API parameters.
def refine(n,p,i,v):
 if p.startswith('license') and i in [74,373,821]:return str(n).strip()
 if p.startswith('upgrade') and i==47:return 'を開いて次を選びます。'
 if p.startswith('download') and i==74:return '→'
 if p.startswith('connect'):
  return {74:'→',373:'で、場所は',573:'として追加し、',1508:'クライアントの MCP 設定で、新しいサーバーを',1509:'を選び、ローカル URL を貼り付けます。末尾は次のとおりです。',1505:'をコマンドパレットから実行します。有効にする項目は',1500:'で開き、起動コマンドの表示元である',1501:'の指示に従って実行します。最新のトークンを読み込み、VS Code が起動します。App Sandbox の再起動後もこの手順を繰り返してください。'}.get(i,v)
 if p.startswith('computer-use'):
  if i in (284,295):return ' '+v
  if i==208:return '操作を引き継ぎたいデスクトップで、'
  if str(n).strip()=='.' and n.previous_sibling and n.previous_sibling.name=='b':
   if n.previous_sibling.get_text(strip=True) in ('Stop agent','Windows 11'):return ' を選びます。'
 if not p.startswith('api'):return v
 if i==629 and n.parent.name=='p':return ''
 if i==730 and n.parent.name=='li':return ''
 if i in (52,562,660,671,685,686,696,728,751,821,981):
  before=n.previous_sibling.get_text().strip() if n.previous_sibling else ''
  return {
   (52,'input_status'):'の',
   (562,'[a-z_]'):'、',
   (660,'/v1'):'です。',
   (660,'202'):'です。',
   (671,'path'):'、',
   (671,'openDisplay: false'):'と',
   (671,'events_read'):'には',
   (671,'202'):'と',
   (671,'(status, body)'):'に',
   (685,'Streamable HTTP'):'を選びます。',
   (685,'netAdapter'):'です。',
   (685,'vm_id'):'です。',
   (685,'display_configure'):'を呼び出します。',
   (686,'mcpEndpoint'):'の値を',
   (686,'id'):'（取得元）',
   (686,'gpuId'):'（取得元）',
   (686,'monitorId'):'（取得元）',
   (686,'scan'):'の範囲は',
   (686,'sshSessionId'):'（取得元）',
   (696,'id'):'を指定するパラメーターは',
   (696,'template_create'):'。パラメーターは',
   (696,'nextOffset'):'を',
   (696,'ssh_open'):'。渡す引数名は',
   (728,'POST /v1/vm-ids/{vm_id}/start'):'では、',
   (751,'result.isError'):'は',
   (751,'1'):'～',
   (751,'vm_id'):'、呼び出し先は',
   (751,'template_id'):'、呼び出し先は',
   (751,'gpuMode'):'に',
   (751,'side'):'に',
   (751,'direction'):'に',
   (751,'mode'):'に',
   (751,'pty: true'):'を指定した',
   (981,'{"type":"gamepad","slot":0}'):'です。これを入れる配列は'
  }.get((i,before),v)
 return v
