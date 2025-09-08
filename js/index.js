let person ={
    name:"ali",
    count:0,
    call:function(){
        let counter =()=>{
        this.count++;
        return this.count
    }

    return counter();
    }

    
};

let x =setInterval(()=>{
    let z = person.call();
    console.log(z);
    if(z==5){
        clearInterval(x)
    }
},1000)