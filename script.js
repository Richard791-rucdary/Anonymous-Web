async function msgPesin() {
    const msg = document.getElementById('mess-inp');
    const fmt = document.getElementById('mes-dis')
    const val = msg.value;
    if (!val) return
    fmt.innerHTML = `<h3 class="spin">⌛</h3>`
    document.getElementById("btn").disabled = true;
try {
 const biz = await fetch('https://anonymous-api-i5uw.onrender.com/user', {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({"text": val})
 })
 const gets = await biz.json();
 fmt.innerText = gets.message
    document.getElementById("btn").disabled = false;

} catch(err) {
    fmt.innerHTML = `
    <h3>An error occured</h3>
    <p>This could either be because of</p>
    <ul>
    <li>Poor internet connection</li>
    <li>Server or DB might be down</li>
    </ul>
    <p>please retry by clicking the send button</p>
    `
    document.getElementById("btn").disabled = false;
}
}