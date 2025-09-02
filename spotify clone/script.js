console.log("Lets go");
let currentSong=new Audio();

function secondsToMinutesSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}


async function getSongs() {
    let a = await fetch("http://127.0.0.1:5501/index1.html");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    console.log(as);

    let songs=[];
    for (let index=0 ; index < as.length ; index++){
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href.split("/songs/")[1])
        }
    }
    //console.log(songs);
    return songs
}

const playMusic =(track,pause=false)=>{
    //let audio = new Audio("/songs/" + track)
    currentSong.src="/songs/" + track;
    if(!pause){
        currentSong.play();
        play.src="pause.svg";

    }
    document.querySelector(".album").innerHTML=decodeURI(track)
    document.querySelector(".curr-time").innerHTML="00:00"
    document.querySelector(".tot-time").innerHTML="00:00"
}



async function main(){

    //get the list of all the songs
    let songs = await getSongs();

    playMusic(songs[0],true)
    console.log(songs); 
    
    //show all the songs in the playlist
    let songUL=document.querySelector(".songList").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML=songUL.innerHTML + `<li>
        
                                <i class="fa-solid fa-music" style="font-size: 25px; margin-top: 10px;"></i>
                                <div class="info">
                                    
                                    <div>${song.replaceAll("%20"," ")}</div>

                                    <div></div>
                                </div>
                                <div class="playnow">
                                    
                                    <i class="fa-solid fa-play" style="font-size: 35px; margin-top: 6px;" ></i>
                                </div> 
                                </li>`;
    }
    // // play the first song
    // var audio= new Audio(songs[0]);
    // //audio.play();

    // audio.addEventListener("loadeddata",()=>{
    //     console.log(audio.duration , audio.currentSrc , audio.currentTime)
    //     //the duration variable now holds the duration (in seconds) of the audio clip
    // });
    

    //Attach an event listener to each song
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e=>{
        e.addEventListener("click",element=>{
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML)
            //or ->playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })

    //Attach an event listener to play, next and previous
    play.addEventListener("click",()=>{
        if(currentSong.paused){
            currentSong.play()
            play.src="pause.svg"
        }
        else{
            currentSong.pause()
            play.src="assets/player_icon3.png"
        }
    })

    //Listen for timeupdate event
    // currentSong.addEventListener("timeupdate",()=>{
    //     console.log(currentSong.currentTime, currentSong.duration);
    //     document.querySelector(".tot-time").innerHTML=`
    //     ${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
    // })

    currentSong.addEventListener("timeupdate", () => {
    if (!isNaN(currentSong.duration)) {
        document.querySelector(".curr-time").innerHTML = `
            ${secondsToMinutesSeconds(currentSong.currentTime)}`;
        document.querySelector(".tot-time").innerHTML = `
            ${secondsToMinutesSeconds(currentSong.duration)}`;
        document.querySelector(".progress-bar").value=(currentSong.currentTime/currentSong.duration)*100;    
    }
});

    //Add event listener to seekbar
    document.querySelector(".progress-bar").addEventListener("click",e=>{
        document.querySelector(".progress-bar").value=(e.offsetX/e.target.getBoundingClientRect().width)*100;   
        currentSong.currentTime = ((currentSong.duration)* (e.offsetX/e.target.getBoundingClientRect().width)*100)/100;
        
    })

    //Add event listener  for hamburger
    document.querySelector(".hamburger").addEventListener("click",()=>{
        document.querySelector(".sidebar").style.left="0";
        document.querySelector(".sticky-nav").style.left="190px";
        document.querySelector(".sticky-nav").style.width="80%";
        document.querySelector(".hamburger").style.display="none";
            

    })

}




main()
