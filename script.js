
    (function() {
      const greetBtn = document.getElementById('greetBtn');
      const projectCountEl = document.getElementById('projectCount');
      const clientCountEl = document.getElementById('clientCount');
      const yearCountEl = document.getElementById('yearCount');
      const projectItems = document.querySelectorAll('.project-item');

      function animateCounter(element, target, duration = 1500) {
        let start = 0;
        const increment = target / (duration / 16);
        element.innerText = start;
        function update() {
          start += increment;
          if (start < target) {
            element.innerText = Math.floor(start);
            requestAnimationFrame(update);
          } else {
            element.innerText = target;
          }
        }
        requestAnimationFrame(update);
      }

      window.addEventListener('load', function() {
        animateCounter(projectCountEl, 5);
        animateCounter(clientCountEl, 18); 
        animateCounter(yearCountEl, 1.5);        
      });

      projectItems.forEach(item => {
        item.addEventListener('click', function(e) {
          if (e.target.tagName === 'A' || e.target.closest('a')) return;  

          e.preventDefault(); 
          this.classList.toggle('highlight');

          const title = this.querySelector('h3')?.innerText || 'proyek';
          console.log(`💼 proyek "${title}" ${this.classList.contains('highlight') ? 'ditandai' : 'dilepas'}`);
          
          if (this.classList.contains('highlight')) {
            const toast = document.createElement('div');
            toast.innerText = `⭐ ${title} ditandai`;
            toast.style.position = 'fixed'; toast.style.bottom = '20px'; toast.style.left = '50%'; 
            toast.style.transform = 'translateX(-50%)'; toast.style.backgroundColor = '#2563eb'; 
            toast.style.color = 'white'; toast.style.padding = '8px 24px'; toast.style.borderRadius = '40px';
            toast.style.zIndex = 999; toast.style.fontWeight = '600'; toast.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 1500);
          }
        });
      });

      const profilePic = document.querySelector('.profile-pic');
      if (profilePic) {
        profilePic.addEventListener('dblclick', function() {
          this.style.animation = 'none';
          this.offsetHeight; // reflow
          this.style.animation = 'float 4s infinite alternate ease-in-out';
          alert('🌈 animasi dipercepat!');
        });
      }

      // 5. responsive message di console (untuk cek media query)
      window.addEventListener('resize', function() {
        const width = window.innerWidth;
        if (width <= 700) console.log('📱 mode mobile aktif (≤700px)');
        else console.log('🖥️ mode desktop / tablet');
      });

    })();