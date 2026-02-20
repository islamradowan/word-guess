async function generateWord() {
  try {
    let res = await fetch(
      "https://random-word-api.herokuapp.com/word?length=5",
    );
    let data = await res.json();
    return data[0];
  } catch (error) {
    console.error("Error generating word:", error);
    return null;
  }
}
export default generateWord;
