const check = ()=>{
    window.location = "bmr.html"
}

    function calculateBMR() {
      const age = parseInt(document.getElementById("age").value);
      const gender = document.getElementById("gender").value;
      const weight = parseFloat(document.getElementById("weight").value);
      const height = parseFloat(document.getElementById("height").value);

      let bmr = 0;

      if (gender === "male") {
        // Mifflin-St Jeor Equation for Men
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        // For Women
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }
      document.getElementById("result").innerHTML = `Your BMR is <strong>${bmr.toFixed(2)}</strong> calories/day.`;
    }