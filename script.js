const themeButton = document.getElementById('theme-btn');
const profileImg = document.getElementById('profile-img');

themeButton.addEventListener('click', function() {
    
    confetti({
        particleCount: 400,
        spread: 350,
        origin: { y: 0.5 }
    });

    profileImg.classList.add('image-fade');

    setTimeout(() => {
        
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            themeButton.textContent = "☀️ Light Mode";
            themeButton.style.backgroundColor = "#fff";
            themeButton.style.color = "#333";
            
            profileImg.src = "assets/bading.jpeg"; 
        } else {
            themeButton.textContent = "🌙 Dark Mode";
            themeButton.style.backgroundColor = "#333";
            themeButton.style.color = "#fff";
            
            profileImg.src = "assets/gooding.jpeg";
        }

        profileImg.classList.remove('image-fade');

    }, 200); 
});

particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 1500
      }
    },
    "color": {
      "value": "#333333" 
    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
    },
    "opacity": {
      "value": 0.1,
      "random": false,
    },
    "size": {
      "value": 3,
      "random": true,
    },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#333333",
      "opacity": 0.5,
      "width": 2
    },
    "move": {
      "enable": true,
      "speed": 6,
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "repulse"
      },
      "onclick": {
        "enable": true,
        "mode": "push"
      },
      "resize": true
    }
  },
  "retina_detect": true
});