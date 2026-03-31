"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    orgName: "",
    volunteerRoles: "",
    timeCommitment: "",
    skillsRequired: "",
    outreachChannels: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.volunteerRoles) {
      setError("Please fill in required fields.");
      return;
    }
    setError("");
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "volunteer-recruitment", ...form }),
      });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch {
      setError("Failed to generate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(60deg, 70%, 55%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Volunteer Recruitment Campaign Builder</h1>
          <p className="text-gray-400 mt-1">Design an effective volunteer recruitment strategy and materials</p>
        </div>

        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
            <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. Habitat for Humanity Chapter" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition" />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Volunteer Roles Needed *</label>
            <textarea name="volunteerRoles" value={form.volunteerRoles} onChange={handleChange} rows={2} placeholder="e.g. Event coordinators, Mentors, Fundraising support..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition resize-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Time Commitment</label>
              <input name="timeCommitment" value={form.timeCommitment} onChange={handleChange} placeholder="e.g. 4 hrs/week, weekends" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Outreach Channels</label>
              <input name="outreachChannels" value={form.outreachChannels} onChange={handleChange} placeholder="e.g. VolunteerMatch, Instagram, local churches" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition" />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Skills Required</label>
            <textarea name="skillsRequired" value={form.skillsRequired} onChange={handleChange} rows={2} placeholder="e.g. Spanish fluency, CPR certified, administrative skills..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition resize-none" />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{ background: "hsl(60deg, 70%, 55%)" }}
            className="w-full py-3 rounded-lg font-semibold text-gray-900 hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Building Campaign..." : "Build Volunteer Recruitment Campaign"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(60deg, 70%, 55%)" }}>Generated Campaign</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
