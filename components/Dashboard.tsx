
import React from 'react';
import StatCard from './StatCard';
import BarChartCard from './BarChartCard';
import GaugeCard from './GaugeCard';
import DwellTable from './DwellTable';

const Dashboard: React.FC = () => {
  return (
    <div className="px-4 py-6 space-y-6">
      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Unidades Ingresadas" value={21} unit="Unds" showTrend />
        <StatCard label="Acumulado Mensual" value={115} unit="Unds" />
      </div>

      {/* Main Historical Chart */}
      <BarChartCard />

      {/* Repair Objective & Inspection Cards */}
      <div className="space-y-4">
        <GaugeCard 
          title="Reparación"
          metrics={[
            { label: 'Objetivo Reparación', value: '24:00', unit: 'hrs' },
            { label: 'Dwell Promedio', value: '09:30', highlight: true }
          ]}
          percentage={96}
          gaugeLabel="Eficiencia"
          objective="100%"
        />
        <GaugeCard 
          title="Inspección"
          metrics={[
            { label: 'Cumplimiento Inspección', value: '89%' },
            { label: 'Reparadas Flete', value: 31, unit: 'Unds' }
          ]}
          percentage={89}
          gaugeLabel="Inspección"
          objective="100%"
        />
      </div>

      {/* Dwell Time Status Table */}
      <DwellTable />
    </div>
  );
};

export default Dashboard;
