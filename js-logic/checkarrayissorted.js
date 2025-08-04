//let arr=[23,54,223,23,3,23]
let arr=[1,2,3,4,5]
let flag=true;
for(let i=1;i<arr.length;i++){
    if(arr[i]<arr[i-1])
        flag=false
}

if(flag)
    console.log("sorted")
else
    console.log("not sorted")