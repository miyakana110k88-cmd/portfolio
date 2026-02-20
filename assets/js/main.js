'use strict';

{
    $(function(){
        $('.header__btn').on('click', function(){
            $('.nav').toggleClass('active');
        });

        $('.nav__btn, .nav__item a').on('click', function(){
            $('.nav').removeClass('active');
        });
    });

    // slick
    $('.mainImg').slick({
        isFinite: true,
        speed:2000,
        slidesToShow:1,
        autoplay: true,
        autoplaySpeed: 2000,
    });

    $('.menu__list').slick({
        isFinite: true,
        speed:2000,
        slidesToShow:3,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive:[
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: 1,
                },
            },
        ]
    });

    // fadeIn
    $(window).on('load scroll', function() {
        const fadeIn = $('.fadeIn');

        fadeIn.each(function() {
            const boxOffset = $(this).offset().top;
            const scrollPos = $(window).scrollTop();
            const wh = $(window).height();

            if(scrollPos > boxOffset - wh +200) {
                $(this).addClass('animated');
            }

        });
    });

}