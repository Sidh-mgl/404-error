// simple spark sound or animation enhancer
document.addEventListener("click", () => {
  const spark = document.querySelector(".spark-effect");
  spark.style.animation = "none";
  void spark.offsetWidth; // reset animation
  spark.style.animation = "";
});
