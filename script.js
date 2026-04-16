// script.js

$(document).ready(function(){

  // Toggle Power
  $("#btn-toggle").click(function(){
    $("body").toggleClass("dark-mode");

    if($("body").hasClass("dark-mode")){
      $("#status-text").text("LIGHTS OFF");
    } else {
      $("#status-text").text("LIGHTS ON");
    }
  });

  // Hide / Show Fan
  $("#btn-hide").click(function(){

    if($("#fan-section").is(":visible")){
      $("#fan-section").fadeOut(700);
      $(this).text("Show Fan Again");
    } else {
      $("#fan-section").fadeIn(700);
      $(this).text("Hide Controls");
    }

  });

});