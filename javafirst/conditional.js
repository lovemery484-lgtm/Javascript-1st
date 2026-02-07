
let date = new Date();
switch( new Date(6).getDay() )
{
  case 0:
    console.log("Today is Sunday");
    break;
  case 1:
    console.log("Today is Monday"); 
    break;
  case 2:
    console.log("Today is Tuesday");
    break;
  case 3:
    console.log("Today is Wednesday");
    break;
  case 4:
    console.log("Today is Thursday");
    break;
  case 5:
    console.log("Today is Friday");
    break;
  case 6:
    console.log("Today is Saturday"); 
    break;
  default:
    console.log("Looking forward to the Weekend");
}
/*do{
  console.log("The date is: " + date);
  date.setDate(date.getDate() + 1);
}
while(date.getDate()<=5);


for(let i=0;i<=10;i++){
  if(i===4){
    console.log("The number is skipped "+ i);
    continue;
  }
  console.log("The number is: " + i);
}


*/