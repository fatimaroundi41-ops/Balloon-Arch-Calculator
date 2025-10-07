function calculateBalloons() {
  const archLength = parseFloat(document.getElementById("archLength").value);
  const balloonSize = parseFloat(document.getElementById("balloonSize").value);
  const result = document.getElementById("result");

  if (!archLength || !balloonSize) {
    result.textContent = "Please enter both values!";
    return;
  }

  // Simple formula: about 4 balloons per foot for 11-inch balloons
  const baseRate = 4 * (11 / balloonSize); 
  const totalBalloons = Math.ceil(archLength * baseRate);

  result.textContent = `You’ll need approximately ${totalBalloons} balloons 🎈`;
}
