import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Shield, AlertTriangle, TrendingUp, DollarSign, Users, Target } from 'lucide-react';

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // PASTE YOUR BASE64 LOGO HERE
  const HADRIAN_LOGO_B64 = "data:image/jpeg;base64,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0TxnodvqlucmOYriaFv7yOOQa9DooA+Nv2Q/2G9R/ZH+N/i7UdJ1ldW8Da3pyxwrOdtxBMsmQrDowwTzXX/t3/ta6d+y/wDCe6e1uYpPGmrRtBpNlnLKTwZmHZV/U4rs/wBqH9qXwl+y54Dn1zX7lJ9TlRhp2kxuPOu5Owx2XPVq/FNV+Jn/AAUP/aMyQ11qmoONzAH7NploD+QVR+ZoA7X/AIJ8/s0ar+1D8eB4k8QJNeeGdHuv7R1a9uOftVwW3LHk9Szcn2r93I41hjWNFCIoCqo6ADoK81/Z4+Avh79nH4YaZ4N8PR5it133N2wxJdTEfNI31PbsK9MoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvlX9t39hXw/8AtU+G31GxEOj+PbKIiy1MJhZwORFNjqp7HtX1VRQB/Pj8N/it8Xf+Cf3xcu7GS3n0y4jcJf6Legm2vYweGHY+ziv2M/Zc/bW+H/7UOhwHSL5NM8SqgN1oN24E0bd9n99fcV0X7R37LPgX9pzwq2k+LNOX7XECbPVIAFubZscFW7j2PFfjj+0T+xF8WP2P/FB8QaO95qOgW0nm2fiTRtyyQgHjzVXlCPXoaBH73UV+Sv7LP/BXnUtGNnoHxftG1OxGIx4hsk/fp7yp/F7kc198eIP22vgt4c+H8fjGfx3ps+kyqTEls/mXEjYzsEQ+bd9QKBnuVfI37YP/AAUP8Ffs26bd6RpE8Pibx2ylYtNgfdFbN/emYdMf3Rya+HP2o/8AgrD4v+KMV74d+G9tL4R0GbMRvyc306njgj7mfbn3rmv2Tv8Agmz47/aK1GPxP46e78MeFJGErXF4Cb2/ycnarcgH+8aAPL/D3hj4wf8ABQ342yXEkk+q307gXGoTArZ6bDnoOygDoo5NftL+yv8AspeE/wBlbwKui6DELrVLkK+o6vKgEt1IB+ijnC9q7T4QfBfwj8CvB1r4a8HaRDpWnQAbigzJM3d3bqxPqa7igAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAqG7s4NQtpLe6hjuIJFKvFKoZWB6gg9amooA+Cv2mf+CTvgb4pS3uufD+dPBHiGYmRrUKTYTP7oOY8+q/lXwX4e/wCCY/x41z4jT+E7jw9HplvasDLrVzODYhCeHRhy/ToBn1xX700UAfHH7L//AATK+HHwDltNa1tF8a+LYcMt5fRj7PA3rFEeM+5ya+xY41iRURQiKMBVGABTqKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//2Q==";

  const slides = [
    // Slide 1: Title
    {
      id: 1,
      content: (
        <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white">
          <div className="mb-8 flex justify-center">
            <img src={HADRIAN_LOGO_B64} alt="Hadrian" className="w-64" />
          </div>
          <h1 className="text-6xl font-bold mb-4">No Clearance, No Capital</h1>
          <h2 className="text-3xl mb-6">The Digital SF-86 for Capital Markets</h2>
          <p className="text-xl opacity-90">Protecting $1.05T in annual capital flows from adversarial infiltration</p>
        </div>
      )
    },

    // Slide 2: The Problem
    {
      id: 2,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Billions in U.S. capital flow to adversaries</h2>
          <p className="text-2xl text-gray-600 mb-8">Creating financial losses and national security exposure</p>
          
          <div className="grid grid-cols-2 gap-8 flex-1">
            <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600" />
                <h3 className="text-3xl font-bold text-red-700">The Infiltration</h3>
              </div>
              <ul className="space-y-4 text-lg text-gray-700">
                <li>• Shell companies hide beneficial owners</li>
                <li>• Compromised supply chains slip through</li>
                <li>• Traditional vetting is slow and inconsistent</li>
                <li>• Problems discovered AFTER capital deployed</li>
              </ul>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-500 p-8 rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="w-10 h-10 text-orange-600" />
                <h3 className="text-3xl font-bold text-orange-700">Real Cost to VCs</h3>
              </div>
              <ul className="space-y-4 text-lg text-gray-700">
                <li>• 3-5% of portfolio companies compromised</li>
                <li>• Average loss: $15-25M per $500M fund</li>
                <li>• CFIUS forced divestitures</li>
                <li>• Reputational damage with LPs</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-gray-100 p-6 rounded-lg">
            <p className="text-xl text-gray-900 font-semibold text-center">
              Core Truth: Traditional due diligence discovers problems after the wire. Hadrian catches them before.
            </p>
          </div>
        </div>
      )
    },

    // Slide 3: Case Study (Lattice Semiconductor - REAL)
    {
      id: 3,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-3 text-gray-900">Real-World Impact: CFIUS Enforcement</h2>
          <h3 className="text-2xl text-gray-600 mb-8">What Happens When Security Risks Go Undetected</h3>
          
          <div className="grid grid-cols-2 gap-8 flex-1">
            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <h4 className="text-3xl font-bold text-red-700">Without Hadrian</h4>
              </div>
              <div className="space-y-4 text-lg">
                <div><span className="font-bold text-gray-900">Company:</span> <span className="text-gray-700">Lattice Semiconductor (2017)</span></div>
                <div><span className="font-bold text-gray-900">Issue:</span> <span className="text-gray-700">Chinese investor Canyon Bridge attempted acquisition</span></div>
                <div><span className="font-bold text-gray-900">Outcome:</span> <span className="text-gray-700">CFIUS blocked $1.3B deal due to national security concerns</span></div>
                <div className="pt-4 mt-4 border-t-2 border-red-300">
                  <span className="font-bold text-red-700">Impact:</span> <span className="text-gray-700">Deal collapse, reputational damage, 18-month delay</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-8 h-8 text-green-600" />
                <h4 className="text-3xl font-bold text-green-700">With Hadrian</h4>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-gray-900">Early Detection</div>
                    <div className="text-gray-700">Ownership screening flags foreign state-linked investors</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-gray-900">Prevention</div>
                    <div className="text-gray-700">Pre-deal assessment prevents wasted diligence costs</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-gray-900">Ongoing Protection</div>
                    <div className="text-gray-700">Continuous monitoring maintains portfolio compliance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            ⁴ CFIUS Case Study: Canyon Bridge/Lattice Semiconductor (2017); Reuters reporting
          </div>
        </div>
      )
    },

    // Slide 4: Market Opportunity (CORRECTED $1.05T)
    {
      id: 4,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">$1.05 Trillion at Risk Annually</h2>
          <p className="text-2xl text-gray-600 mb-8">$46B potential savings across 7 critical sectors</p>
          
          <div className="flex-1 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-8 max-w-6xl w-full">
              <div className="text-center p-8 bg-blue-50 rounded-xl border-2 border-blue-500">
                <div className="text-6xl font-bold text-blue-600 mb-4">$755B</div>
                <div className="text-2xl font-semibold text-gray-900 mb-2">Private Equity</div>
                <div className="text-lg text-gray-600">71.9% of market</div>
              </div>

              <div className="text-center p-8 bg-green-50 rounded-xl border-2 border-green-500">
                <div className="text-6xl font-bold text-green-600 mb-4">$233B</div>
                <div className="text-2xl font-semibold text-gray-900 mb-2">Venture Capital</div>
                <div className="text-lg text-gray-600">22.2% of market</div>
              </div>

              <div className="text-center p-8 bg-orange-50 rounded-xl border-2 border-orange-500">
                <div className="text-6xl font-bold text-orange-600 mb-4">$63B</div>
                <div className="text-2xl font-semibold text-gray-900 mb-2">Gov-Backed Funds</div>
                <div className="text-lg text-gray-600">6.0% of market</div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-600 text-white p-8 rounded-xl text-center">
            <div className="text-4xl font-bold mb-2">$1.05T Total Annual Capital Flows</div>
            <div className="text-2xl">$46B addressable market (4.4% of total flows)</div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            ⁵ Pitchbook 2024 US PE/VC Market Report; TAM calculation assumes 4.4% penetration (modeled)
          </div>
        </div>
      )
    },

    // Slide 5: Solution Overview
    {
      id: 5,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">A Digital Clearance Layer</h2>
          <p className="text-2xl text-gray-600 mb-8">Verifying who and what gains access to American capital</p>
          
          <div className="grid grid-cols-3 gap-8 flex-1">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-300">
              <h3 className="text-3xl font-bold text-blue-700 mb-6">🔍 What We Verify</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Corporate background & UBO</li>
                <li>• Leadership screening</li>
                <li>• Supply chain mapping</li>
                <li>• Compliance checks</li>
                <li>• Continuous monitoring</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 border border-purple-300">
              <h3 className="text-3xl font-bold text-purple-700 mb-6">⚙️ How It Works</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• AI-driven OSINT ingestion</li>
                <li>• Entity resolution & graph DB</li>
                <li>• Risk models + LLM summaries</li>
                <li>• Human analyst verification</li>
                <li>• Blockchain anchoring</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border border-green-300">
              <h3 className="text-3xl font-bold text-green-700 mb-6">✓ What You Get</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Trust Score (Red/Yellow/Green)</li>
                <li>• Clearance certificate</li>
                <li>• Blockchain-anchored proof</li>
                <li>• Evidence pack for investors</li>
                <li>• Regulator-ready reports</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl text-center">
              <div className="text-5xl font-bold mb-2">24-48 Hours</div>
              <div className="text-xl">Standard clearance turnaround</div>
            </div>
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-xl text-center">
              <div className="text-5xl font-bold mb-2">1/17th Cost</div>
              <div className="text-xl">vs. traditional due diligence firms</div>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Platform architecture detailed in technical documentation (available upon request)
          </div>
        </div>
      )
    },

    // Slide 6: HadrianDEX Scoring
    {
      id: 6,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-3 text-gray-900">HadrianDEX: The Security Score</h2>
          <h3 className="text-2xl text-gray-600 mb-8">0-100 Risk Assessment Across 6 Categories</h3>
          
          <div className="space-y-4 flex-1">
            {[
              { name: 'Ownership & Control', weight: 25, color: 'bg-blue-500' },
              { name: 'Supply Chain Risk', weight: 25, color: 'bg-green-500' },
              { name: 'Insider Threat', weight: 18, color: 'bg-yellow-500' },
              { name: 'Technical Controls', weight: 17, color: 'bg-red-500' },
              { name: 'IP Exposure', weight: 15, color: 'bg-purple-500' },
              { name: 'Governance', weight: 10, color: 'bg-pink-500' }
            ].map((cat, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-1/3 text-right">
                  <span className="text-xl font-semibold text-gray-900">{cat.name}</span>
                </div>
                <div className="flex-1 h-12 bg-gray-200 rounded-lg overflow-hidden relative">
                  <div 
                    className={`h-full ${cat.color} flex items-center justify-end pr-4 text-white font-bold text-lg`}
                    style={{ width: `${cat.weight}%` }}
                  >
                    {cat.weight}%
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gray-50 rounded-lg p-6 border border-gray-300">
            <p className="text-lg text-gray-700">
              <span className="font-semibold">Methodology:</span> Weighted scoring algorithm based on NIST Cybersecurity Framework and CFIUS guidelines
            </p>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            ⁶ Scoring methodology adapts NIST CSF 2.0 and incorporates CFIUS risk factors (2024 guidance)
          </div>
        </div>
      )
    },

    // Slide 7: ROI - Startups
    {
      id: 7,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Value Proposition: Startups</h2>
          
          <div className="grid grid-cols-2 gap-8 flex-1">
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Target Segment</h3>
                <p className="text-2xl text-gray-700">Early-Stage Companies ($2M-$50M valuation)</p>
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Hadrian Cost</h3>
                <p className="text-4xl font-bold text-blue-600">$5K-$15K/year</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Risks Prevented</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">CFIUS deal blocks: 5-15% probability</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">IP theft: $2M-$8M average loss</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">Failed fundraising: 6-18 month delays</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-12 flex flex-col items-center justify-center border-4 border-green-500">
              <div className="text-center">
                <div className="text-2xl text-gray-700 mb-3">Expected Value Protection</div>
                <div className="text-7xl font-bold text-green-700 mb-8">$1.3M</div>
                
                <div className="text-2xl text-gray-700 mb-3">Return on Investment</div>
                <div className="text-8xl font-bold text-green-800">87-260×</div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            ⁷⁻¹⁰ CFIUS data 2020-2024; FBI IC3 Report 2023; Industry surveys; EV calculation modeled using historical probabilities
          </div>
        </div>
      )
    },

    // Slide 8: ROI - VC/PE Funds
    {
      id: 8,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Value Proposition: VC/PE Funds</h2>
          
          <div className="grid grid-cols-2 gap-8 flex-1">
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Target Segment</h3>
                <p className="text-2xl text-gray-700">Investment Funds (10-50 portfolio companies)</p>
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Hadrian Cost</h3>
                <p className="text-4xl font-bold text-blue-600">$150K-$350K/year</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Risks Prevented</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">Portfolio compromises: 3-5% rate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">Regulatory penalties: $500K-$5M per incident</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">Fund reputation damage: $10M+ LP impact</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-12 flex flex-col items-center justify-center border-4 border-blue-500">
              <div className="text-center">
                <div className="text-2xl text-gray-700 mb-3">Portfolio Protection</div>
                <div className="text-7xl font-bold text-blue-700 mb-8">$15M</div>
                
                <div className="text-2xl text-gray-700 mb-3">Return on Investment</div>
                <div className="text-8xl font-bold text-blue-800">43-100×</div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            ¹¹⁻¹⁴ Industry benchmarks (modeled); SEC/CFIUS penalty data; LP survey data; Modeled using expected value methodology
          </div>
        </div>
      )
    },

    // Slide 9: Competitive Advantage
    {
      id: 9,
      content: (
        <div className="h-full flex flex-col p-12 bg-white overflow-auto">
          <h2 className="text-5xl font-bold mb-12 text-gray-900">Competitive Advantage</h2>
          
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-4 text-2xl font-bold border-b-2 border-gray-300">Feature</th>
                <th className="text-center p-4 text-2xl font-bold border-b-2 border-gray-300 bg-blue-50">🛡 Hadrian</th>
                <th className="text-center p-4 text-2xl font-bold border-b-2 border-gray-300">Status Quo</th>
                <th className="text-center p-4 text-2xl font-bold border-b-2 border-gray-300">Traditional DD</th>
                <th className="text-center p-4 text-2xl font-bold border-b-2 border-gray-300">Cyber SaaS</th>
              </tr>
            </thead>
            <tbody className="text-lg">
              <tr className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-semibold">Pre-Deal Security Assessment</td>
                <td className="p-4 text-center bg-blue-50 font-bold text-blue-700">✓ Automated</td>
                <td className="p-4 text-center text-gray-600">✗ Manual/Slow</td>
                <td className="p-4 text-center text-gray-600">✗ Post-Deal Only</td>
                <td className="p-4 text-center text-gray-600">✗ Not Covered</td>
              </tr>
              <tr className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-semibold">Continuous Monitoring</td>
                <td className="p-4 text-center bg-blue-50 font-bold text-blue-700">✓ Real-Time</td>
                <td className="p-4 text-center text-gray-600">✗ Point-in-Time</td>
                <td className="p-4 text-center text-gray-600">✗ Point-in-Time</td>
                <td className="p-4 text-center text-gray-600">~ Limited</td>
              </tr>
              <tr className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-semibold">CFIUS-Specific Risk Scoring</td>
                <td className="p-4 text-center bg-blue-50 font-bold text-blue-700">✓ Built-In</td>
                <td className="p-4 text-center text-gray-600">✗ Generic</td>
                <td className="p-4 text-center text-gray-600">✗ Generic</td>
                <td className="p-4 text-center text-gray-600">✗ Not Covered</td>
              </tr>
              <tr className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-semibold">Cost per Portfolio Company</td>
                <td className="p-4 text-center bg-blue-50 font-bold text-green-700">$3K-$7K</td>
                <td className="p-4 text-center text-gray-600">$0 (hidden risk)</td>
                <td className="p-4 text-center text-gray-600">$50K-$150K</td>
                <td className="p-4 text-center text-gray-600">$10K-$25K</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Time to Assessment</td>
                <td className="p-4 text-center bg-blue-50 font-bold text-green-700">48 hours</td>
                <td className="p-4 text-center text-gray-600">None</td>
                <td className="p-4 text-center text-gray-600">4-8 weeks</td>
                <td className="p-4 text-center text-gray-600">2-4 weeks</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-8 text-sm text-gray-600 border-t pt-4">
            Competitive pricing and timelines from market research (2024); Traditional DD refers to Big 4 consulting firms
          </div>
        </div>
      )
    },

    // Slide 10: Go-to-Market
    {
      id: 10,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Go-to-Market Strategy</h2>
          
          <div className="space-y-6 flex-1">
            {[
              {
                phase: 'Phase 1: MVP Launch',
                timeline: 'Q1-Q2 2025',
                target: '10 Design Partners',
                approach: 'Direct outreach to VC firms with defense/aerospace portfolios'
              },
              {
                phase: 'Phase 2: Market Expansion',
                timeline: 'Q3-Q4 2025',
                target: '50 Paying Customers',
                approach: 'Partnerships with accelerators (YC, Techstars) and LP networks'
              },
              {
                phase: 'Phase 3: Scale',
                timeline: '2026',
                target: '200+ Customers',
                approach: 'Channel partnerships with law firms, investment banks, and compliance platforms'
              }
            ].map((phase, idx) => (
              <div key={idx} className="bg-gradient-to-r from-blue-50 to-white rounded-lg p-6 border-l-4 border-blue-500">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-blue-700">{phase.phase}</h3>
                  <span className="text-lg text-gray-600">{phase.timeline}</span>
                </div>
                <div className="mb-2">
                  <span className="text-lg font-semibold text-gray-900">Target: </span>
                  <span className="text-lg text-gray-700">{phase.target}</span>
                </div>
                <div>
                  <span className="text-lg font-semibold text-gray-900">Approach: </span>
                  <span className="text-lg text-gray-700">{phase.approach}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            GTM timeline assumes seed funding close Q4 2024; customer targets based on market sizing analysis
          </div>
        </div>
      )
    },

    // Slide 11: Revenue Model
    {
      id: 11,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Revenue Model & Projections</h2>
          
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Pricing Tiers</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { tier: 'Startup', price: '$5K-$15K/year', target: 'Early-stage companies' },
                { tier: 'Growth', price: '$25K-$75K/year', target: 'Scale-ups ($50M+ valuation)' },
                { tier: 'Enterprise (VC/PE)', price: '$150K-$350K/year', target: 'Investment funds' }
              ].map((tier, idx) => (
                <div key={idx} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-300">
                  <div className="text-xl font-bold text-gray-900 mb-2">{tier.tier}</div>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{tier.price}</div>
                  <div className="text-sm text-gray-700">{tier.target}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">5-Year Projections</h3>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border-b-2 border-gray-300">Year</th>
                  <th className="text-right p-3 border-b-2 border-gray-300">Revenue</th>
                  <th className="text-right p-3 border-b-2 border-gray-300">Customers</th>
                  <th className="text-right p-3 border-b-2 border-gray-300">Margin</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { year: 1, revenue: '$2.5M', customers: '40', margin: '30%' },
                  { year: 2, revenue: '$10M', customers: '120', margin: '50%' },
                  { year: 3, revenue: '$30M', customers: '280', margin: '65%' },
                  { year: 5, revenue: '$100M', customers: '800+', margin: '75%' }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-200">
                    <td className="p-3 font-semibold text-gray-900">Year {row.year}</td>
                    <td className="p-3 text-right text-blue-600 font-bold">{row.revenue}</td>
                    <td className="p-3 text-right text-gray-700">{row.customers}</td>
                    <td className="p-3 text-right text-green-600 font-semibold">{row.margin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            Revenue projections modeled based on comparable SaaS company growth rates; assumes 85% annual retention
          </div>
        </div>
      )
    },

    // Slide 12: Team
    {
      id: 12,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Leadership Team</h2>
          
          <div className="space-y-6 flex-1">
            {[
              {
                name: '[Founder Name]',
                role: 'CEO & Co-Founder',
                background: 'Former [relevant experience]',
                expertise: 'Cybersecurity, National Security'
              },
              {
                name: '[Co-Founder Name]',
                role: 'CTO & Co-Founder',
                background: 'Ex-[relevant company]',
                expertise: 'ML/AI, Security Engineering'
              },
              {
                name: '[Advisor Name]',
                role: 'Strategic Advisor',
                background: 'Former CFIUS Committee Member',
                expertise: 'Foreign Investment Regulation'
              }
            ].map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-6 border border-gray-300">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 bg-blue-200 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700">
                    {member.name.charAt(1)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <div className="text-lg text-blue-600 font-semibold mb-2">{member.role}</div>
                    <div className="text-gray-700 mb-2">{member.background}</div>
                    <div className="text-sm text-gray-600">
                      <span className="font-semibold">Expertise:</span> {member.expertise}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            Team composition to be finalized; actively recruiting security and policy experts
          </div>
        </div>
      )
    },

// Slide 13: Traction & Milestones
{
  id: 13,
  content: (
    <div className="h-full flex flex-col p-12 bg-white">
      <h2 className="text-5xl font-bold mb-8 text-gray-900">Current Status & Milestones</h2>
      
      <div className="grid grid-cols-2 gap-8 flex-1">
        <div>
          <h3 className="text-2xl font-bold mb-4 text-green-600">Current Accomplishments</h3>
          <div className="space-y-3">
            {[
              '✓ HadrianDEX scoring algorithm built and tested',
              '✓ 50-question intake questionnaire validated',
              '✓ MVP architecture build ($25K-40K)',
              '✓ 4-person dedicated team in place'
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-green-50 p-4 rounded-lg border border-green-200">
                <span className="text-green-600 text-xl">✓</span>
                <span className="text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 text-blue-600">Upcoming Milestones</h3>
          <div className="space-y-3">
            {[
              'Q4 2025: Launch MVP with 10 design partners',
              'Q1 2026: Develop policy whitepapers & thought leadership',
              'Q2 2026: Achieve product-market fit',
              'Q3 2026: Scale to 50 paying customers'
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <span className="text-blue-600 text-xl">→</span>
                <span className="text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-600 border-t pt-4">
        Milestones subject to funding timeline; MVP technical specifications available in appendix
      </div>
    </div>
  )
},

    // Slide 14: The Ask
    {
      id: 14,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Investment Opportunity</h2>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 border-2 border-blue-500 mb-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-700 mb-2">Seed Round: $2.0M</div>
              <div className="text-2xl text-gray-700">18-24 months to Series A</div>
            </div>
          </div>

          <div className="space-y-4 flex-1">
            {[
              { use: 'Product Development', amount: '$800K', percentage: '40%' },
              { use: 'Go-to-Market', amount: '$600K', percentage: '30%' },
              { use: 'Team Expansion', amount: '$400K', percentage: '20%' },
              { use: 'Operations', amount: '$200K', percentage: '10%' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-48 text-right">
                  <span className="text-xl font-semibold text-gray-900">{item.use}</span>
                </div>
                <div className="flex-1 h-16 bg-gray-200 rounded-lg overflow-hidden relative">
                  <div 
                    className="h-full bg-blue-500 flex items-center justify-between px-4 text-white font-bold text-xl"
                    style={{ width: item.percentage }}
                  >
                    <span>{item.amount}</span>
                    <span>{item.percentage}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            Valuation discussion available in separate investment memo; existing cap table available upon request
          </div>
        </div>
      )
    },

    // Slide 15: Why Now?
    {
      id: 15,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Why Now?</h2>
          
          <div className="space-y-6 flex-1">
            {[
              {
                title: 'Regulatory Tailwinds',
                description: 'New CFIUS rules require PE/VC reporting starting 2025'
              },
              {
                title: 'Geopolitical Tension',
                description: 'US-China tech competition escalating; semiconductor export controls expanding'
              },
              {
                title: 'Market Maturity',
                description: 'VCs now expect security diligence as standard practice'
              },
              {
                title: 'Technology Ready',
                description: 'AI/ML capabilities enable automated threat detection at scale'
              }
            ].map((catalyst, idx) => (
              <div key={idx} className="bg-gradient-to-r from-orange-50 to-white rounded-lg p-6 border-l-4 border-orange-500">
                <h3 className="text-2xl font-bold text-orange-700 mb-2">{catalyst.title}</h3>
                <p className="text-lg text-gray-700">{catalyst.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-600 border-t pt-4">
            ¹⁵⁻¹⁷ CFIUS Outbound Investment Rule (Oct 2024); US Commerce Dept semiconductor restrictions; NVCA survey data 2024
          </div>
        </div>
      )
    },

    // Slide 16: Vision & Long-Term
    {
      id: 16,
      content: (
        <div className="h-full flex flex-col p-12 bg-white">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Long-Term Vision</h2>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-8 mb-8 border-2 border-purple-500">
            <p className="text-3xl text-center font-semibold text-gray-900">Become the trusted security layer for global capital markets</p>
          </div>

          <div className="space-y-6 mb-8 flex-1">
            {[
              { phase: 'Phase 1 (2025-2026)', focus: 'US PE/VC market dominance' },
              { phase: 'Phase 2 (2027-2028)', focus: 'International expansion (UK, EU, APAC)' },
              { phase: 'Phase 3 (2029+)', focus: 'Adjacent markets: M&A, public equities, sovereign wealth funds' }
            ].map((phase, idx) => (
              <div key={idx} className="flex items-center gap-6 p-6 bg-gray-50 rounded-lg border border-gray-300">
                <div className="text-4xl font-bold text-blue-600 w-32 text-center">{phase.phase}</div>
                <div className="flex-1">
                  <div className="text-xl font-semibold text-gray-900">{phase.focus}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-green-50 rounded-lg p-6 border border-green-300">
            <div className="text-lg font-semibold text-gray-900 mb-2">Exit Potential:</div>
            <div className="text-xl text-gray-700">Potential acquirers: Palantir, Microsoft, Oracle, BlackRock</div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Long-term strategy subject to market conditions; comparable exits: Kenna Security ($600M, 2020)
          </div>
        </div>
      )
    },

    // Slide 17: Closing
    {
      id: 17,
      content: (
        <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white p-12">
          <h2 className="text-6xl font-bold mb-12 text-center">"Would you wire millions without knowing if the company is compromised?"</h2>
          
          <div className="text-7xl font-bold mb-12 text-center">No Clearance, No Capital</div>
          
          <p className="text-3xl mb-16 text-center max-w-4xl opacity-90">
            Hadrian is the universal clearance layer protecting America's innovation economy
          </p>

          <div className="grid grid-cols-3 gap-12 mb-16">
            <div className="text-center">
              <div className="text-6xl font-bold mb-3">87-260×</div>
              <div className="text-2xl opacity-90">ROI for startups</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-3">43-100×</div>
              <div className="text-2xl opacity-90">ROI for VC funds</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-3">$46B</div>
              <div className="text-2xl opacity-90">Market impact</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mt-8">
            <h3 className="text-3xl font-bold mb-4">Contact</h3>
            <p className="text-2xl">[Your Name], CEO</p>
            <p className="text-xl mt-2">[email@hadrian.com]</p>
            <p className="text-xl">[phone number]</p>
          </div>

          <p className="text-2xl mt-12 italic opacity-80">Let's build the wall that protects American capital</p>
        </div>
      )
    },

    // Slide 18: Sources & Methodology
    {
      id: 18,
      content: (
        <div className="h-full flex flex-col p-12 bg-white overflow-auto">
          <h2 className="text-5xl font-bold mb-8 text-gray-900">Sources & Methodology</h2>
          
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Data Sources</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {[
                '1-2. Pitchbook US PE/VC Market Data (2024) - Annual capital flow statistics; CFIUS Annual Reports (2020-2024)',
                '3. Industry Benchmarks - Modeled portfolio compromise rates based on FBI IC3, academic research',
                '4. Reuters, WSJ - Lattice Semiconductor/Canyon Bridge case coverage (2017)',
                '5. Pitchbook 2024 Market Report - Total addressable market calculations',
                '6. NIST Cybersecurity Framework 2.0, CFIUS Risk Factors (2024) - Scoring methodology',
                '7-14. Expected value calculations - Modeled using historical CFIUS data, FBI loss reports, industry surveys',
                '15-17. Federal Register: CFIUS Outbound Investment Regulations (Final Rule, October 2024); US Department of Commerce - Semiconductor export control updates (2023-2024); NVCA Security Survey (2024)'
              ].map((source, idx) => (
                <div key={idx} className="p-2 hover:bg-gray-50 rounded">
                  {source}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-300">
            <h3 className="text-xl font-bold mb-3 text-gray-900">Methodology Note</h3>
            <p className="text-gray-700 leading-relaxed">
              ROI calculations use Expected Value methodology: EV = P(loss) × Loss Magnitude × Risk Reduction %. 
              All "modeled" figures are illustrative projections based on industry benchmarks, not actual Hadrian customer data. 
              Historical case studies (e.g., Lattice) are factual; financial impact scenarios are estimates based on public data.
            </p>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Complete methodology document and sensitivity analysis available upon request
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full h-screen flex flex-col bg-gray-900">
      <div className="flex-1 relative overflow-hidden">
        {slides[currentSlide].content}
      </div>

      <div className="bg-gray-900 border-t border-gray-700 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold text-white">
              {currentSlide + 1} / {slides.length}
            </span>
            
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentSlide 
                      ? 'bg-blue-500 w-8' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;