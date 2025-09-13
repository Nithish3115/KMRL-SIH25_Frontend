import { useState } from 'react';
import { ArrowLeft, Wrench, Eye, Pause, Play, Settings, Check, Download, MapPin, Users, Clock, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';

export function MaintenanceManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Maintenance Queue');
  const [priorityFilter, setPriorityFilter] = useState('All Priority');

  // Maintenance job data based on the images
  const maintenanceJobs = [
    {
      id: 'MNT-001',
      trainset: 'TS-003',
      title: 'Rolling Stock Inspection',
      priority: 'High',
      status: 'In Progress',
      location: 'IBL Bay 1',
      assignedTo: 'Team A',
      estimatedTime: '4h 30m',
      startTime: '14:00',
      endTime: '18:30',
      progress: 65,
      issues: ['Brake pad replacement', 'AC compressor check'],
      description: 'Comprehensive rolling stock inspection including brake systems, HVAC, and electrical components.'
    },
    {
      id: 'MNT-002',
      trainset: 'TS-010',
      title: 'Signalling System Check',
      priority: 'High',
      status: 'Pending',
      location: 'IBL Bay 3',
      assignedTo: 'Team B',
      estimatedTime: '2h 15m',
      startTime: '16:00',
      endTime: '18:15',
      progress: 0,
      issues: ['ATP module calibration'],
      description: 'Signalling and communication systems verification and calibration.'
    },
    {
      id: 'MNT-003',
      trainset: 'TS-015',
      title: 'Preventive Maintenance',
      priority: 'Medium',
      status: 'Scheduled',
      location: 'IBL Bay 2',
      assignedTo: 'Team A',
      estimatedTime: '3h 00m',
      startTime: '10:00',
      endTime: '13:00',
      progress: 0,
      issues: [],
      description: 'Routine preventive maintenance including lubrication, cleaning, and component checks.'
    },
    {
      id: 'MNT-004',
      trainset: 'TS-007',
      title: 'Fitness Certificate Renewal',
      priority: 'High',
      status: 'In Progress',
      location: 'IBL Bay 1',
      assignedTo: 'Team C',
      estimatedTime: '6h 00m',
      startTime: '08:00',
      endTime: '14:00',
      progress: 40,
      issues: ['Documentation pending', 'Final inspection required'],
      description: 'Complete fitness certificate renewal process including all department clearances.'
    },
    {
      id: 'MNT-005',
      trainset: 'TS-012',
      title: 'Emergency Repair',
      priority: 'Critical',
      status: 'In Progress',
      location: 'IBL Bay 4',
      assignedTo: 'Emergency Team',
      estimatedTime: '8h 00m',
      startTime: '06:00',
      endTime: '14:00',
      progress: 75,
      issues: ['Motor replacement', 'Electrical fault rectification'],
      description: 'Emergency repair work for critical system failure. Priority repair to restore service readiness.'
    }
  ];

  // Job Cards data based on the provided images
  const jobCardsData = [
    {
      id: 'JC-2024-001',
      trainset: 'TS-003',
      maximoRef: 'WO-RS-24001',
      title: 'Rolling Stock Maintenance',
      department: 'Rolling Stock',
      status: 'In Progress',
      priority: 'High',
      estimatedCost: '₹45,000',
      actualCost: '₹38,500',
      progress: 75,
      startDate: '12/09/2024',
      targetDate: '15/09/2024',
      assignedTo: 'Team A - RS Division',
      description: 'Comprehensive rolling stock inspection and maintenance including brake systems and HVAC components.',
      tasks: ['Brake pad inspection', 'AC compressor check', 'Electrical systems test'],
      cardColor: 'bg-orange-50 border-orange-200'
    },
    {
      id: 'JC-2024-002',
      trainset: 'TS-010',
      maximoRef: 'WO-SIG-24002',
      title: 'Signalling System Upgrade',
      department: 'Signalling',
      status: 'Pending Approval',
      priority: 'High',
      estimatedCost: '₹62,000',
      actualCost: '₹0',
      progress: 0,
      startDate: '13/09/2024',
      targetDate: '18/09/2024',
      assignedTo: 'Team B - Signalling Division',
      description: 'ATP module calibration and signalling system verification for safety compliance.',
      tasks: ['ATP module calibration', 'Signal integrity test', 'Communication system check'],
      cardColor: 'bg-pink-50 border-pink-200'
    },
    {
      id: 'JC-2024-003',
      trainset: 'TS-015',
      maximoRef: 'WO-PM-24003',
      title: 'Preventive Maintenance',
      department: 'Rolling Stock',
      status: 'Scheduled',
      priority: 'Medium',
      estimatedCost: '₹28,000',
      actualCost: '₹0',
      progress: 0,
      startDate: '14/09/2024',
      targetDate: '16/09/2024',
      assignedTo: 'Team A - RS Division',
      description: 'Routine preventive maintenance including lubrication, cleaning, and component checks.',
      tasks: ['Component lubrication', 'Deep cleaning', 'Safety system check'],
      cardColor: 'bg-yellow-50 border-yellow-200'
    },
    {
      id: 'JC-2024-004',
      trainset: 'TS-007',
      maximoRef: 'WO-FC-24004',
      title: 'Fitness Certificate Renewal',
      department: 'Multi-Department',
      status: 'In Progress',
      priority: 'Critical',
      estimatedCost: '₹85,000',
      actualCost: '₹72,000',
      progress: 60,
      startDate: '10/09/2024',
      targetDate: '17/09/2024',
      assignedTo: 'Cross-Functional Team',
      description: 'Complete fitness certificate renewal process with all department clearances.',
      tasks: ['RS inspection', 'Signalling clearance', 'Telecom verification', 'Documentation'],
      cardColor: 'bg-orange-50 border-orange-200'
    },
    {
      id: 'JC-2024-005',
      trainset: 'TS-012',
      maximoRef: 'WO-ER-24005',
      title: 'Emergency Repair',
      department: 'Rolling Stock',
      status: 'In Progress',
      priority: 'Critical',
      estimatedCost: '₹120,000',
      actualCost: '₹95,000',
      progress: 85,
      startDate: '11/09/2024',
      targetDate: '13/09/2024',
      assignedTo: 'Emergency Response Team',
      description: 'Critical motor replacement and electrical fault rectification for immediate service restoration.',
      tasks: ['Motor replacement', 'Electrical fault fix', 'System testing', 'Safety clearance'],
      cardColor: 'bg-green-50 border-green-200'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Pending Approval': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-gray-100 text-gray-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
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
          <h1 className="text-xl font-semibold text-gray-900">Maintenance Management</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">5</div>
              <div className="text-sm text-gray-600">Active Jobs</div>
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + New Job Card
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Maintenance Queue', 'Job Cards', 'IBL Status'].map((tab) => (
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

          {/* Priority Filter */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Priority</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Maintenance Queue' ? (
          /* Maintenance Jobs Grid */
          <div className="grid grid-cols-2 gap-6 mb-8">
            {maintenanceJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg border border-gray-200 p-6">
                {/* Job Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-600">{job.id}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm font-medium text-gray-900">{job.trainset}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(job.priority)}`}></div>
                    <span className="text-sm font-medium text-gray-700">{job.priority}</span>
                  </div>
                </div>

                {/* Status and Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                    <span className="text-sm text-gray-600">{job.progress}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${job.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Job Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Assigned to: {job.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{job.startTime} - {job.endTime} ({job.estimatedTime})</span>
                  </div>
                </div>

                {/* Issues */}
                {job.issues.length > 0 && (
                  <div className="mt-4 p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium text-red-900">Issues ({job.issues.length})</span>
                    </div>
                    <ul className="text-sm text-red-700 space-y-1">
                      {job.issues.map((issue, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Description */}
                <div className="mt-4">
                  <p className="text-sm text-gray-600">{job.description}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <Button size="sm" variant="outline" className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                  {job.status === 'In Progress' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1">
                      <Pause className="w-4 h-4" />
                      Update Status
                    </Button>
                  )}
                  {job.status === 'Pending' && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1">
                      <Play className="w-4 h-4" />
                      Start Job
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'Job Cards' ? (
          /* Job Cards Interface */
          <div className="space-y-6">
            {/* Job Cards Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-semibold text-gray-900">Job Cards (5 Items)</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Synced with IBM Maximo</span>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>

            {/* Job Cards Grid */}
            <div className="space-y-4">
              {jobCardsData.map((card) => (
                <div key={card.id} className={`rounded-lg border p-6 ${card.cardColor}`}>
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center">
                        <Wrench className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{card.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span className="font-medium">{card.id}</span>
                          <span>•</span>
                          <span className="font-medium text-blue-600">{card.trainset}</span>
                          <span>•</span>
                          <span>{card.department}</span>
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                          Maximo Ref: <span className="font-medium text-gray-700">{card.maximoRef}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(card.priority)}`}></div>
                        <span className="text-sm font-medium text-gray-700">{card.priority}</span>
                      </div>
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(card.status)}`}>
                        {card.status}
                      </span>
                    </div>
                  </div>

                  {/* Cost and Progress Section */}
                  <div className="grid grid-cols-3 gap-6 mb-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-sm text-gray-600 mb-1">Estimated Cost</div>
                      <div className="text-xl font-bold text-gray-900">{card.estimatedCost}</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-sm text-gray-600 mb-1">Actual Cost</div>
                      <div className="text-xl font-bold text-green-600">{card.actualCost}</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-sm text-gray-600 mb-1">Progress</div>
                      <div className="flex items-center gap-3">
                        <div className="text-xl font-bold text-gray-900">{card.progress}%</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${card.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline and Assignment */}
                  <div className="grid grid-cols-2 gap-6 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">Start Date:</span>
                        <span className="font-medium text-gray-900">{card.startDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">Target Date:</span>
                        <span className="font-medium text-gray-900">{card.targetDate}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">Assigned To:</span>
                        <span className="font-medium text-gray-900">{card.assignedTo}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-700">{card.description}</p>
                  </div>

                  {/* Tasks */}
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-900 mb-2">Key Tasks:</div>
                    <div className="flex flex-wrap gap-2">
                      {card.tasks.map((task, index) => (
                        <span 
                          key={index}
                          className="inline-flex px-2 py-1 text-xs bg-white rounded-md border border-gray-200 text-gray-700"
                        >
                          {task}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/50">
                    <Button size="sm" variant="outline" className="bg-white border-gray-300 flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      View in Maximo
                    </Button>
                    <Button size="sm" variant="outline" className="bg-white border-gray-300 flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      Export Data
                    </Button>
                    {card.status === 'In Progress' && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1">
                        <Settings className="w-4 h-4" />
                        Update Status
                      </Button>
                    )}
                    {card.status === 'Pending Approval' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1">
                        <Check className="w-4 h-4" />
                        Approve
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* IBL Status Tab Content */
          <div className="space-y-6">
            {/* IBL Bay Status Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-semibold text-gray-900">IBL Bay Status</h3>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Available: 2</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Occupied: 3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Reserved: 1</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bay Cards Grid */}
            <div className="grid grid-cols-3 gap-6">
              {/* Inspection Bay 1 - Occupied */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Inspection Bay 1</h4>
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">Trainset:</span>
                    <span className="ml-2 font-medium text-gray-900">TS-003</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Work Type:</span>
                    <span className="ml-2 font-medium text-gray-900">Brake System Maintenance</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Technician:</span>
                    <span className="ml-2 font-medium text-gray-900">Ravi Kumar</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Time:</span>
                    <span className="ml-2 font-medium text-gray-900">22:00 - 02:00</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Progress:</span>
                    <span className="ml-2 font-medium text-gray-900">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>

              {/* Inspection Bay 2 - Available */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Inspection Bay 2</h4>
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="text-center py-8">
                  <div className="flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-lg font-semibold text-green-600 mb-4">Bay Available</div>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Assign Trainset
                  </Button>
                </div>
              </div>

              {/* Inspection Bay 3 - Occupied */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Inspection Bay 3</h4>
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">Trainset:</span>
                    <span className="ml-2 font-medium text-gray-900">TS-010</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Work Type:</span>
                    <span className="ml-2 font-medium text-gray-900">Emergency Door Repair</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Technician:</span>
                    <span className="ml-2 font-medium text-gray-900">Suresh Nair</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Time:</span>
                    <span className="ml-2 font-medium text-gray-900">20:30 - 02:30</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Progress:</span>
                    <span className="ml-2 font-medium text-gray-900">25%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>

              {/* Inspection Bay 4 - Reserved */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Inspection Bay 4</h4>
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">Trainset:</span>
                    <span className="ml-2 font-medium text-gray-900">TS-024</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Work Type:</span>
                    <span className="ml-2 font-medium text-gray-900">Traction Motor Work</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Technician:</span>
                    <span className="ml-2 font-medium text-gray-900">Vinod Thomas</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Time:</span>
                    <span className="ml-2 font-medium text-gray-900">21:15 - 02:15</span>
                  </div>
                </div>
              </div>

              {/* Cleaning Bay 1 - Available */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Cleaning Bay 1</h4>
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="text-center py-8">
                  <div className="flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-lg font-semibold text-green-600 mb-4">Bay Available</div>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Assign Trainset
                  </Button>
                </div>
              </div>

              {/* Cleaning Bay 2 - Occupied */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Cleaning Bay 2</h4>
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">Trainset:</span>
                    <span className="ml-2 font-medium text-gray-900">TS-006</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Work Type:</span>
                    <span className="ml-2 font-medium text-gray-900">Deep Interior Cleaning</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Technician:</span>
                    <span className="ml-2 font-medium text-gray-900">Cleaning Team A</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Time:</span>
                    <span className="ml-2 font-medium text-gray-900">01:00 - 03:00</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Progress:</span>
                    <span className="ml-2 font-medium text-gray-900">75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bay Utilization Timeline */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bay Utilization Timeline</h3>
              
              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                  {/* Timeline Header */}
                  <div className="grid grid-cols-12 gap-2 mb-4">
                    <div className="text-sm font-medium text-gray-700">Bay</div>
                    <div className="text-xs text-gray-500 text-center">20:00</div>
                    <div className="text-xs text-gray-500 text-center">21:00</div>
                    <div className="text-xs text-gray-500 text-center">22:00</div>
                    <div className="text-xs text-gray-500 text-center">23:00</div>
                    <div className="text-xs text-gray-500 text-center">00:00</div>
                    <div className="text-xs text-gray-500 text-center">01:00</div>
                    <div className="text-xs text-gray-500 text-center">02:00</div>
                    <div className="text-xs text-gray-500 text-center">03:00</div>
                    <div className="text-xs text-gray-500 text-center">04:00</div>
                    <div className="text-xs text-gray-500 text-center">05:00</div>
                    <div className="text-xs text-gray-500 text-center">06:00</div>
                    <div className="text-xs text-gray-500 text-center">07:00</div>
                  </div>

                  {/* Timeline Rows */}
                  <div className="space-y-2">
                    {/* Inspection Bay 1 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Inspection Bay 1</div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                    </div>

                    {/* Inspection Bay 2 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Inspection Bay 2</div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                    </div>

                    {/* Inspection Bay 3 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Inspection Bay 3</div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                      <div className="h-6 bg-red-500 rounded"></div>
                    </div>

                    {/* Inspection Bay 4 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Inspection Bay 4</div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-yellow-500 rounded"></div>
                      <div className="h-6 bg-yellow-500 rounded"></div>
                      <div className="h-6 bg-yellow-500 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                    </div>

                    {/* Cleaning Bay 1 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Cleaning Bay 1</div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                    </div>

                    {/* Cleaning Bay 2 */}
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="text-sm font-medium text-gray-900">Cleaning Bay 2</div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                      <div className="h-6 bg-gray-200 rounded"></div>
                    </div>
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