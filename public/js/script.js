$(document).ready(function(){
    $(".owl-carousel").owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        nav: true,
        dots: true
    });
});

$(document).ready(function() {
    $('input[name="paymentMethod"]').change(function() {
        if ($('#pix').is(':checked')) {
            $('#card-info').slideUp();
        } else {
            $('#card-info').slideDown();
        }
    });

    $('#checkout-form').on('submit', function(e) {
        e.preventDefault();
        alert('🚀 Conexão segura estabelecida! Seu pedido TechSport foi processado.');
        window.location.href = '../index.html';
    });
});