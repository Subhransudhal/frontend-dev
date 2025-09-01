


document.addEventListener("DOMContentLoaded", function() {
  var form = document.getElementById("registerForm");



  
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      var name = form.querySelector("input[name='name']").value.trim();
      var email = form.querySelector("input[name='email']").value.trim();
      var city = form.querySelector("select[name='city']").value;

      if (!name || !email || !city) {
        alert("Please fill in all fields.");
        return;
      }

      // fake submit for now
      alert("Thanks for registering, " + name + "! We'll contact you soon.");
      form.reset();
    });
  } 

  // marquee pause on hover
  var track = document.querySelector(".logos__track");
  if (track) {
    track.addEventListener("mouseenter", function() {
      track.style.animationPlayState = "paused";
    });
    track.addEventListener("mouseleave", function() {
      track.style.animationPlayState = "running";
    });
  }
});
