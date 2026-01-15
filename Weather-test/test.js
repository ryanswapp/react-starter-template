async function testAPI() {
    const url = "https://official-joke-api.appspot.com/random_joke";

    const response = await fetch(url);
    const data = await response.json();

    console.log("API Response:", data);
}

testAPI();