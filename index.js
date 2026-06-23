function calculate(){
    let loanAmt=document.getElementById("loanamount").value;

    let intrestRate=document.getElementById("Interestrate").value;

    let months=document.getElementById("months").value;

    let intrest=(loanAmt*(intrestRate*0.01))/months;

    let monthlyPayment=(loanAmt/months+intrest).toFixed(2);

    document.getElementById("result").innerText=`Your Monthly EMI Amount is : ${monthlyPayment}`;
}