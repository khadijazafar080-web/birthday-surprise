
const occasionData = {
    "Love": {
        title: "I Love You ❤️",
        intro: "You are someone very special. Sending you endless love! 💕",
        emoji: "❤️",
        first: "Love makes every moment beautiful.",
        second: "You will always have a special place in my heart."
    },

    "Birthday": {
        title: "Happy Birthday! 🎂",
        intro: "Today is your special day! May your life be full of happiness! 🎉",
        emoji: "🎂",
        first: "May your birthday bring endless smiles and beautiful memories.",
        second: "May all your dreams come true and may happiness follow you always."
    },

    "Sorry": {
        title: "I'm Truly Sorry 🥺",
        intro: "Some relationships are too precious to lose. Please forgive me. ❤️",
        emoji: "🥺",
        first: "I am truly sorry for my mistakes. I never wanted to hurt you.",
        second: "I hope we can leave the sadness behind and smile together again."
    },

    "Thank You": {
        title: "Thank You So Much 💐",
        intro: "Your kindness and love mean more than words can say. ❤️",
        emoji: "💐",
        first: "Thank you for being such a wonderful part of my life.",
        second: "I appreciate every little thing you have done for me."
    },

    "Friendship": {
        title: "Best Friends Forever! 🫂",
        intro: "A true friend makes every moment more beautiful. 💕",
        emoji: "🫂",
        first: "Your friendship is one of the most beautiful gifts in my life.",
        second: "May our friendship stay strong and full of laughter forever."
    },

    "Congratulations": {
        title: "Congratulations! 🎉",
        intro: "Your hard work and dedication deserve this beautiful moment! 🏆",
        emoji: "🎉",
        first: "Congratulations on your wonderful achievement. You deserve it!",
        second: "May this success bring many more beautiful opportunities."
    }
};

const firstLines = [
    "💖 You deserve all the happiness in the world.",
    "🌸 May your days always be full of beautiful moments.",
    "✨ Keep shining like the brightest star.",
    "🥰 Your smile makes everything more beautiful.",
    "🌷 May your heart always stay peaceful.",
    "💕 You are truly one of a kind.",
    "🎀 May life bring you endless reasons to smile.",
    "🌹 You deserve love, respect and kindness.",
    "💝 Never stop believing in yourself.",
    "🦋 May every new day bring fresh happiness.",
    "❤️ You make the world a little brighter.",
    "🌈 May your dreams find their way to reality.",
    "🎁 May beautiful surprises come your way.",
    "💐 Keep spreading happiness wherever you go.",
    "⭐ May success and joy always follow you.",
    "🤗 Sending you a warm hug and lots of love.",
    "🌺 May your life bloom like a beautiful flower.",
    "💗 You are precious and truly special.",
    "🥳 Keep making unforgettable memories.",
    "💞 Wishing you happiness today and always."
];

const secondLines = [
    "💕 May your heart always be filled with joy.",
    "🌸 You deserve the most beautiful things in life.",
    "🎈 May every moment bring a new reason to smile.",
    "💖 Your happiness matters more than words can say.",
    "✨ May your future shine brighter every day.",
    "🌷 May kindness and love surround you always.",
    "🥰 Never forget how special you are.",
    "💌 Sending you warm wishes from the heart.",
    "🌹 May every little dream become reality.",
    "🎀 Keep smiling and making beautiful memories.",
    "❤️ May peace and happiness stay with you.",
    "🦋 Life is more beautiful with people like you.",
    "💐 May your journey be full of blessings.",
    "⭐ Keep believing in the magic of life.",
    "🤗 Sending hugs, smiles and positive vibes.",
    "🌈 May difficult days turn into beautiful stories.",
    "🎁 You deserve endless reasons to celebrate.",
    "💝 Always remember that you are loved.",
    "🌺 May every sunrise bring new hope.",
    "💗 Stay happy, stay blessed and keep shining."
];

let selectedOccasion = "";
let senderName = "";
let receiverName = "";
let photoOne = "";
let photoTwo = "";

