$(document).ready(function () {
  // enter on botton  click convert the paragraph into red
  $(".btn1").click(function () {
    $("p").css("color", "red");
  });
  // enter on botton 2 click convert the paragraph into hide
  $(".btn1").dblclick(function () {
    $("p").hide();
  });

  //  $('.btn1').click(function () {
  //   $('*').toggle(5000);
  // });
});

$(document).ready(function () {
  //move the mouse on botton changed botton color red
  $(".btn1").mouseenter(function () {
    $(".btn1").css("color", "red");
  });
  //move the mouse out of botton changed botton color black
  $(".btn1").mouseleave(function () {
    $(".btn1").css("color", "black");
  });
});

$(document).ready(function () {
  // move the mouse on botton changed botton color red and paragraph color blue
  $(".btn1").hover(
    function () {
      $(".btn1").css("color", "red");
      $("p").css("color", "blue");
      // move the mouse out of botton changed botton color blue and paragraph color green
    },
    function () {
      $(".btn1").css("color", "blue");
      $("p").css("color", "green");
    },
  );
});

$(function () {
  $("#intro").hide(5000);
});

$(function () {
  $(".dv").on({
    mouseenter: function () {
      $(".dv").css("background-color", "red");
    },
    mouseleave: function () {
      $(".dv").css("color", "white");
    },
    click: function () {
      $(".dv").hide(4000);
    },
  });
});
$(function () {
  $(".btn2").click(function () {
    $(".dv").toggle(4000);
  });
});

$(function () {
  $(".p1").click(function () {
    $(".p2").slideToggle(4000);
  });
});

$(function () {
  $('.btn3').click(function () {
    $('.animate').stop();
  });
  $(".btn3").dblclick(function () {
    $(".animate").animate(
      {
        height: "200px",
        width: "200px",
       
      },
      2000,
    );
  });

  $(function () {
    $(".btn3").dblclick(function () {
      $(".animate").animate(
        {
          right: "400px",
          opacity: 0.5,
        },
        2000,
      );
    });
  });

});

$(function () {
  $(".btn4").click(function () {
    $('.at_img').attr("src", "image/categories-02.jpg");
  });
});


$(function () {
  $(".btn5").click(function () {
    $('#intro').addClass("test font");
  });
});

 
