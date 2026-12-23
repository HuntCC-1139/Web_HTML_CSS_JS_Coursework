<!doctype html>
<html lang="en">
<head>
<title>Lab3 Traveling </title>

</head>
<body>

<h1> Lab 3 Traveling calculator </h1>

<form>
<p>First name</p>
<input type="text" name="firstname" id="firstname" /><br /><br />

<p>Number of miles you drove ? </p>
<input type="text" name="validateMilesAndGallons" id="validateMilesAndGallons" /><br /><br />

<p>number of gallons you consumed</p>
<input type="text" name="validateMilesAndGallons" id="validateMilesAndGallons" /><br /><br />

<input type="button" value="Submit" name="submit" 
  onClick="validateMilesAndGallons"
><br /><br /><br />
</form>

<p id="feedback" style="color: red;"> </p>
<br />
<br />

<script>



function validateMilesAndGallons() {

//This function is triggered when the submit button is clicked
let validateMilesAndGallons=document.getElementById("validateMilesAndGallons").value; 
//grabs the value from the form input with an id of "chocCookies" 
//and saves the value to the variable chocCookies 
  
if (validateMilesAndGallons<1 || validateMilesAndGallons>=12 || isNaN(validateMilesAndGallons)==true || validateMilesAndGallons=="") 
//Checks to see if value is less than 1, greater than 12, not a number, or blank  
  
  
  
//This writes a response based on result from the function  
{

//writes text to the paragraph with an id of feedback
document.getElementById("feedback").innerHTML="Please enter a number between 1 and 12, thank you!"; 

    //checks to see if a value of 12 was entered
}else if (validateMilesAndGallons==12) 

{

//writes text to the paragraph with an id of feedback
document.getElementById("feedback").innerHTML="Your order for "+validateMilesAndGallonss+" has been placed.  Since you ordered 12 cookies, you will get 2 free!  Thank you for your business!"; 
  
  
  //writes text to the paragraph with an id of feedback
} else {
document.getElementById("feedback").innerHTML="Your order for "+validateMilesAndGallons+" has been placed.  Thank you for your business!";  
 }
}  

</script>






<h2> <a href="../index.html"> CMWEB200 Homepage </a></h2>

</body>
</html>