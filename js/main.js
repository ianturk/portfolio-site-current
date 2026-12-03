$(document).ready(function () {
    //unhide filter options
    //$('ul.filter').removeClass('hidden');
    //$('label[for="filter-trigger"]').removeClass('hidden');
    
    //hide nav home button
    $('a.nav-home').addClass('hidden');
    
    homeBtnVisible();
    
    navFixOffset();
    
    //Resize the navoffset when the browser resizes
    $(window).resize(function () {
        homeBtnVisible();
        navFixOffset();
    });
});

//Commands to run after scrolling
function navFixOffset () {
    var $window = $(window);
    var navFix = $window.height() * .6666666;
    
    $window.on('scroll', function() {
        if ( (navFix) < $window.scrollTop() ) {
            $('#nav').addClass('nav-fixed-js');
            $('#thumbnails').addClass('content-top-no-filter');
        }
        else {
            $('#nav').removeClass('nav-fixed-js');
            $('#thumbnails').removeClass('content-top-no-filter');
        }
    });
};

function homeBtnVisible () {
    var $window = $(window);
    var navFix = $window.height() * .3333333;
    
    $window.on('scroll', function() {
        if ( (navFix) < $window.scrollTop() ) {
            $('a.nav-home').removeClass('hidden');
        }
        else {
            $('a.nav-home').addClass('hidden');
        }
    });
};

//filter options