document.addEventListener("DOMContentLoaded", () => {
  const btn_uppercase = document.querySelector("#uppercase-letter");
  const meter_1 = document.querySelector(".meter-1");

  const btn_lowercase = document.getElementById("lowercase-letter");
  const meter_2 = document.querySelector(".meter-2");

  const btn_numbers = document.getElementById("numbers");
  const meter_3 = document.querySelector(".meter-3"); 

  const btn_symbols = document.getElementById("symbols");
  const meter_4 = document.querySelector(".meter-4");

  const medium = document.querySelector(".medium");

  const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
  const lowercase = "asdfghjklqwertyuiopzxcvbnm";
  const numbers = "1234567890";  
  const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";


  function passwordUppercase(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * uppercase.length);
    result = result + uppercase[randomIndex];
  }
   return result
}

  function passwordLowercase(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
    result = result + lowercase[lowercaseIndex];
  }

 return result
}

  function passwordNumbers(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + numbers[numbersIndex];
  }

 return result
}

  function passwordSymbols(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + symbols[symbolsIndex];
  }

 return result
}

  function passwordUppercaseAndLowercase(length) {

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
    result = result + uppercase[randomIndex] + lowercase[lowercaseIndex];
  }
 return result.slice(0, length);

}

  function passwordUppercaseAndNumbers(length) {

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + uppercase[randomIndex] + numbers[numbersIndex];
  }
 return result.slice(0, length);

}

  function passwordUppercaseAndSymbols(length) {

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + uppercase[randomIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function passwordLowercaseAndNumbers(length) {

    let result = "";
    for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + lowercase[lowercaseIndex] + numbers[numbersIndex];
  }
 return result.slice(0, length);

}

  function passwordLowercaseAndSymbols(length) {

   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + lowercase[lowercaseIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function passwordNumbersAndSymbols(length) {

   let result = "";
   for (let i = 0; i < length; i++) {
      const numbersIndex = Math.floor(Math.random() * numbers.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + numbers[numbersIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function passwordUppercaseLowercaseNumbers(length) {

   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const uppercaseIndex = Math.floor(Math.random() * uppercase.length);

      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + lowercase[lowercaseIndex] + uppercase[uppercaseIndex] + numbers[numbersIndex] ;
  }
 return result.slice(0, length);

}

  function passwordLowercaseNumbersSymbols(length) {
   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);

    result = result + lowercase[lowercaseIndex] + numbers[numbersIndex] + symbols[symbolsIndex] ;
  }
 return result.slice(0, length);

}

function passwordUppercaseNumbersSymbols(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const uppercaseIndex = Math.floor(Math.random() * uppercase.length);
    const numbersIndex = Math.floor(Math.random() * numbers.length);
    const symbolsIndex = Math.floor(Math.random() * symbols.length);

    result = result + uppercase[uppercaseIndex] + numbers[numbersIndex] + symbols[symbolsIndex]
  }

 return result.slice(0, length);
 }

function passwordUppercaseLowercaseNumbersSymbols(length) {
 let result = "";
 
 for (let i = 0; i < length; i++) {
  const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
  const uppercaseIndex = Math.floor(Math.random() * uppercase.length);
  const numbersIndex = Math.floor(Math.random() * numbers.length);
  const symbolsIndex = Math.floor(Math.random() * symbols.length)

  result = result + uppercase[uppercaseIndex] + lowercase[lowercaseIndex]+ numbers[numbersIndex] + symbols[symbolsIndex];
  // console.log (result);

 }
 return result.slice(0, length);

}


  btn_uppercase.addEventListener("change" , (event) => {

    if (btn_uppercase.checked) {
    meter_1.style.background = "var(--yellow-300-)"
    } else {
    meter_1.style.background = ""
    }
    checkStrength();
  })

  btn_lowercase.addEventListener("change" , (event) => {

   if (btn_lowercase.checked) {
    meter_2.style.background = "var(--yellow-300-)"
   } else {
    meter_2.style.background = ""
   }
   checkStrength();
  })

  btn_numbers.addEventListener("change" , (event) => {

    if (btn_numbers.checked) {
      meter_3.style.background = "var(--yellow-300-)"
    } else {
      meter_3.style.background = ""
    }

    checkStrength();
   })

  btn_symbols.addEventListener("change" , (event) => {

   if (btn_symbols.checked) {
    meter_4.style.background = "var(--yellow-300-)"
   } else {
    meter_4.style.background = ""
   }
    checkStrength();
  })

function checkStrength() {

  if (btn_lowercase.checked && btn_uppercase.checked && btn_numbers.checked ) {
    medium.style.display = "flex";
  } else if (btn_lowercase.checked && btn_uppercase.checked && btn_symbols.checked) {
    medium.style.display = "flex";
  } else if (btn_lowercase.checked && btn_numbers.checked && btn_symbols.checked) {
    medium.style.display = "flex";
  } else if (btn_uppercase.checked && btn_numbers.checked && btn_symbols.checked) {
    medium.style.display = "flex";
  } else {
    medium.style.display = "none";
  }
}
 
  const btn_generate = document.querySelector(".generate-btn");
  const password_code = document.querySelector(".password-code");

  // get the slider value for the password
  const slider_value = document.querySelector("#character-length");

  slider_value.addEventListener("input", (event) => {
   const zero = document.querySelector(".zero");
   zero.textContent = parseInt(slider_value.value);
   const slider_length = zero.textContent;

   return slider_length;
  })


  btn_generate.addEventListener("click", (event) => {
    if (slider_value.value == "0") {
     console.log("Please select a character length greater than 0");
    }
    if (btn_uppercase.checked && btn_numbers.checked && btn_symbols.checked) {
     password_code.textContent = passwordUppercaseNumbersSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    } else if (btn_uppercase.checked && btn_lowercase.checked && btn_numbers.checked && btn_symbols.checked) {
     password_code.textContent = passwordUppercaseLowercaseNumbersSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_lowercase.checked && btn_numbers.checked && btn_symbols.checked) {
     password_code.textContent = passwordLowercaseNumbersSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    }
    
    else if (btn_uppercase.checked && btn_lowercase.checked && btn_numbers.checked) {
     password_code.textContent = passwordUppercaseLowercaseNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    }

    else if (btn_uppercase.checked && btn_lowercase.checked) {
     password_code.textContent = passwordUppercaseAndLowercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked && btn_numbers.checked) {
     password_code.textContent = passwordUppercaseAndNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked && btn_symbols.checked) {
     password_code.textContent = passwordUppercaseAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_lowercase.checked && btn_numbers.checked) {
     password_code.textContent = passwordLowercaseAndNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_lowercase.checked && btn_symbols.checked) {
     password_code.textContent = passwordLowercaseAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_numbers.checked && btn_symbols.checked) {
     password_code.textContent = passwordNumbersAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked) {
     password_code.textContent = passwordUppercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
     
    } else if (btn_lowercase.checked) {
     password_code.textContent = passwordLowercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_numbers.checked) {
     password_code.textContent = passwordNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_symbols.checked) {
     password_code.textContent = passwordSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } 

  })

  const copy_message = document.querySelector(".copy-message");
  copy_message.style.display = "none";
  const copy_btn = document.querySelector(".copy-btn");

  copy_btn.addEventListener("click", () => {
    const password_code_array = password_code.textContent;
    iconCopy(password_code_array);
   })

  async function iconCopy(text) {
    try {
      await navigator.clipboard.writeText(text);
      copy_btn.style.color = "var(--yellow-300-)";
      copy_message.style.display = "unset";
      setTimeout(() => {
        copy_btn.style.color = "white";
        copy_message.style.display = "none";
      }, 1000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  } 
})