// -------------------------Show Advantages list-----------------------

function showAddvantagesLi() {
    const moreAdvantagesul = document.getElementById("moreAdvantagesul");

    moreAdvantagesul.classList.toggle("Show-Advantage-ul");
}

function removeAside() {
    const moreAdvantagesul = document.getElementById("moreAdvantagesul");

    moreAdvantagesul.classList.remove("Show-Advantage-ul");
}

// ---------------------Course Section-------------------------//

function changeMark(bookmark) {

    let icon = bookmark.querySelector("i");

    const courseContainer = bookmark.closest(".courseContainer");
    const favouriteMain = document.getElementById("favouriteMain");
    const showMess = document.getElementById("showMess");



    if (icon.classList.contains("fa-regular")) {

        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");

        // Clone Course Card
        const clone = courseContainer.cloneNode(true);

        // Unique ID
        clone.id = "fav-" + courseContainer.id;

        favouriteMain.appendChild(clone);

        showMess.classList.add("show-mess")
        showMess.innerHTML = "Your course has been added to favourites. ";
        showMess.style.color = "green";


        setTimeout(() => {
            showMess.classList.remove("show-mess");
        }, 5000);

    } else {

        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");

        // Remove cloned card
        const favCard = document.getElementById("fav-" + courseContainer.id);

        if (favCard) {
            favCard.remove();
        }

        showMess.classList.add("show-mess")

        showMess.innerHTML = "Your course has been removed from favourites.";
        showMess.style.color = "red";


        setTimeout(() => {
            showMess.classList.remove("show-mess");
        }, 5000);

    }
}
// show share overlay ------------


function shareoverlay2() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay2");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay2() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay2");

    shareOverlay.classList.remove("shareOverlay")


}


function shareoverlay3() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay3");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay3() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay3");

    shareOverlay.classList.remove("shareOverlay")


}


function shareoverlay4() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay4");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay4() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay4");

    shareOverlay.classList.remove("shareOverlay")

}


function shareoverlay5() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay5");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay5() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay5");

    shareOverlay.classList.remove("shareOverlay")


}


function shareoverlay6() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay6");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay6() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay6");

    shareOverlay.classList.remove("shareOverlay")
}



function shareoverlay7() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay7");

    shareOverlay.classList.toggle("shareOverlay")

}


//------------------ Copy Now-----------------//

function copyNow1() {
    let inputC1 = document.getElementById("inputC1");
    navigator.clipboard.writeText(inputC1.value)

}

function copyNow2() {
    let inputC2 = document.getElementById("inputC2");
    navigator.clipboard.writeText(inputC2.value)
}

function copyNow3() {
    let inputC3 = document.getElementById("inputC3");
    navigator.clipboard.writeText(inputC3.value)
}

function copyNow4() {
    let inputC4 = document.getElementById("inputC4");
    navigator.clipboard.writeText(inputC4.value)
}

function copyNow5() {
    let inputC5 = document.getElementById("inputC5");
    navigator.clipboard.writeText(inputC5.value)
}

function copyNow6() {
    let inputC6 = document.getElementById("inputC6");
    navigator.clipboard.writeText(inputC6.value)
}


function copyNow7() {
    let inputC7 = document.getElementById("inputC7");
    navigator.clipboard.writeText(inputC7.value)
}


function copyNow8() {
    let inputC8 = document.getElementById("inputC8");
    navigator.clipboard.writeText(inputC8.value)
}


function copyNow9() {
    let inputC9 = document.getElementById("inputC9");
    navigator.clipboard.writeText(inputC9.value)
}

function closeshareOverlay7() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay7");

    shareOverlay.classList.remove("shareOverlay")
}


function shareoverlay8() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay8");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay8() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay8");

    shareOverlay.classList.remove("shareOverlay")
}



function shareoverlay9() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay9");

    shareOverlay.classList.toggle("shareOverlay")

}


function closeshareOverlay9() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay9");

    shareOverlay.classList.remove("shareOverlay")
}


function shareoverlay() {
    event.preventDefault()

    const shareOverlay = document.getElementById("shareOverlay");

    shareOverlay.classList.toggle("shareOverlay")

}



// Remove share Overlay------------

function closeshareOverlay() {
    event.preventDefault()
    const shareOverlay = document.getElementById("shareOverlay");
    shareOverlay.classList.remove("shareOverlay")

}


// Check Comment


function checkcomment() {
    event.preventDefault()
    const comment = document.getElementById("comment")
    if (!comment.value.trim()) {
        alert("Your comment box is empty!")
    }
    else {
        commentOverlay.classList.remove("showCommentOverlay")

        alert("Your comment has been added.✅")
    }
}

// Show Overlay comment------------

function showCommentOverlay() {
    event.preventDefault();
    const commentOverlay = document.getElementById("commentOverlay");
    commentOverlay.classList.toggle("showCommentOverlay")

}

// Close Comment Ovrlay-----------

function closecommentOverlay() {
    event.preventDefault();
    const commentOverlay = document.getElementById("commentOverlay");
    commentOverlay.classList.remove("showCommentOverlay")

}



// Active course border---------------------

function courseActiveBorder1() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist7");

    playlist7.style.border = "6px dashed #004be0";
}

function courseActiveBorder2() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist2");

    playlist7.style.border = "6px dashed #8600e0";
}

function courseActiveBorder3() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist1");

    playlist7.style.border = "6px dashed #0086e0";
}


function courseActiveBorder4() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist8");

    playlist7.style.border = "6px dashed #f5e37e";
}

function courseActiveBorder5() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist3");

    playlist7.style.border = "6px dashed #0f084da1";
}



function courseActiveBorder6() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist4");

    playlist7.style.border = "6px dashed #0c0c0ca1";
}

function courseActiveBorder7() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist6");

    playlist7.style.border = "6px dashed #ff0095a1";
}

function courseActiveBorder8() {
    // event.preventDefault();

    let playlist7 = document.getElementById("playlist5");

    playlist7.style.border = "6px dashed #ff00eaa1";
}

//------------ Favourite cart------------

function showFcart() {

    let favouriteContainer = document.getElementById("favouriteContainer");

    favouriteContainer.classList.toggle("show-fcart")

}

function removeFcart() {

    let favouriteContainer = document.getElementById("favouriteContainer");

    favouriteContainer.classList.remove("show-fcart")
}



//--------------Fade section-------------------//

const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach((section) => {
    observer.observe(section);
});


// --------------- Show menue------------------//

function showmenue() {
    let menueList = document.getElementById('menueList');

    menueList.classList.toggle("showMenue")

}