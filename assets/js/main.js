/* ============================================================
   Donate Page — 打赏页面交互
   二维码弹窗 / 图片缺失提示 / 保存下载
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 配置 ----------
     图片放到 image/ 目录：
       image/wechat.png  微信收款码
       image/alipay.png  支付宝收款码
   */
  var QRCODES = {
    wechat: { file: 'image/wechat.png', name: '微信支付', tool: '微信' },
    alipay: { file: 'image/alipay.png', name: '支付宝', tool: '支付宝' }
  };

  var modal = document.getElementById('modal');
  var modalTitle = document.getElementById('modal-title');
  var modalTip = modal.querySelector('.modal-tip strong');
  var qrcodeImg = document.getElementById('modal-qrcode');
  var placeholder = document.getElementById('qrcode-placeholder');
  var downloadBtn = document.getElementById('modal-download');

  var current = null;

  /* ---------- 弹窗开关 ---------- */
  function openModal(key) {
    var cfg = QRCODES[key];
    if (!cfg) return;

    current = key;
    modalTitle.textContent = cfg.name;
    modalTip.textContent = cfg.tool;
    downloadBtn.href = cfg.file;
    downloadBtn.download = cfg.file.split('/').pop();

    // 重置图片状态
    placeholder.hidden = true;
    qrcodeImg.hidden = false;
    qrcodeImg.src = cfg.file;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // 延迟清空 src，避免关闭动画期间闪烁
    setTimeout(function () {
      if (!modal.classList.contains('open')) {
        qrcodeImg.removeAttribute('src');
      }
    }, 260);
  }

  /* ---------- 事件绑定 ---------- */
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openModal(btn.getAttribute('data-open'));
    });
  });

  // 点击卡片任意处打开对应弹窗
  document.querySelectorAll('.donate-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-target'));
    });
  });

  document.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // 二维码加载失败：显示提示（图片未放入 image/ 目录）
  qrcodeImg.addEventListener('error', function () {
    qrcodeImg.hidden = true;
    placeholder.hidden = false;
  });

  // 阻止弹窗内点击冒泡到遮罩
  modal.querySelector('.modal-panel').addEventListener('click', function (e) {
    e.stopPropagation();
  });

  /* ---------- 页脚年份 ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
