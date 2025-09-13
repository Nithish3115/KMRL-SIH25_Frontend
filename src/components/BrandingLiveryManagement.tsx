import { useState } from 'react';
import { ArrowLeft, Palette, AlertTriangle, Clock, TrendingUp, Settings, Plus, Eye } from 'lucide-react';
import { Button } from './ui/button';

export function BrandingLiveryManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Active Contracts');

  // Contract data based on the provided images
  const contractsData = [
    {
      id: 'ADV-001',
      company: 'Coca-Cola India',
      campaign: 'Diwali Festival 2024',
      contractValue: '₹2.8 Cr',
      duration: '10/15/2024 - 12/31/2024',
      exposureHours: '142 / 180',
      penaltyRisk: '₹15,000/day',
      completionProgress: 78.9,
      assignedTrainsets: ['KMRL-003', 'KMRL-007', 'KMRL-012'],
      status: 'High',
      statusLabel: 'Active',
      riskLevel: 'High Risk'
    },
    {
      id: 'ADV-002', 
      company: 'Amazon India',
      campaign: 'Great Indian Festival',
      contractValue: '₹3.2 Cr',
      duration: '9/20/2024 - 11/30/2024',
      exposureHours: '198 / 220',
      penaltyRisk: '₹25,000/day',
      completionProgress: 90.0,
      assignedTrainsets: ['KMRL-001', 'KMRL-015', 'KMRL-021'],
      status: 'Critical',
      statusLabel: 'Ending Soon',
      riskLevel: 'Low Risk'
    },
    {
      id: 'ADV-003',
      company: 'Kerala Tourism',
      campaign: "God's Own Country",
      contractValue: '₹1.5 Cr',
      duration: '11/1/2024 - 3/31/2025',
      exposureHours: '45 / 350',
      penaltyRisk: '₹8,000/day',
      completionProgress: 12.9,
      assignedTrainsets: ['KMRL-008', 'KMRL-019'],
      status: 'Medium',
      statusLabel: 'Active',
      riskLevel: 'High Risk'
    },
    {
      id: 'ADV-004',
      company: 'Flipkart',
      campaign: 'Big Billion Days',
      contractValue: '₹2.1 Cr',
      duration: '10/1/2024 - 11/15/2024',
      exposureHours: '155 / 160',
      penaltyRisk: '₹12,000/day',
      completionProgress: 96.9,
      assignedTrainsets: ['KMRL-005', 'KMRL-017'],
      status: 'High',
      statusLabel: 'Completing',
      riskLevel: 'Low Risk'
    }
  ];

  // Branding schedule data
  const brandingSchedule = [
    {
      id: 'KMRL-009',
      scheduledBrand: 'Kerala Tourism - God\'s Own Country',
      dateTime: '12/18/2024',
      bayTeam: 'IBL Bay 2 - Team A',
      estDuration: '6 hours',
      priority: 'High'
    },
    {
      id: 'KMRL-014', 
      scheduledBrand: 'New Campaign - TBD',
      dateTime: '12/20/2024',
      bayTeam: 'IBL Bay 4 - Team B',
      estDuration: '8 hours',
      priority: 'Medium'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'High': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High Risk': return 'bg-red-100 text-red-800';
      case 'Low Risk': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Branding & Livery Management</h1>
            <p className="text-sm text-gray-600">Contract compliance and revenue optimization system</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Refresh
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Contract
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Alert Cards */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Contract Risk Alert</h3>
                <p className="text-sm text-red-700">Amazon contract: 22 hrs deficit</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-900 mb-1">Branding Due</h3>
                <p className="text-sm text-orange-700">2 contracts need attention</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900 mb-1">Revenue Impact</h3>
                <p className="text-sm text-green-700">₹8.6 Cr active contracts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg mb-6 w-fit">
          {['Active Contracts', 'Branding Schedule', 'Performance Analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Active Contracts' ? (
          /* Active Contracts */
          <div className="space-y-6">
            {contractsData.map((contract) => (
              <div key={contract.id} className="bg-white rounded-lg border p-6">
                {/* Contract Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{contract.company}</h3>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(contract.status)}`}>
                        {contract.status}
                      </span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${contract.statusLabel === 'Active' ? 'bg-green-100 text-green-800' : contract.statusLabel === 'Ending Soon' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                        {contract.statusLabel}
                      </span>
                    </div>
                    <p className="text-gray-600">{contract.campaign}</p>
                    <p className="text-sm text-gray-500">Contract ID: {contract.id}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getRiskColor(contract.riskLevel)}`}>
                        {contract.riskLevel}
                      </span>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Contract Details Grid */}
                <div className="grid grid-cols-4 gap-6 mb-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Contract Value</div>
                    <div className="text-lg font-bold text-gray-900">{contract.contractValue}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Duration</div>
                    <div className="font-medium text-gray-900">{contract.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Exposure Hours</div>
                    <div className="font-medium text-gray-900">{contract.exposureHours}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Penalty Risk</div>
                    <div className="font-medium text-red-600">{contract.penaltyRisk}</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Completion Progress</span>
                    <span className="text-sm font-medium text-gray-900">{contract.completionProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${contract.completionProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Assigned Trainsets */}
                <div>
                  <div className="text-sm text-gray-600 mb-2">Assigned Trainsets</div>
                  <div className="flex items-center gap-2">
                    {contract.assignedTrainsets.map((trainset) => (
                      <span 
                        key={trainset}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full border"
                      >
                        {trainset}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'Branding Schedule' ? (
          /* Branding Schedule */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Branding Schedule</h3>
                <p className="text-sm text-gray-600">Planned branding applications and removals</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {brandingSchedule.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Palette className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.id}</div>
                          <div className="text-sm text-gray-600">Scheduled Brand</div>
                          <div className="text-sm font-medium text-blue-600">{item.scheduledBrand}</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-8 text-center">
                        <div>
                          <div className="text-sm text-gray-600">Date & Time</div>
                          <div className="font-medium text-gray-900">{item.dateTime}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Bay & Team</div>
                          <div className="font-medium text-gray-900">{item.bayTeam}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Est. Duration</div>
                          <div className="font-medium text-gray-900">{item.estDuration}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${
                          item.priority === 'High' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {item.priority}
                        </span>
                        <Button size="sm" variant="outline">
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          ...
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Performance Analytics */
          <div className="space-y-6">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-4 gap-6">
              {/* Active Revenue */}
              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-sm text-gray-600">Active Revenue</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">₹8.6 Cr</div>
                <div className="text-sm text-green-600">+12% vs last month</div>
              </div>

              {/* Avg Compliance */}
              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-sm text-gray-600">Avg Compliance</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">87.2%</div>
                <div className="text-sm text-red-600">-3% vs target</div>
              </div>

              {/* Branded Fleet */}
              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Palette className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-sm text-gray-600">Branded Fleet</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">14/25</div>
                <div className="text-sm text-gray-600">56% utilization</div>
              </div>

              {/* Risk Exposure */}
              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="text-sm text-gray-600">Risk Exposure</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">₹42K</div>
                <div className="text-sm text-red-600">Potential penalties</div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6">
              {/* Revenue Forecast Chart */}
              <div className="bg-white rounded-lg border p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Revenue Forecast</h3>
                  <p className="text-sm text-gray-600">Target vs Actual vs Projected daily revenue</p>
                </div>
                
                {/* Chart Area */}
                <div className="relative h-64 mb-4">
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    {/* Grid lines */}
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Y-axis labels */}
                    <text x="10" y="20" className="text-xs fill-gray-500">200</text>
                    <text x="10" y="60" className="text-xs fill-gray-500">150</text>
                    <text x="10" y="100" className="text-xs fill-gray-500">100</text>
                    <text x="10" y="140" className="text-xs fill-gray-500">50</text>
                    <text x="10" y="180" className="text-xs fill-gray-500">0</text>
                    
                    {/* Target line (blue dashed) */}
                    <polyline
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      points="40,50 80,45 120,55 160,50 200,48 240,52 280,50 320,48 360,50"
                    />
                    
                    {/* Actual line (green solid) */}
                    <polyline
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      points="40,60 80,55 120,120 160,25 200,30 240,28 280,32 320,30 360,30"
                    />
                    
                    {/* Projected line (gray dotted) */}
                    <polyline
                      fill="none"
                      stroke="#6b7280"
                      strokeWidth="2"
                      strokeDasharray="2,2"
                      points="280,30 320,35 360,32"
                    />
                  </svg>
                </div>
                
                {/* X-axis labels */}
                <div className="flex justify-between text-xs text-gray-500 mb-4">
                  <span>Sep 4</span>
                  <span>Sep 5</span>
                  <span>Sep 6</span>
                  <span>Sep 7</span>
                  <span>Sep 8</span>
                  <span>Sep 9</span>
                  <span>Sep 10</span>
                  <span>Sep 11</span>
                </div>
                
                {/* Legend */}
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-blue-500 border-dashed border-b-2 border-blue-500"></div>
                    <span className="text-gray-600">Target</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-green-500"></div>
                    <span className="text-gray-600">Actual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-gray-500 border-dotted border-b-2 border-gray-500"></div>
                    <span className="text-gray-600">Projected</span>
                  </div>
                </div>
              </div>

              {/* Peak Hours Analysis Chart */}
              <div className="bg-white rounded-lg border p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Peak Hours Analysis</h3>
                  <p className="text-sm text-gray-600">Revenue and utilization by hour</p>
                </div>
                
                {/* Chart Area */}
                <div className="relative h-64 mb-4">
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    {/* Y-axis labels */}
                    <text x="10" y="20" className="text-xs fill-gray-500">180</text>
                    <text x="10" y="60" className="text-xs fill-gray-500">135</text>
                    <text x="10" y="100" className="text-xs fill-gray-500">90</text>
                    <text x="10" y="140" className="text-xs fill-gray-500">45</text>
                    <text x="10" y="180" className="text-xs fill-gray-500">0</text>
                    
                    {/* Revenue bars (blue) */}
                    <rect x="40" y="140" width="12" height="40" fill="#3b82f6" />
                    <rect x="80" y="120" width="12" height="60" fill="#3b82f6" />
                    <rect x="120" y="100" width="12" height="80" fill="#3b82f6" />
                    <rect x="160" y="80" width="12" height="100" fill="#3b82f6" />
                    <rect x="200" y="60" width="12" height="120" fill="#3b82f6" />
                    <rect x="240" y="70" width="12" height="110" fill="#3b82f6" />
                    <rect x="280" y="90" width="12" height="90" fill="#3b82f6" />
                    <rect x="320" y="110" width="12" height="70" fill="#3b82f6" />
                    <rect x="360" y="130" width="12" height="50" fill="#3b82f6" />
                    
                    {/* Utilization bars (green) */}
                    <rect x="54" y="150" width="12" height="30" fill="#10b981" />
                    <rect x="94" y="130" width="12" height="50" fill="#10b981" />
                    <rect x="134" y="110" width="12" height="70" fill="#10b981" />
                    <rect x="174" y="90" width="12" height="90" fill="#10b981" />
                    <rect x="214" y="70" width="12" height="110" fill="#10b981" />
                    <rect x="254" y="80" width="12" height="100" fill="#10b981" />
                    <rect x="294" y="100" width="12" height="80" fill="#10b981" />
                    <rect x="334" y="120" width="12" height="60" fill="#10b981" />
                    <rect x="374" y="140" width="12" height="40" fill="#10b981" />
                  </svg>
                </div>
                
                {/* X-axis labels */}
                <div className="flex justify-between text-xs text-gray-500 mb-4">
                  <span>07:00</span>
                  <span>09:00</span>
                  <span>11:00</span>
                  <span>13:00</span>
                  <span>15:00</span>
                  <span>17:00</span>
                  <span>19:00</span>
                  <span>21:00</span>
                </div>
                
                {/* Legend */}
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-gray-600">Revenue (₹K)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-600">Utilization (%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Three Columns */}
            <div className="grid grid-cols-3 gap-6">
              {/* Top Performing Campaigns */}
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Campaigns</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Amazon Contract</div>
                      <div className="text-sm text-gray-600">92% compliance</div>
                    </div>
                    <div className="text-green-600 font-semibold">₹3.2 Cr</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Coca-Cola Diwali</div>
                      <div className="text-sm text-gray-600">78% compliance</div>
                    </div>
                    <div className="text-green-600 font-semibold">₹2.8 Cr</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Flipkart Sale</div>
                      <div className="text-sm text-gray-600">97% compliance</div>
                    </div>
                    <div className="text-green-600 font-semibold">₹2.1 Cr</div>
                  </div>
                </div>
              </div>

              {/* Penalty Risks */}
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Penalty Risks</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Amazon Contract</div>
                      <div className="text-sm text-red-600">22 hrs behind</div>
                    </div>
                    <div className="text-red-600 font-semibold">₹25K/day</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Coca-Cola SLA</div>
                      <div className="text-sm text-orange-600">5 hrs deficit</div>
                    </div>
                    <div className="text-orange-600 font-semibold">₹15K/day</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">Kerala Tourism</div>
                      <div className="text-sm text-green-600">On track</div>
                    </div>
                    <div className="text-green-600 font-semibold">₹0</div>
                  </div>
                </div>
              </div>

              {/* Fleet Utilization */}
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Fleet Utilization</h3>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">Branded Trainsets</span>
                    <span className="font-semibold text-gray-900">14/25</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-300" 
                      style={{ width: '56%' }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Available: 11</span>
                    <span className="text-gray-600">Utilization: 56%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}