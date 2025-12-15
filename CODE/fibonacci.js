function calcola(){
    let v = [0,1];
    let n1 = 0;
    let n2 = 1;
    let n3 = 0;
    let n = parseInt(document.getElementById('numero').value);
    for(let i = 0; i <= n-3;i++){
        n3 = n1 + n2;
        n1 = n2;
        n2 = n3;
        v.push(n3);
    }
    document.getElementById('output').innerHTML = "Sequenza di Fibonacci:" + " " + v.join(" , ");
}