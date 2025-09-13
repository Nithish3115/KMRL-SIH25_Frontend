import { useState } from 'react';
import { ArrowLeft, Check, Clock, TrendingUp, Target, Activity, Zap, Eye, Pause, Play, Settings, Users, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

export function TrainShunting({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Depot Layout');
  const [selectedBay, setSelectedBay] = useState<string | null>(null);
  const [optimizationMode, setOptimizationMode] = useState('Time Optimal');

  // Depot layout data
  const depotBays = [
    { id: 'Track-01', type: 'Service Track', capacity: 1, occupied: true, trainset: 'TS-001', status: 'Ready for Service', nextAction: 'Depart 05:30', priority: 'high' },
    { id: 'Track-02', type: 'Service Track', capacity: 1, occupied: true, trainset: 'TS-015', status: 'Ready for Service', nextAction: 'Depart 05:45', priority: 'high' },
    { id: 'Track-03', type: 'Service Track', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-022', priority: 'medium' },
    { id: 'Track-04', type: 'Service Track', capacity: 1, occupied: true, trainset: 'TS-019', status: 'Ready for Service', nextAction: 'Depart 06:00', priority: 'high' },
    { id: 'IBL-01', type: 'Inspection Bay', capacity: 1, occupied: true, trainset: 'TS-003', status: 'Under Maintenance', nextAction: 'Complete 08:00', priority: 'low' },
    { id: 'IBL-02', type: 'Inspection Bay', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-010', priority: 'medium' },
    { id: 'IBL-03', type: 'Inspection Bay', capacity: 1, occupied: true, trainset: 'TS-024', status: 'Under Maintenance', nextAction: 'Complete 06:30', priority: 'medium' },
    { id: 'IBL-04', type: 'Inspection Bay', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Standby', priority: 'low' },
    { id: 'WASH-01', type: 'Washing Bay', capacity: 1, occupied: true, trainset: 'TS-006', status: 'Cleaning', nextAction: 'Complete 03:00', priority: 'medium' },
    { id: 'WASH-02', type: 'Washing Bay', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-016', priority: 'medium' },
    { id: 'STABLE-01', type: 'Stabling Siding', capacity: 3, occupied: true, trainset: 'TS-004, TS-008, TS-013', status: 'Parked', nextAction: 'Hold Position', priority: 'low' },
    { id: 'STABLE-02', type: 'Stabling Siding', capacity: 3, occupied: true, trainset: 'TS-009, TS-017', status: 'Parked', nextAction: 'Accept 1 more', priority: 'low' },
  ];

  // Mode-specific shunting queue data
  const getShuntingQueue = (mode: string) => {
    switch (mode) {
      case 'Time Optimal':
        return [
          { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'High', estimatedTime: '8 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A', optimizationNote: 'Shortest path selected' },
          { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '6 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B', optimizationNote: 'Direct route prioritized' },
          { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Medium', estimatedTime: '5 min', status: 'Pending', startTime: '03:15', operator: 'Driver C', optimizationNote: 'Express movement' },
          { id: 'SH-004', trainset: 'TS-025', from: 'Service Line', to: 'STABLE-02', priority: 'Medium', estimatedTime: '12 min', status: 'Queued', startTime: '04:00', operator: 'Driver A', optimizationNote: 'Time-critical path' },
          { id: 'SH-005', trainset: 'TS-007', from: 'IBL-01', to: 'Track-01', priority: 'Low', estimatedTime: '7 min', status: 'Queued', startTime: '04:30', operator: 'Driver D', optimizationNote: 'Optimized schedule' },
        ];
      case 'Energy Efficient':
        return [
          { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'Medium', estimatedTime: '18 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A', optimizationNote: 'Low power consumption route' },
          { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '15 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B', optimizationNote: 'Gradient-optimized path' },
          { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Low', estimatedTime: '12 min', status: 'Pending', startTime: '03:15', operator: 'Driver C', optimizationNote: 'Regenerative braking maximized' },
          { id: 'SH-004', trainset: 'TS-025', from: 'Service Line', to: 'STABLE-02', priority: 'Low', estimatedTime: '25 min', status: 'Queued', startTime: '04:00', operator: 'Driver A', optimizationNote: 'Energy recovery route' },
        ];
      case 'Distance Minimal':
        return [
          { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'High', estimatedTime: '10 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A', optimizationNote: '0.8km shortest distance' },
          { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '8 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B', optimizationNote: '0.6km direct path' },
          { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Medium', estimatedTime: '6 min', status: 'Pending', startTime: '03:15', operator: 'Driver C', optimizationNote: '0.4km minimal route' },
          { id: 'SH-004', trainset: 'TS-025', from: 'Service Line', to: 'STABLE-02', priority: 'Medium', estimatedTime: '14 min', status: 'Queued', startTime: '04:00', operator: 'Driver A', optimizationNote: '1.2km optimized distance' },
        ];
      case 'Load Balanced':
        return [
          { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'Medium', estimatedTime: '15 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A', optimizationNote: 'Workload balanced across operators' },
          { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '12 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B', optimizationNote: 'Even distribution maintained' },
          { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Medium', estimatedTime: '8 min', status: 'Pending', startTime: '03:15', operator: 'Driver C', optimizationNote: 'Load sharing optimized' },
          { id: 'SH-004', trainset: 'TS-025', from: 'Service Line', to: 'STABLE-02', priority: 'Low', estimatedTime: '20 min', status: 'Queued', startTime: '04:00', operator: 'Driver D', optimizationNote: 'Equitable task allocation' },
          { id: 'SH-005', trainset: 'TS-007', from: 'IBL-01', to: 'Track-01', priority: 'Medium', estimatedTime: '10 min', status: 'Queued', startTime: '04:30', operator: 'Driver A', optimizationNote: 'Balanced scheduling' },
        ];
      default:
        return [
          { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'High', estimatedTime: '15 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A' },
          { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '12 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B' },
          { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Medium', estimatedTime: '8 min', status: 'Pending', startTime: '03:15', operator: 'Driver C' },
          { id: 'SH-004', trainset: 'TS-025', from: 'Service Line', to: 'STABLE-02', priority: 'Low', estimatedTime: '20 min', status: 'Queued', startTime: '04:00', operator: 'Driver A' },
          { id: 'SH-005', trainset: 'TS-007', from: 'IBL-01', to: 'Track-01', priority: 'Medium', estimatedTime: '10 min', status: 'Queued', startTime: '04:30', operator: 'Driver D' },
        ];
    }
  };

  const shuntingQueue = getShuntingQueue(optimizationMode);

  // Mode-specific movement statistics
  const getMovementStats = (mode: string) => {
    switch (mode) {
      case 'Time Optimal':
        return {
          totalMovements: 28,
          completedToday: 22,
          averageTime: '8.2 min',
          efficiency: '97.8%',
          energySaved: '280 kWh',
          delayPrevented: '62 min',
          modeColor: 'text-blue-600',
          bgColor: 'bg-blue-100'
        };
      case 'Energy Efficient':
        return {
          totalMovements: 22,
          completedToday: 18,
          averageTime: '15.8 min',
          efficiency: '89.4%',
          energySaved: '485 kWh',
          delayPrevented: '28 min',
          modeColor: 'text-green-600',
          bgColor: 'bg-green-100'
        };
      case 'Distance Minimal':
        return {
          totalMovements: 20,
          completedToday: 16,
          averageTime: '11.3 min',
          efficiency: '92.1%',
          energySaved: '320 kWh',
          delayPrevented: '35 min',
          modeColor: 'text-purple-600',
          bgColor: 'bg-purple-100'
        };
      case 'Load Balanced':
        return {
          totalMovements: 24,
          completedToday: 20,
          averageTime: '12.5 min',
          efficiency: '94.2%',
          energySaved: '340 kWh',
          delayPrevented: '45 min',
          modeColor: 'text-orange-600',
          bgColor: 'bg-orange-100'
        };
      default:
        return {
          totalMovements: 24,
          completedToday: 18,
          averageTime: '12.5 min',
          efficiency: '94.2%',
          energySaved: '340 kWh',
          delayPrevented: '45 min',
          modeColor: 'text-gray-600',
          bgColor: 'bg-gray-100'
        };
    }
  };

  const movementStats = getMovementStats(optimizationMode);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready for Service': return 'bg-green-100 text-green-800';
      case 'Under Maintenance': return 'bg-orange-100 text-orange-800';
      case 'Cleaning': return 'bg-blue-100 text-blue-800';
      case 'Available': return 'bg-gray-100 text-gray-800';
      case 'Parked': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getShuntingStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Scheduled': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Queued': return 'bg-gray-100 text-gray-800';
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
          <h1 className="text-xl font-semibold text-gray-900">Train Shunting Operations</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Live Movement Tracking</span>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">
            + Schedule Movement
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-6 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Total Movements</div>
                <div className="text-3xl font-bold text-gray-900">{movementStats.totalMovements}</div>
              </div>
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-teal-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Completed Today</div>
                <div className="text-3xl font-bold text-green-600">{movementStats.completedToday}</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Avg Movement Time</div>
                <div className="text-3xl font-bold text-blue-600">{movementStats.averageTime}</div>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Efficiency</div>
                <div className="text-3xl font-bold text-purple-600">{movementStats.efficiency}</div>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Energy Saved</div>
                <div className="text-3xl font-bold text-green-600">{movementStats.energySaved}</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Delay Prevented</div>
                <div className="text-3xl font-bold text-orange-600">{movementStats.delayPrevented}</div>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Depot Layout', 'Shunting Queue', 'Movement Analytics'].map((tab) => (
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

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Optimization:</span>
              <div className="relative">
                <select 
                  value={optimizationMode}
                  onChange={(e) => {
                    const newMode = e.target.value;
                    setOptimizationMode(newMode);
                    
                    // Show mode change notification
                    toast.success(`Optimization mode changed to ${newMode}`, {
                      description: `Dashboard updated with ${newMode.toLowerCase()} parameters and routing algorithms.`,
                      duration: 3000,
                    });
                  }}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                >
                  <option value="Time Optimal">⚡ Time Optimal</option>
                  <option value="Energy Efficient">🔋 Energy Efficient</option>
                  <option value="Distance Minimal">📏 Distance Minimal</option>
                  <option value="Load Balanced">⚖️ Load Balanced</option>
                </select>
                <div className="absolute -top-1 -right-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className={`px-3 py-1 text-xs rounded-full ${movementStats.bgColor} ${movementStats.modeColor} font-medium`}>
              {optimizationMode} Active
            </div>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Depot Layout' ? (
          <div className="space-y-6">
            {/* Depot Overview Map */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Muttom Depot Layout</h3>
              
              <div className="grid grid-cols-4 gap-6">
                {/* Service Tracks Section */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Service Tracks
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Service Track').map((bay) => (
                    <div 
                      key={bay.id}
                      onClick={() => setSelectedBay(bay.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedBay === bay.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      } ${bay.occupied ? 'bg-green-50' : 'bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inspection Bays Section */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    Inspection Bays
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Inspection Bay').map((bay) => (
                    <div 
                      key={bay.id}
                      onClick={() => setSelectedBay(bay.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedBay === bay.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      } ${bay.occupied ? 'bg-orange-50' : 'bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Washing Bays Section */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Washing Bays
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Washing Bay').map((bay) => (
                    <div 
                      key={bay.id}
                      onClick={() => setSelectedBay(bay.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedBay === bay.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      } ${bay.occupied ? 'bg-blue-50' : 'bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stabling Sidings Section */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    Stabling Sidings
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Stabling Siding').map((bay) => (
                    <div 
                      key={bay.id}
                      onClick={() => setSelectedBay(bay.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedBay === bay.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      } ${bay.occupied ? 'bg-purple-50' : 'bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-gray-600">Cap: {bay.capacity}</span>
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Bay Details */}
            {selectedBay && (
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Bay Details: {selectedBay}</h3>
                {(() => {
                  const bay = depotBays.find(b => b.id === selectedBay);
                  if (!bay) return null;
                  
                  return (
                    <div className="grid grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Current Status</div>
                          <div className={`inline-block px-3 py-1 text-sm rounded ${getStatusColor(bay.status)}`}>
                            {bay.status}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Trainset</div>
                          <div className="font-medium text-gray-900">{bay.trainset || 'None'}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Next Action</div>
                          <div className="font-medium text-gray-900">{bay.nextAction}</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Bay Type</div>
                          <div className="font-medium text-gray-900">{bay.type}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Capacity</div>
                          <div className="font-medium text-gray-900">{bay.capacity} trainset(s)</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Priority Level</div>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                            <span className="font-medium text-gray-900 capitalize">{bay.priority}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                          Schedule Movement
                        </Button>
                        <Button variant="outline" className="w-full">
                          View History
                        </Button>
                        <Button variant="outline" className="w-full">
                          Bay Settings
                        </Button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        ) : activeTab === 'Shunting Queue' ? (
          <div className="space-y-6">
            {/* Active and Upcoming Movements */}
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Movement Queue</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {shuntingQueue.map((movement) => (
                    <div key={movement.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(movement.priority)}`}></div>
                          <div>
                            <div className="font-medium text-gray-900">{movement.id}</div>
                            <div className="text-sm text-blue-600">{movement.trainset}</div>
                          </div>
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">{movement.from}</span>
                            <span className="mx-2">→</span>
                            <span className="font-medium">{movement.to}</span>
                          </div>
                        </div>
                      
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Operator</div>
                            <div className="font-medium text-gray-900">{movement.operator}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Start Time</div>
                            <div className="font-medium text-gray-900">{movement.startTime}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Duration</div>
                            <div className="font-medium text-gray-900">{movement.estimatedTime}</div>
                          </div>
                          <div className={`px-3 py-1 text-sm rounded ${getShuntingStatusColor(movement.status)}`}>
                            {movement.status}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {movement.status === 'Scheduled' && (
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
                            {movement.status === 'In Progress' && (
                              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                                <Pause className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Optimization Note */}
                      {movement.optimizationNote && (
                        <div className={`mt-3 p-2 rounded-md text-sm ${movementStats.bgColor}`}>
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-teal-600" />
                            <span className={`font-medium ${movementStats.modeColor}`}>
                              {optimizationMode}:
                            </span>
                            <span className="text-gray-700">{movement.optimizationNote}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mode-Specific Optimization Controls */}
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Movement Optimization</h3>
                <div className={`px-3 py-1 text-xs rounded-full ${movementStats.bgColor} ${movementStats.modeColor} font-medium`}>
                  {optimizationMode} Algorithm Active
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-6">
                {optimizationMode === 'Time Optimal' && (
                  <>
                    <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">12.3 min</div>
                      <div className="text-sm text-gray-600">Avg Time Saved</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">97%</div>
                      <div className="text-sm text-gray-600">Route Efficiency</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">1.8 km</div>
                      <div className="text-sm text-gray-600">Distance Optimized</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-2xl font-bold text-orange-600 mb-1">62 min</div>
                      <div className="text-sm text-gray-600">Delays Prevented</div>
                    </div>
                  </>
                )}
                
                {optimizationMode === 'Energy Efficient' && (
                  <>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">485 kWh</div>
                      <div className="text-sm text-gray-600">Energy Saved</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">89%</div>
                      <div className="text-sm text-gray-600">Efficiency Rate</div>
                    </div>
                    <div className="text-center p-4 bg-teal-50 rounded-lg border border-teal-200">
                      <div className="text-2xl font-bold text-teal-600 mb-1">34%</div>
                      <div className="text-sm text-gray-600">CO₂ Reduction</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">28%</div>
                      <div className="text-sm text-gray-600">Regen Braking</div>
                    </div>
                  </>
                )}
                
                {optimizationMode === 'Distance Minimal' && (
                  <>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">3.2 km</div>
                      <div className="text-sm text-gray-600">Distance Saved</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-2xl font-bold text-orange-600 mb-1">92%</div>
                      <div className="text-sm text-gray-600">Path Efficiency</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">18%</div>
                      <div className="text-sm text-gray-600">Wear Reduction</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">35 min</div>
                      <div className="text-sm text-gray-600">Travel Time Saved</div>
                    </div>
                  </>
                )}
                
                {optimizationMode === 'Load Balanced' && (
                  <>
                    <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-2xl font-bold text-orange-600 mb-1">94%</div>
                      <div className="text-sm text-gray-600">Load Distribution</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">4.2 hrs</div>
                      <div className="text-sm text-gray-600">Avg Operator Load</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">85%</div>
                      <div className="text-sm text-gray-600">Resource Utilization</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">45 min</div>
                      <div className="text-sm text-gray-600">Downtime Balanced</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Movement Analytics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Movement Trends</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Peak Hours (05:00-07:00)</span>
                    <span className="font-medium text-gray-900">12 movements</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Off-Peak (22:00-05:00)</span>
                    <span className="font-medium text-gray-900">8 movements</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Maintenance Window</span>
                    <span className="font-medium text-gray-900">4 movements</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">On-Time Performance</span>
                    <span className="font-medium text-green-600">96.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Average Delay</span>
                    <span className="font-medium text-gray-900">2.1 minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Energy Efficiency</span>
                    <span className="font-medium text-green-600">94.2%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Movement Tracking */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Real-time Movement Tracking</h3>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Active Movement</h4>
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">TS-010: STABLE-02 → IBL-02</div>
                    <div className="text-sm font-medium text-blue-600">Driver B | Started 02:30</div>
                    <div className="text-sm text-gray-600">Progress: 75% | ETA: 02:42</div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Next Scheduled</h4>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">TS-022: IBL-03 → Track-03</div>
                    <div className="text-sm font-medium text-green-600">Driver A | Starts 02:45</div>
                    <div className="text-sm text-gray-600">Estimated: 15 minutes</div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Pending Review</h4>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">TS-016: Track-04 → WASH-02</div>
                    <div className="text-sm font-medium text-yellow-600">Driver C | Awaiting clearance</div>
                    <div className="text-sm text-gray-600">Scheduled: 03:15</div>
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