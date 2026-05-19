const AnalysisResults = ({analysis, loading, image}) => {

     // image is a File object, not a URL — convert it so <img> can display it
    const imageUrl = image ? URL.createObjectURL(image) : null

    if (loading){
     return <p className="mx-40 my-60 text-2xl font-bold">Waiting for the analysis to load...</p>
    }

    // API responded but result is missing
    if (!analysis || !analysis.result ) {
        return <p className="text-center text-2xl font-bold mt-80">No analysis available.</p>
    }

    const result = analysis.result
    console.log(result)

  return (
    <main className="space-y-8">
      <section className="rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Analysis Results
        </span>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">AI classification</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Visual morphology of the sample is assessed to determine organic quality of your food.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">Food Item</div>
            
              <span>{result.foodItem}</span>
                {imageUrl && <img src={imageUrl} alt="Uploaded food" className="mt-4 h-80 w-full object-cover rounded-lg" />}
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 px-5 py-8">
            <div className="text-sm font-semibold text-slate-900">Analysis</div>
              {result.analysis}
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">Organic Score</div>
            <div className="mt-3 h-5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-emerald-600" style={{ width: `${result.organicScore}%` }}>
                <span className="text-white mb-4 p-8">{result.organicScore}%</span>  
                </div>
            </div>
          </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">Non Organic Score</div>
            <div className="mt-3 h-5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-emerald-600 " style={{ width: `${result.nonOrganicScore}%` }} >
                <span className="text-white mb-4 p-4">{result.nonOrganicScore}%</span> 
              </div>
            </div>
          </div>
          
          <div className="h-16 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
          <span className="font-semibold italic">Verdict: {result.verdict}</span>
          </div> 
            
          <div className="h-16 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <span className="font-semibold italic">Confidence: {result.confidence}%</span>
            {/* <div className="text-sm font-semibold text-slate-900">Confidence</div>
            <div className="mt-3 text-4xl font-semibold text-emerald-950">{result.confidence}%</div> */}

          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="lg:w-96 h-auto rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700"> Recommendation</div>
          <p className="mt-4 text-sm leading-7 text-slate-600">
           {result.recommendation}
          </p>
        </div>
    
        <div className="lg:w-108 rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <div className="w-1/2 text-4xl font-semibold text-emerald-950">Indicators</div>
          {result.indicators.map((indicator, index) => (
            <ul key={index} className="mt-2 text-sm text-slate-600">
              <li className="list-disc ml-4">{indicator}</li>
            </ul>
          ))}
        </div>
      </div>
    </main>
  );
};

export default AnalysisResults;