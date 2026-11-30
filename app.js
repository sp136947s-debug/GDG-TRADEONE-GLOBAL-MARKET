(() => {
'use strict';
const $ = id => document.getElementById(id);
const API = 'https://api.binance.com/api/v3';
const YAHOO_PROXY = 'https://proxy.cors.dev/';
const SYMBOLS = [
  {symbol:'BTCUSDT',name:'Bitcoin',icon:'₿',color:'#f7931a',provider:'binance',group:'CRYPTO'},
  {symbol:'ETHUSDT',name:'Ethereum',icon:'◆',color:'#627eea',provider:'binance',group:'CRYPTO'},
  {symbol:'SOLUSDT',name:'Solana',icon:'◎',color:'#9b87f5',provider:'binance',group:'CRYPTO'},
  {symbol:'BNBUSDT',name:'BNB',icon:'◆',color:'#f0b90b',provider:'binance',group:'CRYPTO'},
  {symbol:'XRPUSDT',name:'XRP',icon:'✕',color:'#8b9aaa',provider:'binance',group:'CRYPTO'},
  {symbol:'DOGEUSDT',name:'Dogecoin',icon:'Ð',color:'#c2a633',provider:'binance',group:'CRYPTO'},
  {symbol:'ADAUSDT',name:'Cardano',icon:'₳',color:'#3468d4',provider:'binance',group:'CRYPTO'},
  {symbol:'LINKUSDT',name:'Chainlink',icon:'⬡',color:'#2a5ada',provider:'binance',group:'CRYPTO'},
  {symbol:'AAPL',name:'Apple',icon:'A',color:'#a5a5a5',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'MSFT',name:'Microsoft',icon:'M',color:'#00a4ef',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'NVDA',name:'NVIDIA',icon:'N',color:'#76b900',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'AMZN',name:'Amazon',icon:'a',color:'#ff9900',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'GOOGL',name:'Alphabet',icon:'G',color:'#4285f4',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'META',name:'Meta Platforms',icon:'∞',color:'#0866ff',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'TSLA',name:'Tesla',icon:'T',color:'#e82127',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'BRK-B',name:'Berkshire Hathaway',icon:'B',color:'#777777',provider:'yahoo',group:'US STOCKS',exchange:'NYSE'},
  {symbol:'JPM',name:'JPMorgan Chase',icon:'J',color:'#1f4e79',provider:'yahoo',group:'US STOCKS',exchange:'NYSE'},
  {symbol:'AVGO',name:'Broadcom',icon:'B',color:'#cc7a00',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'AMD',name:'Advanced Micro Devices',icon:'A',color:'#ed1c24',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'ORCL',name:'Oracle',icon:'O',color:'#c74634',provider:'yahoo',group:'US STOCKS',exchange:'NYSE'},
  {symbol:'NFLX',name:'Netflix',icon:'N',color:'#e50914',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'COST',name:'Costco',icon:'C',color:'#005daa',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'V',name:'Visa',icon:'V',color:'#1a1f71',provider:'yahoo',group:'US STOCKS',exchange:'NYSE'},
  {symbol:'WMT',name:'Walmart',icon:'W',color:'#0071ce',provider:'yahoo',group:'US STOCKS',exchange:'NASDAQ'},
  {symbol:'ASML.AS',name:'ASML',icon:'A',color:'#4b79a1',provider:'yahoo',group:'EUROPE',exchange:'Euronext Amsterdam'},
  {symbol:'SAP.DE',name:'SAP',icon:'S',color:'#0874bd',provider:'yahoo',group:'EUROPE',exchange:'Xetra'},
  {symbol:'SHEL.L',name:'Shell',icon:'S',color:'#f4c542',provider:'yahoo',group:'EUROPE',exchange:'London Stock Exchange'},
  {symbol:'MC.PA',name:'LVMH',icon:'L',color:'#8a6d3b',provider:'yahoo',group:'EUROPE',exchange:'Euronext Paris'},
  {symbol:'SIE.DE',name:'Siemens',icon:'S',color:'#009999',provider:'yahoo',group:'EUROPE',exchange:'Xetra'},
  {symbol:'NOVO-B.CO',name:'Novo Nordisk',icon:'N',color:'#005b9a',provider:'yahoo',group:'EUROPE',exchange:'Nasdaq Copenhagen'},
  {symbol:'7203.T',name:'Toyota Motor',icon:'T',color:'#eb0a1e',provider:'yahoo',group:'ASIA',exchange:'Tokyo'},
  {symbol:'9988.HK',name:'Alibaba',icon:'A',color:'#ff6a00',provider:'yahoo',group:'ASIA',exchange:'Hong Kong'},
  {symbol:'005930.KS',name:'Samsung Electronics',icon:'S',color:'#1428a0',provider:'yahoo',group:'ASIA',exchange:'Korea'},
  {symbol:'2330.TW',name:'TSMC',icon:'T',color:'#c8102e',provider:'yahoo',group:'ASIA',exchange:'Taiwan'},
  {symbol:'0700.HK',name:'Tencent',icon:'T',color:'#00a4ff',provider:'yahoo',group:'ASIA',exchange:'Hong Kong'},
  {symbol:'6758.T',name:'Sony Group',icon:'S',color:'#333333',provider:'yahoo',group:'ASIA',exchange:'Tokyo'},
  {symbol:'9984.T',name:'SoftBank Group',icon:'S',color:'#777777',provider:'yahoo',group:'ASIA',exchange:'Tokyo'},
  {symbol:'RELIANCE.NS',name:'Reliance Industries',icon:'R',color:'#1d4ed8',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'TCS.NS',name:'Tata Consultancy Services',icon:'T',color:'#5b4b8a',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'HDFCBANK.NS',name:'HDFC Bank',icon:'H',color:'#004c8f',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'INFY.NS',name:'Infosys',icon:'I',color:'#007cc3',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'ICICIBANK.NS',name:'ICICI Bank',icon:'I',color:'#f58220',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'LT.NS',name:'Larsen & Toubro',icon:'L',color:'#0066a1',provider:'yahoo',group:'INDIA',exchange:'NSE'},
  {symbol:'^GSPC',name:'S&P 500',icon:'S',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'S&P'},
  {symbol:'^IXIC',name:'NASDAQ Composite',icon:'N',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'NASDAQ'},
  {symbol:'^DJI',name:'Dow Jones',icon:'D',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'NYSE'},
  {symbol:'^FTSE',name:'FTSE 100',icon:'F',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'London'},
  {symbol:'^N225',name:'Nikkei 225',icon:'N',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'Japan'},
  {symbol:'^GDAXI',name:'DAX 40',icon:'D',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'Germany'},
  {symbol:'^HSI',name:'Hang Seng',icon:'H',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'Hong Kong'},
  {symbol:'^BSESN',name:'BSE Sensex',icon:'S',color:'#3987ff',provider:'yahoo',group:'GLOBAL INDICES',exchange:'India'}
];
const INTERVALS = ['1m','5m','15m','1h','4h','1d','1w'];
let symbol='BTCUSDT', interval='5m', chart, candles, lineSeries, volumeSeries, emaSeries, smaSeries, bbUpper, bbLower, rsiSeries;
let bars=[], ws=null, reconnectTimer=null, stockPollTimer=null, loadSequence=0, drawings=[], drawMode='crosshair', paperBalance=10000, position=null, latestAnalysis=null, drawingCanvas=null, drawingCtx=null, drawingStart=null, drawingPreview=null, resizeObserver=null;
const fmt = (n,d=2) => Number.isFinite(n) ? n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}) : '—';
const compact = n => Number(n||0).toLocaleString('en-US',{notation:'compact',maximumFractionDigits:2});
const priceFmt = n => fmt(n, n<1?5:n<100?3:2);
const setText=(id,v)=>$(id).textContent=v;
function initChart(){
  if(!window.LightweightCharts){$('chartNotice').textContent='Chart library could not load. Check your internet connection.';return;}
  const L=window.LightweightCharts, el=$('chart');
  chart=L.createChart(el,{
    width:el.clientWidth,height:el.clientHeight,
    layout:{background:{type:'solid',color:'#0b0e11'},textColor:'#a5b0bc',fontFamily:'Inter,system-ui,sans-serif'},
    grid:{vertLines:{color:'#18212b'},horzLines:{color:'#18212b'}},
    rightPriceScale:{borderColor:'#2a333d',scaleMargins:{top:.08,bottom:.12}},
    timeScale:{borderColor:'#2a333d',timeVisible:true,secondsVisible:false,rightOffset:1,barSpacing:7,minBarSpacing:3,lockVisibleTimeRangeOnResize:true},
    crosshair:{mode:L.CrosshairMode.Normal,vertLine:{color:'#758394',width:1,style:3},horzLine:{color:'#758394',width:1,style:3}},
    handleScroll:{mouseWheel:true,pressedMouseMove:true,horzTouchDrag:true,vertTouchDrag:false},
    handleScale:{axisPressedMouseMove:true,mouseWheel:true,pinch:true}
  });
  candles=chart.addSeries(L.CandlestickSeries,{upColor:'#0ecb81',downColor:'#f6465d',borderUpColor:'#0ecb81',borderDownColor:'#f6465d',wickUpColor:'#0ecb81',wickDownColor:'#f6465d'});
  lineSeries=chart.addSeries(L.LineSeries,{color:'#e8bd55',lineWidth:2,visible:false,priceLineVisible:false,lastValueVisible:true});
  volumeSeries=chart.addSeries(L.HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'volume',priceLineVisible:false,lastValueVisible:false});
  chart.priceScale('volume').applyOptions({scaleMargins:{top:.82,bottom:0},visible:false});
  emaSeries=chart.addSeries(L.LineSeries,{color:'#f0b90b',lineWidth:2,priceLineVisible:false,lastValueVisible:false});
  smaSeries=chart.addSeries(L.LineSeries,{color:'#3987ff',lineWidth:2,priceLineVisible:false,lastValueVisible:false});
  bbUpper=chart.addSeries(L.LineSeries,{color:'#9b86e8',lineWidth:1,lineStyle:2,priceLineVisible:false,lastValueVisible:false});
  bbLower=chart.addSeries(L.LineSeries,{color:'#9b86e8',lineWidth:1,lineStyle:2,priceLineVisible:false,lastValueVisible:false});
  rsiSeries=chart.addSeries(L.LineSeries,{color:'#b58cff',lineWidth:2,priceScaleId:'rsi',priceLineVisible:false,lastValueVisible:true},1);
  chart.priceScale('rsi').applyOptions({scaleMargins:{top:.12,bottom:.12},visible:true,autoScale:true});
  chart.panes()[1]?.setHeight(105);
  chart.subscribeCrosshairMove(param=>{
    if(param?.time){const bar=param.seriesData.get(candles);if(bar)$('chartNotice').style.display='none';}
    redrawDrawings();
  });
  chart.timeScale().subscribeVisibleLogicalRangeChange(()=>redrawDrawings());
  drawingCanvas=$('chartDrawingOverlay');drawingCtx=drawingCanvas.getContext('2d');
  drawingCanvas.addEventListener('pointerdown',onDrawingPointerDown);
  drawingCanvas.addEventListener('pointermove',onDrawingPointerMove);
  drawingCanvas.addEventListener('pointerup',onDrawingPointerUp);
  drawingCanvas.addEventListener('pointercancel',onDrawingPointerCancel);
  resizeObserver=new ResizeObserver(()=>{
    chart.applyOptions({width:el.clientWidth,height:el.clientHeight});
    resizeDrawingCanvas();redrawDrawings();
  });
  resizeObserver.observe(el);
  resizeDrawingCanvas();setDrawingMode('crosshair');$('chartNotice').style.display='none';
}
function resizeDrawingCanvas(){
  if(!drawingCanvas||!drawingCtx)return;
  const rect=$('chart').getBoundingClientRect(),dpr=window.devicePixelRatio||1;
  drawingCanvas.width=Math.max(1,Math.round(rect.width*dpr));drawingCanvas.height=Math.max(1,Math.round(rect.height*dpr));
  drawingCanvas.style.width=rect.width+'px';drawingCanvas.style.height=rect.height+'px';
  drawingCtx.setTransform(dpr,0,0,dpr,0,0);
}
function pointToData(point){
  if(!chart||!candles)return null;
  const time=chart.timeScale().coordinateToTime(point.x),price=candles.coordinateToPrice(point.y);
  if(time==null||price==null||!Number.isFinite(price))return null;
  return {time,price};
}
function dataToPoint(anchor){
  if(!chart||!candles||!anchor)return null;
  const x=chart.timeScale().timeToCoordinate(anchor.time),y=candles.priceToCoordinate(anchor.price);
  return x==null||y==null?null:{x,y};
}
function onDrawingPointerDown(e){
  if(drawMode==='crosshair'||drawMode==='clear')return;
  const r=drawingCanvas.getBoundingClientRect(),point={x:e.clientX-r.left,y:e.clientY-r.top},data=pointToData(point);
  if(!data)return;
  drawingCanvas.setPointerCapture(e.pointerId);drawingStart=data;drawingPreview=data;
  if(drawMode==='horizontal'){addDrawing({type:'horizontal',a:data});drawingStart=null;drawingPreview=null;setDrawingMode('crosshair');}
  redrawDrawings();
}
function onDrawingPointerMove(e){
  if(!drawingStart)return;
  const r=drawingCanvas.getBoundingClientRect();drawingPreview=pointToData({x:e.clientX-r.left,y:e.clientY-r.top});redrawDrawings();
}
function onDrawingPointerUp(e){
  if(!drawingStart)return;
  const r=drawingCanvas.getBoundingClientRect(),end=pointToData({x:e.clientX-r.left,y:e.clientY-r.top});
  if(end){addDrawing({type:drawMode,a:drawingStart,b:end});}
  drawingStart=null;drawingPreview=null;setDrawingMode('crosshair');redrawDrawings();
}
function onDrawingPointerCancel(){drawingStart=null;drawingPreview=null;redrawDrawings();}
function setDrawingMode(mode){
  drawMode=mode;
  if(drawingCanvas)drawingCanvas.style.pointerEvents=mode==='crosshair'||mode==='clear'?'none':'auto';
  document.querySelectorAll('.drawing-tool').forEach(b=>b.classList.toggle('active',b.dataset.draw===mode));
  if(drawingCanvas)drawingCanvas.style.cursor=mode==='crosshair'?'crosshair':mode==='horizontal'?'ns-resize':'crosshair';
}
function drawSegment(ctx,p1,p2,color='#eabf55',width=1.5,dash=[]){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();ctx.restore();}
function redrawDrawings(){
  if(!drawingCtx||!drawingCanvas||!chart)return;
  const w=drawingCanvas.clientWidth,h=drawingCanvas.clientHeight;drawingCtx.clearRect(0,0,w,h);
  const render=d=>{
    if(d.type==='horizontal'){
      const y=candles.priceToCoordinate(d.a.price);if(y==null)return;
      drawSegment(drawingCtx,{x:0,y},{x:w,y},'#eabf55',1,[5,4]);drawingCtx.fillStyle='#eabf55';drawingCtx.font='10px Inter, sans-serif';drawingCtx.fillText('PRICE '+priceFmt(d.a.price),8,Math.max(12,y-5));return;
    }
    const a=dataToPoint(d.a),b=dataToPoint(d.b);if(!a||!b)return;
    if(d.type==='trendline'||d.type==='measure')drawSegment(drawingCtx,a,b,d.type==='measure'?'#60a5fa':'#eabf55',1.6,d.type==='measure'?[4,3]:[]);
    if(d.type==='fib'){
      drawSegment(drawingCtx,a,b,'#eabf55',1,[4,3]);
      const levels=[0,.236,.382,.5,.618,.786,1],dy=b.y-a.y;
      levels.forEach(level=>{const y=a.y+dy*level;drawSegment(drawingCtx,{x:Math.min(a.x,b.x),y},{x:Math.max(a.x,b.x),y},'#9b86e8',1,[3,3]);drawingCtx.fillStyle='#bbaaf0';drawingCtx.font='10px Inter, sans-serif';drawingCtx.fillText((level*100).toFixed(1)+'%',Math.max(a.x,b.x)+5,y+3);});
    }
    if(d.type==='measure'){
      const pct=((d.b.price/d.a.price)-1)*100,delta=d.b.price-d.a.price;
      drawingCtx.fillStyle='#8ec5ff';drawingCtx.font='11px Inter, sans-serif';drawingCtx.fillText(`${delta>=0?'+':''}${priceFmt(delta)} (${pct>=0?'+':''}${pct.toFixed(2)}%)`,b.x+8,b.y-8);
    }
    [a,b].forEach(p=>{drawingCtx.beginPath();drawingCtx.arc(p.x,p.y,3,0,Math.PI*2);drawingCtx.fillStyle='#eabf55';drawingCtx.fill();});
  };
  drawings.forEach(render);
  if(drawingStart&&drawingPreview)render({type:drawMode,a:drawingStart,b:drawingPreview});
}

