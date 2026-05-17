$(document).ready(function() {
  // Use a global listener that watches for the close events
  $(document).on('click', '.popup [data-popup-action="close"], .popup', function (e) {
    
    // If they click the close button OR the background area
    if ($(e.target).closest('[data-popup-action="close"]').length || $(e.target).hasClass('popup')) {
      
      console.log("External stop triggered...");

      // Find any iframe in the visible popup
      var $iframe = $('.popup.visible').find('iframe');

      if ($iframe.length > 0) {
        // Force the MP4 stream to die by emptying the source
        var originalSrc = $iframe.attr('src');
        $iframe.attr('src', '');
        
        // Wait a split second for the thread to die, then put it back (stopped)
        setTimeout(function(){
           $iframe.attr('src', originalSrc.replace(/[&?]autoplay=1/g, ''));
        }, 500);
      }
    }
  });
});