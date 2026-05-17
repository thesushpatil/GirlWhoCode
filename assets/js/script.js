(function() {

  /* ── Scroll animations ── */
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('gwc-visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.gwc-program-card, .gwc-stat-card, .gwc-gallery-left, .gwc-timeline-item'
  ).forEach(function(el) {
    observer.observe(el);
  });

  /* ── Hamburger Menu ── */
  var hamburger = document.getElementById('gwc-hamburger');
  var navLinks = document.querySelector('.gwc-nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* ── Footer signup button ── */
  var signupBtn = document.querySelector('.gwc-btn-signup');
  if (signupBtn) {
    signupBtn.addEventListener('click', function() {
      var emailEl = document.querySelector('.gwc-email-field');
      var email = emailEl ? emailEl.value.trim() : '';
      if (email && email.indexOf('@') > -1) {
        alert('Thank you for signing up! Check your inbox soon.');
        if (emailEl) emailEl.value = '';
      } else {
        if (emailEl) {
          emailEl.style.borderBottomColor = '#ff6b6b';
          setTimeout(function() {
            emailEl.style.borderBottomColor = 'rgba(255,255,255,.5)';
          }, 2000);
        }
      }
    });
  }

  /* ── Smooth scroll for nav links ── */
  document.querySelectorAll(
    '.gwc-wrap a[href^="/#gwc-"], .gwc-wrap a[href^="#gwc-"]'
  ).forEach(function(a) {
    a.addEventListener('click', function(e) {
      if (window.location.pathname !== '/' && a.getAttribute('href').startsWith('/#')) {
        return;
      }
      var targetId = a.getAttribute('href').split('#')[1];
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── Radio dot visibility (footer) ── */
  document.querySelectorAll('.gwc-radio-item input[type=radio]').forEach(function(radio) {
    radio.addEventListener('change', function() {
      document.querySelectorAll('.gwc-radio-circle').forEach(function(circle) {
        circle.style.borderColor = 'rgba(255,255,255,.6)';
      });
      var parent = radio.closest('.gwc-radio-item');
      if (parent) {
        var circle = parent.querySelector('.gwc-radio-circle');
        if (circle) circle.style.borderColor = '#fff';
      }
    });
  });

  /* ────────────────────────────────────────────
     DONATE PAGE INTERACTIVITY
  ──────────────────────────────────────────── */

  var impactMessages = {
    25:  '$25/month gives one student a full month of access to our learning platform.',
    50:  '$50/month covers Club materials for up to 20 students each meeting.',
    100: '$100/month provides a full year of coding education for one girl.',
    250: '$250/month supports one student through our full Summer Immersion Program.',
    500: '$500/month helps launch a new Girls Who Code Club in an underserved community.'
  };
  var impactMessagesOnce = {
    25:  'A one-time gift of $25 gives one student a month of access to our learning platform.',
    50:  'A one-time gift of $50 covers Club materials for a full meeting of up to 20 students.',
    100: 'A one-time gift of $100 provides coding education for one girl for an entire year.',
    250: 'A one-time gift of $250 supports one student through our Summer Immersion Program.',
    500: 'A one-time gift of $500 helps launch a new Girls Who Code Club in your community.'
  };

  var currentFreq    = 'monthly';
  var currentAmount  = 100;
  var impactTextEl   = document.getElementById('gwc-impact-text');
  var customWrap     = document.getElementById('gwc-custom-amount-wrap');
  var customInput    = document.getElementById('gwc-custom-amount');

  function updateImpactNote(amount, freq) {
    if (!impactTextEl) return;
    var msgs = (freq === 'monthly') ? impactMessages : impactMessagesOnce;
    impactTextEl.textContent = msgs[amount] || ('Your ' + (freq === 'monthly' ? 'monthly ' : '') + '$' + amount + ' gift makes a real difference for girls in tech.');
  }

  document.querySelectorAll('.gwc-freq-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.gwc-freq-btn').forEach(function(b) {
        b.classList.remove('gwc-freq-btn--active');
      });
      btn.classList.add('gwc-freq-btn--active');
      currentFreq = btn.getAttribute('data-freq');
      updateImpactNote(currentAmount, currentFreq);
    });
  });

  document.querySelectorAll('.gwc-amount-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.gwc-amount-btn').forEach(function(b) {
        b.classList.remove('gwc-amount-btn--active');
      });
      btn.classList.add('gwc-amount-btn--active');

      var val = btn.getAttribute('data-amount');
      if (val === 'custom') {
        if (customWrap) customWrap.style.display = 'block';
        if (customInput) customInput.focus();
        currentAmount = 0;
        if (impactTextEl) impactTextEl.textContent = 'Enter your custom amount above.';
      } else {
        if (customWrap) customWrap.style.display = 'none';
        currentAmount = parseInt(val, 10);
        updateImpactNote(currentAmount, currentFreq);
      }
    });
  });

  if (customInput) {
    customInput.addEventListener('input', function() {
      var val = parseInt(customInput.value, 10);
      if (val && val > 0) {
        currentAmount = val;
        updateImpactNote(currentAmount, currentFreq);
      }
    });
  }

  var donateSubmit = document.getElementById('gwc-donate-submit');
  if (donateSubmit) {
    donateSubmit.addEventListener('click', function() {
      var emailInput = donateSubmit.closest('.gwc-donate-left')
        ? donateSubmit.closest('.gwc-donate-left').querySelector('input[type="email"]')
        : null;
      var email = emailInput ? emailInput.value.trim() : '';
      var amount = currentAmount;

      if (!email || email.indexOf('@') === -1) {
        if (emailInput) {
          emailInput.style.borderBottomColor = '#ff6b6b';
          setTimeout(function() { emailInput.style.borderBottomColor = 'rgba(13,46,78,.25)'; }, 2000);
        }
        return;
      }
      if (!amount || amount <= 0) {
        alert('Please select or enter a donation amount.');
        return;
      }
      alert('Thank you for your ' + (currentFreq === 'monthly' ? 'monthly ' : '') + '$' + amount + ' donation! You will receive a receipt at ' + email + '.');
    });
  }

  document.querySelectorAll('.gwc-amount-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var val = parseInt(btn.getAttribute('data-amount'), 10);
      document.querySelectorAll('.gwc-donate-impact-item').forEach(function(item) {
        item.classList.remove('gwc-donate-impact-item--highlighted');
      });
      document.querySelectorAll('.gwc-donate-impact-item').forEach(function(item) {
        var amtEl = item.querySelector('.gwc-donate-impact-amount');
        if (amtEl && amtEl.textContent.trim() === '$' + val) {
          item.classList.add('gwc-donate-impact-item--highlighted');
        }
      });
    });
  });

  updateImpactNote(100, 'monthly');

  /* ── Video Trigger ── */
  var videoSection = document.getElementById("video-trigger");
  if (videoSection) {
      videoSection.addEventListener("click", function() {
          var videoSrc = this.getAttribute("data-video-src");
          this.innerHTML = '<iframe width="100%" height="100%" src="' + videoSrc + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="display:block;"></iframe>';
      });
  }

})();