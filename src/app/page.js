export default function Home() {
  return (
    <div className="bg-[#0000] h-screen flex flex-col justify-between items-center p-6 overflow-hidden">
      
      <div className="h-6" />

      <div className="text-center animate-title-fade my-auto">
        <h1 className="text-7xl md:text-9xl font-bold font-bebasNeue mb-4 tracking-wider uppercase text-[#3b7dff]">
          BINGEHUB
        </h1>
        <p className="text-md text-gray-400 font-geistSans">
          Find your new favorite show.
        </p>
      </div>

      <a 
        href="#browse" 
        className="flex flex-col items-center gap-1 group cursor-pointer pb-4 opacity-80 hover:opacity-100 transition-opacity"
      >
        <span className="text-xs tracking-widest text-zinc-400 uppercase font-semibold group-hover:text-white transition-colors">
          Browse
        </span>

        <div className="flex flex-col items-center -space-y-0.5">
          <svg 
            className="w-6 h-6 text-indigo-400 animate-chevron" 
            style={{ animationDelay: '0ms' }} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>

          <svg 
            className="w-6 h-6 text-indigo-500 animate-chevron" 
            style={{ animationDelay: '200ms' }} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>

          <svg 
            className="w-6 h-6 text-indigo-600 animate-chevron" 
            style={{ animationDelay: '400ms' }} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </a>

    </div>
  );
}