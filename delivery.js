//data
const orderAmount = 25 ;
const distanceKm = 6 ;
const isMember = false ;

//calculation
const baseFee = 3 ;
const perKmFee = 0.5 ;
let deliveryFee = baseFee + distanceKm * perKmFee
 
//decision
let isFreeDelivery = false ;
if (isMember || orderAmount >= 50) {
    deliveryFee = 0 ;
    isFreeDelivery = true ;
}

//result
const decisionText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა" ;
console.log (
`შეკვეთა : ${orderAmount} ლარი , მანძილი: ${distanceKm} კმ ,წევრი: ${isMember ? "კი" : "არა" } -> ${decisionText}, მიტანის საფასური : ${deliveryFee} ლარი.`
) ; 