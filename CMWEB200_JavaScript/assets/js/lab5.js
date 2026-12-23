function showPopup() {
            // Get the value of the input field from id
            const userInput1 = document.getElementById("legs").value;
			const userInput2 = document.getElementById("name").value;
			const userInput3 = document.getElementById("size").value;

            // Display the value in a popup
            if (userInput1.trim() + userInput2.trim() + userInput3.trim()  === "") {
                alert("Please Describe your Arthopod.");
			
            } else {					//gets value from const value
                alert(" Your " + userInput3 + " Arthopod : " + userInput2 + " has " + userInput1 + " legs ");
            }
        }
		
		
		
		//Jquery Animate
		
		
		   $(document).ready(function() {
		   
			$("#btnFadeOut").click(function() {
			
			$("#box").fadeout(2500).;
			});
			
			});