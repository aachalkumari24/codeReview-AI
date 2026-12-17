import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import EditorImport from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

const Editor = EditorImport.default || EditorImport

function App() {

  const [code, setCode] = useState(` function sum() { return 1+1 }`)

  const [review, setReview] = useState(``)

  useEffect(() => {
    prism.highlightAll()
  }, [])


// 1. Add this state near your other useState hooks
const [isLoading, setIsLoading] = useState(false)


// 2. Update reviewCode to toggle isLoading
async function reviewCode() {
  if (isLoading) return // Prevents accidental double-clicks

  setIsLoading(true)
  try {
  const response = await axios.post(
  `${import.meta.env.VITE_API_URL}/ai/get-review`,
  { code }
  )
    setReview(response.data)
  } catch (error) {
    console.error("Review failed:", error)
  } finally {
    setIsLoading(false)
  }
} 

  return (
    
      <main>
        <div className="left">
          <div className="code">
            <Editor 
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
            padding={16}
            style={{
              fontFamily: ' "Fira code", "Fira Mono", monospace',
              fontSize: 16,
              minHeight: "100%",
              width: "100%",
              color: "#f8f8f2",
              height: "auto",
              overflow: "auto"
            }}
            />
          </div>
          <button
             onClick={reviewCode}
             disabled={isLoading} 
             className={`review ${isLoading ? "Loading" : ""}`}>
             {isLoading ? "Reviewing......" : "Review"}
             </button>
        </div>
        <div className="right">
          <Markdown 
            rehypePlugins={[ rehypeHighlight ]}
          >{review}</Markdown>
        </div>
      </main>
     
  )
} 



export default App
