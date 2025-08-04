let s="ramgochade";

let map=new Map();

for(i in s){
   if(map.has(s.charAt(i))){
    map.set(s.charAt(i),map.get(s.charAt(i))+1)
   }
   else
    map.set(s.charAt(i),1)
}


console.log(map)


// map.set("a",1)
// map.set("b",5)
// map.set("c",3)
// map.set("d",4)

// console.log(map)