/*
  AuthSession - small browser-friendly SSO/session helper
  - Stores canonical session at localStorage key 'vibeX_user_session'
  - Also writes legacy 'user' for backwards compatibility
  - Exposes: get(), set(session), clear(), onChange(cb), migrateLegacyUser()
  - Emits window 'authchange' event on changes and listens to storage events for cross-tab sync
*/
(function(){
  const KEY = 'vibeX_user_session';
  function nowISO(){ return new Date().toISOString(); }

  function safeParse(v){ try { return JSON.parse(v||'null'); } catch(e){ return null; } }

  function get(){
    return safeParse(localStorage.getItem(KEY)) || null;
  }

  function set(session){
    if(!session || typeof session !== 'object') return;
    const base = Object.assign({}, session);
    if(!base.sessionId) base.sessionId = 'vx-' + Date.now() + '-' + Math.random().toString(36).slice(2,9);
    base.loginTime = base.loginTime || nowISO();
    base.lastActivity = nowISO();
    try {
      localStorage.setItem(KEY, JSON.stringify(base));
      // write legacy key for pages that still read 'user'
      localStorage.setItem('user', JSON.stringify(base));
    } catch(e){ console.warn('AuthSession: write failed', e); }
    // dispatch in-window event
    try { window.dispatchEvent(new Event('authchange')); } catch(e){}
    return base;
  }

  function clear(){
    try { localStorage.removeItem(KEY); localStorage.removeItem('user'); } catch(e){}
    try { window.dispatchEvent(new Event('authchange')); } catch(e){}
  }

  function onChange(cb){
    if(typeof cb !== 'function') return;
    // storage events fire on other windows; authchange used for same-window
    window.addEventListener('storage', (e)=>{
      if(e.key === KEY || e.key === 'user') cb(get());
    });
    window.addEventListener('authchange', ()=>{ cb(get()); });
    // call immediately with current session
    try { cb(get()); } catch(e){}
  }

  function migrateLegacyUser(){
    try {
      const existing = localStorage.getItem(KEY);
      if(existing) return; // nothing to do
      const legacy = safeParse(localStorage.getItem('user'));
      if(legacy && legacy.uid) {
        const session = set(Object.assign({}, legacy, {
          migratedFromLegacy: true
        }));
        return session;
      }
    } catch(e){ console.warn('AuthSession.migrateLegacyUser failed', e); }
    return null;
  }

  // Expose globally
  window.AuthSession = {
    get, set, clear, onChange, migrateLegacyUser
  };

  // keep lastActivity updated on interactions
  document.addEventListener('click', ()=>{
    const s = get(); if(s){ s.lastActivity = nowISO(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
  }, {passive:true});

})();
