$(document).ready(function () {
    $('#fetchLogs').click(function () {
        const logDate = $('#logDate').val();
        const numRecords = $('#numRecords').val();

        if (!logDate) {
            alert("Please select a date.");
            return;
        }

        $.ajax({
            url: "http://172.17.15.30/final.php/getLog",
            method: "POST",
            data: {
                date: logDate,
                numrecords: numRecords
            },
            dataType: "json"
        })
        .done(function (data) {
            console.log("API Response:", data);

            const logsTableBody = $('#logsTable tbody');
            logsTableBody.empty();

            if (data.result && data.result.length > 0) {
                data.result.forEach(log => {
                    let inputData = log.inputData;
                    let outputData = log.outputData;

                    try {
                        inputData = JSON.parse(log.inputData);
                    } catch (e) {
                        console.warn("inputData is not valid JSON:", log.inputData);
                        inputData = {
                            user_prompt: log.inputData,
                            system_prompt: "N/A",
                            input_tokens: "N/A"
                        };
                    }

                    try {
                        outputData = JSON.parse(log.OutputData);
                    } catch (e) {
                        console.warn("outputData is not valid JSON:", log.OutputData);
                        outputData = {
                            ai_response: log.OutputData,
                            output_tokens: "N/A",
                            total_tokens: "N/A"
                        };
                    }

                    logsTableBody.append(`
                        <tr>
                            <td>${log.Timestamp}</td>
                            <td>${inputData.user_prompt}</td>
                            <td>${inputData.system_prompt}</td>
                            <td>${outputData.ai_response}</td>
                            <td>${inputData.input_tokens}</td>
                            <td>${outputData.output_tokens}</td>
                            <td>${outputData.total_tokens}</td>
                        </tr>
                    `);
                });
            } else {
                logsTableBody.append(`
                    <tr>
                        <td colspan="3">No logs found.</td>
                    </tr>
                `);
            }
        })
        .fail(function (jqXHR, textStatus, errorThrown) {
            console.error("Failed to fetch logs:", textStatus, errorThrown);
            alert("An error occurred while fetching logs. Please try again.");
        });
    });
});
