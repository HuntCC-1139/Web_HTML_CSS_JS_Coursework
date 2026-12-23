
const $ = (id) => {
        return document.getElementById(id);
      };

      let miles;
      let milesDriven;
      let gallons;
      let mpg;
      let err;
      let = true;

      const getNum = (num) => {
        if (isNaN(num) || num <= 0) {
          return true;
        }
      };







 // Clear Button Function
      const clearBtn = () => {
        // Miles Driven
        $("miles_driven").value = "";
        $("miles_driven_error").innerHTML = "";

        // Gallons Used
        $("gallons_used").value = "";
        $("gallons_used_error").innerHTML = "";

 

        // Assign Outputs
        $("mpg").innerHTML = "";
        $("cost").innerHTML = "";
		
      };




	// MPG Calculate Function
      function calc() {
        // Miles Driven
        var miles = $("miles_driven").value;
        var miles_err = $("miles_driven_error");
        miles_err.innerHTML = "";
        var miles_ok = true;

        // Gallons Used
        var gallons = $("gallons_used").value;
        var gallon_err = $("gallons_used_error");
        gallon_err.innerHTML = "";
        var gallons_ok = true;

		// Assign Outputs
        var mpg = $("mpg");
		var total_mpg = miles / gallons;

		 // Error Check
        if (getNum(miles)) {
          miles_err.innerHTML = "Please enter a valid number";
          miles_ok = false;
        }

		if (getNum(gallons)) {
          gallon_err.innerHTML = "Please enter a valid number";
          gallons_ok = false;
        }
		 // Calculate
        if (miles_ok && gallons_ok ) {
          mpg.innerHTML =
            "The estimated MPG is:  " + total_mpg.toFixed(0) + "mpg.";
         
        }
      }
      // Call functions on load
      window.onload = function () {
        $("btnCalc").onclick = calc;
        $("btnClear").onclick = clearBtn;
      };






	let milesArray = [];
    let gallonsArray = [];
	
	 function addEntry() {
      let miles_driven = parseFloat(document.getElementById('miles_driven').value);
      let gallons_used = parseFloat(document.getElementById('gallons_used').value);
	  
	  if (!isNaN(miles) && miles > 0 && !isNaN(gallons) && gallons > 0) {
        milesArray.push(miles_driven);
        gallonsArray.push(gallons_used);
        document.getElementById('miles_driven').value = '';
        document.getElementById('gallons_used').value = '';
      } else {
        alert('Please enter positive numbers for both miles and gallons.');
      }
    }
	
	 function finishInput() {
      if (milesArray.length === 0 || gallonsArray.length === 0) {
        alert('No data entered.');
        return;
      }
      calculateAndDisplayResults(milesArray, gallonsArray);
    }
	
	function calculateAndDisplayResults(milesArray, gallonsArray) {
      let totalMiles = 0;
      let totalGallons = 0;
      let resultsHTML = "<h2>Results</h2><table border='1'><tr><th>Miles Driven</th><th>Gallons Used</th><th>MPG</th></tr>";

      for (let i = 0; i < milesArray.length; i++) {
        let mpg = milesArray[i] / gallonsArray[i];
        totalMiles += milesArray[i];
        totalGallons += gallonsArray[i];
        resultsHTML += `<tr><td>${milesArray[i]}</td><td>${gallonsArray[i]}</td><td>${mpg.toFixed(2)}</td></tr>`;
      }

      let totalMPG = totalMiles / totalGallons;
      resultsHTML += `<tr><td colspan="2"><strong>Total Miles</strong></td><td>${totalMiles}</td></tr>`;
      resultsHTML += `<tr><td colspan="2"><strong>Total Gallons</strong></td><td>${totalGallons}</td></tr>`;
      resultsHTML += `<tr><td colspan="2"><strong>Total MPG</strong></td><td>${totalMPG.toFixed(2)}</td></tr>`;
      resultsHTML += "</table>";

      document.getElementById("results").innerHTML = resultsHTML;
    }