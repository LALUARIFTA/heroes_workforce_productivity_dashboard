    /* =========================================================================
       1. UTILITIES, SECURITY & FALLBACKS
    ========================================================================= */
    const STORAGE_KEY = 'heroes_dashboard_v1';

    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function getInitials(name) {
      if (!name) return 'HR';
      const parts = String(name).trim().split(/\s+/);
      return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase();
    }

    function avatarFallback(img, name) {
      if (!img) return;
      img.onerror = null;
      const initials = getInitials(name);
      const colors = ['#4F46E5', '#F59E0B', '#0EA5E9', '#10B981', '#8B5CF6', '#EC4899'];
      let hash = 0;
      for (let i = 0; i < (name || '').length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
      const bg = colors[Math.abs(hash) % colors.length];
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-size="28" font-weight="700">${escapeHtml(initials)}</text></svg>`;
      img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-[#0F172A] text-white border-emerald-500/40',
        error: 'bg-rose-600 text-white border-rose-400/40',
        info: 'bg-[#4F46E5] text-white border-indigo-300/40',
      };
      const iconName = type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check-circle-2';
      toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl border shadow-lg text-[13px] font-medium animate-enter ${styles[type] || styles.success}`;
      toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(message)}</span>`;
      container.appendChild(toast);
      if (window.lucide) lucide.createIcons();
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 250);
      }, 3000);
    }

    function generateId(prefix) {
      return prefix + '-' + Math.random().toString(36).slice(2, 8);
    }

    function animateCountUp(el, targetValue, suffix = '', decimals = 0) {
      if (!el) return;
      const duration = 550;
      const startTime = performance.now();
      const startValue = 0;
      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startValue + (targetValue - startValue) * eased;
        const formatted = decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString('en-US');
        el.textContent = formatted + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

