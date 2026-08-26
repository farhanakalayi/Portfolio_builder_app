import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Portfolio } from '../types';
import api from '../services/api';
import { Loader2, Mail, Share2, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import ProfessionalTemplate from '../components/ProfessionalTemplate';

const PortfolioPreview: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const location = useLocation();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        let response;
        // If the route is /portfolio/me (no id param), fetch the logged-in user's portfolio
        if (location.pathname === '/portfolio/me' || !id) {
          response = await api.get('/portfolio/me');
        } else {
          response = await api.get(`/portfolio/${id}`);
        }
        setPortfolio(response.data);
      } catch (err: any) {
        setError('Portfolio not found');
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, [id, location.pathname]);

  if (loading) {
    return (
      <div className="min-h-screen animated-gradient flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-heavy rounded-2xl shadow-2xl p-8 max-w-md mx-auto text-center">
          <h3 className="text-xl font-semibold text-white mb-2">{error || 'Portfolio not found'}</h3>
        </div>
      </div>
    );
  }

  if (portfolio.templateStyle === 'professional') {
    return <ProfessionalTemplate portfolio={portfolio} />;
  }

  const sharePortfolio = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: `${portfolio.name} | Portfolio`, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Portfolio link copied');
      }
    } catch (shareError) {
      if ((shareError as DOMException).name !== 'AbortError') toast.error('Unable to share portfolio');
    }
  };

  return (
    <div className="min-h-screen animated-gradient py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="glass-heavy rounded-2xl shadow-2xl overflow-hidden card-hover transition-all">
          <div className="p-6">
            <div className="flex items-center mb-4">
              {portfolio.profileImage ? (
                <img
                  src={(portfolio.profileImage.startsWith('http') ? portfolio.profileImage : 'http://localhost:5000' + portfolio.profileImage) + '?t=' + Date.now()}
                  alt={portfolio.name}
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
              ) : null}
              {/* Fallback Avatar - always present but hidden if image exists */}
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xl ${portfolio.profileImage ? 'hidden' : ''}`}>
                {portfolio.name.charAt(0).toUpperCase()}
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-white">{portfolio.name}</h3>
                <p className="text-blue-300 font-medium">{portfolio.profession}</p>
              </div>
              <button type="button" onClick={sharePortfolio} title="Share portfolio" className="ml-auto inline-flex items-center gap-2 rounded-lg bg-blue-950 !text-white px-3 py-2 text-sm font-semibold hover:bg-blue-800">
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>
            <p className="text-slate-200 mb-4 line-clamp-3">{portfolio.bio}</p>
            <div className="mb-4">
              <span className="font-semibold text-slate-300">Skills:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {portfolio.skills.map((skill, idx) => (
                  <span key={idx} className="portfolio-skill bg-slate-700 text-white px-2 py-1 rounded-full text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <Mail className="w-4 h-4 text-slate-300" />
              <span className="text-slate-200">{portfolio.contactInfo}</span>
            </div>
            <div className="mt-8 rounded-2xl border border-sky-200/80 bg-sky-100 p-5 shadow-xl shadow-sky-950/20 sm:p-6">
              <h4 className="mb-4 text-lg font-semibold text-sky-950">Projects</h4>
              {portfolio.projects?.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {portfolio.projects.map((project) => (
                    <article key={project.id} className="rounded-xl border border-sky-200 bg-white p-4 shadow-md shadow-sky-900/10">
                      <div className="flex items-start justify-between gap-3">
                        <h5 className="font-semibold text-slate-900">{project.title}</h5>
                        {project.projectLink && <a href={project.projectLink} target="_blank" rel="noopener noreferrer" title={`Open ${project.title}`} className="text-sky-700 hover:text-sky-950"><ExternalLink className="h-4 w-4" /></a>}
                      </div>
                      <p className="mt-2 text-sm text-slate-700">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {project.techStack.map((technology) => <span key={technology} className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-900 border border-sky-300">{technology}</span>)}
                      </div>
                    </article>
                  ))}
                </div>
              ) : <p className="text-sm text-sky-900/70">Projects will appear here once they are added.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPreview; 