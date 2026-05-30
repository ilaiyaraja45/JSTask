let n=6;
for(let i=0;i<n;i++){
    let pattern="";
    for(let j=0;j<=i;j++){
        if((i+j)%2==0){
            pattern+="0 ";
        }
        else{
            pattern+="1 ";
        }
    }
    console.log(pattern);
}