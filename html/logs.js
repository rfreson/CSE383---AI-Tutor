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
            const logsTableBody = $('#logsTable tbody');
            logsTableBody.empty();

            if (data.result && data.result.length > 0) {
                data.result.forEach(log => {
                    const inputData = JSON.parse(log.inputData);
                    const outputData = JSON.parse(log.outputData);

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