function buildWatchlist(filter=''){
  const host=$('watchlist');host.innerHTML='';
  const matches=SYMBOLS.filter(x=>(x.symbol+' '+x.name+' '+x.group+' '+(x.exchange||'')).toLowerCase().includes(filter.toLowerCase()));
  let lastGroup='';
  matches.forEach(item=>{
    if(item.group!==lastGroup){const heading=document.createElement('div');heading.className='watch-group';heading.textContent=item.group;host.appendChild(heading);lastGroup=item.group;}
    const b=document.createElement('button');b.className='watch-item'+(item.symbol===symbol?' active':'');
    const label=item.provider==='binance'?item.symbol.replace('USDT','') : item.symbol;
    b.innerHTML=`<span><b>${label}</b><small>${item.name}</small></span><span class="watch-price"><b id="watch-${safeId(item.symbol)}">—</b><small id="change-${safeId(item.symbol)}">${item.exchange||'—'}</small></span>`;
    b.addEventListener('click',()=>selectSymbol(item.symbol));host.appendChild(b);
  });
}
function safeId(s){return s.replace(/[^a-zA-Z0-9]/g,'_');}
function selectSymbol(s){if(symbol===s)return;if(position&&position.symbol!==s){setText('paperMessage','Close the open '+position.symbol+' paper position before switching markets so its stop and target remain monitored.');return;}symbol=s;buildWatchlist($('symbolSearch').value);loadMarket();}
function closeSocket(){if(ws){ws.onclose=null;ws.close();ws=null;}if(reconnectTimer)clearTimeout(reconnectTimer);if(stockPollTimer)clearInterval(stockPollTimer);stockPollTimer=null;}
async function loadMarket(){
  const seq=++loadSequence;closeSocket();clearDrawings();bars=[];$('chartNotice').style.display='block';$('chartNotice').textContent='Loading '+symbol+' · '+interval+' candles…';
  const item=SYMBOLS.find(x=>x.symbol===symbol);if(!item)return;
  $('coinIcon').textContent=item.icon;$('coinIcon').style.background=item.color;
  setText('symbolName',item.provider==='binance'?symbol.replace('USDT',' / USDT'):symbol);
  setText('instrumentSub',item.name+' · '+(item.exchange||'Binance Spot'));
  setText('marketTag',item.provider==='binance'?'BINANCE':item.exchange||'GLOBAL');
  try{
    if(item.provider==='binance'){
      const [klineRes,tickerRes]=await Promise.all([
        fetch(`${API}/klines?symbol=${symbol}&interval=${interval}&limit=500`),
        fetch(`${API}/ticker/24hr?symbol=${symbol}`)
      ]);
      if(!klineRes.ok||!tickerRes.ok)throw new Error('Binance market data unavailable (HTTP '+klineRes.status+')');
      const raw=await klineRes.json(),t=await tickerRes.json();
      if(seq!==loadSequence)return;
      bars=raw.map(k=>({time:Math.floor(k[0]/1000),open:+k[1],high:+k[2],low:+k[3],close:+k[4],volume:+k[5],closed:+k[6]<Date.now()}));
      candles.setData(bars);lineSeries.setData(bars.map(b=>({time:b.time,value:b.close})));
      renderIndicators();renderTicker(t);connectSocket();
    }else{
      const data=await fetchYahooBars(symbol,interval);if(seq!==loadSequence)return;
      bars=data.bars;candles.setData(bars);lineSeries.setData(bars.map(b=>({time:b.time,value:b.close})));
      renderIndicators();renderYahooTicker(data.meta);startYahooPolling(seq);
    }
    // Keep the newest bars in view without reserving a large empty right-side margin.
    chart.timeScale().applyOptions({timeVisible:['1m','5m','15m','1h','4h'].includes(interval),secondsVisible:false,rightOffset:1,barSpacing:7,minBarSpacing:3});
    showRecentBars();
    $('chartNotice').style.display='none';setStatus(true,item.provider==='binance'?'LIVE · BINANCE':'YAHOO · 30s REFRESH');
    renderPatterns();checkPaperExit(bars.at(-1));
  }catch(err){if(seq!==loadSequence)return;$('chartNotice').textContent=err.message+' — check connection or try another market.';setStatus(false,'DATA UNAVAILABLE');}
}
function yahooRangeFor(tf){return tf==='1m'?'1d':tf==='5m'?'5d':tf==='15m'?'1mo':tf==='1h'?'1mo':tf==='4h'?'3mo':tf==='1d'?'1y':'5y';}
function yahooIntervalFor(tf){return tf==='4h'?'60m':tf==='1h'?'60m':tf==='1d'?'1d':tf==='1w'?'1wk':tf;}
async function fetchYahooBars(ticker,tf){
  const url=`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=${yahooRangeFor(tf)}&interval=${yahooIntervalFor(tf)}`;
  const res=await fetch(YAHOO_PROXY+url,{credentials:'omit'});if(!res.ok)throw new Error('Global stock feed unavailable ('+res.status+').');
  const json=await res.json(),result=json.chart&&json.chart.result&&json.chart.result[0];if(!result)throw new Error('No market candles returned for '+ticker+'.');
  const q=result.indicators?.quote?.[0];if(!q)throw new Error('No OHLC feed returned for '+ticker+'.');
  const raw=(result.timestamp||[]).map((time,i)=>({time,open:q.open?.[i],high:q.high?.[i],low:q.low?.[i],close:q.close?.[i],volume:q.volume?.[i]||0})).filter(b=>Number.isFinite(b.open)&&Number.isFinite(b.high)&&Number.isFinite(b.low)&&Number.isFinite(b.close));
  const duration=tf==='1m'?60:tf==='5m'?300:tf==='15m'?900:tf==='1h'?3600:tf==='4h'?14400:tf==='1d'?86400:604800;
  raw.forEach(b=>b.closed=(b.time+duration)*1000<Date.now());
  const mapped=tf==='4h'?aggregateSessionBars(raw,result.meta?.exchangeTimezoneName||'UTC',result.meta?.currentTradingPeriod?.regular?.end):raw;
  if(!mapped.length)throw new Error('No candles available for '+ticker+' at '+tf+'.');
  return {bars:mapped,meta:result.meta||{}};
}
function aggregateSessionBars(data,timezone='UTC',sessionEnd){
  // Build 4-hour bars from consecutive hourly bars inside each exchange-local session.
  // Never group across an overnight, weekend, or exchange-session boundary.
  const groups=[];let current=null,lastDay='';
  const dayFmt=new Intl.DateTimeFormat('en-CA',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit'});
  for(const b of data){
    const day=dayFmt.format(new Date(b.time*1000));
    if(!current||day!==lastDay||current.items.length>=4){
      current={day,items:[]};groups.push(current);lastDay=day;
    }
    current.items.push(b);
  }
  return groups.map((g,i)=>{
    const first=g.items[0],last=g.items[g.items.length-1];
    const isFinal=i===groups.length-1;
    const sessionHasEnded=Number.isFinite(Number(sessionEnd))&&Date.now()/1000>=Number(sessionEnd);
    const closed=last.closed && (g.items.length===4 || !isFinal || sessionHasEnded);
    return {time:first.time,open:first.open,high:Math.max(...g.items.map(x=>x.high)),low:Math.min(...g.items.map(x=>x.low)),close:last.close,volume:g.items.reduce((n,x)=>n+(x.volume||0),0),closed};
  });
}
function renderYahooTicker(meta){
  const p=Number(meta.regularMarketPrice||bars.at(-1)?.close),prev=Number(meta.chartPreviousClose||meta.previousClose),change=prev?((p/prev)-1)*100:0;
  renderHeaderPrice(p);setText('quoteCurrency','LAST PRICE · '+(meta.currency||'LOCAL'));setText('dayChange',(change>=0?'+':'')+change.toFixed(2)+'%');$('dayChange').className=change>=0?'positive':'negative';
  setText('dayOpen',priceFmt(Number(meta.regularMarketOpen||meta.regularMarketPrice)));setText('dayHigh',priceFmt(Number(meta.regularMarketDayHigh)));setText('dayLow',priceFmt(Number(meta.regularMarketDayLow)));setText('dayVol',compact(Number(meta.regularMarketVolume)));
  setText('snapChange',change.toFixed(2)+'%');$('snapChange').className=change>=0?'positive':'negative';
  setText('snapHigh',priceFmt(Number(meta.regularMarketDayHigh)));setText('snapLow',priceFmt(Number(meta.regularMarketDayLow)));setText('snapVolume',compact(Number(meta.regularMarketVolume))+' '+(meta.currency||''));
  const c=$('change-'+safeId(symbol));if(c)c.textContent=(change>=0?'+':'')+change.toFixed(2)+'%';
}
function startYahooPolling(seq){
  let polling=false;
  stockPollTimer=setInterval(async()=>{
    if(seq!==loadSequence||polling)return;polling=true;
    try{
      const data=await fetchYahooBars(symbol,interval);if(seq!==loadSequence)return;
      const fresh=data.bars;
      if(!fresh.length)return;
      const last=bars.at(-1);
      // Replace the currently forming candle, then append only genuinely newer candles.
      const same=fresh.find(b=>last&&b.time===last.time);
      if(same){Object.assign(last,same);candles.update(same);lineSeries.update({time:same.time,value:same.close});volumeSeries.update({time:same.time,value:same.volume,color:same.close>=same.open?'#0ecb8155':'#f6465d55'});}
      const newer=fresh.filter(b=>!last||b.time>last.time);
      for(const b of newer){bars.push(b);candles.update(b);lineSeries.update({time:b.time,value:b.close});volumeSeries.update({time:b.time,value:b.volume,color:b.close>=b.open?'#0ecb8155':'#f6465d55'});}
      if(bars.length>800)bars=bars.slice(-800);
      renderIndicators();renderHeaderPrice(bars.at(-1)?.close||0);renderYahooTicker(data.meta);renderPatterns();checkPaperExit(bars.at(-1));
      setStatus(true,'YAHOO · 15s REFRESH');
    }catch(e){console.warn('Stock refresh failed',e);setStatus(false,'STOCK FEED RETRYING');}
    finally{polling=false;}
  },15000);
}
function connectSocket(){
  const stream=`${symbol.toLowerCase()}@kline_${interval}`;
  ws=new WebSocket(`wss://stream.binance.com:9443/ws/${stream}`);
  ws.onopen=()=>setStatus(true,'LIVE · BINANCE');
  ws.onmessage=e=>{
    try{
      const k=JSON.parse(e.data).k;
      const b={time:Math.floor(k.t/1000),open:+k.o,high:+k.h,low:+k.l,close:+k.c,volume:+k.v,closed:!!k.x};
      const last=bars[bars.length-1];
      if(last&&last.time===b.time)bars[bars.length-1]=b;else if(!last||b.time>last.time)bars.push(b);
      if(bars.length>600)bars.shift();
      candles.update(b);lineSeries.update({time:b.time,value:b.close});
      volumeSeries.update({time:b.time,value:b.volume,color:b.close>=b.open?'#0ecb8155':'#f6465d55'});
      renderIndicators();renderHeaderPrice(b.close);renderPatterns();checkPaperExit(b);
    }catch(err){console.warn('Bad kline event',err);}
  };
  ws.onerror=()=>setStatus(false,'RECONNECTING');
  ws.onclose=()=>{setStatus(false,'RECONNECTING');reconnectTimer=setTimeout(()=>{if(bars.length&&SYMBOLS.find(x=>x.symbol===symbol)?.provider==='binance')connectSocket();},3500);};
}
function showRecentBars(){if(!chart||!bars.length)return;const scale=chart.timeScale(),width=scale.width()||900,spacing=7;const visible=Math.min(110,Math.max(45,Math.floor(width/spacing)));const from=Math.max(0,bars.length-visible);scale.setVisibleLogicalRange({from,to:Math.max(from+20,bars.length+0.5)});requestAnimationFrame(redrawDrawings);}
function setStatus(live,label){$('statusDot').classList.toggle('live',live);setText('feedStatus',label);}
function renderTicker(t){
  const p=+t.lastPrice,change=+t.priceChangePercent;
  setText('quoteCurrency','LAST PRICE · USDT');renderHeaderPrice(p);setText('dayChange',(change>=0?'+':'')+change.toFixed(2)+'%');$('dayChange').className=change>=0?'positive':'negative';setText('dayOpen',priceFmt(+t.openPrice));setText('dayHigh',priceFmt(+t.highPrice));setText('dayLow',priceFmt(+t.lowPrice));setText('dayVol',compact(+t.volume));
  setText('snapChange',change.toFixed(2)+'%');$('snapChange').className=change>=0?'positive':'negative';
  setText('snapHigh',priceFmt(+t.highPrice));setText('snapLow',priceFmt(+t.lowPrice));setText('snapVolume',compact(+t.quoteVolume)+' USDT');
}
function renderHeaderPrice(p){
  setText('lastPrice',priceFmt(p));
  const w=$('watch-'+safeId(symbol));if(w)w.textContent=priceFmt(p);
}
function sma(values,period){let out=[];for(let i=0;i<values.length;i++){if(i+1<period)continue;const a=values.slice(i+1-period,i+1);out.push({time:bars[i].time,value:a.reduce((s,x)=>s+x,0)/period});}return out;}
function ema(values,period){let out=[],k=2/(period+1),v=values[0];values.forEach((x,i)=>{v=i===0?x:x*k+v*(1-k);if(i>=period-1)out.push({time:bars[i].time,value:v});});return out;}
function calcRSI(values,period=14){let out=[];if(values.length<=period)return out;let gains=0,loss=0;for(let i=1;i<=period;i++){let d=values[i]-values[i-1];if(d>0)gains+=d;else loss-=d;}let ag=gains/period,al=loss/period;out.push({time:bars[period].time,value:al===0?100:100-100/(1+ag/al)});for(let i=period+1;i<values.length;i++){let d=values[i]-values[i-1];ag=(ag*(period-1)+Math.max(d,0))/period;al=(al*(period-1)+Math.max(-d,0))/period;out.push({time:bars[i].time,value:al===0?100:100-100/(1+ag/al)});}return out;}
function calcATR(data,period=14){if(data.length<period+1)return 0;let trs=[];for(let i=1;i<data.length;i++){let b=data[i],prev=data[i-1];trs.push(Math.max(b.high-b.low,Math.abs(b.high-prev.close),Math.abs(b.low-prev.close)));}return trs.slice(-period).reduce((a,b)=>a+b,0)/period;}
function calcMACD(values){const e12=emaRaw(values,12),e26=emaRaw(values,26),diff=e12.map((v,i)=>v-e26[i]);const sig=emaRaw(diff,9);return diff[diff.length-1]-sig[sig.length-1];}
function emaRaw(a,p){let k=2/(p+1),v=a[0],o=[];a.forEach((x,i)=>{v=i?x*k+v*(1-k):x;o.push(v)});return o;}
function renderIndicators(){
  if(!candles||!bars.length)return;
  if(bars.length<55)return;
  const closes=bars.map(b=>b.close),vols=bars.map(b=>({time:b.time,value:b.volume,color:b.close>=b.open?'#0ecb8155':'#f6465d55'}));
  volumeSeries.setData(vols);
  emaSeries.setData($('emaToggle').checked?ema(closes,20):[]);
  smaSeries.setData($('smaToggle').checked?sma(closes,50):[]);
  const middle=sma(closes,20),upper=[],lower=[];
  if($('bbToggle').checked){middle.forEach((m,j)=>{const end=bars.findIndex(b=>b.time===m.time),slice=closes.slice(end-19,end+1),sd=Math.sqrt(slice.reduce((s,x)=>s+(x-m.value)**2,0)/20);upper.push({time:m.time,value:m.value+2*sd});lower.push({time:m.time,value:m.value-2*sd});});}
  bbUpper.setData(upper);bbLower.setData(lower);
  rsiSeries.setData($('rsiToggle').checked?calcRSI(closes):[]);
  volumeSeries.applyOptions({visible:$('volumeToggle').checked});
  const a=analyzeMarket();latestAnalysis=a;renderAnalysis(a);
}
function analyzeMarket(){
  const closes=bars.map(b=>b.close),last=closes.at(-1),e20=emaRaw(closes,20).at(-1),e50=emaRaw(closes,50).at(-1),rsi=calcRSI(closes).at(-1)?.value||50,macd=calcMACD(closes),atr=calcATR(bars);
  const returns=closes.slice(-21).slice(1).map((v,i)=>Math.log(v/closes.slice(-21)[i]));
  const mean=returns.reduce((a,b)=>a+b,0)/(returns.length||1),vol=Math.sqrt(returns.reduce((s,x)=>s+(x-mean)**2,0)/(returns.length||1));
  let score=0;score+=(e20>e50?1:-1)*0.35;score+=(rsi>55?1:rsi<45?-1:0)*0.2;score+=(macd>0?1:-1)*0.25;score+=(last>e20?1:-1)*0.2;
  const strength=Math.round(Math.abs(score)*100),direction=score>.12?'BULLISH':score<-.12?'BEARISH':'NEUTRAL';
  const reasons=[];reasons.push(e20>e50?'EMA 20 is above EMA 50':'EMA 20 is below EMA 50');reasons.push('RSI is '+rsi.toFixed(1));reasons.push('MACD momentum is '+(macd>0?'positive':'negative'));
  const stop=direction==='BULLISH'?last-atr*1.5:last+atr*1.5,target=direction==='BULLISH'?last+atr*2:last-atr*2;
  return {last,e20,e50,rsi,macd,atr,vol,direction,strength,reasons,stop,target};
}
function renderAnalysis(a){
  setText('prediction',a.direction);$('prediction').className=a.direction==='BULLISH'?'positive':a.direction==='BEARISH'?'negative':'';
  setText('signalStrength',a.strength+'/100');$('signalMeter').style.width=a.strength+'%';$('signalMeter').style.background=a.direction==='BEARISH'?'var(--red)':a.direction==='BULLISH'?'var(--green)':'var(--amber)';
  setText('predictionReason',a.reasons.join(' · ')+'. This is a rule-based multi-indicator reading, not a validated forecast.');
  setText('refPrice',priceFmt(a.last));setText('atrValue',priceFmt(a.atr));setText('stopLevel',priceFmt(a.stop));setText('targetLevel',priceFmt(a.target));
  setText('rsiValue',a.rsi.toFixed(1));setText('rsiState',a.rsi>70?'Overbought':a.rsi<30?'Oversold':'Neutral');
  setText('macdValue',fmt(a.macd,5));setText('macdState',a.macd>=0?'Positive':'Negative');
  setText('emaValue',a.e20>a.e50?'Bullish':'Bearish');setText('emaState','EMA20 '+priceFmt(a.e20)+' / EMA50 '+priceFmt(a.e50));
  setText('volValue',(a.vol*100).toFixed(3)+'%');setText('volState','20-bar return volatility');
  setText('analysisTime','UPDATED '+new Date().toLocaleTimeString());
}
function addDrawing(drawing){drawings.push(drawing);renderDrawingList();redrawDrawings();}
function renderDrawingList(){
  const host=$('drawingList');
  const labels={horizontal:'Horizontal level',trendline:'Trendline',fib:'Fibonacci retracement',measure:'Measure'};
  host.innerHTML=drawings.length?drawings.map((d,i)=>`<div class="drawing-entry"><span>${labels[d.type]||'Drawing'} ${i+1}${d.type==='horizontal'?' · '+priceFmt(d.a.price):''}</span><button type="button" data-remove="${i}" aria-label="Remove drawing ${i+1}">Remove</button></div>`).join(''):'No drawings yet.';
  host.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>removeDrawing(Number(b.dataset.remove))));
}
function removeDrawing(i){if(i<0||i>=drawings.length)return;drawings.splice(i,1);renderDrawingList();redrawDrawings();}
function clearDrawings(){drawings=[];drawingStart=null;drawingPreview=null;renderDrawingList();redrawDrawings();setDrawingMode('crosshair');}

