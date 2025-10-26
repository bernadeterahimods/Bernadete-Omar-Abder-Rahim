import React, { useState, useRef, MouseEvent, useEffect } from 'react';
import { MapPinIcon, SearchIcon, ZoomInIcon, ZoomOutIcon, RefreshIcon } from './IconComponents';

// Sample data - in a real app, this would come from an API
const pmWaniHotspots = [
  { id: 1, name: 'Delhi Hotspot', coords: { x: 450, y: 320 } },
  { id: 2, name: 'Mumbai Hotspot', coords: { x: 300, y: 600 } },
  { id: 3, name: 'Kolkata Hotspot', coords: { x: 750, y: 500 } },
  { id: 4, name: 'Chennai Hotspot', coords: { x: 520, y: 820 } },
  { id: 5, name: 'Bangalore Hotspot', coords: { x: 440, y: 810 } },
  { id: 6, name: 'Jaipur Hotspot', coords: { x: 380, y: 380 } },
  { id: 7, name: 'Guwahati Hotspot', coords: { x: 880, y: 400 } },
  { id: 8, name: 'Srinagar Hotspot', coords: { x: 410, y: 120 } },
];

const anganwadiCenters = [
  { id: 1, name: 'Rural UP Center', coords: { x: 550, y: 400 } },
  { id: 2, name: 'Bihar Village Center', coords: { x: 680, y: 420 } },
  { id: 3, name: 'Rajasthan Center', coords: { x: 350, y: 450 } },
  { id: 4, name: 'Kerala Backwater Center', coords: { x: 410, y: 920 } },
  { id: 5, name: 'Odisha Tribal Center', coords: { x: 670, y: 580 } },
  { id: 6, name: 'Madhya Pradesh Center', coords: { x: 490, y: 510 } },
  { id: 7, name: 'Himalayan Center', coords: { x: 500, y: 220 } },
  { id: 8, name: 'Gujarat Center', coords: { x: 250, y: 500 } },
  { id: 9, name: 'Andhra Pradesh Center', coords: { x: 500, y: 750 } },
];

type TooltipData = {
  x: number;
  y: number;
  name: string;
} | null;

