 function openPopup(type) {
      if (type === 'login') {
        document.getElementById('loginPopup').style.display = 'flex';
      } else {
        document.getElementById('signupPopup').style.display = 'flex';
      }
    }

    function closePopup(type) {
      if (type === 'login') {
        document.getElementById('loginPopup').style.display = 'none';
      } else {
        document.getElementById('signupPopup').style.display = 'none';
      }
    }

    function switchPopup() {
      let loginPopup = document.getElementById('loginPopup');
      let signupPopup = document.getElementById('signupPopup');
      if (loginPopup.style.display === 'flex') {
        loginPopup.style.display = 'none';
        signupPopup.style.display = 'flex';
      } else {
        signupPopup.style.display = 'none';
        loginPopup.style.display = 'flex';
      }
    }