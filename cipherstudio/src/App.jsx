import React, { useState } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { v4 as uuidv4 } from "uuid";

function App() {
  // Project ID for saving/loading
  const [projectId] = useState(uuidv4());

  // Project files: filename -> { code }
  const [files, setFiles] = useState({
    "/App.js": {
      code: "export default function App() { return <h1>Hello CipherStudio!</h1>; }"
    }
  });

  // Which file is active in editor
  const [activeFile, setActiveFile] = useState("/App.js");

  // Add a new blank JS file
  const addFile = () => {
    let i = Object.keys(files).length;
    let newFileName = `/NewFile${i}.js`;
    while (files[newFileName]) {
      i++;
      newFileName = `/NewFile${i}.js`;
    }
    setFiles({ ...files, [newFileName]: { code: "// New file" } });
    setActiveFile(newFileName);
  };

  // Delete selected file (protect App.js)
  const deleteFile = (fileName) => {
    if (fileName === "/App.js") return; // don't delete main file
    const newFiles = { ...files };
    delete newFiles[fileName];
    setFiles(newFiles);
    setActiveFile("/App.js");
  };

  // Save project to localStorage
  const saveProject = () => {
    localStorage.setItem(projectId, JSON.stringify(files));
    alert(`Project saved!\nYour Project ID:\n${projectId}`);
  };

  // Load project from localStorage
  const loadProject = () => {
    const saved = localStorage.getItem(projectId);
    if (saved) {
      setFiles(JSON.parse(saved));
      alert("Project loaded!");
    } else {
      alert("No saved project found for this ID.");
    }
  };

  // Handle live code change in Sandpack
  const handleFilesChanged = (newFilesObj) => {
    // Sandpack gives code-only, so merge structure
    const merged = {...files};
    Object.entries(newFilesObj).forEach(([fname, str]) => {
      if (merged[fname]) merged[fname].code = str;
    });
    setFiles(merged);
  };

  // Minimal layout & styling for clarity
  return (
    <div style={{
      display: "flex",
      height: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        background: "#f8f8f8",
        borderRight: "1px solid #e0e0e0",
        padding: 20
      }}>
        <h3>Files</h3>
        <ul style={{listStyle: "none", padding: 0}}>
          {Object.keys(files).map((f) => (
            <li key={f}
                style={{
                  fontWeight: f === activeFile ? "bold" : "",
                  color: f === activeFile ? "#0072e0" : "#222",
                  marginBottom: 10,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center"
                }}
                onClick={() => setActiveFile(f)}>
              {f}
              {f !== "/App.js" && (
                <button
                  onClick={e => { e.stopPropagation(); deleteFile(f); }}
                  style={{
                    marginLeft: 10,
                    fontSize: 11,
                    background: "#fff0f0",
                    border: "1px solid #e00036",
                    borderRadius: 4,
                    color: "#e00036",
                    cursor: "pointer"
                  }}>
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
        <button
          onClick={addFile}
          style={{
            marginTop: 10, width: "100%", padding: "8px 0",
            background: "#0072e0", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer"
          }}>
          Add File
        </button>
        <hr style={{margin: "16px 0"}} />
        <button
          onClick={saveProject}
          style={{
            width: "100%", padding: "8px 0",
            background: "#4eaf50", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer"
          }}>
          Save Project
        </button>
        <button
          onClick={loadProject}
          style={{
            marginTop: 6, width: "100%", padding: "8px 0",
            background: "#eed031", color: "#222", border: "none", borderRadius: 4, cursor: "pointer"
          }}>
          Load Project
        </button>
        <p style={{marginTop: 12, fontSize: 13, color: "#6e6e6e"}}>
          <strong>Project ID:</strong><br/>
          <span style={{wordBreak: "break-all"}}>{projectId}</span>
        </p>
      </div>
      {/* Editor + Preview */}
      <div style={{flex: 1, padding: 24, background: "#fafcfd"}}>
        <Sandpack
          template="react"
          files={Object.fromEntries(
            Object.entries(files).map(([k, v]) => [k, v.code])
          )}
          options={{
            visibleFiles: Object.keys(files),
            activeFile: activeFile,
            showTabs: true,
            showLineNumbers: true,
            showInlineErrors: true,
            previewHeight: 250
          }}
          onChange={handleFilesChanged}
        />
      </div>
    </div>
  );
}

export default App;
