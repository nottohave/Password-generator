

document.addEventListener('DOMContentLoaded', () => {
  const btn_uppercase = document.getElementById("uppercase-letter");
  const meter_1 = document.querySelector(".meter-1");

  const btn_lowercase = document.getElementById("lowercase-letter");
  const meter_2 = document.querySelector(".meter-2");

  const btn_numbers = document.getElementById("numbers");
  const meter_3 = document.querySelector(".meter-3"); 

  const btn_symbols = document.getElementById("symbols");
  const meter_4 = document.querySelector(".meter-4");

  const medium = document.querySelector(".medium");

  function uppercase(length) {
  const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * uppercase.length);
    result = result + uppercase[randomIndex];
  }

 return result
}

  function lowercase(length) {
  const lowercase = "asdfghjklqwertyuiopzxcvbnm";
  let result = "";
  for (let i = 0; i < length; i++) {
    const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
    result = result + lowercase[lowercaseIndex];
  }

 return result
}

  function numbers(length) {
  const numbers = "1234567890";  
  let result = "";
  for (let i = 0; i < length; i++) {
    const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + numbers[numbersIndex];
  }

 return result
}

  function symbols(length) {
  const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";
  let result = "";
  for (let i = 0; i < length; i++) {
    const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + symbols[symbolsIndex];
  }

 return result
}

  function uppercaseAndLowercase(length) {
    const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
    const lowercase = "asdfghjklqwertyuiopzxcvbnm";

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
    result = result + uppercase[randomIndex] + lowercase[lowercaseIndex];
  }
 return result.slice(0, length);

}

  function uppercaseAndNumbers(length) {
    const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
    const numbers = "1234567890";

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + uppercase[randomIndex] + numbers[numbersIndex];
  }
 return result.slice(0, length);

}

  function uppercaseAndSymbols(length) {
    const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
    const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * uppercase.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + uppercase[randomIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function lowercaseAndNumbers(length) {
   const lowercase = "asdfghjklqwertyuiopzxcvbnm";
   const numbers = "1234567890";

    let result = "";
    for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + lowercase[lowercaseIndex] + numbers[numbersIndex];
  }
 return result.slice(0, length);

}

  function lowercaseAndSymbols(length) {
   const lowercase = "asdfghjklqwertyuiopzxcvbnm";
   const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";

   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + lowercase[lowercaseIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function numbersAndSymbols(length) {
   const numbers = "1234567890";
   const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";

   let result = "";
   for (let i = 0; i < length; i++) {
      const numbersIndex = Math.floor(Math.random() * numbers.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);
    result = result + numbers[numbersIndex] + symbols[symbolsIndex];
  }
 return result.slice(0, length);

}

  function uppercaseLowercaseNumbers(length) {
   const lowercase = "asdfghjklqwertyuiopzxcvbnm";
   const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
   const numbers = "1234567890";

   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const uppercaseIndex = Math.floor(Math.random() * uppercase.length);

      const numbersIndex = Math.floor(Math.random() * numbers.length);
    result = result + lowercase[lowercaseIndex] + uppercase[uppercaseIndex] + numbers[numbersIndex] ;
  }
 return result.slice(0, length);

}

  function lowercaseNumbersSymbols(length) {
   const lowercase = "asdfghjklqwertyuiopzxcvbnm";
   const numbers = "1234567890";
   const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";

   let result = "";
   for (let i = 0; i < length; i++) {
      const lowercaseIndex = Math.floor(Math.random() * lowercase.length);
      const numbersIndex = Math.floor(Math.random() * numbers.length);
      const symbolsIndex = Math.floor(Math.random() * symbols.length);

    result = result + lowercase[lowercaseIndex] + numbers[numbersIndex] + symbols[symbolsIndex] ;
  }
 return result.slice(0, length);

}

function uppercaseLowercaseNumbersSymbols(length) {
 const lowercase = "asdfghjklqwertyuiopzxcvbnm";
 const uppercase = "ASDFGHJKLQWERTYUIOPZXCVBNM";
 const numbers = "1234567890";
 const symbols = "~!@#$%^&*()-=+_[]{}\|;:'<>?,./";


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
  })

  btn_lowercase.addEventListener("change" , (event) => {

   if (btn_lowercase.checked) {
    meter_2.style.background = "var(--yellow-300-)"
   } else {
    meter_2.style.background = ""
   }
  })

  btn_numbers.addEventListener("change" , (event) => {

   if (btn_numbers.checked) {
    meter_3.style.background = "var(--yellow-300-)"
   } else {
    meter_3.style.background = ""
   }

    if (btn_lowercase.checked && btn_uppercase.checked && btn_numbers.checked ) {
      medium.style.display = "unset";
    } else {
     medium.style.display = "none";
    }

  })

  btn_symbols.addEventListener("change" , (event) => {

   if (btn_symbols.checked) {
    meter_4.style.background = "var(--yellow-300-)"
   } else {
    meter_4.style.background = ""
   }


  })

  const btn_generate = document.querySelector(".generate-btn");
  const password_code = document.querySelector(".password-code");

  // get the slider value for the password
  const slider_value = document.querySelector("#character-length");

  slider_value.addEventListener("click", (event) => {
   const zero = document.querySelector(".zero");
   zero.innerHTML = slider_value.value;
   const slider_length = zero.innerHTML;

   return slider_length;
  })

  btn_generate.addEventListener("click", (event) => {
    if (slider_value.value == 0) {
     alert("Please select a character length greater than 0");
    }
    
    if (btn_uppercase.checked && btn_lowercase.checked && btn_numbers.checked && btn_symbols.checked) {
     password_code.innerHTML = uppercaseLowercaseNumbersSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_lowercase.checked && btn_numbers.checked && btn_symbols.checked) {
     password_code.innerHTML = lowercaseNumbersSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    }
    
    else if (btn_uppercase.checked && btn_lowercase.checked && btn_numbers.checked) {
     password_code.innerHTML = uppercaseLowercaseNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    }

    else if (btn_uppercase.checked && btn_lowercase.checked) {
     password_code.innerHTML = uppercaseAndLowercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked && btn_numbers.checked) {
     password_code.innerHTML = uppercaseAndNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked && btn_symbols.checked) {
     password_code.innerHTML = uppercaseAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_lowercase.checked && btn_numbers.checked) {
     password_code.innerHTML = lowercaseAndNumbers(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_lowercase.checked && btn_symbols.checked) {
     password_code.innerHTML = lowercaseAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_numbers.checked && btn_symbols.checked) {
     password_code.innerHTML = numbersAndSymbols(slider_value.value);
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_uppercase.checked) {
     password_code.innerHTML = uppercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
     
    } else if (btn_lowercase.checked) {
     password_code.innerHTML = lowercase(slider_value.value);
     password_code.style.color = "var(--grey-200-)";
    
    } else if (btn_numbers.checked) {
     password_code.innerHTML = numbers(slider_value.value)
     password_code.style.color = "var(--grey-200-)";

    } else if (btn_symbols.checked) {
     password_code.innerHTML = symbols(slider_value.value)
     password_code.style.color = "var(--grey-200-)";

    } 

  })

  const copy_message = document.querySelector(".copy-message");
  copy_message.style.display = "none";
  const copy_btn = document.querySelector(".copy-btn");

   copy_btn.addEventListener("click", () => {
    const password_code_array = password_code.innerHTML;
    iconCopy(password_code_array);
    // navigator.clipboard.writeText(password_code_array);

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


  



});
