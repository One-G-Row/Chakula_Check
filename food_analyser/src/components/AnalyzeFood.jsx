import { useState, useEffect } from 'react';
import AnalysisResults from './AnalysisResults';
import ScanHistory from './ScanHistory';
// import { Link } from 'react-router-dom';

const AnalyzeFood = () => {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null)
  const [image, setImage] = useState()
  const [loading, setLoading] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const [counter, setCounter] = useState(0)
  const [analysisTime, setAnalysisTime] = useState(null)

  const API_URL = "http://localhost:3000"


  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

// const token = localStorage.getItem('token')
// console.log("Token retrieved:", token)        
// console.log("Auth header:", `Bearer ${token}`)

  const handleAnalyze = async () => {
    const time = new Date();
    time.getTime()
    setAnalysisTime(time)
    console.log("Time taken to click analyze button: ", time)

     if(!file) return 

        setIsClicked(true)
        setLoading(true)
        setAnalysis(null)

        console.log(isClicked, loading, analysis)

        const formData = new FormData();
        formData.append('image', file); // Convert Image to Binary file

        try {
            const response = await fetch(`${API_URL}/analyse`, {
                method: 'POST',
                body: formData
            })

            if(!response.ok){
                throw new Error(`HTTP SERVER ERROR, ${response.status}`)
            }

            const responseData = await response.json()

            setAnalysis(responseData)
            setCounter(prev => prev + 1)
           // window.location.href = '/results'

        }catch(error){
            console.error("Error", error)
        }finally{
            setLoading(false)
        }
  };

  console.log("Analysis state: ", analysis)
  // let result = null

  // if(analysis.length > 0){
  //   result = analysis.result
  //   console.log("Analysis result: ", result)
  // }
  // console.log("Analysis result: ", result)
  
  useEffect(() => {
    if(!analysis) return
       if (!analysis.result) return

        const endTime = new Date()
        endTime.getTime()
        const timeTaken = endTime - analysisTime
        console.log("Time taken for analysis: ", timeTaken, "ms")
    
  const sendData = async () => {
    try{
      const token = localStorage.getItem('token');
      console.log("Token from localStorage:", token);
      
       if (!token) {
                console.error("No token found — user not logged in")
                return
            }

      const response = await fetch(`${API_URL}/userdata`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }, 
        body: JSON.stringify({
            FoodItem: analysis.result.foodItem,
            OrganicLevel: analysis.result.organicScore,
            NonOrganicLevel: analysis.result.nonOrganicScore,
            ScanTime: analysisTime,
            ScanCount: counter
        })
    })

    if(!response.ok){
      throw new Error(`HTTP SERVER ERROR, ${response.status}`)
    }

    const responseData = await response.json()
    console.log("Response from server: ", responseData)
    return responseData
  
    }catch(error){
      console.error("Error", error)
    }
  }
    const timer = setTimeout(sendData, 20000)
    return () => clearTimeout(timer)
  
  }, [analysis])
  console.log(counter)

  return (
    <main className="space-y-8">
    {isClicked ?
    <AnalysisResults analysis={analysis} loading={loading} image={file} counter={counter} /> 
      :
      <>
      <section className="rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Food Intelligence
        </span>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
          Upload a photo of your meal to reveal hidden nutritional data.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Drag and drop your food photo or browse your local files for a fast, accurate analysis.
        </p>

        <div className="mt-8 space-y-6 rounded-[28px] border border-slate-200 bg-slate-50 p-8">
        {file ? 
        <img src={URL.createObjectURL(file)} alt="Uploaded food" className="h-80 w-full object-contain rounded-lg" />
        : 
         <label className="flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300/80 bg-white px-6 py-12 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
            <span className="text-sm font-semibold text-slate-950">Choose an image</span>
            <span className="mt-2 text-xs text-slate-500">PNG, JPG, or JPEG file formats accepted</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
          </label>
        }
         

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading || !file}
              className="w-full inline-flex mx-auto items-center justify-center rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Analyze Food
            </button>
            {file && <p className="text-sm text-slate-600">Selected file: {file.name}</p>}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3 ">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">Natural Lighting</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">Ensure your food is well-lit by natural sunlight for the most accurate color-based detection.</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">Avoid Clutter</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">Focus on the primary dish. Removing excessive cutlery and napkins helps isolate ingredients.</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">Scale Reference</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">Placing a standard-sized object nearby helps our system pick up the image clearly.</p>
        </div>
      </section>
      </>
}
    </main>
  );
};

export default AnalyzeFood;