function firstChar(text) {
	  if (typeof text !== 'string') return '';
	  const cleaned = text.replace(/\s+/g, '');

	if (cleaned.length === 0) {
	    return '';
	  }

  return cleaned.charAt(0);
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
