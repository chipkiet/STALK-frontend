import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchHello = async () => {
      try {
        const response = await fetch('/api/hello')
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.text()
        setMessage(data)
      } catch (err) {
        console.error('Fetch error:', err)
        setError('Kết nối thất bại. Đảm bảo backend đang chạy ở port 5121 và endpoint /api/hello tồn tại.')
      } finally {
        setLoading(false)
      }
    }

    fetchHello()
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center transition-all hover:-translate-y-1 hover:shadow-purple-500/20 duration-300">
        <div className="mb-6">
          <div className="w-16 h-16 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-full mx-auto flex items-center justify-center shadow-lg animate-pulse">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 mb-2">
          STALKchat
        </h1>
        <p className="text-slate-400 mb-8 text-sm">Kiểm tra kết nối tới Backend (.NET WebAPI)</p>
        
        <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 relative overflow-hidden min-h-[120px] flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
              <p className="text-slate-500 text-sm">Đang kết nối...</p>
            </div>
          ) : error ? (
            <div className="text-red-400 flex flex-col items-center">
              <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                Đã kết nối thành công
              </div>
              <p className="text-xl text-white font-medium break-words">
                {message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
