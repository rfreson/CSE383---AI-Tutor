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
                    logsTableBody.append(`
                        <tr>
                            <td>${log.Timestamp}</td>
                            <td>${log.inputData}</td>
                            <td>${log.OutputData}</td>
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
