document.addEventListener("DOMContentLoaded", async function () {
    const container = document.getElementById("navigation-container");

    if (!container) {
        return;
    }

    try {
        const response = await fetch("navigation.html");

        if (!response.ok) {
            throw new Error("네비게이션 파일을 불러오지 못했습니다.");
        }

        container.innerHTML = await response.text();

        setActiveNavigation();
    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>네비게이션을 불러올 수 없습니다.</p>";
    }
});

function setActiveNavigation() {
    let currentPage = window.location.pathname.split("/").pop();

    // 주소가 폴더 경로로 끝나는 경우
    if (currentPage === "") {
        currentPage = "index.html";
    }

    const links = document.querySelectorAll(".nav-link");

    links.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
}