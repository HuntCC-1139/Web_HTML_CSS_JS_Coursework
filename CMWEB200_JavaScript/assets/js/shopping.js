//DIV TOGGLE
const toggleButton = document.querySelector('#toggleList');
const listDiv = document.querySelector('.list');

//User INPUT
const userInput = document.querySelector('.userInput');
const button = document.querySelector('button.description');
const p = document.querySelector('p.description');
let listItem = document.querySelectorAll('li');

//ADD ITEM
const addItemInput = document.querySelector('.addItemInput');
const addItemButton = document.querySelector('button.addItemButton');

//Remove Item
const removeItemButton = document.querySelector('button.removeItemButton');
  
//list items 
const listItems = document.getElementsByTagName('li');


toggleButton.addEventListener('click', () => {
  if (listDiv.style.display == 'none') {
    listDiv.style.display = 'block';
    toggleButton.textContent = 'Hide list';
   } else {
    listDiv.style.display = 'none';
    toggleButton.textContent = 'Show list';
   }
});


button.addEventListener('click', () => {
  lastPickedColor = userInput.value;
  listItem = document.querySelectorAll('li');
   for(let i = 0; i < listItem.length; i++) {
    listItem[i].style.color = lastPickedColor;
    }
  p.innerHTML = 'The list colour is: ' + userInput.value;
});


addItemButton.addEventListener('click', () => {
  let list = document.querySelector('ul');
  let li = document.createElement('li');
  li.textContent = addItemInput.value;
  let appendedItem = list.appendChild(li);
  li.style.color = lastPickedColor; // so it will add li with last picked color
  for(let i = 0; i < appendedItem.length; i++) {
    appendedItem[i].style.color = lastPickedColor;
    } 
  addItemInput.value = '';
});



removeItemButton.addEventListener('click', () => {
  let list = document.querySelector('ul');
  let li = document.querySelector('li:last-child');
  list.removeChild(li);
});


listDiv.addEventListener('mouseover', (event) => {
  if(event.target.tagName == 'LI') {
  event.target.style.textTransform = 'uppercase';
  }
});

listDiv.addEventListener('mouseout', (event) => {
  if(event.target.tagName == 'LI') {
  event.target.style.textTransform = 'lowercase';
  }
});


//local storage 

function save() {
  		
  			//get the user-entered values from the two text fields:
  			let list = document.getElementById("item").value;
  		    let firstname = document.getElementById("firstname").value;

  			//create two local-storage keys (firstname, lastname) and assign
  			//each the respective value from the text fields:
			localStorage.setItem('firstname',firstname);
  			localStorage.setItem('item', list;
  		
			//Set the input fields to say "Value Saved"
			document.getElementById('firstname').value = "Value Saved";
			document.getElementById('item').value = "Value Saved";
  			
  		}
  	

  	function set() {
  			//set the value of each text field from the stored values:
			document.getElementById('firstname').value = localStorage.getItem('firstname');
  			document.getElementById('item').value = localStorage.getItem('item');
  		
  		}
  

	   
	function erase() {
			localStorage.removeItem('firstname');
	        localStorage.removeItem('item');
			document.getElementById('firstname').value = " ";
			document.getElementById('item').value = " ";
  		
		}
		
		
	         
			  
			  
			  
//set a cookie			  
			  function setCookie(cname, cvalue, exdays) {
  const d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  let expires = "expires="+ d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}



//grab cookie
function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}


//check cookie
function checkCookie() {
  let username = getCookie("username");
  if (username != "") {
   alert("Welcome again " + username);
  } else {
    username = prompt("Please enter your name for a cookie:", "");
    if (username != "" && username != null) {
      setCookie("username", username, 365);
    }
  }
}