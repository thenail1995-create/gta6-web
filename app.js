// Web hướng dẫn GTA 6 · Săn Game — tick lưu trên máy, tìm nhanh, xem ảnh lớn
(function(){
  var LS='sg-gta6-tick';
  function doc(){try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return {}}}
  function ghi(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}

  // Ô tick món dễ mất + nút tròn nhiệm vụ: nhớ trên điện thoại người chơi
  function capNhatTienDo(){
    document.querySelectorAll('[data-tien-do]').forEach(function(box){
      var nhom=box.getAttribute('data-tien-do');
      var tat=document.querySelectorAll('[data-nhom="'+nhom+'"]');
      var xong=0; tat.forEach(function(el){ if(el.classList.contains('xong')||el.checked) xong++; });
      box.querySelector('b').textContent=xong+' / '+tat.length;
      box.querySelector('.bar i').style.width=(tat.length? (100*xong/tat.length):0)+'%';
    });
  }
  var s=doc();
  document.querySelectorAll('input[data-id]').forEach(function(el){
    var id=el.getAttribute('data-id');
    el.checked=!!s[id]; el.closest('li').classList.toggle('da',el.checked);
    el.addEventListener('change',function(){var o=doc();o[id]=el.checked;ghi(o);el.closest('li').classList.toggle('da',el.checked);capNhatTienDo();});
  });
  document.querySelectorAll('button.o[data-id]').forEach(function(el){
    var id=el.getAttribute('data-id');
    el.classList.toggle('xong',!!s[id]);
    el.setAttribute('aria-pressed',!!s[id]);
    el.addEventListener('click',function(){var o=doc();o[id]=!o[id];ghi(o);el.classList.toggle('xong',o[id]);el.setAttribute('aria-pressed',o[id]);capNhatTienDo();});
  });
  capNhatTienDo();

  // Xem ảnh lớn (bản 1920px)
  var xem=document.createElement('div'); xem.className='xem';
  xem.innerHTML='<button class="dong" aria-label="Đóng">×</button><img alt="">';
  document.body.appendChild(xem);
  xem.addEventListener('click',function(){xem.classList.remove('mo')});
  document.querySelectorAll('.hinh[data-lon],.anh[data-lon]').forEach(function(f){
    f.addEventListener('click',function(){xem.querySelector('img').src=f.getAttribute('data-lon');xem.querySelector('img').alt=f.querySelector('img').alt;xem.classList.add('mo');});
  });

  // Tìm nhanh (chỉ mục /tim.json)
  var o=document.querySelector('#tim'); if(!o) return;
  var kq=document.querySelector('#ket-qua'), dl=null;
  function bo(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d')}
  o.addEventListener('focus',function(){ if(!dl) fetch('/tim.json').then(function(r){return r.json()}).then(function(j){dl=j.map(function(x){x.k=bo(x.t+' '+(x.g||''));return x})}); });
  o.addEventListener('input',function(){
    if(!dl) return; var q=bo(o.value.trim()); if(q.length<2){kq.innerHTML='';return;}
    var tu=q.split(/\s+/);
    var r=dl.filter(function(x){return tu.every(function(t){return x.k.indexOf(t)>-1})}).slice(0,8);
    kq.textContent='';
    function dong(href,nhan,chu){var a=document.createElement('a'); if(href) a.setAttribute('href',href); var s=document.createElement('small'); s.textContent=nhan; a.appendChild(s); a.appendChild(document.createTextNode(chu)); kq.appendChild(a);}
    r.forEach(function(x){dong(x.u,x.l,x.t)});
    if(!r.length) dong(null,'Không thấy','Thử gõ tên xe, súng hoặc nhiệm vụ khác');
  });
})();
