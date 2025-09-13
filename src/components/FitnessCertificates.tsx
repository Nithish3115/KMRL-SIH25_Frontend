import { useState } from 'react';
import { ArrowLeft, Check, Clock, AlertTriangle, Calendar, Download, Eye, Grid3X3, Wrench, Zap, Activity, X } from 'lucide-react';
import { Button } from './ui/button';

export function FitnessCertificates({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Certificate Tracker');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');

  // Fitness certificate data based on the provided images
  const certificateData = [
    {
      id: 'TS-001',
      trainset: 'Reliance Jio',
      rsStatus: 'Valid',
      rsExpiry: '20/03/2024',
      sigStatus: 'Valid', 
      sigExpiry: '25/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '18/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 12,
      lastInspection: '15/02/2024'
    },
    {
      id: 'TS-002',
      trainset: 'Kerala Tourism',
      rsStatus: 'Valid',
      rsExpiry: '25/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '30/03/2024', 
      telecomStatus: 'Valid',
      telecomExpiry: '22/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 17,
      lastInspection: '18/02/2024'
    },
    {
      id: 'TS-003',
      trainset: 'Coca Cola',
      rsStatus: 'Expired',
      rsExpiry: '10/02/2024',
      sigStatus: 'Expiring',
      sigExpiry: '15/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '20/03/2024',
      overallStatus: 'Expired',
      daysTillExpiry: -3,
      lastInspection: '25/01/2024'
    },
    {
      id: 'TS-004',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '15/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '10/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '12/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 42,
      lastInspection: '22/02/2024'
    },
    {
      id: 'TS-005',
      trainset: 'Flipkart',
      rsStatus: 'Expiring',
      rsExpiry: '18/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '25/03/2024',
      telecomStatus: 'Expiring',
      telecomExpiry: '16/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 5,
      lastInspection: '12/02/2024'
    },
    {
      id: 'TS-006',
      trainset: 'Amazon',
      rsStatus: 'Valid',
      rsExpiry: '28/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '02/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '30/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 15,
      lastInspection: '19/02/2024'
    },
    {
      id: 'TS-007',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '22/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '28/03/2024',
      telecomStatus: 'Valid', 
      telecomExpiry: '24/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 11,
      lastInspection: '16/02/2024'
    },
    {
      id: 'TS-008',
      trainset: 'HDFC Bank',
      rsStatus: 'Valid',
      rsExpiry: '12/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '15/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '10/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 39,
      lastInspection: '21/02/2024'
    },
    {
      id: 'TS-009',
      trainset: 'Tata Motors',
      rsStatus: 'Valid',
      rsExpiry: '16/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '20/03/2024',
      telecomStatus: 'Expiring',
      telecomExpiry: '14/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 3,
      lastInspection: '14/02/2024'
    },
    {
      id: 'TS-010',
      trainset: 'Standard',
      rsStatus: 'Expired',
      rsExpiry: '05/02/2024',
      sigStatus: 'Expired',
      sigExpiry: '08/02/2024',
      telecomStatus: 'Expired',
      telecomExpiry: '06/02/2024',
      overallStatus: 'Expired',
      daysTillExpiry: -8,
      lastInspection: '28/01/2024'
    },
    {
      id: 'TS-011',
      trainset: 'Samsung',
      rsStatus: 'Valid',
      rsExpiry: '24/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '26/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '22/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 13,
      lastInspection: '17/02/2024'
    },
    {
      id: 'TS-012',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '19/03/2024',
      sigStatus: 'Expiring',
      sigExpiry: '15/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '21/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 4,
      lastInspection: '13/02/2024'
    },
    {
      id: 'TS-013',
      trainset: 'Mahindra',
      rsStatus: 'Valid',
      rsExpiry: '20/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '18/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '22/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 47,
      lastInspection: '24/02/2024'
    },
    {
      id: 'TS-014',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '15/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '18/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '16/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 5,
      lastInspection: '11/02/2024'
    },
    {
      id: 'TS-015',
      trainset: 'Samsung',
      rsStatus: 'Valid',
      rsExpiry: '30/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '02/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '28/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 17,
      lastInspection: '25/02/2024'
    },
    {
      id: 'TS-016',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '26/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '28/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '24/03/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 13,
      lastInspection: '20/02/2024'
    },
    {
      id: 'TS-017',
      trainset: 'LG Electronics',
      rsStatus: 'Valid',
      rsExpiry: '01/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '05/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '03/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 20,
      lastInspection: '26/02/2024'
    },
    {
      id: 'TS-018',
      trainset: 'Standard',
      rsStatus: 'Expiring',
      rsExpiry: '14/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '18/03/2024',
      telecomStatus: 'Expiring',
      telecomExpiry: '12/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 1,
      lastInspection: '10/02/2024'
    },
    {
      id: 'TS-019',
      trainset: 'Airtel',
      rsStatus: 'Valid',
      rsExpiry: '02/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '06/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '04/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 21,
      lastInspection: '27/02/2024'
    },
    {
      id: 'TS-020',
      trainset: 'Standard',
      rsStatus: 'Expiring',
      rsExpiry: '13/03/2024',
      sigStatus: 'Valid',
      sigExpiry: '17/03/2024',
      telecomStatus: 'Expiring',
      telecomExpiry: '11/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 0,
      lastInspection: '09/02/2024'
    },
    {
      id: 'TS-021',
      trainset: 'Bajaj Auto',
      rsStatus: 'Valid',
      rsExpiry: '05/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '08/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '06/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 24,
      lastInspection: '28/02/2024'
    },
    {
      id: 'TS-022',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '12/03/2024',
      sigStatus: 'Expiring',
      sigExpiry: '14/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '16/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 1,
      lastInspection: '08/02/2024'
    },
    {
      id: 'TS-023',
      trainset: 'Vodafone Idea',
      rsStatus: 'Valid',
      rsExpiry: '06/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '10/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '08/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 25,
      lastInspection: '01/03/2024'
    },
    {
      id: 'TS-024',
      trainset: 'Standard',
      rsStatus: 'Valid',
      rsExpiry: '11/03/2024',
      sigStatus: 'Expiring',
      sigExpiry: '13/03/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '15/03/2024',
      overallStatus: 'Expiring',
      daysTillExpiry: 0,
      lastInspection: '07/02/2024'
    },
    {
      id: 'TS-025',
      trainset: 'Hero MotoCorp',
      rsStatus: 'Valid',
      rsExpiry: '08/04/2024',
      sigStatus: 'Valid',
      sigExpiry: '12/04/2024',
      telecomStatus: 'Valid',
      telecomExpiry: '10/04/2024',
      overallStatus: 'Valid',
      daysTillExpiry: 27,
      lastInspection: '02/03/2024'
    }
  ];

  // Expiry alerts data
  const expiryAlerts = [
    {
      id: 'TS-020',
      trainset: 'Standard',
      department: 'Telecom',
      expiry: '11/03/2024',
      daysLeft: 0,
      priority: 'Critical'
    },
    {
      id: 'TS-024',
      trainset: 'Standard', 
      department: 'Rolling Stock',
      expiry: '11/03/2024',
      daysLeft: 0,
      priority: 'Critical'
    },
    {
      id: 'TS-018',
      trainset: 'Standard',
      department: 'Telecom',
      expiry: '12/03/2024',
      daysLeft: 1,
      priority: 'High'
    },
    {
      id: 'TS-022',
      trainset: 'Standard',
      department: 'Rolling Stock',
      expiry: '12/03/2024',
      daysLeft: 1,
      priority: 'High'
    },
    {
      id: 'TS-009',
      trainset: 'Tata Motors',
      department: 'Telecom',
      expiry: '14/03/2024',
      daysLeft: 3,
      priority: 'Medium'
    },
    {
      id: 'TS-012',
      trainset: 'Standard',
      department: 'Signalling',
      expiry: '15/03/2024',
      daysLeft: 4,
      priority: 'Medium'
    }
  ];

  // Department status data
  const departmentStatus = [
    {
      department: 'Rolling Stock',
      total: 25,
      valid: 20,
      expiring: 3,
      expired: 2,
      avgValidity: '45 days',
      pendingInspections: 4,
      lastUpdate: '12/03/2024 - 2:30 PM'
    },
    {
      department: 'Signalling',
      total: 25,
      valid: 22,
      expiring: 2,
      expired: 1,
      avgValidity: '52 days',
      pendingInspections: 2,
      lastUpdate: '12/03/2024 - 1:45 PM'
    },
    {
      department: 'Telecom',
      total: 25,
      valid: 18,
      expiring: 5,
      expired: 2,
      avgValidity: '38 days',
      pendingInspections: 6,
      lastUpdate: '12/03/2024 - 3:15 PM'
    }
  ];

  // Individual certificate data for department filtering
  const individualCertificates = [
    // Rolling Stock Certificates
    { id: 'FC-RS-001', trainset: 'TS-001', department: 'ROLLING STOCK', type: 'Brake System Clearance', issuedBy: 'Ravi Kumar', expiryDate: '2024-03-20', status: 'VALID', daysRemaining: 34 },
    { id: 'FC-RS-003', trainset: 'TS-003', department: 'ROLLING STOCK', type: 'Emergency Brake Test', issuedBy: 'Vinod Thomas', expiryDate: '2024-02-10', status: 'EXPIRING', daysRemaining: 15 },
    { id: 'FC-RS-010', trainset: 'TS-010', department: 'ROLLING STOCK', type: 'Traction System', issuedBy: 'Deepak Menon', expiryDate: '2024-02-08', status: 'EXPIRED', daysRemaining: -3 },
    
    // Signalling Certificates  
    { id: 'FC-SG-001', trainset: 'TS-001', department: 'SIGNALLING', type: 'ATP System Certification', issuedBy: 'Suresh Nair', expiryDate: '2024-03-25', status: 'VALID', daysRemaining: 39 },
    { id: 'FC-SG-003', trainset: 'TS-003', department: 'SIGNALLING', type: 'Door Safety System', issuedBy: 'Priya Sharma', expiryDate: '2024-02-15', status: 'EXPIRING', daysRemaining: 20 },
    
    // Telecom Certificates
    { id: 'FC-TC-001', trainset: 'TS-001', department: 'TELECOM', type: 'Radio Communication', issuedBy: 'Anil Jose', expiryDate: '2024-03-18', status: 'VALID', daysRemaining: 32 },
    { id: 'FC-TC-010', trainset: 'TS-010', department: 'TELECOM', type: 'CCTV System Check', issuedBy: 'Rajesh Kumar', expiryDate: '2024-02-05', status: 'EXPIRED', daysRemaining: -8 }
  ];

  // Filter certificates based on selected department
  const getFilteredCertificates = () => {
    if (departmentFilter === 'All Departments') {
      return individualCertificates;
    }
    return individualCertificates.filter(cert => cert.department === departmentFilter.toUpperCase());
  };

  const filteredCertificates = getFilteredCertificates();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Valid': return 'text-green-600';
      case 'Expiring': return 'text-orange-600';
      case 'Expired': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Valid': return 'bg-green-100 text-green-800';
      case 'Expiring': return 'bg-orange-100 text-orange-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      default: return 'bg-green-500';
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
          <h1 className="text-xl font-semibold text-gray-900">Fitness Certificates</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Multi-Department Integration</span>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + New Inspection
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Certificate Tracker', 'Expiry Alerts', 'Department Status'].map((tab) => (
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
            {activeTab === 'Certificate Tracker' && (
              <div className="flex items-center gap-3">
                <select 
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
                >
                  <option value="All Departments">All Departments</option>
                  <option value="Rolling Stock">Rolling Stock</option>
                  <option value="Signalling">Signalling</option>
                  <option value="Telecom">Telecom</option>
                </select>
              </div>
            )}
            <div className="text-sm text-gray-500">Last Sync: 2:30 PM</div>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Certificate Tracker' ? (
          /* Certificate Tracker */
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Trainsets</div>
                    <div className="text-3xl font-bold text-gray-900">25</div>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Grid3X3 className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Valid Certificates</div>
                    <div className="text-3xl font-bold text-green-600">18</div>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Expiring Soon</div>
                    <div className="text-3xl font-bold text-orange-600">5</div>
                  </div>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Expired</div>
                    <div className="text-3xl font-bold text-red-600">2</div>
                  </div>
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Filtered Certificates Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Fitness Certificates ({filteredCertificates.length} items)
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Multi-department clearances</span>
              </div>
            </div>

            {/* Certificate Table */}
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <div className="grid grid-cols-8 items-center gap-4">
                  <h4 className="font-medium text-gray-900">Certificate</h4>
                  <h4 className="font-medium text-gray-900">Trainset</h4>
                  <h4 className="font-medium text-gray-900">Department</h4>
                  <h4 className="font-medium text-gray-900">Type</h4>
                  <h4 className="font-medium text-gray-900">Issued By</h4>
                  <h4 className="font-medium text-gray-900">Expiry Date</h4>
                  <h4 className="font-medium text-gray-900">Status</h4>
                  <h4 className="font-medium text-gray-900">Actions</h4>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredCertificates.map((cert) => (
                  <div key={cert.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="grid grid-cols-8 items-center gap-4">
                      {/* Certificate ID */}
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          cert.department === 'ROLLING STOCK' ? 'bg-blue-500' :
                          cert.department === 'SIGNALLING' ? 'bg-green-500' :
                          'bg-purple-500'
                        }`}></div>
                        <span className="font-medium text-gray-900">{cert.id}</span>
                      </div>

                      {/* Trainset */}
                      <div className="font-medium text-blue-600">{cert.trainset}</div>

                      {/* Department */}
                      <div className={`font-medium ${
                        cert.department === 'ROLLING STOCK' ? 'text-blue-600' :
                        cert.department === 'SIGNALLING' ? 'text-green-600' :
                        'text-purple-600'
                      }`}>
                        {cert.department}
                      </div>

                      {/* Type */}
                      <div className="text-sm text-gray-700">{cert.type}</div>

                      {/* Issued By */}
                      <div className="text-sm text-gray-700">{cert.issuedBy}</div>

                      {/* Expiry Date */}
                      <div className="text-sm">
                        <div className="text-gray-900">{cert.expiryDate}</div>
                        <div className={`text-xs ${
                          cert.daysRemaining < 0 ? 'text-red-600' :
                          cert.daysRemaining <= 30 ? 'text-orange-600' :
                          'text-gray-500'
                        }`}>
                          {cert.daysRemaining < 0 ? `Expired ${Math.abs(cert.daysRemaining)} days ago` :
                           `${cert.daysRemaining} days remaining`}
                        </div>
                      </div>

                      {/* Status */}
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${
                          cert.status === 'VALID' ? 'bg-green-100 text-green-800' :
                          cert.status === 'EXPIRING' ? 'bg-orange-100 text-orange-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {cert.status}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" className="p-2">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="p-2">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="p-2">
                          <AlertTriangle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'Expiry Alerts' ? (
          /* Expiry Alerts */
          <div className="space-y-6">
            {/* Alert Summary */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-red-600 mb-1">Critical Alerts</div>
                    <div className="text-3xl font-bold text-red-600">2</div>
                    <div className="text-xs text-red-500 mt-1">Expired Today</div>
                  </div>
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-orange-600 mb-1">High Priority</div>
                    <div className="text-3xl font-bold text-orange-600">2</div>
                    <div className="text-xs text-orange-500 mt-1">Expiring in 1-2 days</div>
                  </div>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-yellow-600 mb-1">Medium Priority</div>
                    <div className="text-3xl font-bold text-yellow-600">2</div>
                    <div className="text-xs text-yellow-500 mt-1">Expiring in 3-7 days</div>
                  </div>
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Alert List */}
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
              </div>
              
              <div className="p-6 space-y-4">
                {expiryAlerts.map((alert) => (
                  <div 
                    key={`${alert.id}-${alert.department}`} 
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.priority === 'Critical' ? 'border-red-500 bg-red-50' :
                      alert.priority === 'High' ? 'border-orange-500 bg-orange-50' :
                      'border-yellow-500 bg-yellow-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`w-3 h-3 rounded-full mt-2 ${getPriorityColor(alert.priority)}`}></div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">{alert.id} - {alert.trainset}</h4>
                            <span className={`px-2 py-1 text-xs font-semibold rounded ${
                              alert.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                              alert.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {alert.priority}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">
                            <span className="font-medium">{alert.department}</span> certificate expires on <span className="font-medium">{alert.expiry}</span>
                          </div>
                          <div className="text-sm text-gray-500">
                            {alert.daysLeft === 0 ? 'Expires today' : `${alert.daysLeft} day${alert.daysLeft > 1 ? 's' : ''} remaining`}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          Schedule Inspection
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Department Status */
          <div className="space-y-6">
            {/* Department Cards */}
            <div className="grid grid-cols-3 gap-6">
              {departmentStatus.map((dept) => (
                <div key={dept.department} className="bg-white rounded-lg border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{dept.department}</h3>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      dept.department === 'Rolling Stock' ? 'bg-blue-100' :
                      dept.department === 'Signalling' ? 'bg-green-100' :
                      'bg-purple-100'
                    }`}>
                      {dept.department === 'Rolling Stock' ? <Wrench className="w-5 h-5 text-blue-600" /> :
                       dept.department === 'Signalling' ? <Zap className="w-5 h-5 text-green-600" /> :
                       <Activity className="w-5 h-5 text-purple-600" />}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{dept.valid}</div>
                        <div className="text-xs text-gray-500">Valid</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{dept.expiring}</div>
                        <div className="text-xs text-gray-500">Expiring</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">{dept.expired}</div>
                        <div className="text-xs text-gray-500">Expired</div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-l-full" 
                        style={{ width: `${(dept.valid / dept.total) * 100}%` }}
                      ></div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Validity:</span>
                        <span className="font-medium text-gray-900">{dept.avgValidity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pending Inspections:</span>
                        <span className="font-medium text-gray-900">{dept.pendingInspections}</span>
                      </div>
                      <div className="text-xs text-gray-500 border-t pt-2">
                        Last Update: {dept.lastUpdate}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <Button size="sm" variant="outline" className="w-full">
                      View Department Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Department Performance Chart */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Performance Overview</h3>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">80%</div>
                      <div className="text-xs text-blue-600">Compliance</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Rolling Stock</div>
                  <div className="text-xs text-gray-500">20/25 Trainsets Valid</div>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">88%</div>
                      <div className="text-xs text-green-600">Compliance</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Signalling</div>
                  <div className="text-xs text-gray-500">22/25 Trainsets Valid</div>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">72%</div>
                      <div className="text-xs text-purple-600">Compliance</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Telecom</div>
                  <div className="text-xs text-gray-500">18/25 Trainsets Valid</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}