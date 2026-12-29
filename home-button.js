/* 右下角浮動「回首頁」都鐸式別墅
   用法：把這個檔案放在網站最外層（和首頁 index.html 同一層），
   然後在每個分頁的 </body> 前面加一行：
   <script src="../home-button.js"></script>
*/
(function () {
  // 首頁位置 = 這個檔案所在的資料夾，所以分頁放在第幾層都會回到首頁
  var me = document.currentScript;
  var home = me && me.src ? new URL('./', me.src).href : '../';

  /* ---------- 可以改的地方 ---------- */
  var SIZE = 90;            // 房子寬度（px），用 30 的倍數像素最整齊：60、90、120
  var COLORS = {            // 莫蘭迪色系（加深版）
    o: '#4f423f',           // 輪廓
    r: '#6f8592',           // 石板屋頂
    R: '#586e7b',           // 屋頂深色
    p: '#ecdfcc',           // 灰泥牆
    t: '#7d6152',           // 木骨架
    k: '#c08f83',           // 磚
    K: '#a5766b',           // 磚深色
    c: '#b07f73',           // 煙囪
    C: '#d9c9b6',           // 煙囪頂
    b: '#8fb0bb',           // 窗玻璃
    f: '#f5ecdc',           // 窗框
    y: '#e0b96a',           // 燈光、門把
    d: '#6f566b',           // 大門
    g: '#86a080',           // 樹叢
    G: '#6b8767',           // 樹叢深色
    s: '#c9bfb3'            // 石階
  };
  // 像素圖：一個字一格，「.」是透明
  var PIXELS = [
    '.................ooo..........',
    '.................oCo..........',
    '.................oco..........',
    '.........oo......oco..........',
    '........otto.....oco.....ooo..',
    '.......otppto....oco.....oCo..',
    '......otpttptoooooooooo..oco..',
    '.....otptyytptorrrrrrrro.oco..',
    '....ottptyytpttorrrrrrorooco..',
    '...otptppttpptptoRrrrotoroco..',
    '..ottttttttttttttorrotptoroo..',
    '..ootptbfbbfbtptoorRobfborro..',
    '.oRotptbfbbfbtptoRRRobfboRRRo.',
    '.ooottttttttttttooooooooooooo.',
    '...otpppppppppptotttttttttto..',
    '...otpppttttppptoptpbfbfbpto..',
    '...ottptdbbdtpttoptpbfbfbpto..',
    '...otyptdbbdtpytoptpbfbfbpto..',
    '...otpptddddtpptopttttttttto..',
    '...otpptdyydtpptoptpgpppgpto..',
    '...otKktddddtKktokKgggkgGgko..',
    '...otkKtddddtkKtokkGGGKGGGko..',
    '...ooooooooooooooooooooooooo..',
   
    
  ];
  /* ---------------------------------- */

  var cols = PIXELS[0].length, rows = PIXELS.length, rects = '';
  for (var y = 0; y < rows; y++) {
    var x = 0;
    while (x < cols) {
      var ch = PIXELS[y].charAt(x), run = 1;
      while (x + run < cols && PIXELS[y].charAt(x + run) === ch) run++;
      if (COLORS[ch]) rects += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + COLORS[ch] + '"/>';
      x += run;
    }
  }

  var css =
    '.home-btn{position:fixed;right:calc(20px + env(safe-area-inset-right,0px));bottom:calc(26px + env(safe-area-inset-bottom,0px));' +
    'z-index:9999;display:block;width:' + SIZE + 'px;line-height:0;text-decoration:none;' +
    '-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    /* 房子本體：浮起來的陰影 */
    '.home-btn svg{width:100%;height:auto;display:block;position:relative;' +
    'filter:drop-shadow(0 8px 6px rgba(90,72,64,.32));transition:transform .12s ease,filter .12s ease}' +
    /* 地面上的影子 */
    '.home-btn::after{content:"";position:absolute;left:8%;right:8%;bottom:-12px;height:10px;border-radius:50%;' +
    'background:radial-gradient(closest-side,rgba(90,72,64,.30),rgba(90,72,64,0));transition:transform .12s ease,opacity .12s ease}' +
    /* 滑鼠移上去：再浮高一點 */
    '.home-btn:hover svg{transform:translateY(-4px);filter:drop-shadow(0 12px 8px rgba(90,72,64,.30))}' +
    '.home-btn:hover::after{transform:scale(.86);opacity:.75}' +
    /* 按下去：往下壓、影子貼地 */
    '.home-btn:active svg{transform:translateY(6px) scale(.95);filter:drop-shadow(0 2px 2px rgba(90,72,64,.40))}' +
    '.home-btn:active::after{transform:scale(1.08);opacity:1}' +
    '.home-btn:focus-visible{outline:3px solid #a8bfc6;outline-offset:6px;border-radius:6px}' +
    '@media (prefers-reduced-motion:reduce){.home-btn svg,.home-btn::after{transition:none}}' +
    '@media print{.home-btn{display:none}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.className = 'home-btn';
  a.href = home;
  a.title = '回首頁';
  a.setAttribute('aria-label', '回首頁');
  a.innerHTML = '<svg viewBox="0 0 ' + cols + ' ' + rows + '" shape-rendering="crispEdges" aria-hidden="true">' + rects + '</svg>';
  document.body.appendChild(a);
})();
