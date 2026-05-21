import { useEffect, useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { autoTable } from "jspdf-autotable";

const ScanHistory = () => {

  const [userData, setUserData] = useState([])
  const [organicLevels, setOrganicLevels] = useState([])
  const [userId, setUserId] = useState([])

  let usid = localStorage.getItem('id') 

  const API_URL = "http://localhost:3000"

  useEffect(() => {
    const token = localStorage.getItem('token')
    console.log("Token retrieved in ScanHistory:", token)

    const fetchData = async () => {
    try{
      const response = await fetch(`${API_URL}/userdata`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })

    if(!response.ok){
      throw new Error(`HTTP SERVER ERROR, ${response.status}`)
    }

    const responseData = await response.json()

    setUserData(responseData.data)

    console.log("User data from server: ", responseData)
    return responseData

    }catch(err){
        console.error('Error fetching user data:', err)
    }
    }

    const timer = setTimeout(fetchData, 5000)
    return () => clearTimeout(timer)
  }, [])


  useEffect(() => {
     const uid = userData.filter(scan => scan.UserId === usid).map(scan => scan.UserId)
    setUserId(uid)
  }, [userData])


  const handlePdfDownload = () => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'px', format: 'a4' });
  doc.text("Scan History Report", 40, 40);  
  doc.setFontSize(14);
  doc.setTextColor(100);
  doc.setFont("helvetica", "normal");
  doc.text(`User ID: ${usid}`, 40, 60);
  doc.text(`Generated on: ${new Date().toLocaleString().slice(0, 10)}`, 40, 80);
  doc.text(`Time: ${new Date().toLocaleString().slice(9, 16)}`, 40, 100);
  doc.text(`Total Scans: ${userData.filter(scan => scan.UserId === usid).length}`, 40, 120);
 
  const columns = ["Food Item", "Organic Level", "Non-Organic Level", "Scan Time"];
  const rows = userData.filter(scan => scan.UserId === usid).map(scan => [scan.FoodItem, scan.OrganicLevel, scan.NonOrganicLevel, scan.ScanTime.slice(12, 16) + (scan.ScanTime.slice(11, 13) >= 12 ? " PM" : " AM")]);
  autoTable(doc, {
    head: [columns],
    body: rows,
    startY: 110,
  });

  doc.save(`scan_history_${usid}.pdf`)
 
  }
 
  console.log("User IDs from user data: ", userId)
  console.log("Current user ID: ", usid)

  console.log(userId.includes(usid))

  return (
    <main className="space-y-8">

      <section className="rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Scan Insights
        </span>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">Real-time overview of your dietary purity.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Quickly review your recent scans, organic index performance, and actionable recommendations.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <div className="text-2xl font-semibold text-slate-950">
              {usid && userData.filter(scan => scan.UserId === usid).length}
            </div>
            <p className="mt-2 text-sm text-slate-600">Total scans</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <div className="text-2xl font-semibold text-slate-950">
              {/*calculate the mean of organic levels, if the organic level is higher than the non-organic level */}
              {usid && userData.length > 0 && userData.filter(scan => scan.UserId === usid).map(scan => Number(scan.OrganicLevel) > Number(scan.NonOrganicLevel)).length > 0 ?
               (userData.filter(scan => scan.UserId === usid).reduce((acc, scan) => acc + Number(scan.OrganicLevel), 0) / userData.filter(scan => scan.UserId === usid).length).toFixed(0) : 0}%
            </div>
            <p className="mt-2 text-sm text-slate-600">Organic index</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <div className="text-2xl font-semibold text-slate-950">
              {
              usid && userData.length > 0 && userData.filter(scan => scan.UserId === usid).reduce((acc, scan) => acc + Number(scan.OrganicLevel), 0) / userData.filter(scan => scan.UserId === usid).length
              >   
              userData.filter(scan => scan.UserId === usid).reduce((acc, scan) => acc + Number(scan.NonOrganicLevel), 0) / userData.filter(scan => scan.UserId === usid).
              length
              ? 
               "Organic Levels are high" : organicLevels.length > 0 ? "Non-Organic Levels are high" : "No data yet"
              }
            </div>
            {/* <p className="mt-2 text-sm text-slate-600">Pesticide avoidance score</p> */}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        {usid && userData.length > 0 && userData.filter(scan => scan.UserId === usid).map((scan) => (
          <div key={`${usid}`} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-lg font-semibold text-slate-950">{scan.FoodItem}</p>
                <span className="text-sm text-slate-500">Scanned at: {scan.ScanTime.slice(11, 16) } </span>
                <span className="text-sm text-slate-500">
                  {scan.ScanTime.slice(11, 13) >= 12 ? "PM" : "AM"}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 sm:mt-0 sm:flex-col sm:items-end">
                <span className={`inline-flex rounded-full px-9 py-2 text-xs font-semibold ${scan.OrganicLevel? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                  {scan.OrganicLevel} % Organic Level
                </span>
                <strong className="text-3xl font-semibold text-slate-950">{scan.score}</strong>
                 <span className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold ${scan.NonOrganicLevel ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}`}>
                  {scan.NonOrganicLevel} % Non-Organic Level
                </span>
              </div>
            </div>
          </div>
        ))}
        <button onClick={handlePdfDownload} className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900">
         Download Scan History PDF
       </button>
      </section>
      {userData.length === 0 && (
        <p className="text-center text-lg text-slate-600">Loading scanning data...</p>
      )}
    </main>
  );
};

export default ScanHistory;