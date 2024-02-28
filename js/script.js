//parallax
$(document).ready(function () {
  // init controller
  var controller = new ScrollMagic.Controller();

  var $window = $(window);
  var winW = $window.width();
  var winH = $window.height();

  var $cover = $('#js-cover');
  var $glowImage = $('#js-glow-image');
  //var $expandImageLeft = $('#js-expand-image-left');
  //var $expandImageRight = $('#js-expand-image-right');
  //var $expandImageDoubleLeft = $('#js-expand-image-double-left');
  //var $expandImageDoubleRight = $('#js-expand-image-double-right');
  var $section01 = $('#js-section01');
  var $section02 = $('#js-section02');
  var $section05 = $('#js-section05');
  var scene01 = null;
  var scene02 = null;
  var scene05 = null;

  var sceneResetFlg = false;

  /** イベント付与 **/
  $window.on('load', loadEvent);
  $window.on('resize', resizeEvent);

  /** load時に呼び出す関数 **/
  function loadEvent() {
    resizeEvent(); //load時に1度だけresizeEventを呼ぶ
  }


  /** resize時に呼び出す関数 **/
  function resizeEvent() {
    winW = $window.width(); //windowの横幅を取得、グローバルに格納
    winH = $window.height(); //windowの縦幅を取得、グローバルに格納

    $section01.css({
      'height': winH
    }); //section01の縦幅をwindowに合わせる

    if (sceneResetFlg) {
      scene01.destroy(true);
    }

    /** section01 **/
    scene01 = new ScrollMagic.Scene({
        triggerElement: "#js-section01",
        triggerHook: 'onCenter',
        duration: (winH / 2)
      })
      .offset(winH / 2)
      .on('progress', function (e) {
        var prog = e.progress;
        $cover.css({
          //transform: 'translate(' + -(prog * 100) + 'px,' + prog * (winH / 2) + 'px)',
          opacity: 1 - prog
        });
      })
      //.setClassToggle($pageList.eq(0), "current") 
      //.addIndicators({name:'section01'}) // add indicators (requires plugin)
      .addTo(controller);

    /** section02 **/
    scene02 = new ScrollMagic.Scene({
        triggerElement: "#js-section02",
        triggerHook: 'onCenter',
        duration: (winH / 2)
      })
      //.setClassToggle($pageList.eq(1), "current")
      .offset(winH / 3)
      .on('enter', function (e) {
        $glowImage.css({
          'opacity': .8
        });
      })
      .on('leave', function (e) {
        $glowImage.css({
          'opacity': 0
        });
      })
      //.addIndicators({name:'section02'}) // add indicators (requires plugin)
      .addTo(controller);

    /** section05 **/
    scene05 = new ScrollMagic.Scene({
        triggerElement: "#js-section05",
        triggerHook: 'onCenter',
        duration: (winH / 2)
      })
      //.setClassToggle($pageList.eq(2), "current")
      .offset(winH / 3)
      .on('enter', function (e) {
        $('#js-section05 .expand-left,#js-section05 .expand-right,#js-section05 .expand-doubleleft,#js-section05 .expand-doubleright').addClass('is-active');

      })
      .on('leave', function (e) {
        $('#js-section05 .expand-left,#js-section05 .expand-right,#js-section05 .expand-doubleleft,#js-section05 .expand-doubleright').removeClass('is-active');
      })
      //.addIndicators({name:'section05'}) // add indicators (requires plugin)
      .addTo(controller);

    sceneResetFlg = true;

    /** section06 **/
    scene06 = new ScrollMagic.Scene({
        triggerElement: "#js-section06",
        triggerHook: 'onCenter',
        duration: (winH / 2)
      })
      //.setClassToggle($pageList.eq(2), "current")
      .offset(winH / 3)
      .on('enter', function (e) {
        $('#js-section06 .expand-left,#js-section06 .expand-right').addClass('is-active');

      })
      .on('leave', function (e) {
        $('#js-section06 .expand-left,#js-section06 .expand-right').removeClass('is-active');
      })
      //.addIndicators({name:'section06'}) // add indicators (requires plugin)
      .addTo(controller);

    sceneResetFlg = true;
  }

});


