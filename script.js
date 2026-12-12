function firstChar(text) {
  const firstChar = text.replace(/\s+/g, '')[0];
	return firstChar;
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
