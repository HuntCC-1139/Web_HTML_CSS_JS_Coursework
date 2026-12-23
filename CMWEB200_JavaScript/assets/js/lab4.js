 function calculateRate() {
      const age = document.getElementById('age').value;
      const amount = document.getElementById('amount').value;

      // Verify the age
      if (age < 1 || age > 110) {
        alert('Please enter a valid age between 1 and 110.');
        return;
      }

      // Calculate the monthly rate
      const baseRate = 42; // $42 per $10,000
      const insuranceAmount = amount * 10; // converting value to $10,000 increments
      const monthlyRate = baseRate * amount;

      document.getElementById('result').innerText = `Your monthly rate is $${monthlyRate}.`;
    }