/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   LOCAL STORE
   -------------------------------------------------------------------------
   No server. Everything the app remembers between visits lives in one
   localStorage key, so a device can be wiped or a record carried on a USB
   stick without any backend.

   This is a reference tool, not a course, so there is no progress to track.
   What is worth keeping is small: which types the user has looked at, which
   they have starred for quick recall, and whether they have acknowledged the
   draft-status notice. The latter matters — it is the app's promise that it
   will never present unreviewed text as approved SOP.
   ========================================================================= */

(function (global) {
  'use strict';

  var KEY = 'amrisk.crashchart.v1';
  var SCHEMA = 1;
  var RECENT_MAX = 8;

  function blank() {
    return { v: SCHEMA, recent: [], bookmarks: [], disclaimerSeen: false };
  }

  function read() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return blank();
      var data = JSON.parse(raw);
      if (!data || data.v !== SCHEMA) return blank();
      if (!Array.isArray(data.recent)) data.recent = [];
      if (!Array.isArray(data.bookmarks)) data.bookmarks = [];
      return data;
    } catch (e) {
      /* Private mode, corrupt JSON or a full quota must not take the app down. */
      return blank();
    }
  }

  function write(data) {
    try {
      global.localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  var listeners = [];
  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) {} }); }

  var Store = {
    onChange: function (fn) { listeners.push(fn); },

    /** Most-recent-first list of aircraft ids. */
    recent: function () { return read().recent.slice(); },

    touch: function (id) {
      var d = read();
      d.recent = [id].concat(d.recent.filter(function (x) { return x !== id; })).slice(0, RECENT_MAX);
      write(d); emit();
    },

    bookmarks: function () { return read().bookmarks.slice(); },

    isBookmarked: function (id) { return read().bookmarks.indexOf(id) !== -1; },

    toggleBookmark: function (id) {
      var d = read();
      var i = d.bookmarks.indexOf(id);
      if (i === -1) d.bookmarks.push(id); else d.bookmarks.splice(i, 1);
      write(d); emit();
      return d.bookmarks.indexOf(id) !== -1;
    },

    disclaimerSeen: function () { return !!read().disclaimerSeen; },

    setDisclaimerSeen: function (v) {
      var d = read();
      d.disclaimerSeen = !!v;
      write(d); emit();
    },

    /** Export the whole record as a JSON string, for backup or review. */
    exportJSON: function () { return JSON.stringify(read(), null, 2); },

    /** Replace the record from an imported JSON string. Returns true on
        success. Corrupt input is rejected rather than half-applied. */
    importJSON: function (text) {
      try {
        var data = JSON.parse(text);
        if (!data || typeof data !== 'object' || data.v !== SCHEMA) return false;
        if (!Array.isArray(data.recent) || !Array.isArray(data.bookmarks)) return false;
        write(data); emit();
        return true;
      } catch (e) {
        return false;
      }
    },

    clear: function () { write(blank()); emit(); }
  };

  global.ARFF_STORE = Store;
})(window);
