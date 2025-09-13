import { useState } from 'react';
import { ArrowLeft, Calendar, Loader2, Grid3X3, Check, Download, AlertTriangle, Play, Settings, Target } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface InductionTrainset {
  id: string;
  name: string;
  status: 'Active' | 'Maintenance' | 'Standby' | 'Cleaning';
  location: string;
  route: string;
  mileage: string;
  fitnessExpiry: string;
  nextMaintenance: string;
  lastInduction: string;
  inductionScore: number;
  maintenanceScore: number;
  fitnessScore: number;
  brandingScore: number;
  totalScore: number;
  priority: 'High' | 'Medium' | 'Low';
  conflicts: number;
  jobCards: number;
  estimatedDuration: string;
  recommendedSlot: string;
}

const inductionData: InductionTrainset[] = [
  { id: 'TS-001', name: 'Reliance Jio', status: 'Active', location: 'Aluva', route: 'Aluva - Thripunithura', mileage: '137,450 km', fitnessExpiry: '20/3/2024', nextMaintenance: '15/2/2024', lastInduction: '12/1/2024', inductionScore: 85, maintenanceScore: 92, fitnessScore: 78, brandingScore: 88, totalScore: 343, priority: 'High', conflicts: 0, jobCards: 3, estimatedDuration: '4h 30m', recommendedSlot: 'Bay 1 - 22:00' },
  { id: 'TS-002', name: 'Kerala Tourism', status: 'Active', location: 'Kerala Tourism', route: 'Thripunithura - Aluva', mileage: '134,220 km', fitnessExpiry: '25/3/2024', nextMaintenance: '18/2/2024', lastInduction: '10/1/2024', inductionScore: 92, maintenanceScore: 86, fitnessScore: 91, brandingScore: 84, totalScore: 353, priority: 'High', conflicts: 1, jobCards: 2, estimatedDuration: '3h 45m', recommendedSlot: 'Bay 2 - 22:30' },
  { id: 'TS-003', name: 'Coca Cola', status: 'Maintenance', location: 'Coca Cola', route: 'IBL Bay 1', mileage: '156,780 km', fitnessExpiry: '10/2/2024', nextMaintenance: '25/1/2024', lastInduction: '8/1/2024', inductionScore: 95, maintenanceScore: 98, fitnessScore: 45, brandingScore: 92, totalScore: 330, priority: 'High', conflicts: 0, jobCards: 8, estimatedDuration: '6h 15m', recommendedSlot: 'Bay 3 - 23:00' },
  { id: 'TS-004', name: 'Standard', status: 'Standby', location: 'Standard', route: 'Muttom Depot', mileage: '98,340 km', fitnessExpiry: '15/4/2024', nextMaintenance: '22/2/2024', lastInduction: '15/1/2024', inductionScore: 72, maintenanceScore: 65, fitnessScore: 95, brandingScore: 78, totalScore: 310, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 15m', recommendedSlot: 'Bay 4 - 01:00' },
  { id: 'TS-005', name: 'Flipkart', status: 'Active', location: 'Flipkart', route: 'Kaloor - JLN Stadium', mileage: '145,670 km', fitnessExpiry: '18/3/2024', nextMaintenance: '12/2/2024', lastInduction: '11/1/2024', inductionScore: 88, maintenanceScore: 90, fitnessScore: 82, brandingScore: 85, totalScore: 345, priority: 'High', conflicts: 2, jobCards: 4, estimatedDuration: '5h 00m', recommendedSlot: 'Bay 1 - 02:30' },
  { id: 'TS-006', name: 'Amazon', status: 'Cleaning', location: 'Amazon', route: 'Cleaning Bay 2', mileage: '112,890 km', fitnessExpiry: '28/3/2024', nextMaintenance: '19/2/2024', lastInduction: '9/1/2024', inductionScore: 76, maintenanceScore: 74, fitnessScore: 89, brandingScore: 81, totalScore: 320, priority: 'Medium', conflicts: 0, jobCards: 2, estimatedDuration: '3h 30m', recommendedSlot: 'Bay 2 - 03:00' },
  { id: 'TS-007', name: 'Standard', status: 'Active', location: 'Standard', route: 'Edappally - MG Road', mileage: '139,450 km', fitnessExpiry: '22/3/2024', nextMaintenance: '16/2/2024', lastInduction: '7/1/2024', inductionScore: 91, maintenanceScore: 87, fitnessScore: 85, brandingScore: 79, totalScore: 342, priority: 'High', conflicts: 1, jobCards: 3, estimatedDuration: '4h 15m', recommendedSlot: 'Bay 3 - 03:30' },
  { id: 'TS-008', name: 'HDFC Bank', status: 'Standby', location: 'HDFC Bank', route: 'Muttom Depot', mileage: '105,240 km', fitnessExpiry: '12/4/2024', nextMaintenance: '21/2/2024', lastInduction: '14/1/2024', inductionScore: 68, maintenanceScore: 71, fitnessScore: 94, brandingScore: 76, totalScore: 309, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 45m', recommendedSlot: 'Bay 4 - 04:15' },
  { id: 'TS-009', name: 'Tata Motors', status: 'Active', location: 'Tata Motors', route: 'MG Road - Maharajas', mileage: '148,920 km', fitnessExpiry: '16/3/2024', nextMaintenance: '14/2/2024', lastInduction: '6/1/2024', inductionScore: 89, maintenanceScore: 93, fitnessScore: 79, brandingScore: 87, totalScore: 348, priority: 'High', conflicts: 0, jobCards: 5, estimatedDuration: '5h 30m', recommendedSlot: 'Bay 1 - 05:00' },
  { id: 'TS-010', name: 'Standard', status: 'Maintenance', location: 'Standard', route: 'IBL Bay 3', mileage: '162,340 km', fitnessExpiry: '5/2/2024', nextMaintenance: '28/1/2024', lastInduction: '5/1/2024', inductionScore: 96, maintenanceScore: 99, fitnessScore: 38, brandingScore: 89, totalScore: 322, priority: 'High', conflicts: 3, jobCards: 12, estimatedDuration: '8h 00m', recommendedSlot: 'Bay 2 - 06:00' },
  { id: 'TS-011', name: 'Samsung', status: 'Active', location: 'Samsung', route: 'Maharajas - Ernakulam South', mileage: '131,560 km', fitnessExpiry: '24/3/2024', nextMaintenance: '17/2/2024', lastInduction: '13/1/2024', inductionScore: 83, maintenanceScore: 81, fitnessScore: 86, brandingScore: 90, totalScore: 340, priority: 'High', conflicts: 1, jobCards: 3, estimatedDuration: '4h 00m', recommendedSlot: 'Bay 3 - 07:00' },
  { id: 'TS-012', name: 'Standard', status: 'Active', location: 'Standard', route: 'Ernakulam South - Kadavanthra', mileage: '124,780 km', fitnessExpiry: '19/3/2024', nextMaintenance: '13/2/2024', lastInduction: '12/1/2024', inductionScore: 87, maintenanceScore: 89, fitnessScore: 83, brandingScore: 77, totalScore: 336, priority: 'High', conflicts: 2, jobCards: 4, estimatedDuration: '4h 45m', recommendedSlot: 'Bay 4 - 07:30' },
  { id: 'TS-013', name: 'Mahindra', status: 'Standby', location: 'Mahindra', route: 'Muttom Depot', mileage: '85,670 km', fitnessExpiry: '20/4/2024', nextMaintenance: '24/2/2024', lastInduction: '16/1/2024', inductionScore: 62, maintenanceScore: 58, fitnessScore: 97, brandingScore: 74, totalScore: 291, priority: 'Low', conflicts: 0, jobCards: 0, estimatedDuration: '1h 30m', recommendedSlot: 'Bay 1 - 08:00' },
  { id: 'TS-014', name: 'Standard', status: 'Active', location: 'Standard', route: 'Kadavanthra - Palarivattom', mileage: '142,330 km', fitnessExpiry: '15/3/2024', nextMaintenance: '11/2/2024', lastInduction: '4/1/2024', inductionScore: 94, maintenanceScore: 91, fitnessScore: 80, brandingScore: 82, totalScore: 347, priority: 'High', conflicts: 1, jobCards: 6, estimatedDuration: '5h 45m', recommendedSlot: 'Bay 2 - 08:30' },
  { id: 'TS-015', name: 'Samsung', status: 'Active', location: 'Samsung', route: 'Palarivattom - Edappally', mileage: '138,920 km', fitnessExpiry: '30/3/2024', nextMaintenance: '25/2/2024', lastInduction: '17/1/2024', inductionScore: 78, maintenanceScore: 76, fitnessScore: 88, brandingScore: 93, totalScore: 335, priority: 'Medium', conflicts: 0, jobCards: 2, estimatedDuration: '3h 15m', recommendedSlot: 'Bay 3 - 09:15' },
  { id: 'TS-016', name: 'Standard', status: 'Cleaning', location: 'Standard', route: 'Cleaning Bay 1', mileage: '116,450 km', fitnessExpiry: '26/3/2024', nextMaintenance: '20/2/2024', lastInduction: '18/1/2024', inductionScore: 71, maintenanceScore: 73, fitnessScore: 87, brandingScore: 75, totalScore: 306, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 30m', recommendedSlot: 'Bay 4 - 10:00' },
  { id: 'TS-017', name: 'LG Electronics', status: 'Active', location: 'LG Electronics', route: 'JLN Stadium - Kaloor', mileage: '135,670 km', fitnessExpiry: '1/4/2024', nextMaintenance: '26/2/2024', lastInduction: '19/1/2024', inductionScore: 74, maintenanceScore: 72, fitnessScore: 91, brandingScore: 86, totalScore: 323, priority: 'Medium', conflicts: 1, jobCards: 2, estimatedDuration: '3h 00m', recommendedSlot: 'Bay 1 - 10:30' },
  { id: 'TS-018', name: 'Standard', status: 'Active', location: 'Standard', route: 'Lissie - Town Hall', mileage: '141,230 km', fitnessExpiry: '14/3/2024', nextMaintenance: '10/2/2024', lastInduction: '3/1/2024', inductionScore: 93, maintenanceScore: 95, fitnessScore: 77, brandingScore: 80, totalScore: 345, priority: 'High', conflicts: 2, jobCards: 7, estimatedDuration: '6h 30m', recommendedSlot: 'Bay 2 - 11:00' },
  { id: 'TS-019', name: 'Airtel', status: 'Active', location: 'Airtel', route: 'Town Hall - MG Road', mileage: '129,890 km', fitnessExpiry: '2/4/2024', nextMaintenance: '27/2/2024', lastInduction: '20/1/2024', inductionScore: 69, maintenanceScore: 67, fitnessScore: 92, brandingScore: 89, totalScore: 317, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 00m', recommendedSlot: 'Bay 3 - 11:30' },
  { id: 'TS-020', name: 'Standard', status: 'Active', location: 'Standard', route: 'Aluva - Companypady', mileage: '147,560 km', fitnessExpiry: '13/3/2024', nextMaintenance: '9/2/2024', lastInduction: '2/1/2024', inductionScore: 95, maintenanceScore: 97, fitnessScore: 76, brandingScore: 83, totalScore: 351, priority: 'High', conflicts: 1, jobCards: 8, estimatedDuration: '7h 15m', recommendedSlot: 'Bay 4 - 12:00' },
  { id: 'TS-021', name: 'Bajaj Auto', status: 'Active', location: 'Bajaj Auto', route: 'Companypady - Ambattukavu', mileage: '133,450 km', fitnessExpiry: '5/4/2024', nextMaintenance: '28/2/2024', lastInduction: '21/1/2024', inductionScore: 66, maintenanceScore: 64, fitnessScore: 94, brandingScore: 91, totalScore: 315, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 15m', recommendedSlot: 'Bay 1 - 13:00' },
  { id: 'TS-022', name: 'Standard', status: 'Active', location: 'Standard', route: 'Ambattukavu - Muttom', mileage: '126,780 km', fitnessExpiry: '12/3/2024', nextMaintenance: '8/2/2024', lastInduction: '1/1/2024', inductionScore: 96, maintenanceScore: 98, fitnessScore: 75, brandingScore: 78, totalScore: 347, priority: 'High', conflicts: 3, jobCards: 9, estimatedDuration: '7h 30m', recommendedSlot: 'Bay 2 - 13:30' },
  { id: 'TS-023', name: 'Vodafone Idea', status: 'Active', location: 'Vodafone Idea', route: 'Muttom - Kalamassery', mileage: '144,220 km', fitnessExpiry: '6/4/2024', nextMaintenance: '1/3/2024', lastInduction: '22/1/2024', inductionScore: 73, maintenanceScore: 69, fitnessScore: 93, brandingScore: 87, totalScore: 322, priority: 'Medium', conflicts: 1, jobCards: 2, estimatedDuration: '3h 30m', recommendedSlot: 'Bay 3 - 14:00' },
  { id: 'TS-024', name: 'Standard', status: 'Active', location: 'Standard', route: 'Kalamassery - Cusat', mileage: '137,890 km', fitnessExpiry: '11/3/2024', nextMaintenance: '7/2/2024', lastInduction: '31/12/2023', inductionScore: 97, maintenanceScore: 99, fitnessScore: 74, brandingScore: 81, totalScore: 351, priority: 'High', conflicts: 2, jobCards: 10, estimatedDuration: '8h 15m', recommendedSlot: 'Bay 4 - 14:30' },
  { id: 'TS-025', name: 'Hero MotoCorp', status: 'Active', location: 'Hero MotoCorp', route: 'Cusat - Pathadipalam', mileage: '140,560 km', fitnessExpiry: '8/4/2024', nextMaintenance: '2/3/2024', lastInduction: '23/1/2024', inductionScore: 70, maintenanceScore: 68, fitnessScore: 95, brandingScore: 88, totalScore: 321, priority: 'Medium', conflicts: 0, jobCards: 1, estimatedDuration: '2h 45m', recommendedSlot: 'Bay 1 - 15:00' },
];

export function InductionPlanner({ onBack }: { onBack: () => void }) {
  const [optimizationMode, setOptimizationMode] = useState('Balanced');
  const [planningDate, setPlanningDate] = useState('13-09-2025');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentQueueData, setCurrentQueueData] = useState('Balanced');

  // Base planning matrix data
  const planningMatrixData = [
    { id: 'TS-001', score: 95, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-002', score: 92, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-003', score: 45, fitness: 'Expiring', jobCard: 'Open', branding: 'Low', mileage: 'High', cleaning: 'Unavailable', stabling: 'Poor' },
    { id: 'TS-004', score: 88, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-005', score: 78, fitness: 'Valid', jobCard: 'Pending', branding: 'High', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-006', score: 82, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Scheduled', stabling: 'Good' },
    { id: 'TS-007', score: 91, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-008', score: 85, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-009', score: 89, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-010', score: 32, fitness: 'Expired', jobCard: 'Open', branding: 'Low', mileage: 'Critical', cleaning: 'Unavailable', stabling: 'Poor' },
    { id: 'TS-011', score: 86, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-012', score: 73, fitness: 'Valid', jobCard: 'Pending', branding: 'Low', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-013', score: 94, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Low', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-014', score: 87, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-015', score: 90, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-016', score: 79, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Scheduled', stabling: 'Fair' },
    { id: 'TS-017', score: 93, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Low', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-018', score: 68, fitness: 'Expiring', jobCard: 'Pending', branding: 'Medium', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-019', score: 84, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-020', score: 71, fitness: 'Valid', jobCard: 'Pending', branding: 'Low', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-021', score: 88, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-022', score: 92, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-023', score: 81, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-024', score: 75, fitness: 'Valid', jobCard: 'Pending', branding: 'Low', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-025', score: 83, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
  ];

  // Different queue data for each optimization mode
  const queueDataByMode = {
    'Reliability First': [
      { id: 'TS-001', score: 98, priority: 'high', description: 'Highest reliability rating' },
      { id: 'TS-013', score: 97, priority: 'high', description: 'Low mileage, proven track record' },
      { id: 'TS-007', score: 95, priority: 'high', description: 'Optimal stabling, reliable service' },
      { id: 'TS-017', score: 94, priority: 'medium', description: 'Consistent performance history' },
      { id: 'TS-002', score: 93, priority: 'medium', description: 'Strong maintenance record' },
      { id: 'TS-022', score: 92, priority: 'medium', description: 'Predictable service patterns' },
      { id: 'TS-015', score: 91, priority: 'medium', description: 'Stable operational metrics' },
      { id: 'TS-009', score: 90, priority: 'medium', description: 'Good fitness & reliability' },
      { id: 'TS-004', score: 89, priority: 'low', description: 'Standard reliability metrics' },
      { id: 'TS-021', score: 88, priority: 'low', description: 'Acceptable service record' },
    ],
    'Balanced': [
      { id: 'TS-001', score: 95, priority: 'high', description: 'Optimal fitness & stabling' },
      { id: 'TS-013', score: 94, priority: 'high', description: 'Low mileage, available cleaning' },
      { id: 'TS-017', score: 93, priority: 'high', description: 'High branding priority' },
      { id: 'TS-002', score: 92, priority: 'medium', description: 'Good all-round performance' },
      { id: 'TS-022', score: 92, priority: 'medium', description: 'Balanced optimization score' },
      { id: 'TS-007', score: 91, priority: 'medium', description: 'Optimal stabling position' },
      { id: 'TS-015', score: 90, priority: 'medium', description: 'High branding, low mileage' },
      { id: 'TS-009', score: 89, priority: 'medium', description: 'Good fitness & branding' },
      { id: 'TS-004', score: 88, priority: 'low', description: 'Standard service ready' },
      { id: 'TS-021', score: 88, priority: 'low', description: 'Available for service' },
    ],
    'Cost Efficient': [
      { id: 'TS-013', score: 96, priority: 'high', description: 'Lowest operational cost' },
      { id: 'TS-008', score: 94, priority: 'high', description: 'Minimal maintenance overhead' },
      { id: 'TS-006', score: 92, priority: 'high', description: 'Cost-effective cleaning cycle' },
      { id: 'TS-021', score: 91, priority: 'medium', description: 'Low energy consumption' },
      { id: 'TS-025', score: 90, priority: 'medium', description: 'Efficient resource usage' },
      { id: 'TS-011', score: 89, priority: 'medium', description: 'Budget-friendly operations' },
      { id: 'TS-016', score: 87, priority: 'medium', description: 'Scheduled cost optimization' },
      { id: 'TS-004', score: 86, priority: 'low', description: 'Standard cost profile' },
      { id: 'TS-014', score: 85, priority: 'low', description: 'Moderate operational cost' },
      { id: 'TS-019', score: 84, priority: 'low', description: 'Acceptable cost efficiency' },
    ],
    'Branding Focus': [
      { id: 'TS-017', score: 98, priority: 'high', description: 'Premium advertiser contract' },
      { id: 'TS-015', score: 96, priority: 'high', description: 'High-visibility branding' },
      { id: 'TS-009', score: 95, priority: 'high', description: 'Brand exposure optimization' },
      { id: 'TS-001', score: 94, priority: 'medium', description: 'Strong brand partnership' },
      { id: 'TS-005', score: 93, priority: 'medium', description: 'High branding revenue' },
      { id: 'TS-023', score: 92, priority: 'medium', description: 'Brand compliance priority' },
      { id: 'TS-019', score: 91, priority: 'medium', description: 'Advertiser SLA focus' },
      { id: 'TS-002', score: 89, priority: 'low', description: 'Medium brand exposure' },
      { id: 'TS-011', score: 88, priority: 'low', description: 'Standard branding service' },
      { id: 'TS-014', score: 87, priority: 'low', description: 'Basic brand requirements' },
    ]
  };

  const conflictsData = [
    { id: 'TS-003', issue: 'Fitness certificate expired', priority: 'high' },
    { id: 'TS-010', issue: 'Critical mileage threshold', priority: 'high' },
    { id: 'TS-018', issue: 'Fitness expiring soon', priority: 'medium' },
    { id: 'TS-005', issue: 'Job card pending review', priority: 'medium' },
  ];

  // Get current recommended queue based on mode
  const recommendedQueue = queueDataByMode[currentQueueData];

  // Handle optimization mode change
  const handleOptimizationModeChange = (mode: string) => {
    setOptimizationMode(mode);
    setCurrentQueueData(mode); // Immediately update queue when mode changes
  };

  // Handle Generate Plan button click
  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update queue data to match selected optimization mode
    setCurrentQueueData(optimizationMode);
    setIsGenerating(false);
    
    // Show success toast
    toast.success(`Plan generated successfully!`, {
      description: `${optimizationMode} optimization applied to all 25 trainsets.`,
      duration: 3000,
    });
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
          <h1 className="text-xl font-semibold text-gray-900">Induction Planner</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm text-gray-600">Planning Window</div>
            <div className="font-semibold text-gray-900">21:00 - 23:00 IST</div>
          </div>
          <Button 
            onClick={handleGeneratePlan}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Plan'
            )}
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Controls Section */}
        <div className="flex items-center justify-between mb-6 bg-gray-50 px-6 py-4 rounded-lg">
          <div className="flex items-center gap-8">
            {/* Planning Date */}
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <label className="text-sm font-medium text-gray-700">Planning Date</label>
                <input 
                  type="text" 
                  value={planningDate}
                  onChange={(e) => setPlanningDate(e.target.value)}
                  className="block mt-1 px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                />
              </div>
            </div>

            {/* Optimization Mode */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">Optimization Mode</label>
              <div className="flex items-center gap-1">
                {['Reliability First', 'Balanced', 'Cost Efficient', 'Branding Focus'].map((mode) => (
                  <label key={mode} className="flex items-center">
                    <input
                      type="radio"
                      name="optimization"
                      value={mode}
                      checked={optimizationMode === mode}
                      onChange={(e) => setOptimizationMode(e.target.value)}
                      className="sr-only"
                    />
                    <span className={`px-3 py-1 text-sm cursor-pointer rounded transition-colors ${
                      mode === optimizationMode 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}>
                      {mode}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* AI Status */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">AI Optimization: Active</span>
            </div>
            <button className="text-sm text-blue-600 hover:underline">View History</button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Planning Matrix - Left Side (2/3 width) */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Planning Matrix</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Recommended</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Not Suitable</span>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Trainset</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Score</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Fitness</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Job Card</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Branding</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Mileage</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Cleaning</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Stabling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {planningMatrixData.map((trainset) => (
                      <tr key={trainset.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                              <Grid3X3 className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900">{trainset.id}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-1 text-xs font-semibold rounded ${
                            trainset.score >= 90 ? 'bg-green-100 text-green-800' :
                            trainset.score >= 80 ? 'bg-blue-100 text-blue-800' :
                            trainset.score >= 70 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {trainset.score}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.fitness === 'Valid' ? 'text-green-600' :
                            trainset.fitness === 'Expiring' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.fitness}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.jobCard === 'Closed' ? 'text-green-600' :
                            trainset.jobCard === 'Pending' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.jobCard}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.branding === 'High' ? 'text-green-600' :
                            trainset.branding === 'Medium' ? 'text-blue-600' :
                            'text-gray-600'
                          }`}>
                            {trainset.branding}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.mileage === 'Low' ? 'text-green-600' :
                            trainset.mileage === 'Medium' ? 'text-blue-600' :
                            trainset.mileage === 'High' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.mileage}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.cleaning === 'Available' ? 'text-green-600' :
                            trainset.cleaning === 'Scheduled' ? 'text-blue-600' :
                            'text-red-600'
                          }`}>
                            {trainset.cleaning}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.stabling === 'Optimal' ? 'text-green-600' :
                            trainset.stabling === 'Good' ? 'text-green-600' :
                            trainset.stabling === 'Fair' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.stabling}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mt-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Plan
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Apply Plan
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Simulate Plan
              </Button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Recommended Queue */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Recommended Queue</h3>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    optimizationMode === 'Reliability First' ? 'bg-green-100 text-green-800' :
                    optimizationMode === 'Balanced' ? 'bg-blue-100 text-blue-800' :
                    optimizationMode === 'Cost Efficient' ? 'bg-orange-100 text-orange-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {optimizationMode}
                  </span>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">AI Optimized</span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                {isGenerating ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                      <div className="text-sm text-gray-600">Generating optimized queue...</div>
                      <div className="text-xs text-gray-500 mt-1">Analyzing {optimizationMode} parameters</div>
                    </div>
                  </div>
                ) : (
                  recommendedQueue.map((item, index) => (
                    <div key={`${item.id}-${currentQueueData}`} className="flex items-center gap-3 p-3 rounded hover:bg-gray-50 transition-all duration-300">
                      <span className={`w-6 h-6 text-white text-xs rounded-full flex items-center justify-center font-medium ${
                        optimizationMode === 'Reliability First' ? 'bg-green-600' :
                        optimizationMode === 'Balanced' ? 'bg-blue-600' :
                        optimizationMode === 'Cost Efficient' ? 'bg-orange-600' :
                        'bg-purple-600'
                      }`}>
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{item.id}</div>
                        <div className="text-xs text-gray-500">{item.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">{item.score}</div>
                        <div className={`text-xs px-2 py-1 rounded ${
                          item.priority === 'high' ? 'bg-green-100 text-green-800' :
                          item.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {item.priority}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Conflicts & Alerts */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Conflicts & Alerts</h3>
                <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded">4 Issues</span>
              </div>
              <div className="p-4 space-y-3">
                {conflictsData.map((conflict) => (
                  <div key={conflict.id} className="flex items-start gap-3 p-2 rounded border border-red-200 bg-red-50">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{conflict.id}</div>
                      <div className="text-xs text-gray-600">{conflict.issue}</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      conflict.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {conflict.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b">
                <h3 className="font-semibold text-gray-900">Quick Actions</h3>
              </div>
              <div className="p-4 space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="w-4 h-4" />
                  Export Plan
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Settings className="w-4 h-4" />
                  Simulate Plan
                </Button>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white justify-center gap-2">
                  <Check className="w-4 h-4" />
                  Approve & Execute
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Optimization Constraints */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Constraints</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Fitness Certificates</div>
                <div className="text-sm text-gray-600">Rolling-Stock, Signalling, Telecom</div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-orange-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Job Card Status</div>
                <div className="text-sm text-gray-600">IBM Maximo exports</div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Branding Priorities</div>
                <div className="text-sm text-gray-600">Advertiser SLA compliance</div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Mileage Balancing</div>
                <div className="text-sm text-gray-600">Equalize component wear</div>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Cleaning Slots</div>
                <div className="text-sm text-gray-600">Manpower & bay availability</div>
              </div>
            </div>

            <div className="bg-teal-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-teal-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Stabling Geometry</div>
                <div className="text-sm text-gray-600">Minimize shunting time</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}