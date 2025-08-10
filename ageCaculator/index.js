

document.getElementById("calculate").addEventListener("click" , function (){
    const date = parseInt(document.getElementById("day").value)
    const month = parseInt(document.getElementById("month").value)
    const year = parseInt(document.getElementById("year").value)
    const result = document.getElementById("result")

    if(!date || !month || !year){
        result.textContent = "All fields are required".toUpperCase()
        result.style.color = " red"
        return
    }

    // get the current date and year and month same for birth month year and day so we write over logic

   const today = new Date()
   const birthDate = new Date(year, month -1 , date)

    // logic to calculate the age is 
    
    if(birthDate > today){
        result.textContent = "Age is not in future valid date of Birth required"
        result.style.color = "red"
        return
    }


    let days = today.getDate() - birthDate.getDate()
    let months = today.getMonth() - birthDate.getMonth()
    let years = today.getFullYear() - birthDate.getFullYear()



    if(days < 0){
        months--;
        let lastMonth = new Date(today.getFullYear() - today.getMonth(), 0);
        days += lastMonth.getDate()        
    }
    
    if(month < 0){
        years--;
        months += 12
    }

    result.innerText = `your are ${years} years and  ${months} months and ${days} days old : know :`
    result.style.color = "white"
    return
}) 