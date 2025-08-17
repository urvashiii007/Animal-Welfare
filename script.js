
  // JavaScript to toggle the hamburger menu
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navLinks = document.querySelector('.nav-links');
  
  // Toggle the menu when hamburger is clicked
  hamburgerMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
  });

    function openPage(pageUrl) {
      // Open the new page in a new tab/window
      window.open(pageUrl, '_blank');
    }

    document.getElementById('community').onclick = function() {
        
    
      window.open("community.html", "_blank");
   
   };
   //BszM0R8E+NFzGASQuT3KrQ==TmBHFbzbYeLYVXiF