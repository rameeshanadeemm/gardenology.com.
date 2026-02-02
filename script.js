/* --- PAGE NAVIGATION LOGIC (KEPT FOR SAFETY) --- */
function showPage(pageId) {
    // This function is kept intentionally
    // Old onclick references won't cause errors
    // Actual navigation is handled by normal HTML links now!!!!!
    return;
}

/* --- CAROUSEL INITIALIZATION --- */
$(document).ready(function () {
    $('.carousel').carousel({
        interval: 5000,
        pause: "hover"
    });
});

// FOR CARTT 
// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartUI();

// Add to cart
$('.add-to-cart').click(function() {
    const name = $(this).data('name');
    cart.push(name);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
});

// Update cart badge and list
function updateCartUI() {
    $('#cartCount').text(cart.length);
    $('#cartItems').empty();
    cart.forEach((item, index) => {
        $('#cartItems').append(`
            <li class="list-group-item d-flex justify-content-between align-items-center">
                ${item}
                <button class="btn btn-sm btn-outline-danger remove-item" data-index="${index}">&times;</button>
            </li>
        `);
    });
}

// Remove item
$(document).on('click', '.remove-item', function() {
    const index = $(this).data('index');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
});

// Clear cart
$('#clearCart').click(function() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
});

// Toggle cart popup
$('#cartIcon').click(function(e) {
    e.preventDefault();
    $('#cartPopup').toggle();
});

// STATS 
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat-number");
  let started = false;

  const startCounting = () => {
    counters.forEach(counter => {
      counter.innerText = "0";
      const target = +counter.getAttribute("data-target");
      const speed = 200;

      const updateCount = () => {
        const current = +counter.innerText;
        const increment = Math.ceil(target / speed);

        if (current < target) {
          counter.innerText = current + increment;
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
  };

  window.addEventListener("scroll", () => {
    const section = document.querySelector(".stats-section");
    const sectionTop = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 100 && !started) {
      startCounting();
      started = true;
    }
  });
});

// NEWSLETTER 
(document).ready(function(){
  $("#newsletterForm").submit(function(e){
    e.preventDefault();
    const email = $("#newsletterEmail").val().trim();
    if(email){
      $("#newsletterMessage").html(`Thank you for subscribing, ${email}!`).fadeIn();
      $("#newsletterEmail").val('');
    }
  });
});

