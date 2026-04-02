document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const jsonOutput = document.getElementById('json-output');
    const copyBtn = document.getElementById('copy-btn');

    // Drag and Drop Logic
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = '#6366f1';
        dropZone.style.background = 'rgba(99, 101, 241, 0.1)';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        dropZone.style.background = 'transparent';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });

    const handleFileUpload = async (file) => {
        jsonOutput.innerHTML = `<span style="color: #6366f1;">Processing ${file.name}...</span>\nScanning Thai characters...\nAnalyzing structure with Typhoon LLM...`;
        
        // Simulating API Call
        setTimeout(() => {
            const mockResult = {
                status: "success",
                document_type: "Thai ID Card",
                confidence: 0.98,
                data: {
                    id_number: "1-2345-67890-12-3",
                    name_th: "สมชาย เข็มกลัด",
                    name_en: "SOMCHAI KHEMKLAD",
                    dob: "1990-05-15",
                    address: "123/4 หมู่ 5 แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500"
                },
                processed_at: new Date().toISOString()
            };
            jsonOutput.textContent = JSON.stringify(mockResult, null, 2);
        }, 2000);
    };

    // Copy to Clipboard
    copyBtn.addEventListener('click', () => {
        const text = jsonOutput.textContent;
        navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => copyBtn.textContent = 'Copy JSON', 2000);
        });
    });
});
