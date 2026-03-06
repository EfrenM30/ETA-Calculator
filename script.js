function calculate(){
    let currentDate = new Date()
    let display = document.getElementById('display');
    let distance = document.getElementById('distance').value;
    let speed = document.getElementById('speed').value;
    let html = '';
    let time = (distance / speed) * 60;
    let travelMiliseconds = time * 60 * 1000;
    let etaMiliseconds = currentDate.getTime() + travelMiliseconds;
    let eta = new Date(etaMiliseconds);


    if(distance > 0 && speed > 0){
             html += `
                <p>Travel Time: ${time} Minutes</p>
                <p>Arrival Time: ${eta.toLocaleTimeString("en-US")}</p>
    `;
    }
    else if(distance <= 0 || speed <= 0){
            html += `
                <p>Travel Time: Not Right</p>
                <p>Arrival Time: Not Right</p>
    `;
    };
    display.innerHTML = html;
}