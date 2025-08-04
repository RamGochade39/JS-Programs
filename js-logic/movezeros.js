let arr=[12,43,56,0,0,78,3,76,8,3]
let j=0;

for(let i=0;i<arr.length;i++){
    if(arr[i]!=0 ){
        let t=arr[i];
        arr[i]=arr[j];
        arr[j]=t;
        j++;
    }
}

console.log(arr)