$(document).ready(function(){
    $('.btn_menu').click(function(){
        $('.btn_menu span').toggleClass('action');
        $('.menu').toggleClass('show');
        
        if ($('.menu').hasClass('show') === true) {
            $('html, body').css('overflow','hidden');
        } else {
            $('html, body').css('overflow','auto');
        }
        
    });
    
    
    $('.top').click(function(){
        $('html, body').animate({scrollTop:0},300);
    });
    
    
    
    $('.m_left li').click(function(){
        
        if ($('.inner',this).css('display')=='none') {
             $('.inner').slideUp(300);
             $('.inner',this).slideDown(300);
        }
        
        /*클릭했을때 display:block 이면 슬라이드 업을 해주는데 이때 클릭하면 slideDown(display:block)을 먼저 하기때문에 열렸다 다시 닫히는 문제가 발생 -- 한번더 클릭했을때 블락이면 닫아줘야함*/
       /* if ($('.inner',this).css('display')=='block') {
            $('.inner').slideUp(300);
        }*/
    });
    
    $('.m_right li').click(function(){
        if ($('.r_inner',this).css('display')=='none') {
             $('.r_inner').slideUp(300);
             $('.r_inner',this).slideDown(300);
        }
    });
    
});