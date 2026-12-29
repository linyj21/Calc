/* 右下角浮動「回首頁」按鈕
   用法：把這個檔案放在網站最外層（和首頁 index.html 同一層），
   然後在每個分頁的 </body> 前面加一行：
   <script src="../home-button.js"></script>
*/
(function () {
  // 首頁位置 = 這個檔案所在的資料夾，所以分頁放在第幾層都會回到首頁
  var me = document.currentScript;
  var home = me && me.src ? new URL('./', me.src).href : '../';

  var css =
    '.home-btn{position:fixed;right:calc(20px + env(safe-area-inset-right,0px));bottom:calc(24px + env(safe-area-inset-bottom,0px));' +
    'z-index:9999;width:52px;height:52px;display:flex;align-items:center;justify-content:center;' +
    'background:#e6dcc0;border:4px solid #14141f;border-radius:0;text-decoration:none;' +
    'box-shadow:inset -4px -4px 0 #b9ad8a,inset 4px 4px 0 #f7f0dc,0 5px 0 #14141f;' +
    '-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '.home-btn:hover{background:#efe6cc}' +
    '.home-btn:active{transform:translateY(5px);box-shadow:inset -4px -4px 0 #b9ad8a,inset 4px 4px 0 #f7f0dc,0 0 0 #14141f}' +
    '.home-btn:focus-visible{outline:4px solid #d9822b;outline-offset:3px}' +
    '.home-btn svg{width:26px;height:26px;display:block}' +
    '@media print{.home-btn{display:none}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.className = 'home-btn';
  a.href = home;
  a.title = '回首頁';
  a.setAttribute('aria-label', '回首頁');
  // 像素風小房子（12×12 格）
  a.innerHTML =
    '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true" fill="#14141f">' +
    '<rect x="5" y="1" width="2" height="1"/><rect x="4" y="2" width="4" height="1"/>' +
    '<rect x="3" y="3" width="6" height="1"/><rect x="2" y="4" width="8" height="1"/>' +
    '<rect x="1" y="5" width="10" height="1"/><rect x="2" y="6" width="8" height="5"/>' +
    '<rect x="5" y="8" width="2" height="3" fill="#d9822b"/></svg>';
  document.body.appendChild(a);
})();
