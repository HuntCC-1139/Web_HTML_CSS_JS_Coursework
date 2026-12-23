  let milesArray = [];
    let gallonsArray = [];


    //add button
    function addEntry() {
      let miles = parseFloat(document.getElementById('miles_driven').value);
      let gallons = parseFloat(document.getElementById('gallons_used').value);

      if (isNaN(miles) || miles <= 0) {
        document.getElementById('miles_driven_error').innerText = 'Please enter a positive number for miles driven.';
        return;
      } else {
        document.getElementById('miles_driven_error').innerText = '';
      }

      if (isNaN(gallons) || gallons <= 0) {
        document.getElementById('gallons_used_error').innerText = 'Please enter a positive number for gallons used.';
        return;
      } else {
        document.getElementById('gallons_used_error').innerText = '';
      }

      milesArray.push(miles);
      gallonsArray.push(gallons);

      document.getElementById('miles_driven').value = '';
      document.getElementById('gallons_used').value = '';
    }

    //finish button
    function finishInput() {
      if (milesArray.length === 0 || gallonsArray.length === 0) {
        alert('No data entered.');
        return;
      }
      calculateAndDisplayResults(milesArray, gallonsArray);
    }


	//calculate mpg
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