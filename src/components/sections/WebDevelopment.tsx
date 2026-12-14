import { useState, useMemo } from 'react';
import { featuredWebProjects, moreWebProjects, webDevelopmentIntro } from '../../data/portfolioData';
import { FeaturedWebProject } from '../../types';

export function WebDevelopment() {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showArchive, setShowArchive] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState<FeaturedWebProject | null>(null);
  const [auditDevice, setAuditDevice] = useState<'desktop' | 'mobile'>('desktop');

  const filteredArchive = useMemo(() => {
    return moreWebProjects.filter((item) => {
      const matchesCategory =
        filterCategory === 'all' || item.category.toLowerCase() === filterCategory.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  return (
    <section id="projects" className="py-14 sm:py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 mb-2">
            // 06 COMMERCIAL WEB ARCHITECTURE
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Commercial Web Development &amp; Client Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {webDevelopmentIntro}
          </p>
        </div>

        {/* 1. COMPACT 2x2 FEATURED PLATFORMS */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between mb-4 sm:mb-5 pb-2.5 border-b border-slate-200">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Featured Production Platforms (REST APIs, Dashboards &amp; ERP)
            </h3>
            <span className="text-xs font-mono text-slate-400">2×2 SUMMARY</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {featuredWebProjects.map((project) => (
              <div
                key={project.id}
                className="group p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Compact Screenshot */}
                  <div className="img-frame h-36 sm:h-44 mb-3 relative bg-slate-100 overflow-hidden shadow-2xs">
                    <img
                      src={project.imagePath}
                      alt={project.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-white/95 backdrop-blur-xs text-[10px] font-mono font-bold text-slate-700 border border-slate-200 shadow-2xs">
                      {project.category}
                    </div>
                  </div>

                  {/* Metadata & Title */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                        {project.name}
                      </h4>
                      <div className="flex items-center gap-1 shrink-0">
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-white text-slate-700 border border-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] font-semibold text-blue-600 font-mono">
                        {project.role}
                      </span>
                      {project.lighthouse && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAudit(project);
                            setAuditDevice('desktop');
                          }}
                          className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded hover:bg-emerald-100 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          <span>Lighthouse {project.lighthouse.desktopScore}/100</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compact Live Link Footer */}
                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">PRODUCTION</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>Visit Site</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Lighthouse Modal Report Viewer */}
        {selectedAudit && selectedAudit.lighthouse && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedAudit(null)}
          >
            <div
              className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/90">
                <div>
                  <div className="text-[10px] font-mono uppercase font-bold text-blue-600">
                    GOOGLE LIGHTHOUSE PERFORMANCE REPORT
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">
                    {selectedAudit.name} — Verified Speed &amp; Optimization
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAudit(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  aria-label="Close report modal"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Device Tab Selector */}
              <div className="px-4 sm:px-6 py-2.5 bg-white border-b border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAuditDevice('desktop')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      auditDevice === 'desktop'
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    🖥️ Desktop ({selectedAudit.lighthouse.desktopScore}/100)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuditDevice('mobile')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      auditDevice === 'mobile'
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    📱 Mobile ({selectedAudit.lighthouse.mobileScore}/100)
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono text-slate-500">
                  <span>FCP: <strong className="text-emerald-600">{selectedAudit.lighthouse.fcp}</strong></span>
                  <span>LCP: <strong className="text-emerald-600">{selectedAudit.lighthouse.lcp}</strong></span>
                  <span>TBT: <strong className="text-emerald-600">{selectedAudit.lighthouse.tbt}</strong></span>
                </div>
              </div>

              {/* Screenshot Viewer Area */}
              <div className="p-3 sm:p-5 overflow-y-auto max-h-[calc(90vh-140px)] flex items-center justify-center bg-slate-100/60">
                <img
                  src={
                    auditDevice === 'desktop'
                      ? selectedAudit.lighthouse.auditImageDesktop
                      : selectedAudit.lighthouse.auditImageMobile
                  }
                  alt={`${selectedAudit.name} Lighthouse Audit`}
                  className="max-w-full max-h-full rounded-xl border border-slate-200 shadow-sm object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. COLLAPSIBLE PROJECT ARCHIVE TOGGLE */}
        <div>
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Full Web Project Archive ({moreWebProjects.length} Listed • 100+ Total Deployments)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                REST APIs, operational admin panels, ERP portals, and corporate platforms built at Altius Infoway.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-2xs transition-colors cursor-pointer shrink-0"
            >
              <span>{showArchive ? 'Hide Full Web Archive' : 'View Full Web Archive (100+ Projects)'}</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform ${showArchive ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {showArchive && (
            <div className="mt-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-200">
                <div className="text-xs font-mono text-slate-500">
                  FILTER ARCHIVED DEPLOYMENTS
                </div>

                {/* Filter Tabs & Search */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200 text-xs">
                    {['all', 'corporate', 'ecommerce'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilterCategory(cat)}
                        className={`px-2.5 py-1 rounded-md capitalize font-medium transition-colors cursor-pointer ${
                          filterCategory === cat
                            ? 'bg-white text-blue-600 shadow-2xs font-bold'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {cat === 'all' ? 'All' : cat}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search archive..."
                    className="w-full sm:w-48 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:bg-white focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Clean Professional Project Archive Rows */}
              <div className="border border-slate-200/90 rounded-2xl bg-white divide-y divide-slate-100 overflow-hidden shadow-2xs">
                {filteredArchive.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 sm:px-5 hover:bg-slate-50/80 transition-colors gap-2 group"
                  >
                    {/* Left: Project Name & Mobile Subtext */}
                    <div className="flex-1 min-w-0 pr-2 sm:w-1/3 sm:flex-none">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                        <span className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition-colors truncate">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 shrink-0 hidden sm:inline-block">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <div className="sm:hidden text-[11px] font-mono text-slate-500 mt-0.5 truncate pl-3.5">
                        <span className="text-slate-400 font-sans">{item.categoryLabel}</span> • {item.techStack.filter(t => ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'Tailwind CSS'].includes(t)).join(' / ') || 'Laravel / MySQL'}
                      </div>
                    </div>

                    {/* Middle (Desktop only): Category */}
                    <div className="hidden sm:block sm:w-1/4">
                      <span className="text-xs text-slate-500 font-medium">
                        {item.categoryLabel}
                      </span>
                    </div>

                    {/* Technology (Desktop only) */}
                    <div className="hidden sm:block sm:w-1/3 text-xs font-mono text-slate-500">
                      {item.techStack.filter(t => ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'Tailwind CSS'].includes(t)).join(' / ') || 'Laravel / MySQL'}
                    </div>

                    {/* Right: Live Link */}
                    <div className="shrink-0 sm:w-24 text-right">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-0 sm:py-0 rounded-md sm:rounded-none bg-blue-50 sm:bg-transparent text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <span>Live</span>
                        <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs font-mono text-slate-400 flex items-center justify-between px-1">
                <span>SHOWING {filteredArchive.length} ARCHIVED PLATFORMS</span>
                <span>100+ DEPLOYMENTS RECORDED</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
