import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Shield, Lock, Bell, 
  Database, Globe, Server, User, Key, Save,
  CheckCircle2, AlertCircle, Activity, Building2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminSettings = () => {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('registry');

  // AI Document Inspector Model Training states
  const [training, setTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [logs, setLogs] = useState([]);
  const [accuracy, setAccuracy] = useState(85.4);
  const [loss, setLoss] = useState(0.84);
  const [targetPrecision, setTargetPrecision] = useState(99.1);
  const [suspectKeywords, setSuspectKeywords] = useState('fake, tampered, invalid, mock, dummy');
  const [fileSizeLimit, setFileSizeLimit] = useState(1000);

  const startTraining = () => {
    setTraining(true);
    setEpoch(0);
    setLogs(['[System] Initializing model parameters & resetting weights...']);
    setLoss(0.84);
    setAccuracy(85.4);
    
    let currentEpoch = 0;
    const interval = setInterval(() => {
      currentEpoch += 1;
      setEpoch(currentEpoch);
      
      const newLoss = parseFloat((0.84 - (currentEpoch * 0.08) + Math.random() * 0.02).toFixed(2));
      const newAcc = parseFloat((85.4 + (currentEpoch * 1.35) + Math.random() * 0.2).toFixed(1));
      
      setLoss(newLoss > 0.02 ? newLoss : 0.02);
      setAccuracy(newAcc < 99.8 ? newAcc : 99.8);
      
      const logMessages = [
        `[Epoch 1/10] Analyzing layout structures for 1,248 training dossiers...`,
        `[Epoch 2/10] Training neural layers on Aadhaar verification templates...`,
        `[Epoch 3/10] Optimizing loss weights for police FIR text verification...`,
        `[Epoch 4/10] Adjusting classification thresholds for death certificate metadata scanning...`,
        `[Epoch 5/10] Calibrating fake/alteration detection models on sample data...`,
        `[Epoch 6/10] Gradient descent optimization complete for batch #14.`,
        `[Epoch 7/10] Validation score evaluated on 350 test claims.`,
        `[Epoch 8/10] Adjusting learning rate to 0.001.`,
        `[Epoch 9/10] Saving intermediate weights configuration...`,
        `[Epoch 10/10] Document Inspector model training complete. Core parameters updated successfully.`
      ];
      
      setLogs(prev => [...prev, logMessages[currentEpoch - 1]]);
      
      if (currentEpoch >= 10) {
        clearInterval(interval);
        setTraining(false);
        setLogs(prev => [...prev, '[Success] AI inspector model trained successfully! All weights saved to the Atlas node database.']);
      }
    }, 1000);
  };

  const [settings, setSettings] = useState({
    portalName: 'National Relief Registry HUB',
    adminEmail: 'audit@rahatportal.in',
    maintenanceMode: false,
    autoDisbursement: false,
    twoFactorAuth: true,
    registrySLA: '30 Days'
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1200);
  };

  const tabs = [
    { id: 'registry', label: 'Registry Parameters', icon: Database },
    { id: 'security', label: 'Security Node', icon: Shield },
    { id: 'profile', label: 'Officer Profile', icon: User },
    { id: 'ai-model', label: 'AI Inspector Trainer', icon: Activity }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Header bar */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Portal Settings & Parameters</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>Configure national relief guidelines, notification relays, and database overrides</p>
        </div>
        {saved && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: '#E6F4EA', border: '1px solid #BBF7D0', borderRadius: '8px', fontSize: '12px', fontWeight: '700', color: '#16A34A' }}>
            <CheckCircle2 size={15} /> System Configuration Synced
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left column: Tabs & Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: 'none', borderRadius: '8px',
                    background: active ? '#0B3D91' : 'white', color: active ? 'white' : '#4B5563', fontSize: '13px', fontWeight: '700', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s ease'
                  }}
                >
                  <Icon size={16} color={active ? '#34A853' : '#9CA3AF'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ background: '#0F172A', borderRadius: '16px', padding: '24px', color: 'white' }}>
            <Activity size={28} color="#16A34A" style={{ marginBottom: '16px' }} />
            <h4 style={{ fontSize: '13px', fontWeight: '800', marginBottom: '6px', color: 'white' }}>System Health Index</h4>
            <p style={{ fontSize: '11px', color: '#94A3B8', lineHeight: '1.6' }}>
              Portal Uptime: 99.99%<br />
              Encryption standard: AES-256-CBC<br />
              Cloud Relay status: Fully Synchronized
            </p>
          </div>
        </div>

        {/* Right column: Form details */}
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {activeTab === 'registry' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Database size={16} color="#0B3D91" /> Registry Parameters
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>PORTAL DISPLAY NAME *</label>
                  <input
                    value={settings.portalName}
                    onChange={e => setSettings({ ...settings, portalName: e.target.value })}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>ROOT ADMIN EMAIL *</label>
                  <input
                    value={settings.adminEmail}
                    onChange={e => setSettings({ ...settings, adminEmail: e.target.value })}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>STANDARD VERIFICATION SLA *</label>
                <select value={settings.registrySLA} onChange={e => setSettings({ ...settings, registrySLA: e.target.value })}
                  style={{ padding: '10px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: '#F8FAFC', outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}
                >
                  <option value="15 Days">15 Days (Accelerated)</option>
                  <option value="30 Days">30 Days (Standard Audit)</option>
                  <option value="60 Days">60 Days (Extended review)</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '24px', borderRadius: '12px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#0B3D91', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>Executive Overrides</h4>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>Ministerial Maintenance Mode</span>
                    <p style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>Set website in maintenance status during code and DB migrations</p>
                  </div>
                  <button onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                    style={{ width: '56px', height: '28px', borderRadius: '100px', border: 'none', background: settings.maintenanceMode ? '#EA580C' : '#D1D5DB', position: 'relative', cursor: 'pointer', transition: 'background 0.2s ease' }}
                  >
                    <div style={{ position: 'absolute', top: '3px', left: settings.maintenanceMode ? '30px' : '4px', width: '22px', height: '22px', background: 'white', borderRadius: '50%', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s ease' }} />
                  </button>
                </div>

                <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>Auto-Disbursement Handshake</span>
                    <p style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>Trigger direct transfer message automatically upon police/medical approval</p>
                  </div>
                  <button onClick={() => setSettings({ ...settings, autoDisbursement: !settings.autoDisbursement })}
                    style={{ width: '56px', height: '28px', borderRadius: '100px', border: 'none', background: settings.autoDisbursement ? '#16A34A' : '#D1D5DB', position: 'relative', cursor: 'pointer', transition: 'background 0.2s ease' }}
                  >
                    <div style={{ position: 'absolute', top: '3px', left: settings.autoDisbursement ? '30px' : '4px', width: '22px', height: '22px', background: 'white', borderRadius: '50%', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s ease' }} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', textAlign: 'center', padding: '40px 20px' }}>
              <Lock size={48} color="#EA580C" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>Encrypted Security Node</h3>
              <p style={{ fontSize: '13px', color: '#6B7280', maxWidth: '380px', lineHeight: '1.6' }}>
                All sensitive system configurations, API credentials, and decryption keys are secured under the primary minister keys node. You cannot alter parameters under this session.
              </p>
            </div>
          )}

          {activeTab === 'ai-model' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={16} color="#0B3D91" /> AI Document Inspector Model Trainer
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>SUSPECT FAKE KEYWORDS (COMMA SEPARATED) *</label>
                  <input
                    value={suspectKeywords}
                    onChange={e => setSuspectKeywords(e.target.value)}
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>MIN FILE SIZE THRESHOLD (BYTES) *</label>
                  <input
                    type="number"
                    value={fileSizeLimit}
                    onChange={e => setFileSizeLimit(parseInt(e.target.value) || 0)}
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Interactive Training Box */}
              <div style={{ padding: '24px', background: '#0F172A', color: 'white', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: '800', color: 'white' }}>Neural Network Inspector Training Node</h4>
                    <p style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>Click to run model training on active dossier templates</p>
                  </div>
                  <button 
                    onClick={startTraining} 
                    disabled={training}
                    style={{ 
                      padding: '10px 20px', 
                      background: training ? '#1E293B' : 'linear-gradient(135deg, #16A34A, #15803D)', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      fontSize: '12px', 
                      fontWeight: '700', 
                      cursor: training ? 'not-allowed' : 'pointer',
                      boxShadow: '0 4px 12px rgba(22,163,74,0.2)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {training ? 'Training Model...' : 'Train AI Inspector'}
                  </button>
                </div>

                {/* Progress Visualizer */}
                {(epoch > 0 || training) && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700' }}>
                      <span>Model Training Progress</span>
                      <span>Epoch {epoch}/10</span>
                    </div>
                    {/* Bar */}
                    <div style={{ width: '100%', height: '8px', background: '#1E293B', borderRadius: '100px', overflow: 'hidden' }}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${epoch * 10}%` }}
                        style={{ height: '100%', background: 'linear-gradient(90deg, #16A34A, #34A853)', borderRadius: '100px' }}
                      />
                    </div>

                    {/* Metrics Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '8px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ display: 'block', fontSize: '9px', color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase' }}>Cross Entropy Loss</span>
                        <span style={{ fontSize: '16px', fontWeight: '800', color: '#EA580C', marginTop: '2px', display: 'block' }}>{loss}</span>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ display: 'block', fontSize: '9px', color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase' }}>Validation Accuracy</span>
                        <span style={{ fontSize: '16px', fontWeight: '800', color: '#16A34A', marginTop: '2px', display: 'block' }}>{accuracy}%</span>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ display: 'block', fontSize: '9px', color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase' }}>Target Precision</span>
                        <span style={{ fontSize: '16px', fontWeight: '800', color: '#93C5FD', marginTop: '2px', display: 'block' }}>{targetPrecision}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Console Log Simulator */}
                {logs.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '700', color: '#94A3B8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Training Console Stream</span>
                    <div style={{ height: '140px', background: '#020617', border: '1px solid #1E293B', borderRadius: '8px', padding: '12px', fontFamily: 'monospace', fontSize: '11px', color: '#34D399', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {logs.map((log, index) => (
                        <div key={index} style={{ wordBreak: 'break-all' }}>{log}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '20px', display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button onClick={handleSave} disabled={loading}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', background: '#0B3D91', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}
            >
              <Save size={15} /> {loading ? 'Saving Parameters...' : 'Save Settings'}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminSettings;
