$(document).ready(function(){

    var swiper = new Swiper(".mySwiper", {
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        
    });

    var swiper = new Swiper('.hi', {
                // Optional parameters
                // loop: true,

                // If we need pagination
                // pagination: {
                //     el: '.swiper-pagination',
                //     clickable: true,
                // },

                // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // And if we need scrollbar
        scrollbar: {
            el: '.swiper-scrollbar',
        },

        slidesPerView: 1,
        // => 슬라이드 보여주는 갯수
        // => 슬라이드 이미지 간격 px단위로 표현

            breakpoints: {
        
        // when window width is >= 480px
            480: {
                slidesPerView: 3,
                spaceBetween: 50
            }
        }
    });
    
    $(".coupe").animate({
        left: 0
        },1000,function(){
        $('.coupe').animate({
            left: 500
        });
    });

    $(window).scroll(function(){

        var pageY = $(window).scrollTop();
        // => 스크롤바의 높이값을 px단위로 가져옴
        console.log(pageY);

        $('.coupe').css({
            left: pageY
        });

        
    // => header 이벤트 끝

    // if(pageY > sec_2_top / 2){
    //     $('.con_2').addClass('con_2_active');   
    // } 

  });

    




});


