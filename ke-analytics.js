(() => {
  const id = 'G-CWD4Z1TZ24', key = 'kurashi-ga-choice';
  const panel = document.getElementById('ke-privacy');
  const status = panel.querySelector('span');
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  function display() {
    status.textContent = choice === 'yes' ? '許可中' : choice === 'no' ? '拒否中' : '未選択（停止中）';
    panel.open = !choice;
  }
  let started = false;
  function start() {
    if (started || location.hostname !== 'eijitamura610.github.io') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    tag('js', new Date());
    tag('config', id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_path:'/kurashi-erabi/', cookie_prefix:'kurashi', cookie_domain:'none',
      page_location:location.origin + location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (choice === 'yes' && a && /^https?:$/.test(a.protocol) && a.hostname !== location.hostname)
        tag('event','outbound_click',{link_domain:a.hostname});
    }, true);
  }
  function apply(value) {
    choice = value;
    window['ga-disable-' + id] = choice !== 'yes';
    display();
    if (choice === 'yes') start();
    else for (const item of document.cookie.split(';')) {
      const name = item.trim().split('=')[0];
      if (name.startsWith('kurashi_ga')) document.cookie = name + '=; Max-Age=0; Path=/kurashi-erabi/';
    }
  }
  panel.querySelectorAll('button').forEach(button => button.onclick = () => {
    try { localStorage.setItem(key,button.value); } catch {}
    apply(button.value);
    panel.querySelector('summary').focus();
  });
  window.addEventListener('storage', e => {if (!e.key || e.key === key) apply(e.newValue);});
  apply(choice);
})();
