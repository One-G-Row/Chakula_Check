import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Html5QrcodeScanner,  Html5QrcodeSupportedFormats } from 'html5-qrcode'

export default function BarcodeScanner ({ onScanSuccess, onScanError }) {
//   const [isScanning, setIsScanning] = useState(false);
//   const [scanResult, setScanResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
 

  useEffect(() => {
    const scanner = new Html5QrcodeScanner('reader', {
    fps: 5,                          // lower = less CPU, fewer error logs
    qrbox: { width: 250, height: 250 },
    rememberLastUsedCamera: true,
    aspectRatio: 1.0,
    showTorchButtonIfSupported: true, // helps in low light
  formatsToSupport: [               // include common food barcode formats
    Html5QrcodeSupportedFormats.EAN_13,   // most supermarket products
    Html5QrcodeSupportedFormats.EAN_8,
    Html5QrcodeSupportedFormats.CODE_128,
    Html5QrcodeSupportedFormats.UPC_A,
    Html5QrcodeSupportedFormats.UPC_E,
    Html5QrcodeSupportedFormats.QR_CODE,
  ]

    })
    scanner.render(onScanSuccess, console.error)
    return () => scanner.clear()
  }, [])

   return <div id="reader" />

}
  // Mock QR code scanning simulation
//   const startScanning = () => {
//     setIsScanning(true);
//     setError(null);
//     setScanResult(null);

//     // Simulate camera access and scanning
//     setTimeout(() => {
//       // Mock successful scan
//       setLoading(true);
//       setTimeout(() => {
//         setScanResult({
//           certificateId: 'ORG-2024-001234',
//           productName: 'Organic Heirloom Tomatoes',
//           certificationBody: 'USDA Organic',
//           expiryDate: '2025-12-31',
//           farmer: 'Green Valley Farms',
//           location: 'California, USA',
//           organicScore: 98,
//           verificationStatus: 'Valid'
//         });
//         setLoading(false);
//         setIsScanning(false);
//       }, 3000);
//     }, 2000);
//   };

//   const stopScanning = () => {
//     setIsScanning(false);
//     setError(null);
//   };

//   const resetScanner = () => {
//     setScanResult(null);
//     setError(null);
//     setIsScanning(false);
//   };

//   return (
//     <main className="space-y-8">
//       <section className="rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
//         <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
//           Certificate Scanner
//         </span>
//         <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
//           Scan Organic Certificates
//         </h1>
//         <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
//           Point your camera at QR codes on organic certification labels to verify authenticity and access detailed product information.
//         </p>

//         {!scanResult ? (
//           <div className="mt-8">
//             {/* Camera Viewfinder */}
//             <div className="relative mx-auto max-w-md">
//               <div className={`relative aspect-square overflow-hidden rounded-[28px] border-4 ${
//                 isScanning ? 'border-emerald-500' : 'border-slate-300'
//               } bg-slate-900 shadow-lg`}>
//                 {/* Mock camera view */}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   {isScanning ? (
//                     <div className="text-center">
//                       <div className="mb-4 h-16 w-16 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent mx-auto"></div>
//                       <p className="text-white text-sm">Scanning for QR code...</p>
//                       <p className="text-slate-400 text-xs mt-2">Position QR code within the frame</p>
//                     </div>
//                   ) : (
//                     // scanner placeholder when not scanning
//                     <div className="text-center">
//                       <svg className="mx-auto h-16 w-16 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
//                       </svg>
//                       <p className="text-slate-400 text-sm mt-4">Camera ready</p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Corner brackets for QR code alignment */}
//                 <div className="absolute inset-0 pointer-events-none">
//                   <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-emerald-500 rounded-tl-lg"></div>
//                   <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-emerald-500 rounded-tr-lg"></div>
//                   <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-emerald-500 rounded-bl-lg"></div>
//                   <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-emerald-500 rounded-br-lg"></div>
//                 </div>
//               </div>

//               {/* Hidden canvas for processing */}
//               <canvas ref={canvasRef} className="hidden" />
//             </div>

//             {/* Controls */}
//             <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center">
//               {!isScanning ? (
//                 <button
//                   onClick={startScanning}
//                   className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
//                 >
//                   <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                   </svg>
//                   Start Scanning
//                 </button>
//               ) : (
//                 <button
//                   onClick={stopScanning}
//                   className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
//                 >
//                   <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                   Stop Scanning
//                 </button>
//               )}

//               <button
//                 onClick={resetScanner}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
//               >
//                 <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//                 </svg>
//                 Reset
//               </button>
//             </div>

//             {error && (
//               <div className="mt-4 rounded-[20px] border border-red-200 bg-red-50 p-4">
//                 <p className="text-sm text-red-800">{error}</p>
//               </div>
//             )}
//           </div>
//         ) : (
//           /* Scan Results */
//           <div className="mt-8 space-y-6">
//             <div className="rounded-[28px] border border-emerald-200 bg-emerald-50 p-6">
//               <div className="flex items-center gap-3">
//                 <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//                 <div>
//                   <h3 className="text-lg font-semibold text-emerald-950">Certificate Verified</h3>
//                   <p className="text-sm text-emerald-700">Organic certification successfully scanned and validated</p>
//                 </div>
//               </div>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Certificate ID</p>
//                 <p className="mt-2 text-lg font-mono text-slate-950">{scanResult.certificateId}</p>
//               </div>

//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Product</p>
//                 <p className="mt-2 text-slate-950">{scanResult.productName}</p>
//               </div>

//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Certification Body</p>
//                 <p className="mt-2 text-slate-950">{scanResult.certificationBody}</p>
//               </div>

//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Expiry Date</p>
//                 <p className="mt-2 text-slate-950">{scanResult.expiryDate}</p>
//               </div>

//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Farmer</p>
//                 <p className="mt-2 text-slate-950">{scanResult.farmer}</p>
//               </div>

//               <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//                 <p className="text-sm font-semibold text-slate-900">Location</p>
//                 <p className="mt-2 text-slate-950">{scanResult.location}</p>
//               </div>
//             </div>

//             <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
//               <p className="text-sm font-semibold text-slate-900">Organic Score</p>
//               <div className="mt-3 flex items-center gap-4">
//                 <div className="flex-1 h-3 overflow-hidden rounded-full bg-slate-200">
//                   <div
//                     className="h-full rounded-full bg-emerald-600 transition-all duration-500"
//                     style={{ width: `${scanResult.organicScore}%` }}
//                   ></div>
//                 </div>
//                 <span className="text-lg font-semibold text-slate-950">{scanResult.organicScore}%</span>
//               </div>
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row">
//               <button
//                 onClick={resetScanner}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
//               >
//                 <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//                 Scan Another Certificate
//               </button>

//               <Link
//                 to="/analyze"
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
//               >
//                 Analyze This Product
//               </Link>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Tips Section */}
//       <section className="grid gap-4 sm:grid-cols-3">
//         <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
//           <p className="text-sm font-semibold text-slate-950">Clean QR Code</p>
//           <p className="mt-3 text-sm leading-7 text-slate-600">Ensure the QR code is clean and undamaged for optimal scanning performance.</p>
//         </div>
//         <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
//           <p className="text-sm font-semibold text-slate-950">Good Lighting</p>
//           <p className="mt-3 text-sm leading-7 text-slate-600">Scan in well-lit environments to help the camera detect the QR code clearly.</p>
//         </div>
//         <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
//           <p className="text-sm font-semibold text-slate-950">Steady Position</p>
//           <p className="mt-3 text-sm leading-7 text-slate-600">Hold your device steady and position the QR code within the viewfinder brackets.</p>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default QRCodeScanner;