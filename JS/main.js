document.addEventListener('DOMContentLoaded', () => {
  // Fetch config.json
  fetch('config.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('✅ Loaded config.json:', data);

      // Update basic info
      document.title = data['page-title'];
      document.getElementById('logo-initial').textContent = data['logo-initial'];
      document.getElementById('brand-name').textContent = data['brand_name'];
      document.getElementById('brand-tagline').textContent = data['brand_tagline'];
      document.getElementById('hero-tagline').textContent = data['hero_tagline'];
      document.getElementById('hero-subtagline').textContent = data['hero_subtagline'];
      document.getElementById('agent-name').textContent = data['agent_name'];
      document.getElementById('agent-title').textContent = data['agent_title'];
      document.getElementById('agent-bio').textContent = data['bio'];
      document.getElementById('profile-image').src = data['profile_image'];

      // Contact info
      document.getElementById('phone').textContent = data['phone'];
      document.getElementById('phone').href = `tel:${data['phone']}`;
      document.getElementById('contact-email').textContent = data['email'];
      document.getElementById('contact-email').href = `mailto:${data['email']}`;

      // Dynamic badges
      const badgesContainer = document.getElementById('badges-container');
      badgesContainer.innerHTML = ''; // Clear any existing badges
      data.badges.forEach(badgeText => {
        const badge = document.createElement('div');
        badge.classList.add('badge');
        badge.textContent = badgeText;
        badgesContainer.appendChild(badge);
      });

      // ✅ Dynamic stats
      const statsContainer = document.getElementById('stats-container');
      statsContainer.innerHTML = ''; // Clear any existing stats

      if (data.stats && Array.isArray(data.stats)) {
        data.stats.forEach(stat => {
          const statDiv = document.createElement('div');
          statDiv.classList.add('stat');
          statDiv.innerHTML = `
            <strong>${stat.count}</strong>
            <span>${stat.label}</span>
          `;
          statsContainer.appendChild(statDiv);
        });

      // --- Dynamic Featured Listings Section ---
      const listingsContainer = document.getElementById('listings-container');
      listingsContainer.innerHTML = ''; // clear any default content

      data.listings.forEach(listing => {
        const article = document.createElement('article');
        article.classList.add('card');
        article.innerHTML = `
          <img src="${listing.image}" alt="${listing.title}">
          <div class="card-body">
            <h3>${listing.title}</h3>
            <div class="price">${listing.price}</div>
            <div class="card-meta">${listing.meta}</div>
          </div>
        `;
        listingsContainer.appendChild(article);
      });

      // --- Dynamic Offerings Section ---
      const offeringsContainer = document.getElementById('offerings-container');
      offeringsContainer.innerHTML = ''; // clear existing

      data.offerings.forEach(item => {
        const badge = document.createElement('div');
        badge.classList.add('badge');
        badge.textContent = item;
        offeringsContainer.appendChild(badge);
      });

    // --- Testimonials Slider ---
    const track = document.getElementById('testimonial-track');
    track.innerHTML = '';

    data.testimonials.forEach(t => {
      const slide = document.createElement('div');
      slide.classList.add('testimonial');
      slide.innerHTML = `
        <p class="quote">“${t.quote}”</p>
        <p class="client">— ${t.client}</p>
      `;
      track.appendChild(slide);
    });

    // slider logic
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.slide-btn.prev');
    const nextBtn = document.querySelector('.slide-btn.next');

    function updateSlide() {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlide();
    });

    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlide();
    });

    // Contact Section
    if (data.contactSection && data.contactSection.enabled) {
      const contact = data.contactSection;

      // Title
      document.getElementById("contact-title").textContent = contact.title;

      // Intro text
      document.getElementById("contact-intro").textContent = contact.introText;

      // WhatsApp
      const whatsapp = document.getElementById("contact-whatsapp");
      if (contact.whatsapp.enabled) {
        whatsapp.href = contact.whatsapp.link;
        whatsapp.textContent = contact.whatsapp.label;
        whatsapp.style.display = "inline-block";
      } else {
        whatsapp.style.display = "none";
      }

      // Schedule
      const schedule = document.getElementById("contact-schedule");
      if (contact.schedule.enabled) {
        schedule.href = contact.schedule.link;
        schedule.textContent = contact.schedule.label;
        schedule.style.display = "inline-block";
      } else {
        schedule.style.display = "none";
      }

      // Office info
      const officeInfo = document.getElementById("office-info");
      if (contact.office.showOffice) {
        document.getElementById("office-address").textContent = contact.office.address;
        document.getElementById("office-brokerage").textContent = `Brokerage: ${contact.office.brokerage}`;
        officeInfo.style.display = "block";
      } else {
        officeInfo.style.display = "none";
      }
    } else {
      document.getElementById("contact").style.display = "none";
    }

    // ✅ Correct Footer Section
    if (data.footer) {
      const footer = data.footer;
      const footerText = document.getElementById("footer-text");
      const socialsContainer = document.getElementById("footer-socials");

      footerText.textContent = footer.text || "";

      socialsContainer.innerHTML = "";
      if (footer.socials && footer.socials.length) {
        footer.socials.slice(0, 3).forEach(social => {
          const link = document.createElement("a");
          link.href = social.url;
          link.textContent = social.name;
          link.target = "_blank";
          socialsContainer.appendChild(link);
        });
      }
    }

    

      } else {
        console.warn('⚠️ No stats found or format incorrect in config.json');
      }
    })
    .catch(error => {
      console.error('❌ Error loading config.json:', error);
    });
});
