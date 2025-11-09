// Runs when the "home" page is ready
$(document).on("pageinit", "#home", function () {
  // Show popup with a message on button click
  $("#showBtn").on("click", function () {
    $("#msgText").text("Button clicked! This is a jQuery Mobile popup.");
    $("#msgPopup").popup("open");
  });

})
