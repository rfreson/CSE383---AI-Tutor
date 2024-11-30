$(document).ready(function () {
    console.log("Document ready");
    $('#submitPrompt').click(function () {
        console.log("Button clicked");

        const userPrompt = $('#userPrompt').val();
        if (!userPrompt) {
            alert("Please enter a question.");
            return;
        }

        console.log("User prompt:", userPrompt);

        $.ajax({
            url: "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt",
            method: "POST",
            data: {
                user_prompt: userPrompt,
                system_prompt: "Explain this as if the question was for a beginning computer science student without giving any code examples.",
                uniqueid: "fresonrj",
                auth: "aexie7Ei"
            },
            dataType: "json"
        })
        .done(function (response) {
            const aiResponse = response.result?.message?.choices?.[0]?.message?.content;
            console.log("AJAX success:", response);
            if (aiResponse) {
                $('#aiResponse').text(aiResponse);
            } else {
                $('#aiResponse').text("No response received from the server.");
            }
        })
        .fail(function (jqXHR, textStatus, errorThrown) {
            console.error("AJAX error:", textStatus, errorThrown);
            $('#aiResponse').text("An error occurred. Please try again later.");
        });
        
    });
});