//categories slider
$(document).ready(function () {
  const slider = document.querySelector('#categories');
  let mouseDown = false;
  let startX, scrollLeft;

  let startDragging = function (e) {
    mouseDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  };
  let stopDragging = function () {
    mouseDown = false;
  };

  slider.addEventListener('mousemove', (e) => {
    e.preventDefault();
    if (!mouseDown) {
      return;
    }
    const x = e.pageX - slider.offsetLeft;
    const scroll = x - startX;
    slider.scrollLeft = scrollLeft - scroll;
  });

  // Add the event listeners
  slider.addEventListener('mousedown', startDragging, false);
  slider.addEventListener('mouseup', stopDragging, false);
  slider.addEventListener('mouseleave', stopDragging, false);
});


//catalogue highlighter
$(document).ready(function () {
  // on button click
  $("#categories button").click(function () {
    // retrieve the button value
    var target = $(this).attr("value");
    // iterate all li elements
    $("#catalogue .work-container").each(function () {

      $(this).animate({
        "opacity": 0.1
      }, 300, function () {

        // フィルタリングの条件を満たしているか
        if ($(this).hasClass(target) || target == "all") {
          // 条件を満たしている場合は再表示
          $(this).animate({
            "opacity": 1
          }, 300);
        }
      });
    });

    //reset button colors
    $("#categories button").removeClass("tertiary");
    //focus clicked button
    $(this).addClass("tertiary");

    //disable hover function for 600ms
    $("#catalogue").css("pointer-events", "none");
    setTimeout(function () {
      $("#catalogue").css("pointer-events", "auto");
    }, 600);

  });
});



// catalogue hover effect
$(document).ready(function hover_opacity() {

  var $catalogue = $('#catalogue .work-container');
  var original_opacity;

  $catalogue.hover(
    function () {
      original_opacity = $(this).css("opacity");
      // fadeTo(), the 1st argument is fading duration, 2nd is opacity value
      $(this).stop().fadeTo(300, 1);
    },
    function () {
      $(this).stop().fadeTo(200, original_opacity);
    }
  );
});


// show & hide tabs
$(function () {
  // hide all but #work1
  $('#contents > div[id != "work1"]').hide();
  $('#contents > #highlight div[id != "highlight1"]').hide();

  // click on tab
  $("#catalogue a").click(function () {
    // 一度全てのコンテンツを非表示にする
    $("#contents > div").hide();
    $("#contents > #highlight div").hide();

    //get clicked id value
    var id = $(this).attr("href"); //get the id of the clicked button
    var end = id.slice(-1); //get last character from id
    $(`div[id$=${end}]`).show(); //match the div with id ends with the character and show

    // 選択されたコンテンツを再表示する
    $($(this).attr("href")).show();

    // 現在のcurrentクラスを削除
    $(".current").removeClass("current");

    // 選択されたタブ（自分自身）にcurrentクラスを追加
    $(this).addClass("current");

    return false;
  });
});


//smooth scroll to section
$(document).ready(function () {

  $("a[href*=#]:not([href=#]), div[href*=#]:not([href=#]), button[href*=#]:not([href=#])").click(function () {

    var target = $($(this).attr("href")).offset().top;

    if ($(this).is("button")) {
      //scroll offset
      target -= 18;
    }

    $("html, body").animate({
      scrollTop: target
    }, 500);

    return false;
  });
});


//header styling on scroll
$(window).on("scroll", function () {
  //change when scroll is past cover image height - offset
  var windowHeight = window.innerHeight * 0.88 - 22;

  if ($(this).scrollTop() > windowHeight) {
    //change colors
    //$(".header").css("background-color", "var(--main-color)");
    $(".header a").css("color", "var(--tertiary-color)");
    $(".header a").css("text-shadow", "-1px -1px 0 var(--main-color), 1px -1px 0 var(--main-color), -1px 1px 0 var(--main-color), 1px 1px 0 var(--main-color)")
    //hover color
    $(".header a").hover(function () {
      $(this).css("color", "var(--accent-color)");
    }, function () {
      $(this).css("color", "var(--tertiary-color)");
    });
    //change colors back when scroll is <500 again
  } else {
    //$(".header").css("background", "transparent");
    $(".header a").css("color", "var(--main-color)");
    $(".header a").css("text-shadow", "none")
    //hover color
    $(".header a").hover(function () {
      $(this).css("color", "var(--accent-color)");
    }, function () {
      $(this).css("color", "var(--main-color)");
    });
  }
});

//collapsible work description
$(document).ready(function () {
  var coll = document.getElementsByClassName("collapsible");
  var i;

  for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
      this.classList.toggle("active");
      var content = this.nextElementSibling;
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  }
});