function updatePaperUI(){setText('demoBalance','$'+fmt(paperBalance));setText('openPosition',position?`${position.side} ${position.symbol} @ ${priceFmt(position.entry)} · SL ${priceFmt(position.stop)} · TP ${priceFmt(position.target)}`:'None');$('closePosition').disabled=!position;}
function openPaper(side){
  if(SYMBOLS.find(x=>x.symbol===symbol)?.provider!=='binance'){setText('paperMessage','Paper orders are enabled for crypto USDT markets only. Global stock charts, indicators and pattern scanning are available, but stock paper P&L currency conversion is not configured.');return;}
  if(position){setText('paperMessage','Close the current demo position before opening another.');return;}
  const size=Math.max(1,Number($('orderSize').value)||100),a=latestAnalysis;if(!a)return;
  const qty=size/a.last,dist=a.atr*(Number($('riskMode').value)||1.5),rr=Number($('rewardMode').value)||2;
  if(!Number.isFinite(dist)||dist<=0){setText('paperMessage','Not enough candle history to calculate ATR stop loss.');return;}
  position={symbol,side,entry:a.last,qty,size,stop:side==='LONG'?a.last-dist:a.last+dist,target:side==='LONG'?a.last+dist*rr:a.last-dist*rr};
  setText('paperMessage',`${side} ${symbol} paper position opened at ${priceFmt(a.last)}. Stop loss ${priceFmt(position.stop)} · Take profit ${priceFmt(position.target)} (${rr}R). Auto-close is active while this market is selected. No real order was sent.`);
  updatePaperUI();addPositionLine();
}
let positionLines=[];
function addPositionLine(){positionLines.forEach(l=>candles.removePriceLine(l));positionLines=[];if(!position)return;positionLines.push(candles.createPriceLine({price:position.entry,color:'#3987ff',lineWidth:1,lineStyle:0,title:'ENTRY'}),candles.createPriceLine({price:position.stop,color:'#f6465d',lineWidth:1,lineStyle:2,title:'STOP LOSS'}),candles.createPriceLine({price:position.target,color:'#0ecb81',lineWidth:1,lineStyle:2,title:'TAKE PROFIT'}));}
function checkPaperExit(bar){
  if(!position||!bar||position.symbol!==symbol)return;
  const stopHit=position.side==='LONG'?bar.low<=position.stop:bar.high>=position.stop;
  const targetHit=position.side==='LONG'?bar.high>=position.target:bar.low<=position.target;
  // If both levels are crossed inside one candle, assume the stop was hit first (conservative backtest rule).
  if(stopHit)closePaper(position.stop,'STOP LOSS');else if(targetHit)closePaper(position.target,'TAKE PROFIT');
}
function closePaper(exitPrice=null,reason='MANUAL CLOSE'){
  if(!position)return;const p=Number.isFinite(exitPrice)?exitPrice:(bars.at(-1)?.close||position.entry);
  const pnl=(position.side==='LONG'?p-position.entry:position.entry-p)*position.qty;
  paperBalance+=pnl;setText('paperMessage',`${position.symbol} ${reason} at ${priceFmt(p)}. Realized P&L: ${pnl>=0?'+':''}$${fmt(pnl)}. Demo balance only.`);
  position=null;positionLines.forEach(l=>candles.removePriceLine(l));positionLines=[];updatePaperUI();
}
function renderWatchPrices(){
  SYMBOLS.forEach(x=>{const el=$('watch-'+safeId(x.symbol));if(x.symbol===symbol&&bars.length&&el)el.textContent=priceFmt(bars.at(-1).close);});
}
function candleShape(b){const range=Math.max(b.high-b.low,1e-12),body=Math.abs(b.close-b.open);return {range,body,upper:b.high-Math.max(b.open,b.close),lower:Math.min(b.open,b.close)-b.low,bull:b.close>b.open,bear:b.close<b.open};}
function detectCandlestickPatterns(data){
  const closed=data.filter(b=>b.closed!==false);if(closed.length<3)return [];
  const a=closed.at(-1),b=closed.at(-2),c=closed.at(-3),A=candleShape(a),B=candleShape(b),C=candleShape(c),out=[];
  if(A.body/A.range<=.1)out.push({name:'Doji',bias:'NEUTRAL',detail:'Open and close are very close; indecision is visible.'});
  if(A.lower>=Math.max(A.body*2,A.range*.45)&&A.upper<=A.range*.2&&A.body/A.range<.38)out.push({name:'Hammer',bias:'BULLISH CANDIDATE',detail:'Long lower wick after selling pressure; confirmation above the candle high is preferred.'});
  if(A.upper>=Math.max(A.body*2,A.range*.45)&&A.lower<=A.range*.2&&A.body/A.range<.38)out.push({name:A.bull?'Inverted Hammer':'Shooting Star',bias:A.bull?'BULLISH CANDIDATE':'BEARISH CANDIDATE',detail:'Long upper wick; context and the next candle are required for confirmation.'});
  if(B.bear&&A.bull&&a.open<=b.close&&a.close>=b.open&&A.body>B.body*.9)out.push({name:'Bullish Engulfing',bias:'BULLISH',detail:'The latest bullish real body engulfs the previous bearish body.'});
  if(B.bull&&A.bear&&a.open>=b.close&&a.close<=b.open&&A.body>B.body*.9)out.push({name:'Bearish Engulfing',bias:'BEARISH',detail:'The latest bearish real body engulfs the previous bullish body.'});
  if(C.bear&&B.body/C.range<.35&&A.bull&&a.close>(c.open+c.close)/2&&a.close>a.open)out.push({name:'Morning Star (possible)',bias:'BULLISH',detail:'Three-candle reversal structure; the middle candle is small and the last closes into the first body.'});
  if(C.bull&&B.body/C.range<.35&&A.bear&&a.close<(c.open+c.close)/2&&a.close<a.open)out.push({name:'Evening Star (possible)',bias:'BEARISH',detail:'Three-candle reversal structure; wait for follow-through below the pattern low.'});
  if(B.bear&&A.bull&&a.open<b.close&&a.close>(b.open+b.close)/2&&a.close<b.open)out.push({name:'Piercing Line',bias:'BULLISH CANDIDATE',detail:'Bullish recovery into the prior bearish body; confirmation is still needed.'});
  if(B.bull&&A.bear&&a.open>b.close&&a.close<(b.open+b.close)/2&&a.close>b.open)out.push({name:'Dark Cloud Cover',bias:'BEARISH CANDIDATE',detail:'Bearish close penetrates the prior bullish body; confirmation is still needed.'});
  if(Math.abs(a.high-b.high)<=A.range*.08&&A.bear&&B.bull)out.push({name:'Tweezer Top',bias:'BEARISH CANDIDATE',detail:'Two candles test nearly the same high; a following bearish close strengthens the setup.'});
  if(Math.abs(a.low-b.low)<=A.range*.08&&A.bull&&B.bear)out.push({name:'Tweezer Bottom',bias:'BULLISH CANDIDATE',detail:'Two candles test nearly the same low; a following bullish close strengthens the setup.'});
  if(C.bull&&B.bull&&A.bull&&b.close>c.close&&a.close>b.close&&B.body>B.range*.45&&A.body>A.range*.45)out.push({name:'Three White Soldiers',bias:'BULLISH',detail:'Three consecutive strong bullish candles; check for nearby resistance and overextension.'});
  if(C.bear&&B.bear&&A.bear&&b.close<c.close&&a.close<b.close&&B.body>B.range*.45&&A.body>A.range*.45)out.push({name:'Three Black Crows',bias:'BEARISH',detail:'Three consecutive strong bearish candles; check for nearby support and oversold conditions.'});
  if(A.body/A.range>.9)out.push({name:A.bull?'Bullish Marubozu':'Bearish Marubozu',bias:A.bull?'BULLISH CANDIDATE':'BEARISH CANDIDATE',detail:'Large real body with very small wicks suggests one-sided pressure during this candle.'});
  if(A.body/A.range<.25&&A.upper/A.range>.25&&A.lower/A.range>.25)out.push({name:'Spinning Top',bias:'NEUTRAL',detail:'Small body with wicks on both sides indicates indecision.'});
  return out;
}
function renderPatterns(){
  const found=detectCandlestickPatterns(bars);const host=$('patternResult');if(!host)return;
  if(!found.length){host.innerHTML='<b>No clear standard pattern</b><span>Latest candles do not meet the scanner rules for a recognised pattern. This is not a trade signal.</span>';setText('patternStatus','NO PATTERN');return;}
  host.innerHTML=found.slice(0,4).map(p=>{const cls=p.bias.includes('BULLISH')?'positive':p.bias.includes('BEARISH')?'negative':'';return `<div class="pattern-hit"><b class="${cls}">${p.name} · ${p.bias}</b><span>${p.detail}</span></div>`;}).join('');setText('patternStatus',found.length+' MATCH'+(found.length>1?'ES':''));
}
function bindEvents(){
  $('symbolSearch').addEventListener('input',e=>buildWatchlist(e.target.value));
  $('timeframes').addEventListener('click',e=>{const b=e.target.closest('[data-interval]');if(!b)return;interval=b.dataset.interval;document.querySelectorAll('[data-interval]').forEach(x=>x.classList.toggle('active',x===b));loadMarket();});
  document.querySelectorAll('[data-charttype]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-charttype]').forEach(x=>x.classList.toggle('active',x===b));const candle=b.dataset.charttype==='candle';candles.applyOptions({visible:candle});lineSeries.applyOptions({visible:!candle});}));
  ['emaToggle','smaToggle','bbToggle','rsiToggle','volumeToggle'].forEach(id=>$(id).addEventListener('change',renderIndicators));
  $('resetZoom').onclick=showRecentBars;
  document.querySelectorAll('[data-draw]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.draw==='clear'){clearDrawings();return;}setDrawingMode(b.dataset.draw);}));
  $('clearDrawings').onclick=clearDrawings;
  $('buyPaper').onclick=()=>openPaper('LONG');$('sellPaper').onclick=()=>openPaper('SHORT');$('closePosition').onclick=closePaper;
  $('resetPaper').onclick=()=>{if(!confirm('Reset demo balance and close open paper position?'))return;paperBalance=10000;position=null;positionLines.forEach(l=>candles.removePriceLine(l));positionLines=[];updatePaperUI();setText('paperMessage','Demo account reset.');};
  $('themeBtn').onclick=()=>{document.body.classList.toggle('light-mode');applyChartTheme(document.body.classList.contains('light-mode'));};
}
function applyChartTheme(light){
  if(!chart)return;
  const bg=light?'#f4f6f8':'#0b0e11',text=light?'#26313d':'#a5b0bc',grid=light?'#e3e8ee':'#18212b',border=light?'#cbd4de':'#2a333d';
  chart.applyOptions({layout:{background:{type:'solid',color:bg},textColor:text},grid:{vertLines:{color:grid},horzLines:{color:grid}},rightPriceScale:{borderColor:border},timeScale:{borderColor:border}});
  redrawDrawings();
}
function clock(){setText('utcClock',new Date().toISOString().slice(11,19)+' UTC');}
function init(){
  initChart();buildWatchlist();bindEvents();updatePaperUI();clock();setInterval(clock,1000);loadMarket();
  setInterval(()=>{renderWatchPrices();if(position&&position.symbol===symbol&&bars.length)checkPaperExit(bars.at(-1));},1500);
}
document.addEventListener('DOMContentLoaded',init);
})();