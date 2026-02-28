import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) {
    return null; // Don't show on home page
  }

  const getSegmentName = (value: string) => {
    let name = value.replace(/-/g, ' ');
    return name.replace(/\b\w/g, char => char.toUpperCase());
  };

  return (
    <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 relative z-10 w-full">
      <Link to="/" className="hover:text-cyan-400 transition-colors flex items-center">
        <Home className="w-3 h-3 mr-1" />
        Home
      </Link>
      
      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const formattedValue = getSegmentName(value);

        return (
          <div key={to} className="flex items-center gap-2 whitespace-nowrap">
            <ChevronRight className="w-3 h-3 text-slate-700" />
            {isLast ? (
              <span className="text-cyan-500 font-semibold">{formattedValue}</span>
            ) : (
              <Link to={to} className="hover:text-cyan-400 transition-colors">
                {formattedValue}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
