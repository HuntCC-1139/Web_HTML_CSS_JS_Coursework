function submitForm() {
      const name = document.getElementById("name").value.trim();
      const age = parseInt(document.getElementById("age").value, 10);
      const message = document.getElementById("message");
      const colors = ["blue", "green", "yellow", "pink", "orange"];
      
      // Validate input fields
      if (!name || isNaN(age) || age < 1 || age > 125) {
        message.innerHTML = "<span class='error'>Please enter a name and an age between 1 and 125.</span>";
        return;
      }
      
      // Display success message
      message.innerHTML = `Thank you for visiting our page, ${name}!`;

      // Change background color based on age range
      if (age >= 1 && age <= 25) {
        document.body.style.backgroundColor = colors[0];
      } else if (age >= 26 && age <= 40) {
        document.body.style.backgroundColor = colors[1];
      } else if (age >= 41 && age <= 55) {
        document.body.style.backgroundColor = colors[2];
      } else if (age >= 56 && age <= 75) {
        document.body.style.backgroundColor = colors[3];
      } else if (age >= 76 && age <= 125) {
        document.body.style.backgroundColor = colors[4];
      }
    }