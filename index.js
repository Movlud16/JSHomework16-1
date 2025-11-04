  
function addParticipant() {
      const input = document.getElementById('newName');
      const name = input.value.trim();
      if (name !== '') {
        const ul = document.getElementById('participantsList');
        const li = document.createElement('li');
        li.textContent = name;
        ul.appendChild(li);
        input.value = ''; 

      } 
      else {
        alert("Please enter a valid name.");
      }
    }