function showStep(number) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });

    const selected = document.getElementById("step" + number);

    if (selected) {
        selected.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function continueNames() {
    senderName = document.getElementById("sender").value.trim();
    receiverName = document.getElementById("receiver").value.trim();

    if (!senderName || !receiverName) {
        alert("Please enter both names first! ❤️");
        return;
    }

    showStep(2);
}

function selectOccasion(occasion) {
    selectedOccasion = occasion;

    const data = occasionData[occasion];

    document.getElementById("occasionHeading").textContent =
        data.title;

    document.getElementById("occasionReceiver").textContent =
        "Dear " + receiverName + " 💖";

    document.getElementById("occasionIntro").textContent =
        data.intro;

    document.getElementById("finalReceiver").textContent =
        receiverName + " ❤️";

    // 20 lines shown as one paragraph
    document.getElementById("wish1").textContent =
        data.first + " " + firstLines.join(" ");

    document.getElementById("wish2").textContent =
        data.second + " " + secondLines.join(" ");

    showStep(3);
    launchBalloons();
}

function launchBalloons() {
    const screen = document.querySelector(".screen:not(.hidden)");
    if (!screen) return;

    const old = screen.querySelector(".animated-balloons");
    if (old) old.remove();

    const layer = document.createElement("div");
    layer.className = "animated-balloons";

    ["🎈", "🎈", "💗", "🎈", "💕", "🎈"].forEach((emoji, i) => {
        const balloon = document.createElement("span");
        balloon.textContent = emoji;
        balloon.className = "moving-balloon";
        balloon.style.left = (5 + i * 16) + "%";
        balloon.style.animationDelay = (i * 0.35) + "s";
        layer.appendChild(balloon);
    });

    screen.appendChild(layer);

    setTimeout(() => layer.remove(), 5000);
}

function loadPhoto(file, previewId) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve("");
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please choose a picture file.");
            reject(new Error("Not an image"));
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            const result = reader.result;
            const preview = document.getElementById(previewId);

            preview.src = result;
            preview.classList.remove("hidden");

            resolve(result);
        };

        reader.onerror = () => reject(new Error("Photo could not be read."));
        reader.readAsDataURL(file);
    });
}

document.getElementById("photo1").addEventListener("change", async function() {
    try {
        photoOne = await loadPhoto(this.files[0], "preview1");
    } catch (error) {
        this.value = "";
    }
});

document.getElementById("photo2").addEventListener("change", async function() {
    try {
        photoTwo = await loadPhoto(this.files[0], "preview2");
    } catch (error) {
        this.value = "";
    }
});

function prepareFinalCard() {
    const data = occasionData[selectedOccasion];

    document.getElementById("finalTitle").textContent = data.title;
    document.getElementById("finalName").textContent =
        "Dear " + receiverName + " 💖";

    document.getElementById("finalSender").textContent = senderName;

    document.getElementById("finalWish1").textContent =
        data.first + " " + firstLines.join(" ");

    document.getElementById("finalWish2").textContent =
        data.second + " " + secondLines.join(" ");

    const finalPhoto1 = document.getElementById("finalPhoto1");
    const finalPhoto2 = document.getElementById("finalPhoto2");

    if (photoOne) {
        finalPhoto1.src = photoOne;
        finalPhoto1.classList.remove("hidden");
    } else {
        finalPhoto1.classList.add("hidden");
    }

    if (photoTwo) {
        finalPhoto2.src = photoTwo;
        finalPhoto2.classList.remove("hidden");
    } else {
        finalPhoto2.classList.add("hidden");
    }

    showStep(9);
    launchBalloons();
}

async function makeCardImage() {
    if (typeof html2canvas === "undefined") {
        throw new Error("Please check your internet connection.");
    }

    const card = document.getElementById("finalCard");

    return await html2canvas(card, {
        scale: 2,
        backgroundColor: "#fff1f7",
        useCORS: true
    });
}

async function downloadCard() {
    try {
        const canvas = await makeCardImage();

        const link = document.createElement("a");
        link.download = "Special-Surprise-" + receiverName + ".png";
        link.href = canvas.toDataURL("image/png");
        link.click();

    } catch (error) {
        alert(error.message || "Card download failed.");
    }
}

async function shareCard() {
    try {
        const canvas = await makeCardImage();

        const blob = await new Promise(resolve => {
            canvas.toBlob(resolve, "image/png");
        });

        if (!blob) {
            throw new Error("Could not create the card image.");
        }

        const file = new File([blob], "Special-Surprise.png", {
            type: "image/png"
        });

        if (navigator.share && navigator.canShare &&
            navigator.canShare({ files: [file] })) {

            await navigator.share({
                title: occasionData[selectedOccasion].title,
                text: "A special surprise for " + receiverName + " ❤️",
                files: [file]
            });

        } else {
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "Special-Surprise.png";
            link.click();

            setTimeout(() => URL.revokeObjectURL(url), 10000);

            const message = encodeURIComponent(
                "I made a special surprise for you, " +
                receiverName + "! ❤️ I have downloaded the card. " +
                "Please attach the downloaded picture in this chat."
            );

            window.open("https://wa.me/?text=" + message, "_blank");

            alert("Card downloaded! Attach its picture in WhatsApp.");
        }

    } catch (error) {
        alert("Sharing was cancelled or failed. Please try downloading instead.");
        console.error(error);
    }
}
