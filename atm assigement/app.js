// atm ka liye functoin 
function atm() {
  var amount = parseInt(document.getElementById("amount").value);
  var notes = [5000, 1000, 500, 100, 50, 20, 10];
  var output = "";
  var totalNotes = 0;
// amount check karne wala kaaam

  if (amount % 10 !== 0 || amount <= 0) {
    result.textContent = "❌ Invalid amount!";
    return;
  }

// NOTE CALCULATE KARNE WALI MACHINE
  for (var note of notes) {
    var count = Math.floor(amount / note); 
    amount = amount % note;                
    output += note + ": " + count + "\n";

    totalNotes += count;
  }

// resullt 
  result.textContent = output + "\nTotal notes: " + totalNotes;
}