import { useState } from 'react'
import './App.css'

function App() {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)

    const callApi = async () => {
        try {
            setData(null)
            setError(null)

            const response = await fetch('/api/test')

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`)
            }

            const result = await response.json()

            setData(result)
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div>
            <h1>Codex 연동 테스트</h1>
            <h2>Spring Boot API 연동 테스트</h2>

            <button onClick={callApi}>
                API 호출
            </button>

            {data && (
                <div>
                    <p>Status : {data.status}</p>
                    <p>Message : {data.message}</p>
                </div>
            )}

            {error && <p>오류 : {error}</p>}
        </div>
    )
}

export default App
