let t = {
    "ChipMix2": { 
        "tracks":[
            "IO",
            "//.;",
            "p",
            "pata",
            "jxv:",
            "/p @give apple [fix]"
        ],
        "releasedate": "2026 June 19",
        "type": [
            "xm","fur","fur","fur","fur","xm"
        ],
        "downloadType": "wav"
    },
    "-28rx": { 
        "tracks":[
            "--12",
            "4112f676b5_6bff0b",
            "6fa7fbd7acf09c11c1_fin6u5"
        ],
        "releasedate": "2026 June 19",
        "type":[
            "sunvox","vcv","vcv"
        ],
        "downloadType": "wav"
    },
    "guivo vol ii": {
        "tracks":[
            "INTERROBANG1",
            "INTERROBANG2",
            "K82TalkAbout",
            "GOT303_FT_FD",
            "AMEUBUL85Rem",
            "CDRMIX Inclu",
            "WTHSLPRemRNC"
        ],
        "releasedate": "2026 August 3",
        "type":[
            "xm", "xm", "sunvox", "xm", "sunvox", "xm","xm"
        ],
        "disableSourceDownload":[false,true],
        "downloadType": "wav"
    },
    "lucide pcasao": {
        "tracks":[
            "1 903 fx m3o7",
            "V7_15 fin6u5 mix2",
            "homeLS.4132275",
            "FDBG modif64",
            "appssurat54_66",
            "V1o3 4112 6bff",
            "S56 atar bd re",
            "V14o6 jrevFxSRS",
            "F_P Rev",
            "Stacked Metal Blocks",
            "8"
        ],
        "releasedate": "2026 September 17",
        "disableSourceDownload":[true, true, true, true, true, true, true, true, true, true, true],
        "downloadType": "mp3"
    }
};
let a = document.getElementById("title").innerHTML;
let tracks=t[a].tracks;
let type=t[a].type;
let releasedate= t[a].releasedate;
let disableSourceDownload= t[a].disableSourceDownload;
let downloadType = t[a].downloadType;
for (let i = 0; i<tracks.length; i++) {
    let out = `<div class="elem"><div class="name">${i+1}. ${tracks[i]}</div>    <div class="bgroup">`;
    if (disableSourceDownload == undefined || !disableSourceDownload[i]) out += `<button onclick="window.location='./${i+1}. d - ${tracks[i].replaceAll("/","／").replaceAll(":","")}.${type[i]}'"> .${type[i]}</button> `; // download source
    out += `<button onclick="window.location='./${i+1}. d - ${tracks[i].replaceAll("/","／").replaceAll(":","")}.${downloadType}'">.${downloadType}</button></div></div><br>`; // download wav
    document.getElementById("tracks").innerHTML += out; 
        //／ is differernt!!
}
document.getElementById("tracks").innerHTML += `<hr>Released ${releasedate} <br><a href='../../index.html'>Go back</a>`;