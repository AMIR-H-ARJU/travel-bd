document.getElementById('apple').addEventListener('click', function (event) {
    const Coup1 = "New15"
    const Coup2 = "Couple20"
    const average = 100
    const num = 20
    const num1 = 15
    const seat = document.getElementById('seat-value')
    const seatNumeric = seat.innerText
    const seatNumericFloat = parseFloat(seatNumeric)
    const payable = document.getElementById('after-discounted-total')
    const payableInner = payable.innerText
    const floatPay = parseFloat(payableInner)
    const coupon = document.getElementById('coupon')
    const couponValue = coupon.value
    const scoring = document.getElementById('scoreCard')
    const scoreinner = scoring.innerText
    const scoreFloating = parseFloat(scoreinner)
    if (seatNumeric >= 2 && couponValue === Coup1) {
        const totaling = scoreFloating * num1 / average
        const finalDiscounting = scoreFloating - totaling
        payable.innerText = finalDiscounting
    }
    if (seatNumeric == 4 && couponValue === Coup2) {
        const totaling2 = scoreFloating * num / average
        const finalDiscounting = scoreFloating - totaling2
        payable.innerText = finalDiscounting
    }
    else{
        console.log('you are not eligible for discount')
    }

})