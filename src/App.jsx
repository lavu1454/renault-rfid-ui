import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, User, Briefcase, Droplet, Clock, X } from 'lucide-react';

// App.js - Main Application Component
// This is the root component that manages the entire application state
const App = () => {
  const [entryData, setEntryData] = useState(null);
  const [showUnauthorizedModal, setShowUnauthorizedModal] = useState(false);
  const [entryLogs, setEntryLogs] = useState([]);

  // Simulated RFID scan - In real app, this would come from your backend API
  // This function simulates what happens when an RFID tag is detected
  const simulateRFIDScan = (isAuthorized) => {
    if (isAuthorized) {
      // Authorized person data
      const authorizedData = {
        status: 'authorized',
        name: 'Rajesh Kumar',
        department: 'Manufacturing',
        bloodGroup: 'O+',
        rfidTag: 'RNT-2024-001',
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
        timestamp: new Date().toLocaleString()
      };
      setEntryData(authorizedData);
      addToEntryLog(authorizedData);
    } else {
      // Unauthorized person detected
      setShowUnauthorizedModal(true);
      const unauthorizedData = {
        status: 'unauthorized',
        rfidTag: 'UNKNOWN-TAG',
        timestamp: new Date().toLocaleString()
      };
      addToEntryLog(unauthorizedData);
    }
  };

  // Add entry to log history
  const addToEntryLog = (data) => {
    setEntryLogs(prev => [data, ...prev].slice(0, 10)); // Keep last 10 entries
  };

  // Auto-clear authorized entry after 5 seconds
  useEffect(() => {
    if (entryData && entryData.status === 'authorized') {
      const timer = setTimeout(() => {
        setEntryData(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [entryData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      <MainDisplay entryData={entryData} />
      <UnauthorizedModal 
        show={showUnauthorizedModal} 
        onClose={() => setShowUnauthorizedModal(false)} 
      />
      <EntryLogsPanel logs={entryLogs} />
      <SimulationControls onScan={simulateRFIDScan} />
    </div>
  );
};

// Header Component
// Displays the Renault Group branding and title
// Usage: Shows at the top of every page, no props needed
const Header = () => {
  return (
    <header className="bg-yellow-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-black rounded flex items-center justify-center">
              <span className="text-yellow-400 font-bold text-xl">R</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-black">RENAULT GROUP</h1>
              <p className="text-sm text-gray-800">RFID Entry Monitoring System</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-800">Live Status</p>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-black font-semibold">Active</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// MainDisplay Component
// Shows authorized person details when RFID is scanned
// Usage: Receives entryData prop and displays person information
// When it works: Only displays when entryData is not null and status is 'authorized'
const MainDisplay = ({ entryData }) => {
  if (!entryData || entryData.status !== 'authorized') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-gray-800 rounded-lg shadow-2xl p-12 text-center border-2 border-gray-700">
          <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse">
            <User className="w-12 h-12 text-gray-500" />
          </div>
          <h2 className="text-2xl text-gray-400 mb-2">Waiting for RFID Scan...</h2>
          <p className="text-gray-500">Please scan your helmet RFID tag</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-2xl p-8 transform transition-all duration-500 animate-fadeIn border-4 border-green-400">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-10 h-10 text-white" />
            <h2 className="text-3xl font-bold text-white">AUTHORIZED PERSON</h2>
          </div>
          <div className="bg-white px-4 py-2 rounded-full">
            <span className="text-green-600 font-bold">ENTRY ACCEPTED</span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg">
          <div className="flex items-start space-x-6">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <img 
                src={entryData.photo} 
                alt={entryData.name}
                className="w-32 h-32 rounded-lg border-4 border-green-500 shadow-lg"
              />
            </div>

            {/* Person Details */}
            <div className="flex-1 space-y-4">
              <div className="border-b border-gray-200 pb-3">
                <label className="text-sm text-gray-500 font-semibold">NAME</label>
                <p className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
                  <User className="w-6 h-6 text-green-600" />
                  <span>{entryData.name}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500 font-semibold flex items-center space-x-1">
                    <Briefcase className="w-4 h-4" />
                    <span>DEPARTMENT</span>
                  </label>
                  <p className="text-lg font-bold text-gray-800">{entryData.department}</p>
                </div>

                <div>
                  <label className="text-sm text-gray-500 font-semibold flex items-center space-x-1">
                    <Droplet className="w-4 h-4" />
                    <span>BLOOD GROUP</span>
                  </label>
                  <p className="text-lg font-bold text-red-600">{entryData.bloodGroup}</p>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <label className="text-sm text-gray-500 font-semibold flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>ENTRY TIME</span>
                </label>
                <p className="text-lg font-bold text-gray-800">{entryData.timestamp}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-white text-sm">
          RFID Tag: {entryData.rfidTag}
        </div>
      </div>
    </div>
  );
};

// UnauthorizedModal Component
// Shows warning popup when unauthorized person is detected
// Usage: Pass show={true/false} to control visibility, onClose callback to handle close action
// When it works: Appears when show prop is true (unauthorized RFID detected)
const UnauthorizedModal = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full mx-4 transform transition-all animate-shake">
        <div className="bg-red-600 p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-10 h-10 text-white animate-pulse" />
              <h3 className="text-2xl font-bold text-white">UNAUTHORIZED ACCESS</h3>
            </div>
            <button 
              onClick={onClose}
              className="text-white hover:text-gray-200 transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-4">
            <p className="text-red-800 font-semibold text-lg">⚠️ Warning</p>
            <p className="text-red-700 mt-2">
              An unauthorized person has attempted to enter the premises.
            </p>
          </div>

          <div className="space-y-3 text-gray-700">
            <p className="font-semibold">Required Actions:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Verify the person's identity immediately</li>
              <li>Check if RFID tag is registered</li>
              <li>Contact security if needed</li>
              <li>Log this incident for review</li>
            </ul>
          </div>

          <div className="mt-6 flex space-x-3">
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
            >
              Dismiss
            </button>
            <button 
              className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Alert Security
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// EntryLogsPanel Component
// Displays history of all entry attempts (authorized and unauthorized)
// Usage: Pass logs array as prop, displays last 10 entries
// When it works: Always visible, updates in real-time when new entries are logged
const EntryLogsPanel = ({ logs }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
          <Clock className="w-6 h-6" />
          <span>Recent Entry Logs</span>
        </h3>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No entries logged yet</p>
          ) : (
            logs.map((log, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg flex items-center justify-between ${
                  log.status === 'authorized' 
                    ? 'bg-green-900 bg-opacity-30 border border-green-700' 
                    : 'bg-red-900 bg-opacity-30 border border-red-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {log.status === 'authorized' ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  )}
                  <div>
                    <p className="text-white font-semibold">
                      {log.status === 'authorized' ? log.name : 'Unauthorized Access'}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {log.status === 'authorized' && `${log.department} • `}
                      {log.rfidTag}
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 text-sm">{log.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// SimulationControls Component
// Testing buttons to simulate RFID scans (for development/demo)
// Usage: Pass onScan callback function
// When it works: These are just for testing - in production, remove this component
const SimulationControls = ({ onScan }) => {
  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-700">
      <p className="text-white text-sm mb-3 font-semibold">🔧 Testing Controls</p>
      <div className="flex space-x-2">
        <button
          onClick={() => onScan(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold text-sm"
        >
          ✓ Scan Authorized
        </button>
        <button
          onClick={() => onScan(false)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold text-sm"
        >
          ✗ Scan Unauthorized
        </button>
      </div>
    </div>
  );
};

export default App;