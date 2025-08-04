let arr=[12,43,56,78,3,76,8,3]

min=arr[0]
max=arr[0]

for(let i=1;i<arr.length;i++){
    if(arr[i]>max)
        max=arr[i];

    if(arr[i]<min)
        min=arr[i]
}

console.log("min: ",min," max: ",max)