import { useState } from 'react';
import { Check, Info, Calendar, X, Grid3X3, BarChart3, Wrench, Award, Palette, Loader2 } from 'lucide-react';
import kmrlLogo from 'figma:asset/3d269cc23e88cfdeab63ae71c9863712f8895b58.png';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Toaster } from './components/ui/toaster';
import { toast } from 'sonner@2.0.3';
import { FleetOverview } from './components/FleetOverview';
import { InductionPlanner } from './components/InductionPlanner';
import { MaintenanceManagement } from './components/MaintenanceManagement';
import { FitnessCertificates } from './components/FitnessCertificates';
import { TrainShunting } from './components/TrainShunting';
import { BrandingLiveryManagement } from './components/BrandingLiveryManagement';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'fleet' | 'induction' | 'maintenance' | 'fitness' | 'shunting' | 'branding'>('dashboard');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
    
    toast.success("Dashboard refreshed successfully", {
      description: "All data has been updated with the latest information.",
      duration: 3000,
    });
  };

  const handleFleetOverviewClick = () => {
    setCurrentView('fleet');
  };

  const handleInductionPlannerClick = () => {
    setCurrentView('induction');
  };

  const handleMaintenanceClick = () => {
    setCurrentView('maintenance');
  };

  const handleFitnessClick = () => {
    setCurrentView('fitness');
  };

  const handleTrainShuntingClick = () => {
    setCurrentView('shunting');
  };

  const handleBrandingClick = () => {
    setCurrentView('branding');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  if (currentView === 'fleet') {
    return <FleetOverview onBack={handleBackToDashboard} />;
  }

  if (currentView === 'induction') {
    return <InductionPlanner onBack={handleBackToDashboard} />;
  }

  if (currentView === 'maintenance') {
    return <MaintenanceManagement onBack={handleBackToDashboard} />;
  }

  if (currentView === 'fitness') {
    return <FitnessCertificates onBack={handleBackToDashboard} />;
  }

  if (currentView === 'shunting') {
    return <TrainShunting onBack={handleBackToDashboard} />;
  }

  if (currentView === 'branding') {
    return <BrandingLiveryManagement onBack={handleBackToDashboard} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-4">
          <img 
            src={kmrlLogo} 
            alt="KMRL Metro Logo" 
            className="w-10 h-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Metro Train Dashboard</h1>
            <p className="text-sm text-gray-600">Kochi Metro Rail Limited</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm text-gray-600">Current Time (IST)</div>
            <div className="font-semibold text-gray-900">12/9/2025, 8:38:34 pm</div>
          </div>
          <Button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
          >
            {isRefreshing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              'Refresh'
            )}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-lg py-16 px-8 mb-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Intelligent Train Induction Planning</h2>
          <p className="text-blue-100 text-lg max-w-4xl mx-auto">
            Algorithm-driven decision support for 25 four-car trainsets with real-time optimization across six critical variables
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Fleet Availability</div>
                <div className="text-3xl font-bold text-green-600">92.8%</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Punctuality KPI</div>
                <div className="text-3xl font-bold text-blue-600">99.2%</div>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Active Trainsets</div>
                <div className="text-3xl font-bold text-gray-900">23/25</div>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Maintenance Queue</div>
                <div className="text-3xl font-bold text-red-600">2</div>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* System Modules */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">System Modules</h3>
          <div className="grid grid-cols-3 gap-6">
            {/* Fleet Overview */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleFleetOverviewClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Grid3X3 className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Fleet Overview</h3>
                  <p className="text-sm text-blue-600 mb-3">Real-time trainset status</p>
                  <p className="text-sm text-gray-600">
                    Monitor all 25 trainsets with live status, location, and operational metrics in a unified dashboard view.
                  </p>
                </div>
              </div>
            </Card>

            {/* Induction Planner */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleInductionPlannerClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Induction Planner</h3>
                  <p className="text-sm text-green-600 mb-3">AI-driven scheduling</p>
                  <p className="text-sm text-gray-600">
                    Algorithm-based decision support for nightly induction planning with multi-objective optimization.
                  </p>
                </div>
              </div>
            </Card>

            {/* Maintenance */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleMaintenanceClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Maintenance</h3>
                  <p className="text-sm text-orange-600 mb-3">Predictive maintenance</p>
                  <p className="text-sm text-gray-600">
                    Track maintenance schedules, work orders, and IBL operations with real-time bay occupancy status.
                  </p>
                </div>
              </div>
            </Card>

            {/* Fitness Certificates */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleFitnessClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Fitness Certificates</h3>
                  <p className="text-sm text-purple-600 mb-3">Compliance monitoring</p>
                  <p className="text-sm text-gray-600">
                    Monitor fitness certificate status across Rolling Stock, Signalling, and Telecom departments.
                  </p>
                </div>
              </div>
            </Card>

            {/* Branding */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleBrandingClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-pink-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Branding</h3>
                  <p className="text-sm text-pink-600 mb-3">Wrap exposure tracking</p>
                  <p className="text-sm text-gray-600">
                    Manage exterior wrap exposure hours and advertiser SLA compliance tracking.
                  </p>
                </div>
              </div>
            </Card>

            {/* Train Shunting */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleTrainShuntingClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-teal-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Train Shunting</h3>
                  <p className="text-sm text-teal-600 mb-3">Movement optimization</p>
                  <p className="text-sm text-gray-600">
                    Real-time depot layout monitoring with optimized shunting operations for minimal movement time.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">System Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Real-time Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">2 Alerts</span>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Last updated: 8:38:34 pm
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}