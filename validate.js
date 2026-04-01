function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (nid.length != 13) {
    return false;
  } else {
	return true;
  }
}


function checkName() {
	let fname = document.getElementById("fname").value.trim();
	let lname = document.getElementById("lname").value.trim();
  
	if (fname === "") {
	  return false;
	}
  
	if (lname === "") {
	  return false;
	}
  
	return true;
  }

  function checkNID() {
	let nid = document.getElementById("nid").value.trim();
  
	if (nid.length !== 13 || isNaN(nid)) {
	  return false;
	}
  
	return true;
  }

function validateForm() {

	if (!checkNID()) {
	  alert("National ID must be 13 digits and numbers only!");
	  document.getElementById("nid").focus();
	  return false;
  
	} else if (!checkName()) { 
		alert("กรอกชื่อไม่ครบ");
	  	document.getElementById("nid").focus();  
	  	return false;
  
	} else if (!checkTicketNo()) {
	  alert("Invalid value for No.of tickets!!");
	  document.getElementById("ticknum").focus();
	  return false;
  
	} else {
	  let total = priceCalculate();
	  alert("Total price for this booking is " + total + " USD");
	  return false;
	}
  }