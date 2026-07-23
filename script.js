function changeSeason(season){

    let title = document.getElementById("title");
    let text = document.getElementById("description");
    let image = document.getElementById("seasonImage");

    document.body.className = season;

    if(season === "spring"){

        title.innerHTML = "Весна прийшла";
        text.innerHTML = "Весна — пора пробудження природи. Розквітають квіти, зеленіють дерева, а повітря стає теплішим і свіжішим.";
        image.src = "https://media.istockphoto.com/id/2017689714/vector/spring-template.jpg?s=612x612&w=0&k=20&c=oAWeRTplzy57EmB1JAfMtCswFeM4i3eSuXkO5mtFHEk=";

    }

    if(season === "summer"){

        title.innerHTML = "Літо настало";
        text.innerHTML = "Літо — найтепліша пора року. Сонце світить яскраво, можна купатися, відпочивати та подорожувати.";
        image.src = "https://pixel77.com/wp-content/uploads/2024/07/summer-illustrations-1-1024x683.webp";

    }

    if(season === "autumn"){

        title.innerHTML = "Осінь настала";
        text.innerHTML = "Осінь дарує золоте листя, прохолодні дні та щедрий урожай. Природа стає дуже красивою.";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHekfWFJs889x3VCUOEvLRuHtTIfQ-DkjBuA&s";

    }

    if(season === "winter"){

        title.innerHTML = "Зима прийшла";
        text.innerHTML = "Зима приносить сніг, мороз і зимові свята. Це чудовий час для катання на санчатах і святкування Нового року.";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXv3TOei6DmmKFr4sTXuu69GJDUKeotrXLgg&s";

    }

}