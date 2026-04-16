let demo =  () => console.log("saritha");
demo();

let demo1 = userName => console.log("sarita");
demo1();
let demo2 = $ => console.log("sari");
demo2();

let demo3 = () => {
    return "sare";
}

demo3();

let arr=[1,2,3,4];
for(let i =0 ; i < arr.length ;i++){
    console.log(arr[i]);
}

let filterData = arr.filter( a => a%2==0);
console.log(filterData);


let findData = arr.find( a => a%2==0);
console.log(findData);

let mapData = arr.map( a => a%2==0);
console.log(mapData);