import React, { useState } from "react";
import NavButtons from "./NavButtons";
import "./UploadFile.css";

const UploadFile = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [excelData, setExcelData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log("Selected file:", file);

    setSelectedFile(file);
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setMessage("Please select a file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    console.log("FormData prepared:", formData.get("file"));

    try {
      const response = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server Error:", errorText);
        setMessage("Upload failed ❌");
        return;
      }

      const result = await response.json();
      console.log("Backend response:", result);

      setExcelData(result.data);
      setCurrentIndex(0);

      // setExcelData(result.urls);

      const urls = result.data.map((row) => Object.values(row).pop());
      setExcelData(urls);

      setMessage("File uploaded & processed successfully");
    } catch (error) {
      console.error("Error uploading file:", error);
      setMessage("Upload failed");
    }
  };

  const handleNext = () => {
    if (currentIndex < excelData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <>
      <div className="upload-file">
        <form onSubmit={handleSubmit}>
          <input type="file" onChange={handleFileChange} />
          <button type="submit">Upload</button>
        </form>

        {message && <p>{message}</p>}

        {excelData.length > 0 && (
          <div className="window">
            <iframe
              src={excelData[currentIndex]}
              width="100%"
              height="500px"
              title="Website Viewer"
            />

            <div style={{ marginTop: "10px" }}>
              <a
                href={excelData[currentIndex]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in new tab
              </a>
            </div>
          </div>
        )}
      </div>
      <div className="nav-buttons">
        <NavButtons
          currentIndex={currentIndex}
          total={excelData.length}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </>
  );
};

export default UploadFile;
