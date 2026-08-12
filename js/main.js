$(document).ready(function(){
    
     //슬라이더 영역
     var galleryThumbs = new Swiper(".gallery_thumbs", {
        loop: true,
        slidesPerView: 1,
        watchSlidesVisibility: true,
        watchSlidesProgress: true,
        allowTouchMove: false,
        grabCursor: false,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".pagination2",
            type: "fraction",
            //숫자페이지네이션 커스텀, 중간에 '/'빼려고
            renderFraction: function (currentClass, totalClass) {
                  return '<span class="' + currentClass + '"></span>' + '<span class="empty">' + '<span class="' + totalClass + '"></span>';
            },
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs: {
          swiper: galleryTop,
        },
    });
    
    var galleryTop = new Swiper(".gallery_top", {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
//        pagination: {
//            el: ".pagination1",
//            type: "progressbar",
//        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs: {
          swiper: galleryThumbs,
        },
        on: {
            /*slideChange: function () {
                
                if ('.swiper-pagination-current' == 1) {
                    $('.time span').addClass('active');
                } else {
                    $('.time span').removeClass('active');
                }
                
                $('.time span').animate({
                    width: "100%"
                });
                init: function(){
                    $('.time span').removeClass('active');
                }
            }*/
            slideChangeTransitionStart: function() {
                $('.time span').removeClass('active');
            },
            slideChangeTransitionEnd: function() {
                setTimeout(function(){
                    $('.time span').addClass('active');
                });
            }
        }
    });
    
    //타이핑 영역
    /*var typed=new Typed('.m_sec01 h2',{
        strings:['D : Museum'],
        typeSpeed:100,
        cursorChar:'',
        backSpeed:50
    });*/
    
    //롤링 베너영역
    var TXT = $('.banner > p'),
        COUNT = TXT.length,
        WIDTH = TXT.outerWidth(),//outerWidth는 padding값 까지 갖고옴
        SIZE = COUNT*WIDTH+'px',
        SIZEWRAP = COUNT*WIDTH*2+'px'; //SIZE*2로 하면 뒤에 px을 붙여줘서 계산이 안됨
    
    $('.banner').width(SIZE);
    $('.container').width(SIZEWRAP);
    $('.banner').clone().appendTo('.container');
    $('.banner2').clone().appendTo('.container2');
    // ▲복제할때는 clone을 사용, 복제해서 컨테이너 뒤에 놓겠다는 뜻
    
    function rollingBanner() {
        $('.container').animate({
            marginLeft:'-'+SIZE
        },20000,'linear',function(){
            $('.banner:first').appendTo('.container');
            $('.container').css('margin-left','0');
            rollingBanner();
        });
    }
    rollingBanner();
    
    function rollingBanner2() {
        $('.container2').animate({
            marginLeft:'-'+SIZE
        },20000,'linear',function(){
            $('.banner2:first').appendTo('.container2');
            $('.container2').css('margin-left','0');
            rollingBanner2();
        });
    }
    rollingBanner2();
    
    
    //퀵버튼 영역
    $(window).scroll(function(){
        var TOP = $(window).scrollTop();
        
        if (TOP > 100) {
            $('.quick').addClass('show');
        } else {
            $('.quick').removeClass('show');
        }
    });
    
    $('.quick').click(function(){
        $('body, html').animate({
            scrollTop: 0
        },300);
    });
    
    
});