$(function () {

  $("#header").load("/components/header.html");
  $("#footer").load("/components/footer.html", () => fadeInSection("#footer"));
  $("#hero").load("/components/hero.html", () => fadeInSection("#hero"));

  $("#categories").load("/components/categories.html", function () {
    const $slider = $(".category-slider");
    const $next = $("#nextCategory");
    const $prev = $("#prevCategory");
    const scrollAmount = 420;

    if ($slider.length) {
      $next.on("click", () => $slider.animate({ scrollLeft: "+=" + scrollAmount }, 300));
      $prev.on("click", () => $slider.animate({ scrollLeft: "-=" + scrollAmount }, 300));

      let isDown = false, startX, scrollLeft;
      $slider.on("mousedown", (e) => {
        isDown = true;
        $slider.addClass("dragging");
        startX = e.pageX - $slider.offset().left;
        scrollLeft = $slider.scrollLeft();
      }).on("mouseleave mouseup", () => {
        isDown = false;
        $slider.removeClass("dragging");
      }).on("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - $slider.offset().left;
        $slider.scrollLeft(scrollLeft - (x - startX) * 1.5);
      });
    }

    fadeInSection("#categories");
  });

  $("#featured").load("/components/featured.html", function () {
    const $carousel = $("#featuredCarousel");
    if ($carousel.length) {
      const carousel = new bootstrap.Carousel($carousel[0], { interval: false });
      $("#prevSlide").on("click", () => carousel.prev());
      $("#nextSlide").on("click", () => carousel.next());
      $carousel.on("slid.bs.carousel", (ev) => {
        const indicators = $("#featuredCarousel .carousel-indicators button");
        indicators.removeClass("active").eq(ev.to).addClass("active");
      });
    }
    fadeInSection("#featured");
  });

  $("body").append(`<button id="backToTop" class="btn btn-dark position-fixed" style="bottom: 25px; right: 25px; display: none; z-index: 999;">
    <i class="bi bi-arrow-up"></i></button>`);
  $(window).on("scroll", () => {
    $(window).scrollTop() > 300 ? $("#backToTop").fadeIn() : $("#backToTop").fadeOut();
  });
  $("#backToTop").on("click", () => $("html, body").animate({ scrollTop: 0 }, 600));

  $("body").append(`<button id="themeToggle" class="btn btn-outline-dark position-fixed" style="bottom: 90px; right: 25px; z-index: 999;">
    <i class="bi bi-moon"></i></button>`);
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    $(this).find("i").toggleClass("bi-moon bi-sun");
  });

  $(document).on("mouseenter", "img", function () {
    $(this).css({ transform: "scale(1.05)", transition: "0.4s" });
  }).on("mouseleave", "img", function () {
    $(this).css({ transform: "scale(1)" });
  });

  function fadeInSection(selector) {
    $(selector).hide().fadeIn(500);
  }
});

async function loadSpotsAndTopRated() {
  try {
    const response = await fetch('/api/spots');
    const spots = await response.json();

    const featuredSection = document.getElementById('featured');
    if (featuredSection) {
      featuredSection.innerHTML = `
        <section class="container py-5">
          <h2 class="fw-semibold mb-4">Hidden Gems</h2>
          <div class="row g-4">
            ${spots.map(spot => `
              <div class="col-md-4">
                <div class="card shadow-sm border-0 rounded-4 overflow-hidden">
                  <img src="${spot.images[0] || 'https://via.placeholder.com/400'}" class="card-img-top" alt="${spot.name}">
                  <div class="card-body">
                    <h5 class="card-title">${spot.name || 'Unnamed Spot'}</h5>
                    <p class="text-muted mb-1">${spot.location?.city || 'Unknown City'}, ${spot.location?.country || 'Unknown Country'}</p>
                    <p class="small">${spot.description ? spot.description.slice(0, 100) : 'No description available'}...</p>
                    <span style="padding: 8px 12px;" class="badge bg-secondary">${spot.category || 'General'}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    const tableBody = document.querySelector("#insights tbody");
    if (tableBody) {
      const topRated = spots
        .map(spot => ({ ...spot, rating: Number(spot.rating) || 0 }))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);

      tableBody.innerHTML = topRated.map(spot => `
        <tr>
          <td>${spot.name || 'Unnamed Spot'}</td>
          <td>${spot.category || 'General'}</td>
          <td class="text-end"><strong>${spot.rating ? spot.rating.toFixed(1) : 'N/A'}</strong></td>
        </tr>
      `).join('');
    }

  } catch (error) {
    console.error("Error loading spots:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadSpotsAndTopRated();
});