$(document).ready(function () {

    $("#addTo-DoBtn").click(function () {

        let todoText = $("#To-DoInput").val();

        if (todoText === "") {
            alert("Lütfen bir görev girin");
            return;
        }

        let todoItem = `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>${todoText}</span>
                <div>
                    <button class="btn btn-warning btn-sm edit-btn">Düzenle</button>
                    <button class="btn btn-danger btn-sm delete-btn">Sil</button>
                </div>
            </li>
        `;

        $("#To-DoList").append(todoItem);

        $("#To-DoInput").val("");
    });

$(document).on("click", ".delete-btn", function () {
    $(this).closest("li").remove();
});

$(document).on("click", ".edit-btn", function () {

    let currentText = $(this).closest("li").find("span").text();

    let newText = prompt("Görevi düzenle:", currentText);

    if (newText !== null && newText !== "") {
        $(this).closest("li").find("span").text(newText);
    }

});

});
