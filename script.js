function indexOfIgnoreCase(s1, s2) {
  // write your code here
	var n = s1.toLowerCase();
	var m = s2.toLowerCase();

	return n.indexOf(m)
}

// Please do not change the code below
// const s1 = prompt("Enter s1:");
// const s2 = prompt("Enter s2:");
alert(indexOfIgnoreCase(s1, s2));
