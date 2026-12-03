import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function DashboardStatusBar({
  user,
  completenessPercent,
  situation,
  topMatchProject,
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
      {/* Left: Campus Identity, Profile Completeness & Situation-Aware Alert */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD700] px-3 py-1 text-xs font-bold text-black border border-amber-300 shadow-2xs">
              <Sparkles size={13} className="text-black" /> Campus Hub
            </span>
            {(user.college || user.year || user.branch) && (
              <span className="text-xs font-medium text-slate-600">
                {[user.college, user.year, user.branch].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>

          <Link
            to={completenessPercent < 100 ? "/profile/edit" : "/profile"}
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:border-[#FFD700] hover:bg-amber-50 transition-colors"
          >
            Profile {completenessPercent}%
          </Link>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
            situation.tone === "attention"
              ? "border-amber-200 bg-amber-50 text-amber-900"
              : "border-slate-200/80 bg-slate-50 text-slate-700"
          }`}
        >
          <p className="flex items-center gap-2 font-medium">
            {situation.tone === "attention" ? (
              <span className="h-2 w-2 rounded-full bg-amber-500 motion-safe:animate-pulse" />
            ) : (
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
            )}
            <span>{situation.text}</span>
          </p>
          <Link
            to={situation.ctaTo}
            className="inline-flex items-center gap-1 font-bold whitespace-nowrap text-[#00072D] hover:underline"
          >
            {situation.ctaLabel} →
          </Link>
        </div>
      </div>

      {/* Right: Top Recommended Project Spotlight */}
      {topMatchProject ? (
        <Link
          to={`/projects/${topMatchProject._id}`}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FFD700] hover:shadow-md sm:p-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Best match for you
              </span>
              <span className="rounded-full bg-[#FFD700] px-2.5 py-0.5 text-xs font-extrabold text-black border border-amber-300">
                {topMatchProject.match?.percent ?? 100}% match
              </span>
            </div>
            <p className="mt-1.5 line-clamp-1 text-sm font-bold text-slate-900 group-hover:text-[#00072D]">
              {topMatchProject.title}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="truncate text-slate-500">
              {(topMatchProject.requiredSkills || []).slice(0, 3).join(" · ") ||
                topMatchProject.category}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#00072D] flex-shrink-0">
              View <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      ) : (
        <Link
          to="/projects"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FFD700] hover:shadow-md sm:p-5"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Explore Campus Teams
            </span>
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              Discover active collaborations
            </p>
          </div>
          <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#00072D]">
            Browse all projects <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </p>
        </Link>
      )}
    </div>
  );
}
