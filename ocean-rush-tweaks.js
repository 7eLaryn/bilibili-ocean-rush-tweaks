/**
 * 无限推币机 · OCEAN RUSH — 控制台数值修改脚本
 *
 * 用法：在游戏 iframe（www.bilibilitoy.com 的 index.html）的开发者控制台粘贴执行。
 * 原理：拦截游戏自身的 JSON.stringify 存档序列化，在快照落盘前写入数值；
 *      再通过切换两次静音触发游戏自己的存档，随后照常刷新页面即可。
 *
 * 本项目与游戏作者及哔哩哔哩无关，仅供学习与个人娱乐，请勿用于破坏排行榜公平性。
 * MIT License · Copyright (c) 2026 7eLaryn
 */
(() => {
  const nativeStringify = JSON.stringify.bind(JSON);

  JSON.stringify = function (value, ...args) {
    if (value && value.profile && Array.isArray(value.coins) && value.profile.gear) {
      // 钱包：存档校验允许的 128 位十进制上限，页面显示 9999涧载载。
      value.profile.balance = '9'.repeat(128);
      value.profile.lifetime = value.profile.balance;

      // 连击：最高连击取安全整数上限；当前连击留出增长余量，避免每次 +1 溢出。
      value.combo = 9007000000000000;
      value.comboTTL = 2.65;
      value.profile.best = Number.MAX_SAFE_INTEGER;
    }
    return nativeStringify(value, ...args);
  };

  // 连续切换两次静音只是为了触发游戏自身保存，最终静音状态保持不变。
  const volume = document.getElementById('volume');
  volume.click();
  setTimeout(() => volume.click(), 300);
})();
