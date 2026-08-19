let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll('.choice');

const msg = document.querySelector("#msg");
const users = document.querySelector("#user-score");
const comps = document.querySelector("#computer-score");

const gencompchoice = () => {
    //rock, paper, scissors
    const options = ['rock', 'paper', 'scissors'];
    const randomidx = Math.floor(Math.random() * 3);
    return options[randomidx]
}


const drowGame = () => {
    // console.log("Game is drow.");
    msg.innerText= "Game is drow."
    msg.style.backgroundColor ="#FFEA88"

}

const showwinner = (userwin , userchoice , comchoice) => {
    if (userwin) {

        userscore++;
        users.innerText = userscore;


        msg.innerText= `You Win! your ${userchoice} beats ${comchoice} `
        msg.style.backgroundColor ="green"
    } else {
        computerscore++;
        comps.innerText = computerscore;


        msg.innerText= `You loss! ${comchoice} beats your ${userchoice}`
        msg.style.backgroundColor ="red"
    }
}

const playgame = (userchoice) => {
    // console.log("user choice =", userchoice);

    //generate computer choice
    const comchoice = gencompchoice();
    // console.log("computer choice =", comchoice);

    if (userchoice === comchoice) {
        //Drow game
        drowGame();
        msg.innerText = "Game is drow.";
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            //sessors or paper
            userwin = comchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            //rock or sessors
            userwin = comchoice === "scissors" ? false : true;
        }
        else {
            //rock or paper
            userwin = comchoice === "rock" ? false : true;
        }

        showwinner(userwin , userchoice , comchoice);
    }

}


    choices.forEach((choice) => {
        // console.log(choice);
        choice.addEventListener('click', () => {
            const userchoice = choice.getAttribute("id")
            //   console.log("choice was clicked" , userchoice);
            playgame(userchoice)
        })
    })