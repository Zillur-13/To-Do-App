


const btnClick = () =>{
   let inputBox = document.querySelector('#inputBox');
   let result = inputBox.value
   let ulItems = document.querySelector('#ulItems');
   // let btn = document.querySelector('.btn');  // Button  kay dhorar kono proyojon nei nai
  
   if(result === ''){
    alert('Please Enter a value')
   }
   
   let createLi = document.createElement('li')
   createLi.innerHTML = `<input type="checkbox"> ${result}  <button class='btn' onclick="deleteItem(this)">Delete Todo</button> <br><br>`;
   ulItems.appendChild(createLi);
   inputBox.value = '';
   createLi.classList.add('createLi');
   // btn.classList.add('btn');  // ...................

    
}

// multiple delete button function
const deleteTodos = () =>{

   let checkbox = document.querySelectorAll('input[type="checkbox"]:checked')

   checkbox.forEach(e =>{
      let li = e.parentNode
      li.parentNode.remove(li)
      
   })  
  
}


//single delete button function
const deleteItem = (e) =>{  
        e.parentNode.remove();      
}