export const Map: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'wani' | 'anganwadi'>('wani');
  const [tooltip, setTooltip] = useState<TooltipData>(null);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tooltip) {
      const timer = setTimeout(() => setIsTooltipVisible(true), 20);
      return () => clearTimeout(timer);
    } else {
      setIsTooltipVisible(false);
    }
  }, [tooltip]);

  const handleZoomIn = () => setScale(prev => Math.min(prev * 1.2, 5));
  const handleZoomOut = () => setScale(prev => Math.max(prev / 1.2, 1));
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setSearchTerm('');
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (scale === 1) return;
    e.preventDefault();
    setIsPanning(true);
    setStartPan({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    e.preventDefault();
    const newX = e.clientX - startPan.x;
    const newY = e.clientY - startPan.y;
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUpOrLeave = () => {
    setIsPanning(false);
  };

  const baseData = activeLayer === 'wani' ? pmWaniHotspots : anganwadiCenters;
  const filteredData = baseData.filter(point => point.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const color = activeLayer === 'wani' ? 'fill-cyan-400' : 'fill-amber-400';
  const strokeColor = activeLayer === 'wani' ? 'stroke-cyan-200' : 'stroke-amber-200';

  return (
    <div className="mt-12 bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
      <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
        <h3 className="text-2xl font-semibold text-white tracking-wide flex items-center">
            <MapPinIcon /> <span className="ml-2">Geospatial Distribution</span>
        </h3>
        <div className="flex space-x-2">
            <button 
                onClick={() => setActiveLayer('wani')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeLayer === 'wani' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-700 hover:bg-slate-600'}`}
            >
                PM-WANI Hotspots
            </button>
            <button 
                onClick={() => setActiveLayer('anganwadi')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeLayer === 'anganwadi' ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 hover:bg-slate-600'}`}
            >
                Anganwadi Centers
            </button>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center mb-4 gap-4 bg-slate-800 p-3 rounded-md">
        <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon />
            </div>
            <input 
                type="text"
                placeholder="Search for a location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-700 text-slate-300 rounded-md py-2 pl-10 pr-4 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
        </div>
        <div className="flex items-center space-x-2">
            <button onClick={handleZoomIn} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors" aria-label="Zoom In"><ZoomInIcon /></button>
            <button onClick={handleZoomOut} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors" aria-label="Zoom Out"><ZoomOutIcon /></button>
            <button onClick={handleReset} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors" aria-label="Reset View"><RefreshIcon /></button>
        </div>
      </div>

      <div 
        ref={mapRef}
        className="relative w-full aspect-[4/3] bg-slate-800 rounded-md overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        style={{ cursor: isPanning ? 'grabbing' : (scale > 1 ? 'grab' : 'default') }}
      >
        <div 
            className="w-full h-full transition-transform duration-200 ease-out"
            style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` }}
        >
            <svg viewBox="0 0 1000 1200" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              <path d="M428.1,10.5 L428.1,10.5 L402,12.6 L388.5,33.6 L375.9,37.8 L367.5,58.8 L373.8,69.3 L382.2,88.2 L388.5,102.9 L390.6,123.9 L413.7,136.5 L417.9,153.3 L409.5,161.7 L413.7,180.6 L430.5,189 L434.7,210 L420,222.6 L415.8,241.5 L428.4,264.6 L426.3,279.3 L428.4,291.9 L443.1,298.2 L468.3,296.1 L483,310.8 L489.3,323.4 L510.3,323.4 L525,317.1 L541.8,323.4 L562.8,312.9 L583.8,321.3 L604.8,319.2 L617.4,329.7 L627.9,325.5 L648.9,331.8 L663.6,323.4 L684.6,323.4 L714,336 L726.6,327.6 L737.1,342.3 L747.6,340.2 L766.5,352.8 L779.1,346.5 L795.9,354.9 L808.5,346.5 L823.2,359.1 L833.7,357 L850.5,371.7 L861,365.4 L877.8,375.9 L886.2,371.7 L896.7,384.3 L892.5,394.8 L905.1,401.1 L900.9,413.7 L917.7,422.1 L919.8,432.6 L905.1,438.9 L894.6,453.6 L882,453.6 L867.3,445.2 L852.6,455.7 L837.9,451.5 L816.9,464.1 L806.4,457.8 L791.7,468.3 L774.9,459.9 L756,470.4 L741.3,464.1 L724.5,478.8 L718.2,472.5 L701.4,485.1 L682.5,480.9 L669.9,491.4 L659.4,487.2 L646.8,499.8 L640.5,491.4 L630,508.2 L634.2,518.7 L632.1,531.3 L640.5,541.8 L636.3,556.5 L644.7,564.9 L630,573.3 L636.3,588 L625.8,594.3 L623.7,611.1 L613.2,619.5 L617.4,630 L606.9,640.5 L600.6,634.2 L581.7,642.6 L569.1,634.2 L554.4,646.8 L548.1,640.5 L531.3,657.3 L537.6,667.8 L529.2,678.3 L537.6,693 L527.1,703.5 L531.3,716.1 L520.8,724.5 L525,735 L516.6,743.4 L522.9,756 L514.5,764.4 L518.7,774.9 L508.2,785.4 L516.6,798 L506.1,806.4 L512.4,821.1 L504,827.4 L510.3,842.1 L499.8,848.4 L508.2,865.2 L497.7,871.5 L504,886.2 L489.3,892.5 L497.7,911.4 L483,917.7 L489.3,936.6 L474.6,942.9 L483,959.7 L468.3,966 L476.7,984.9 L464.1,991.2 L453.6,980.7 L445.2,989.1 L430.5,980.7 L424.2,991.2 L413.7,982.8 L409.5,993.3 L396.9,984.9 L399,968.1 L386.4,957.6 L388.5,938.7 L378,928.2 L384.3,913.5 L373.8,903 L380.1,888.3 L367.5,877.8 L375.9,861 L363.3,852.6 L369.6,835.8 L354.9,825.3 L361.2,810.6 L346.5,800.1 L352.8,781.2 L340.2,770.7 L344.4,753.9 L331.8,743.4 L336,724.5 L321.3,714 L327.6,697.2 L312.9,686.7 L319.2,667.8 L306.6,657.3 L310.8,638.4 L298.2,627.9 L304.5,608.9 L289.8,598.5 L296.1,581.7 L281.4,571.2 L287.7,552.3 L273,541.8 L279.3,522.9 L262.5,512.4 L260.4,495.6 L254.1,485.1 L233.1,491.4 L220.5,478.8 L201.6,483 L195.3,474.6 L180.6,480.9 L172.2,468.3 L161.7,476.7 L147,466.2 L153.3,451.5 L142.8,441 L151.2,426.3 L138.6,415.8 L144.9,401.1 L134.4,390.6 L142.8,373.8 L132.3,363.3 L142.8,344.4 L132.3,333.9 L149.1,321.3 L140.7,308.7 L157.5,296.1 L153.3,281.4 L170.1,273 L163.8,258.3 L182.7,249.9 L176.4,235.2 L195.3,226.8 L189,212.1 L207.9,203.7 L201.6,189 L222.6,180.6 L216.3,165.9 L237.3,157.5 L231,142.8 L252,132.3 L247.8,119.7 L266.7,111.3 L260.4,96.6 L281.4,88.2 L275.1,71.4 L298.2,63 L291.9,46.2 L315,37.8 L308.7,21 L331.8,12.6 L325.5,2.1 L350.7,0 L363.3,12.6 L378,6.3 L390.6,16.8 L403.2,10.5 L409.5,21 L428.1,10.5 Z" fill="#2d3748" stroke="#4a5568" strokeWidth="2"></path>
            </svg>
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1000 1200" preserveAspectRatio="xMidYMid meet">
                {filteredData.map(point => (
                    <circle 
                        key={point.id} 
                        cx={point.coords.x} 
                        cy={point.coords.y} 
                        r={6 / scale}
                        className={`${color} ${strokeColor} stroke-2 opacity-80 transition-all`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setTooltip({ x: point.coords.x, y: point.coords.y, name: point.name })}
                        onMouseLeave={() => setTooltip(null)}
                    />
                ))}
            </svg>
             {tooltip && (
                <div 
                  className={`absolute bg-slate-900 text-white text-xs rounded py-1 px-2 pointer-events-none shadow-lg border border-slate-600 transition-all duration-200 ease-in-out ${isTooltipVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
                  style={{ 
                    left: `${(tooltip.x / 1000) * 100}%`, 
                    top: `${(tooltip.y / 1200) * 100}%`,
                    transform: `translate(-50%, -160%) scale(${1 / scale})`,
                    transformOrigin: 'bottom center',
                  }}
                >
                  {tooltip.name}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};