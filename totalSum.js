// let num=[2,5,3,38,44,63]
 let num=[38,44,63]
 let sum
 for (let i=0;i<num.length-1;i++)
 {
    sum=num[i]+num[i+1]
    num[i+1]=sum
 }
 console.log("total sum of all numbers" ,sum)