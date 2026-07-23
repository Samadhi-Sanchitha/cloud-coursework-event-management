
 /* jQuery Pre loader
  -----------------------------------------------*/
$(window).load(function(){
    $('.preloader').fadeOut(1000); // set duration in brackets    
});


/* Mobile Navigation
    -----------------------------------------------*/
$(window).scroll(function() {
    if ($(".navbar").offset().top > 50) {
        $(".navbar-fixed-top").addClass("top-nav-collapse");
    } else {
        $(".navbar-fixed-top").removeClass("top-nav-collapse");
    }
});


/* HTML document is loaded. DOM is ready. 
-------------------------------------------*/
$(document).ready(function() {

  /* Hide mobile menu after clicking on a link
    -----------------------------------------------*/
    $('.navbar-collapse a').click(function(){
        $(".navbar-collapse").collapse('hide');
    });


 /* Parallax section
    -----------------------------------------------*/
  function initParallax() {
    $('#intro').parallax("100%", 0.1);
    $('#overview').parallax("100%", 0.3);
    $('#detail').parallax("100%", 0.2);
    $('#video').parallax("100%", 0.3);
    $('#speakers').parallax("100%", 0.1);
    $('#program').parallax("100%", 0.2);
    $('#register').parallax("100%", 0.1);
    $('#faq').parallax("100%", 0.3);
    $('#venue').parallax("100%", 0.1);
    $('#sponsors').parallax("100%", 0.3);
    $('#contact').parallax("100%", 0.2);

  }
  initParallax();


  /* Owl Carousel
  -----------------------------------------------*/
  $(document).ready(function() {
    $("#owl-speakers").owlCarousel({
      autoPlay: 6000,
      items : 4,
      itemsDesktop : [1199,2],
      itemsDesktopSmall : [979,1],
      itemsTablet: [768,1],
      itemsTabletSmall: [985,2],
      itemsMobile : [479,1],
    });
  });


  /* Back top
  -----------------------------------------------*/
    $(window).scroll(function() {
        if ($(this).scrollTop() > 200) {
        $('.go-top').fadeIn(200);
        } else {
          $('.go-top').fadeOut(200);
        }
        });   
        // Animate the scroll to top
      $('.go-top').click(function(event) {
        event.preventDefault();
      $('html, body').animate({scrollTop: 0}, 300);
      })


  /* wow
  -------------------------------*/
  new WOW({ mobile: false }).init();

  });


// =============================
// Load Events from Backend API
// =============================
// =============================
// Load Events from Backend API
// =============================

fetch('/api/events')
  .then(response => {
      if (!response.ok) {
          throw new Error("Failed to load events");
      }
      return response.json();
  })
  .then(events => {

      const container = document.getElementById("events-container");

      if (!events || events.length === 0) {
          container.innerHTML =
              "<h3>No events available.</h3>";
          return;
      }

      let html = "";

      events.forEach(event => {

          const eventDate = event.eventDateTime
              ? new Date(event.eventDateTime).toLocaleString()
              : "TBA";

          html += `
            <div class="panel panel-default" style="margin-bottom:20px;">
                <div class="panel-heading">
                    <h3>${event.title}</h3>
                </div>

                <div class="panel-body">

                    <p><strong>Venue:</strong> ${event.venue || "N/A"}</p>

                    <p><strong>Date:</strong> ${eventDate}</p>

                    <p><strong>Capacity:</strong> ${event.capacity ?? "N/A"}</p>

                    <p><strong>Available Seats:</strong> ${event.seatsAvailable ?? "N/A"}</p>

                    <p><strong>Ticket Price:</strong> Rs. ${event.ticketPrice ?? "0.00"}</p>

                    <hr>

                    <p>${event.description || ""}</p>

                </div>
            </div>
          `;
      });

      container.innerHTML = html;

  })
  .catch(error => {

      document.getElementById("events-container").innerHTML =
          "<h3>Unable to load events.</h3><p>" + error.message + "</p>";

      console.error(error);

  });
