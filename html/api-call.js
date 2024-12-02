$(document).ready(function () {
    console.log("Document ready");

    // Fetch levels and populate the dropdown
    $.ajax({
        url: 'http://172.17.15.30/final.php/getLevel',
        method: 'GET'
    })
    .done(function (data) {
        if (data.status === 0) {
        let levels = data.result;
        levels.forEach(level => {
            $('#levelSelect').append(`<option value="${level.levelid}">${level.description}</option>`);
        });
        } else {
        alert("Failed to load levels.");
        }
    })
    .fail(function () {
        alert("Error retrieving levels.");
    });

    // On the "Ask AI" button click
    $('#submitPrompt').click(function () {
        console.log("Button clicked");

        const userPrompt = $('#userPrompt').val();
        const selectedLevel = $('#levelSelect').val();
        const selectedLevelText = $('#levelSelect option:selected').text();

        if (!userPrompt) {
            alert("Please enter a question.");
            return;
        }

        if (selectedLevel === "Select Level") {
            alert("Please select an expertise level.");
            return;
        }

        console.log("User prompt:", userPrompt);
        console.log("Expertise level:", selectedLevelText)

        // Show the "Loading..." text
        $('#aiResponse').text("Loading...");

        // Customize the system prompt based on the selected expertise level
        let systemPrompt;
        switch (selectedLevelText) {
            case "Little to no experience coding":
                systemPrompt = "Explain this as if the question was for a beginning computer science student.";
                break;
            case "Moderately good at coding":
                systemPrompt = "Explain this with a moderate level of detail, assuming some prior knowledge.";
                break;
            case "Experienced coder":
                systemPrompt = "Explain this in depth, assuming advanced knowledge in computer science.";
                break;
            default:
                systemPrompt = "Provide a detailed explanation.";
                break;
        }

        $.ajax({
            url: "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt",
            method: "POST",
            data: {
                user_prompt: userPrompt,
                system_prompt: systemPrompt,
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
