async function verifyWord(word) {
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
    );

    // word not found
    if (res.status === 404) {
      return false;
    }

    // other server error
    if (!res.ok) {
      console.error("Server error");
      return false;
    }

    return true;
  } catch (error) {
    console.error("Network error:", error);

    return false;
  }
}

export default verifyWord;
