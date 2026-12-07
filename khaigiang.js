/* Trang Khai giảng + chế độ trình chiếu. Dữ liệu ở khaigiang-data.js */
(function(){
  "use strict";
  var K = window.KG; if(!K) return;
  var esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];}); };
  var lvOf = function(code){ return K.levels.filter(function(l){return l.code===code;})[0]; };
  var classesOf = function(code){ return K.classes.filter(function(c){return c.lv===code;}); };
  var slotTxt = function(c){ var s=K.slots[c.slot]; return s.vn+" (giờ VN) · "+s.jp+" (giờ Nhật)"; };
  var daysTxt = function(l){ return l.days.join(" – "); };

  /* ---------- KHỐI NỘI DUNG DÙNG CHUNG (web + slide) ---------- */
  function fundTable(){
    return '<div class="kg-scroll"><table class="kg-table stack"><thead><tr><th>Quỹ</th><th>Đối tượng hỗ trợ</th><th>Số tài khoản</th><th>Chủ tài khoản</th></tr></thead><tbody>'+
      K.funds.map(function(f){ return '<tr><td><b>'+esc(f.name)+'</b></td><td>'+esc(f.for)+'</td><td class="kg-acc">'+esc(f.acc)+'</td><td>'+esc(f.owner)+'</td></tr>'; }).join("")+
      '</tbody></table></div><p class="kg-note">Nội dung chuyển khoản: <b>Cộng đồng tiếng Nhật ủng hộ</b>. Đóng góp hoàn toàn tự nguyện, chuyển thẳng vào tài khoản của quỹ, dự án không đứng giữa nhận tiền.</p>';
  }
  function valuesHTML(){ return '<div class="kg-values">'+K.values.map(function(v){return '<span>'+esc(v)+'</span>';}).join("")+'</div>'; }
  function bookList(l){ return '<dl class="kg-books">'+l.books.map(function(b){return '<div><dt>'+esc(b[0])+'</dt><dd>'+esc(b[1])+'</dd></div>';}).join("")+'</dl>'; }
  function rulesHTML(){ return '<div class="kg-rules-box"><b>Quy định chuyên cần</b><ul>'+K.rules.map(function(r){return '<li>'+esc(r)+'</li>';}).join("")+'</ul></div>'; }
  function planHTML(l, noRules){ return '<div class="kg-plan">'+l.plan.map(function(p){return '<div><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>';}).join("")+'</div><p class="kg-p">'+esc(l.planNote)+'</p>'+(noRules?'':rulesHTML()); }
  function toolsHTML(){ return '<div class="kg-tools">'+K.tools.map(function(t){return '<a href="'+t.url+'" target="_blank" rel="noopener"><b>'+esc(t.name)+'</b><span>'+esc(t.desc)+'</span></a>';}).join("")+'</div>'; }
  function examHTML(l){ return '<div class="kg-exam">'+l.exam.parts.map(function(p){return '<div><h4>'+esc(p[0])+'</h4><b>'+esc(p[1])+'</b><p>'+esc(p[2])+'</p></div>';}).join("")+'</div><p class="kg-p"><b>'+esc(l.exam.total)+'.</b> '+esc(l.exam.pass)+'</p>'; }
  function teamTable(c, l){
    return '<table class="kg-table kg-team stack"><thead><tr><th>Ngày học</th><th>Nội dung</th><th>Giáo viên</th><th>Trợ giảng</th></tr></thead><tbody>'+
      c.d.map(function(x,i){ return '<tr><td><b>'+esc(l.days[i])+'</b></td><td>'+esc(x.s)+'</td><td><b>'+esc(x.gv)+'</b></td><td>'+esc(x.tg||"Đang cập nhật")+'</td></tr>'; }).join("")+
      '</tbody></table>';
  }
  function classCard(c){
    var l = lvOf(c.lv);
    return '<article class="kg-class" style="--lvl:'+l.color+'">'+
      '<header><span class="kg-chip">'+esc(c.lv)+'</span><h3>Lớp '+esc(c.name)+'</h3><span class="kg-ca">'+esc(K.slots[c.slot].ca)+'</span></header>'+
      '<div class="kg-facts"><div><span>Lịch học</span><b>'+esc(daysTxt(l))+'</b></div><div><span>Giờ học</span><b>'+esc(slotTxt(c))+'</b></div>'+
      '<div><span>Khai giảng</span><b>'+esc(l.start)+'</b></div><div><span>Chủ nhiệm khối</span><b>'+esc(c.head)+'</b></div></div>'+
      teamTable(c,l)+'</article>';
  }

  /* ---------- TRANG WEB ---------- */
  var root = document.getElementById("kgRoot");
  if(root){
    root.querySelector("#kgLevels").innerHTML = K.levels.map(function(l){
      var cl = classesOf(l.code);
      return '<div class="kg-lvcard" style="--lvl:'+l.color+'"><span class="kg-kanji jp-accent">'+l.kanji+'</span><b>'+l.code+' · '+l.name+'</b><span>Khai giảng '+esc(l.start)+'</span><span>'+esc(daysTxt(l))+' · '+cl.length+' lớp</span></div>';
    }).join("");
    root.querySelector("#kgFunds").innerHTML = fundTable();
    root.querySelector("#kgValues").innerHTML = valuesHTML();
    root.querySelector("#kgTools").innerHTML = toolsHTML();
    root.querySelector("#kgCoord").innerHTML = K.coordinators.map(function(p){return '<div><b>'+esc(p.name)+'</b><span>'+esc(p.role)+'</span></div>';}).join("")+
      '<div><b>8 chủ nhiệm khối</b><span>Hồng Trang, Lê Trang (N5) · Ngọc Tâm, Thùy Dung (N4) · Hoài Linh, Hoàng Quỳnh (N3) · Nguyễn Liên, Lê Hoa (N2)</span></div>';
    var tabs = root.querySelector("#kgTabs"), panel = root.querySelector("#kgPanel");
    tabs.innerHTML = K.levels.map(function(l){ return '<button type="button" role="tab" data-lv="'+l.code+'" style="--lvl:'+l.color+'"><span class="jp-accent">'+l.kanji+'</span> '+l.code+' · '+l.name+'</button>'; }).join("");
    var cur = null;
    function showLevel(code, scroll){
      var l = lvOf(code) || K.levels[0]; cur = l.code;
      tabs.querySelectorAll("button").forEach(function(b){ var on=b.getAttribute("data-lv")===l.code; b.classList.toggle("is-on",on); b.setAttribute("aria-selected",on?"true":"false"); });
      panel.style.setProperty("--lvl", l.color);
      panel.innerHTML =
        '<div class="kg-lvhead"><div><span class="eyebrow">Khối '+l.code+' · '+l.name+' '+l.kanji+'</span><h3>Chinh phục JLPT '+l.code+' – '+esc(K.exam)+'</h3><p class="kg-p">'+esc(l.goal)+'</p></div>'+
        '<button type="button" class="btn btn-maroon" data-present="'+l.code+'">▶ Trình chiếu khối '+l.code+'</button></div>'+
        '<div class="kg-grid2"><section><h4 class="kg-h">Giáo trình học tập</h4>'+bookList(l)+'</section><section><h4 class="kg-h">Kế hoạch học tập</h4>'+planHTML(l)+'</section></div>'+
        '<section><h4 class="kg-h">Cấu trúc đề thi JLPT '+l.code+'</h4>'+examHTML(l)+'</section>'+
        '<section><h4 class="kg-h">Các lớp khối '+l.code+' và đội ngũ giảng dạy</h4><div class="kg-classes">'+classesOf(l.code).map(classCard).join("")+'</div></section>';
      if(scroll) panel.scrollIntoView({block:"start"});
    }
    tabs.addEventListener("click", function(e){ var b=e.target.closest("button[data-lv]"); if(b) showLevel(b.getAttribute("data-lv"), false); });
    root.addEventListener("click", function(e){ var b=e.target.closest("[data-present]"); if(b) openDeck(b.getAttribute("data-present"), null); });
    showLevel("N5");
    window.addEventListener("hashchange", function(){ var m=location.hash.match(/^#khai-giang-(n\d)$/i); if(m) showLevel(m[1].toUpperCase(), true); });
    var m0 = location.hash.match(/^#khai-giang-(n\d)$/i); if(m0) showLevel(m0[1].toUpperCase(), true);

    var sel = root.querySelector("#kgPick");
    sel.innerHTML = K.levels.map(function(l){
      return '<optgroup label="Khối '+l.code+'"><option value="'+l.code+'|">Cả khối '+l.code+' ('+classesOf(l.code).length+' lớp)</option>'+
        classesOf(l.code).map(function(c){return '<option value="'+l.code+'|'+esc(c.name)+'">Lớp '+esc(c.name)+'</option>';}).join("")+'</optgroup>';
    }).join("");
    root.querySelector("#kgGo").addEventListener("click", function(){ var v=sel.value.split("|"); openDeck(v[0], v[1]||null); });
  }

  /* ---------- TRÌNH CHIẾU ---------- */
  var deck = document.getElementById("kgDeck"), stage = deck.querySelector(".kg-stage"), track = deck.querySelector(".kg-track");
  var idx = 0, slides = [];
  function S(cls, inner, foot){ return '<section class="kg-slide '+(cls||"")+'"><div class="kg-sin">'+inner+'</div><footer><span>CỐNG HIẾN · '+esc(foot)+'</span><span class="kg-pg"></span></footer></section>'; }
  function build(code, cname){
    var l = lvOf(code), cl = classesOf(code).filter(function(c){ return !cname || c.name===cname; });
    var who = cname ? "Lớp "+cname : "Khối "+l.code+" · "+l.name;
    var out = [];
    out.push(S("kg-cover",'<span class="kg-big-kanji jp-accent">'+l.kanji+'</span><p class="kg-kicker">Dự án Cống hiến</p><h1>Khai giảng '+(cname?"lớp tiếng Nhật "+esc(cname):"các lớp tiếng Nhật "+l.code+" · "+l.name)+'</h1><p class="kg-lead">Hành trình chinh phục JLPT '+l.code+' – '+esc(K.exam)+'</p><p class="kg-date">Khai giảng '+esc(l.start)+'</p><p class="kg-motto">Dạy tiếng Nhật hoàn toàn miễn phí · Học thật – Dạy tận tâm</p>', who));
    out.push(S("",'<p class="kg-kicker">Lời chào mừng</p><h2>Chào mừng các bạn đến với một hành trình mới</h2><p class="kg-lead">Nơi sự chăm chỉ của học viên gặp được sự tận tâm của người dạy.</p><p>Dự án Cống hiến xin chào mừng tất cả các bạn đã đăng ký khóa học tiếng Nhật '+l.code+'. Đây là bước khởi đầu cho một hành trình học tập nghiêm túc nhưng cũng đầy niềm vui, nơi mỗi buổi học là một bước tiến gần hơn tới mục tiêu chinh phục kỳ thi JLPT '+l.code+'.</p>', who));
    var agenda = ["Giới thiệu dự án Cống hiến","Mục tiêu khóa học","Giáo trình học tập","Kế hoạch học tập","Cấu trúc đề thi JLPT "+l.code,"Hình thức học tập","Đội ngũ giáo viên và trợ giảng","Công cụ hỗ trợ học tập","Tinh thần đồng hành"];
    out.push(S("",'<p class="kg-kicker">Chương trình</p><h2>Nội dung buổi khai giảng hôm nay</h2><ol class="kg-agenda">'+agenda.map(function(a){return '<li>'+esc(a)+'</li>';}).join("")+'</ol>', who));
    out.push(S("",'<p class="kg-kicker">Tổng quan</p><h2>Cống hiến là gì?</h2><div class="kg-free">100% miễn phí</div><p>Cống hiến là dự án dạy tiếng Nhật hoàn toàn miễn phí, ra đời từ một mong muốn giản dị: những người dạy có tâm sẽ đồng hành cùng các học viên ham học và chăm chỉ, để việc học ngoại ngữ không còn bị giới hạn bởi chi phí.</p><p class="kg-quote">“Học thật – Dạy tận tâm – Không mất một đồng học phí.”</p><p>Kỳ này dự án mở đồng loạt 16 lớp từ N5 đến N2, mỗi lớp có 3 giáo viên và 3 trợ giảng.</p>', who));
    out.push(S("kg-funds",'<p class="kg-kicker">Lan tỏa tinh thần cống hiến</p><h2>Cùng chung tay giúp đỡ cộng đồng</h2><p>Dự án mong rằng chính cộng đồng học tiếng Nhật, sau này, sẽ tiếp tục cống hiến cho xã hội. Bạn nào có điều kiện có thể đóng góp trực tiếp vào các quỹ do Nhà nước thành lập dưới đây.</p>'+
      '<div class="kg-fundgrid">'+K.funds.map(function(f){return '<div><b>'+esc(f.name)+'</b><span>'+esc(f.acc)+'</span></div>';}).join("")+
      '<div class="kg-fundnote">Nội dung chuyển khoản:<b>Cộng đồng tiếng Nhật ủng hộ</b></div></div>', who));
    out.push(S("",'<p class="kg-kicker">Định hướng khóa học</p><h2>Mục tiêu: chinh phục JLPT '+l.code+'</h2><p class="kg-lead">'+esc(l.goal)+'</p><div class="kg-timeline"><div><b>Hôm nay</b><span>Khai giảng '+esc(l.start)+'</span></div><div><b>Tháng 7/2027</b><span>Kỳ thi JLPT '+l.code+'</span></div></div>', who));
    out.push(S("",'<p class="kg-kicker">Giáo trình sử dụng</p><h2>Giáo trình học tập</h2>'+bookList(l), who));
    out.push(S("",'<p class="kg-kicker">Kế hoạch toàn khóa</p><h2>Kế hoạch học tập</h2>'+planHTML(l,true), who));
    out.push(S("",'<p class="kg-kicker">Kế hoạch học tập</p><h2>Quy định chuyên cần</h2><ul class="kg-rules kg-rules-big">'+K.rules.map(function(r){return '<li>'+esc(r)+'</li>';}).join("")+'</ul>', who));
    out.push(S("",'<p class="kg-kicker">Định hướng thi cử</p><h2>Cấu trúc đề thi JLPT '+l.code+'</h2>'+examHTML(l), who));
    out.push(S("",'<p class="kg-kicker">Cách thức tổ chức lớp học</p><h2>Hình thức học</h2><div class="kg-slots">'+cl.map(function(c){return '<div><b>Lớp '+esc(c.name)+'</b><span>'+esc(daysTxt(l))+'</span><span>'+esc(slotTxt(c))+'</span></div>';}).join("")+'</div>'+
      '<ul class="kg-rules"><li><b>Học trực tuyến qua Google Meet</b> theo đúng lịch cố định mỗi tuần.</li><li><b>Một đường link cố định</b> cho cả khóa, được gửi trong nhóm lớp. Không chia sẻ link ra bên ngoài.</li><li><b>Tắt mic khi không phát biểu.</b> Muốn phát biểu, hãy giơ tay và chỉ bật mic khi được giáo viên gọi tên.</li></ul>', who));
    cl.forEach(function(c){
      out.push(S("",'<p class="kg-kicker">Đội ngũ giáo viên và trợ giảng</p><h2>Lớp '+esc(c.name)+'</h2><p class="kg-sub">'+esc(daysTxt(l))+' · '+esc(slotTxt(c))+'</p><p class="kg-head">Chủ nhiệm khối: <b>'+esc(c.head)+'</b></p><div class="kg-teach">'+
        c.d.map(function(x,i){return '<div><span class="kg-day">'+esc(l.days[i])+'</span><b>'+esc(x.s)+'</b><p class="kg-gv">GV '+esc(x.gv)+'</p><p class="kg-tg">Trợ giảng: '+esc(x.tg||"Đang cập nhật")+'</p></div>';}).join("")+
        '</div><p>Trợ giảng đồng hành suốt khóa: trả lời thắc mắc, nhắc nhở học viên tham gia đúng quy định của lớp và hướng dẫn thêm cho bạn nào chưa hiểu bài.</p>', who));
    });
    out.push(S("",'<p class="kg-kicker">Học tập và kết nối</p><h2>Công cụ hỗ trợ học tập</h2>'+toolsHTML()+'<p>Mỗi lớp còn có nhóm Messenger riêng để nhận thông báo, link học và bài tập.</p>', who));
    out.push(S("",'<p class="kg-kicker">Giá trị cốt lõi</p><h2>Tinh thần đồng hành</h2>'+valuesHTML(), who));
    out.push(S("kg-cover",'<span class="kg-big-kanji jp-accent">'+l.kanji+'</span><p class="kg-kicker">Hành trình bắt đầu từ hôm nay</p><h1>Cùng chinh phục '+l.code+'</h1><p class="kg-lead">Cảm ơn các bạn đã tin tưởng và đồng hành cùng dự án Cống hiến. Chúc tất cả học viên học tập thật tốt, giữ vững tinh thần chăm chỉ và cùng nhau chinh phục JLPT '+l.code+' vào tháng 7 năm 2027.</p>', who));
    return out;
  }
  function fit(){ var w=window.innerWidth, h=window.innerHeight, k=Math.min(w/1600,h/900); stage.style.transform="translate(-50%,-50%) scale("+k+")"; }
  function go(i){
    idx = Math.max(0, Math.min(slides.length-1, i));
    track.querySelectorAll(".kg-slide").forEach(function(s,j){ s.classList.toggle("is-on", j===idx); });
    deck.querySelector(".kg-count").textContent = (idx+1)+" / "+slides.length;
  }
  function openDeck(code, cname){
    slides = build(code, cname); track.innerHTML = slides.join("");
    track.querySelectorAll(".kg-pg").forEach(function(p,j){ p.textContent = String(j+1).padStart(2,"0"); });
    deck.hidden = false; document.body.classList.add("kg-noscroll"); fit(); go(0);
    try{ if(deck.requestFullscreen) deck.requestFullscreen().catch(function(){}); }catch(e){}
  }
  function closeDeck(){
    deck.hidden = true; document.body.classList.remove("kg-noscroll");
    try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
  }
  window.addEventListener("resize", function(){ if(!deck.hidden) fit(); });
  deck.querySelector("[data-k=prev]").addEventListener("click", function(){ go(idx-1); });
  deck.querySelector("[data-k=next]").addEventListener("click", function(){ go(idx+1); });
  deck.querySelector("[data-k=close]").addEventListener("click", closeDeck);
  deck.querySelector("[data-k=full]").addEventListener("click", function(){
    try{ if(document.fullscreenElement) document.exitFullscreen(); else deck.requestFullscreen().catch(function(){}); }catch(e){}
  });
  stage.addEventListener("click", function(e){ if(e.target.closest("a,button,table")) return; go(idx + (e.clientX < window.innerWidth/3 ? -1 : 1)); });
  document.addEventListener("keydown", function(e){
    if(deck.hidden) return;
    if(["ArrowRight","PageDown"," ","Enter"].indexOf(e.key)>=0){ e.preventDefault(); go(idx+1); }
    else if(["ArrowLeft","PageUp","Backspace"].indexOf(e.key)>=0){ e.preventDefault(); go(idx-1); }
    else if(e.key==="Home"){ go(0); } else if(e.key==="End"){ go(slides.length-1); }
    else if(e.key==="Escape" && !document.fullscreenElement){ closeDeck(); }
    else if(e.key==="f"||e.key==="F"){ try{ if(document.fullscreenElement) document.exitFullscreen(); else deck.requestFullscreen().catch(function(){}); }catch(err){} }
  });
  window.KGopenDeck = openDeck;
})();
