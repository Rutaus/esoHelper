$(document).ready(function () {

    $("#add-to-do").click(function () {

        let to_doItem = $("#listInput").val();

        if (!to_doItem) {
            $(".message").text("Input can not be empty!");
            return;
        }
        $("#newToDoList").append("<li><input type='checkbox'>" + to_doItem + "</li>");
        $("#listInput").val("");
        $(".message").text("What do you need to do next.. ?");

    })

    

})



