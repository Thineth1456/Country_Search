// let nameList = ["Saman","Kamal","nimal","sunil"];

// console.log(nameList.includes("Saman"));
// nameList.push("sunimal");
// //nameList.pop();
// //nameList.shift();
// //console.log(nameList);

// let numList = [10,2,1,7,8,9,6,4,3];
// //let ar = numList.sort();
// //console.log(ar);
// //console.log(nameList);

// let sliser = nameList.slice(1,4);
// console.log(sliser);

// nameList.splice(2,6,"s","w","k");
// console.log(nameList);

// let newAr = numList.map(number =>number*3);
// console.log(newAr);

// let evenAr = numList.filter(number => number%2 == 0);
// console.log(evenAr);

// console.log(numList.find(num=>num==5));

// let CustomerList = ({
//     name:"kamal",
//     email:"kamal@gmail.com"
// },{
//     name:"nimal",
//     email:"nimal@gmail.com"

// },{
//     name:"amal",
//     email:"amal@gmailcom"
// });
// console.log(CustomerList);

// //
// // 
// // 
// //console.log(CustomerList.find(obj=>obj.name=="kamal"));

// console.log(numList.findIndex(data=>data==4));5

// let numlist2 = [10,45,67,23,14,46];

// console.log(numList.concat(numlist2));
// console.log(numList.join('
// *'));

// console.log(numList.reverse());


function searchCountry(){
    let name = document.getElementById("searchText").value;
    fetch(`https://restcountries.com/v3.1/name/${name}`).then(res=>res.json()).then(data=>{
        let enName = data[0].name.official;
        let capital = data[0].capital[0];
        let flag = data[0].flags.png;     

        document.getElementById("root").innerHTML=`
            <img src="${flag}" alt="">
            <h2>${enName}</h2>
            <p>${capital}</p>
        `
    
    console.log(enName);
})


}














