/* Socket.IO connection factory. SERVER_URL (from config.js) points to the backend; empty = same origin. */
(function () {
  'use strict';
  var sock = null;
  window.CPBNet = {
    get: function () {
      if (sock) return sock;
      if (typeof io === 'undefined') return null;
      var url = (window.CPB_CONFIG && window.CPB_CONFIG.SERVER_URL) || undefined;
      sock = io(url, { transports: ['websocket', 'polling'], reconnection: true, reconnectionDelay: 400, reconnectionDelayMax: 3000, timeout: 8000 });
      return sock;
    }
  };
})();
