/* ==========================================================================
   京东物流官网首页复刻 —— 交互脚本（课程作业，非官方）
   纯原生 JS：Banner 轮播、服务分类切换、行业切换、数字滚动、回到顶部等
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.SITE_DATA || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------------- 轻提示 ---------------- */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg, ms) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, ms || 2200);
  }

  /* ---------------- 顶部导航 ---------------- */
  function renderNav() {
    var nav = $('#mainNav');
    if (!nav) return;
    var html = '';
    (DATA.nav || []).forEach(function (item) {
      var cls = 'nav-item' + (item.active ? ' is-active' : '');
      html += '<div class="' + cls + '">';
      html += '<a class="nav-link" href="' + item.href + '"' +
        (item.href.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + item.name + '</a>';
      if (item.menu === 'services') {
        html += '<div class="drop-menu"><div class="drop-inner">';
        html += '<div class="drop-col"><div class="drop-head">物流服务</div>';
        (DATA.services || []).slice(0, 5).forEach(function (s) {
          html += '<a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '</a>';
        });
        html += '</div><div class="drop-col"><div class="drop-head">&nbsp;</div>';
        (DATA.services || []).slice(5).forEach(function (s) {
          html += '<a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '</a>';
        });
        html += '</div><div class="drop-col"><div class="drop-head">热门行业</div>';
        (DATA.industries || []).slice(0, 4).forEach(function (s) {
          html += '<a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '解决方案</a>';
        });
        html += '</div></div></div>';
      }
      if (item.menu === 'industries') {
        html += '<div class="drop-menu"><div class="drop-inner">';
        html += '<div class="drop-col"><div class="drop-head">行业解决方案</div>';
        (DATA.industries || []).slice(0, 3).forEach(function (s) {
          html += '<a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '解决方案</a>';
        });
        html += '</div><div class="drop-col"><div class="drop-head">&nbsp;</div>';
        (DATA.industries || []).slice(3).forEach(function (s) {
          html += '<a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '解决方案</a>';
        });
        html += '</div></div></div>';
      }
      html += '</div>';
    });
    nav.innerHTML = html;
  }

  /* ---------------- 头部滚动状态 ---------------- */
  function initHeader() {
    var header = $('#siteHeader');
    var onScroll = function () {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Banner 轮播 ---------------- */
  function initBanner() {
    var slides = $$('#bannerSlides .slide');
    var pager = $('#bannerPager');
    if (!slides.length || !pager) return;

    var index = 0;
    var timer = null;
    var DURATION = 6000;

    pager.innerHTML = slides.map(function (_, i) {
      return '<button class="bullet' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" aria-label="第 ' + (i + 1) + ' 屏"></button>';
    }).join('');

    var bullets = $$('.bullet', pager);

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === index); });
      bullets.forEach(function (b, k) {
        b.classList.remove('is-active');
        // 重置进度条动画
        void b.offsetWidth;
        b.classList.toggle('is-active', k === index);
      });
      var video = $('video', slides[index]);
      if (video && video.play) { try { video.play(); } catch (e) { /* ignore */ } }
    }

    function start() {
      stop();
      timer = setInterval(function () { go(index + 1); }, DURATION);
    }
    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    pager.addEventListener('click', function (e) {
      var b = e.target.closest('.bullet');
      if (!b) return;
      go(Number(b.dataset.i));
      start();
    });

    var banner = $('#banner');
    banner.addEventListener('mouseenter', stop);
    banner.addEventListener('mouseleave', start);

    go(0);
    start();
  }

  /* ---------------- 物流服务分类 ---------------- */
  var SVC_PAGE = 5;          // 每次左右平移 5 个分类
  var svcIndex = 0;
  var svcOffset = 0;

  function renderServiceTabs() {
    var box = $('#serviceTabs');
    if (!box) return;
    box.innerHTML = (DATA.services || []).map(function (s, i) {
      return '' +
        '<div class="service-tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '">' +
          '<div class="service-con">' +
            '<img src="assets/img/tab-' + s.key + '.png" alt="' + s.name + '">' +
            '<span class="label">' + s.name + '</span>' +
          '</div>' +
          '<div class="active-bar"></div>' +
        '</div>';
    }).join('');
  }

  function serviceContentHtml(s) {
    var cols = s.columns || [];
    var items = '';
    cols.forEach(function (col) {
      if (!s.single && col.title) {
        items += '<div class="svc-link is-title">' + col.title + '</div>';
      }
      col.links.forEach(function (l) {
        items += '<a class="svc-link" href="https://www.jdl.com' + l.link + '" target="_blank" rel="noopener">' + l.title + '</a>';
      });
    });

    return '' +
      '<div class="svc-head anim-up">' +
        '<h2 class="svc-title"><a href="https://www.jdl.com' + s.link + '" target="_blank" rel="noopener">' + s.name + '</a></h2>' +
        '<p class="svc-desc">' + s.desc + '</p>' +
      '</div>' +
      '<div class="svc-card anim-up">' +
        '<div class="svc-cards">' +
          '<div class="svc-body">' +
            '<div class="svc-col-head">' +
              '<div class="icon-title"><span class="ico"></span><h3 class="name">产品服务</h3></div>' +
            '</div>' +
            '<div class="svc-list' + (s.single ? ' single-column' : '') + '">' + items + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<a class="svc-btn anim-up" href="https://www.jdl.com/ecology/cooperation" target="_blank" rel="noopener">' +
        '<span>立即咨询</span><i class="chev chev-right"></i>' +
      '</a>' +
      '<img class="svc-image anim-diag" src="' + s.img + '" alt="' + s.name + '">';
  }

  function setService(i, scrollIntoView) {
    var list = DATA.services || [];
    if (!list.length) return;
    svcIndex = Math.max(0, Math.min(list.length - 1, i));
    $$('#serviceTabs .service-tab').forEach(function (el, k) {
      el.classList.toggle('is-active', k === svcIndex);
    });
    var box = $('#serviceContent');
    box.innerHTML = serviceContentHtml(list[svcIndex]);

    if (scrollIntoView !== false) {
      var tab = $$('#serviceTabs .service-tab')[svcIndex];
      if (tab) {
        var left = tab.offsetLeft;
        var right = left + tab.offsetWidth;
        var view = 13.64 * (window.innerWidth / 20);
        if (left < svcOffset) setOffset(left);
        else if (right > svcOffset + view) setOffset(right - view);
      }
    }
  }

  function setOffset(px) {
    var tabs = $('#serviceTabs');
    if (!tabs) return;
    var view = 13.64 * (window.innerWidth / 20);
    var max = Math.max(0, tabs.scrollWidth - view);
    svcOffset = Math.max(0, Math.min(max, px));
    tabs.style.transform = 'translateX(' + (-svcOffset) + 'px)';
    var prev = $('#tabsPrev');
    var next = $('#tabsNext');
    if (prev) prev.classList.toggle('is-disabled', svcOffset <= 1);
    if (next) next.classList.toggle('is-disabled', svcOffset >= max - 1);
  }

  function initServices() {
    renderServiceTabs();
    setService(0, false);
    setOffset(0);

    $('#serviceTabs').addEventListener('click', function (e) {
      var tab = e.target.closest('.service-tab');
      if (!tab) return;
      setService(Number(tab.dataset.i));
    });

    $('#tabsPrev').addEventListener('click', function () {
      var step = 2.73 * SVC_PAGE * (window.innerWidth / 20);
      setOffset(svcOffset - step);
    });
    $('#tabsNext').addEventListener('click', function () {
      var step = 2.73 * SVC_PAGE * (window.innerWidth / 20);
      setOffset(svcOffset + step);
    });

    window.addEventListener('resize', function () { setOffset(0); });
  }

  /* ---------------- 行业解决方案 ---------------- */
  function renderIndustryTabs() {
    var box = $('#industryTabs');
    if (!box) return;
    box.innerHTML = (DATA.industries || []).map(function (s, i) {
      return '' +
        '<div class="ind-tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '">' +
          '<span class="name">' + s.name + '</span>' +
          '<div class="panel">' +
            '<img class="tab-icon" src="' + s.icon + '" alt="' + s.name + '">' +
            '<div class="more">了解更多<i class="arrow"></i></div>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  function setIndustry(i) {
    var list = DATA.industries || [];
    if (!list.length) return;
    var s = list[i];
    var section = $('#industrySection');
    section.style.backgroundImage = 'url("' + s.bg + '")';
    $('#industryTitle').textContent = s.name;
    $('#industryDesc').textContent = s.desc;
    $('#industryFeatures').innerHTML = (s.features || []).map(function (f) {
      return '<li class="anim-up">' + f + '</li>';
    }).join('');
    $('#industryTitle').classList.remove('anim-up');
    void $('#industryTitle').offsetWidth;
    $('#industryTitle').classList.add('anim-up');
    $('#industryDesc').classList.remove('anim-up');
    void $('#industryDesc').offsetWidth;
    $('#industryDesc').classList.add('anim-up');
    $$('#industryTabs .ind-tab').forEach(function (el, k) {
      el.classList.toggle('is-active', k === i);
    });
  }

  function initIndustry() {
    renderIndustryTabs();
    setIndustry(0);
    $('#industryTabs').addEventListener('click', function (e) {
      var tab = e.target.closest('.ind-tab');
      if (!tab) return;
      setIndustry(Number(tab.dataset.i));
    });
  }

  /* ---------------- 物流网络数字 ---------------- */
  function formatNum(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function renderStats() {
    var box = $('#stats');
    if (!box) return;
    box.innerHTML = (DATA.stats || []).map(function (s, i) {
      return '' +
        '<div class="stat">' +
          '<div class="num"><span class="value" data-value="' + s.value + '" data-comma="' + (s.comma ? 1 : 0) + '">0</span>' +
            '<span class="desc">' + s.unit + '</span></div>' +
          '<div class="detail">' + s.desc + '</div>' +
        '</div>';
    }).join('');
  }

  function initStats() {
    renderStats();
    var values = $$('#stats .value');
    var done = false;

    function run() {
      if (done) return;
      done = true;
      var t0 = performance.now();
      var DUR = 1400;
      function frame(now) {
        var p = Math.min(1, (now - t0) / DUR);
        var e = 1 - Math.pow(1 - p, 3);
        values.forEach(function (v) {
          var target = Number(v.dataset.value);
          var n = target * e;
          v.textContent = v.dataset.comma === '1' ? formatNum(n) : String(Math.round(n));
        });
        if (p < 1) requestAnimationFrame(frame);
        else values.forEach(function (v) {
          var target = Number(v.dataset.value);
          v.textContent = v.dataset.comma === '1' ? formatNum(target) : String(target);
        });
      }
      requestAnimationFrame(frame);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { run(); io.disconnect(); } });
      }, { threshold: 0.25 });
      io.observe($('#stats'));
    } else {
      run();
    }
  }

  /* ---------------- 网络能力按钮进场 ---------------- */
  function initBounce() {
    var box = $('.network-features');
    if (!box) return;
    if (!('IntersectionObserver' in window)) { box.classList.add('is-in'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { box.classList.add('is-in'); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(box);
  }

  /* ---------------- 新闻动态 ---------------- */
  function renderNews() {
    var box = $('#newsList');
    if (!box) return;
    var html = (DATA.news || []).map(function (n) {
      return '' +
        '<a class="news-card" href="' + n.link + '" target="_blank" rel="noopener">' +
          '<div class="card-main">' +
            '<img class="card-image" src="' + n.img + '" alt="">' +
            '<span class="tag">新闻</span>' +
            '<div class="hover-mask">' +
              '<div class="detail-btn">查看详情<i class="chev chev-right"></i></div>' +
            '</div>' +
            '<span class="date">' + n.date + '</span>' +
          '</div>' +
          '<h3 class="title">' + n.title + '</h3>' +
        '</a>';
    }).join('');
    html += '' +
      '<div class="more-card">' +
        '<a class="more-btn" href="https://www.jdl.com/news/list" target="_blank" rel="noopener">更多新闻<i class="chev chev-right"></i></a>' +
        '<a class="more-btn" href="https://www.jdl.com/activities" target="_blank" rel="noopener">更多活动<i class="chev chev-right"></i></a>' +
      '</div>';
    box.innerHTML = html;
  }

  /* ---------------- 运单查询 ---------------- */
  function initSearch() {
    var input = $('#waybillInput');
    var btn = $('#waybillSubmit');
    if (!btn) return;

    function query() {
      var v = (input.value || '').trim();
      if (!v) {
        toast('请输入运单号或包裹号');
        input.focus();
        return;
      }
      if (!/^[A-Za-z0-9-]{6,40}$/.test(v)) {
        toast('运单号格式有误，请检查后重试');
        return;
      }
      btn.textContent = '查询中';
      setTimeout(function () {
        btn.textContent = '查快递';
        toast('演示页面：运单「' + v + '」暂未接入真实查询接口');
      }, 900);
    }

    btn.addEventListener('click', query);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') query();
    });
  }

  /* ---------------- 回到顶部 / 侧边栏 ---------------- */
  function initSidebar() {
    var top = $('#backTop');
    if (top) {
      top.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    $$('.sidebar-item').forEach(function (el) {
      if ($('.pop-qiwei', el)) return;
      el.addEventListener('click', function () {
        toast('演示页面：客服与商务合作入口为示意交互');
      });
    });
  }

  /* ---------------- 初始化 ---------------- */
  function boot() {
    renderNav();
    initHeader();
    initBanner();
    initServices();
    initIndustry();
    initStats();
    initBounce();
    renderNews();
    initSearch();
    initSidebar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
