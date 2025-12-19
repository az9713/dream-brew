'use client';

import { useState, useCallback } from 'react';

interface TurnResult {
  agentId: string;
  agentName: string;
  dialogue: string;
  innerMonologue: string;
  imageUrl?: string;
}

interface Exchange {
  location: string;
  barista: TurnResult;
  customer: TurnResult;
  turnNumber: number;
}

interface SimulationState {
  current_turn: number;
  current_location: string;
  is_running: boolean;
  images_enabled: boolean;
  max_exchanges: number;
}

export default function Home() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [maxExchanges, setMaxExchanges] = useState(3);
  const [imagesEnabled, setImagesEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startSimulation = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ maxExchanges, imagesEnabled }),
      });

      if (!response.ok) throw new Error('Failed to start simulation');

      setExchanges([]);
      setIsRunning(true);
      setIsComplete(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start simulation');
    } finally {
      setIsLoading(false);
    }
  }, [maxExchanges, imagesEnabled]);

  const stepSimulation = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/simulation/step', {
        method: 'POST',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to execute step');
      }

      const data = await response.json();

      if (data.complete) {
        setIsComplete(true);
        setIsRunning(false);
      } else if (data.exchange) {
        setExchanges((prev) => [...prev, data.exchange]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to execute step');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const runAutomatic = useCallback(async () => {
    if (!isRunning) return;

    setIsLoading(true);
    let running = true;

    while (running) {
      try {
        const response = await fetch('/api/simulation/step', {
          method: 'POST',
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to execute step');
        }

        const data = await response.json();

        if (data.complete) {
          setIsComplete(true);
          setIsRunning(false);
          running = false;
        } else if (data.exchange) {
          setExchanges((prev) => [...prev, data.exchange]);
          // Small delay between steps
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed during auto-run');
        running = false;
      }
    }

    setIsLoading(false);
  }, [isRunning]);

  const resetSimulation = useCallback(async () => {
    setError(null);

    try {
      await fetch('/api/simulation', { method: 'DELETE' });
      setExchanges([]);
      setIsRunning(false);
      setIsComplete(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset');
    }
  }, []);

  const getStatusText = () => {
    if (isComplete) return 'Complete';
    if (isRunning) return 'Running';
    return 'Ready';
  };

  const getStatusClass = () => {
    if (isComplete) return 'complete';
    if (isRunning) return 'running';
    return 'paused';
  };

  return (
    <main className="container">
      <header className="header">
        <h1>Agent Dreams</h1>
        <p>Coffee Shop Simulation</p>
      </header>

      <div className="controls">
        <div className="settings">
          <div className="setting-item">
            <label htmlFor="exchanges">Exchanges:</label>
            <input
              id="exchanges"
              type="number"
              min={1}
              max={10}
              value={maxExchanges}
              onChange={(e) => setMaxExchanges(Number(e.target.value))}
              disabled={isRunning}
            />
          </div>
          <div className="setting-item">
            <input
              id="images"
              type="checkbox"
              checked={imagesEnabled}
              onChange={(e) => setImagesEnabled(e.target.checked)}
              disabled={isRunning}
            />
            <label htmlFor="images">Enable Images</label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {!isRunning && !isComplete && (
            <button
              className="btn-primary"
              onClick={startSimulation}
              disabled={isLoading}
            >
              Start Simulation
            </button>
          )}
          {isRunning && (
            <>
              <button
                className="btn-primary"
                onClick={stepSimulation}
                disabled={isLoading}
              >
                Step
              </button>
              <button
                className="btn-secondary"
                onClick={runAutomatic}
                disabled={isLoading}
              >
                Auto-Run
              </button>
            </>
          )}
          {(isRunning || isComplete) && (
            <button className="btn-danger" onClick={resetSimulation}>
              Reset
            </button>
          )}
        </div>

        <div className={`status ${getStatusClass()}`}>
          <span className="status-dot"></span>
          {getStatusText()}
          {exchanges.length > 0 && ` (Turn ${exchanges.length}/${maxExchanges * 2})`}
        </div>
      </div>

      {error && (
        <div style={{ color: '#e74c3c', textAlign: 'center', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <span>Processing...</span>
        </div>
      )}

      {exchanges.length === 0 && !isLoading && (
        <div className="empty-state">
          <h3>No exchanges yet</h3>
          <p>Start the simulation to see agents interact</p>
        </div>
      )}

      <div className="exchange-list">
        {exchanges.map((exchange, index) => (
          <div key={index} className="exchange">
            <div className="location-card">
              <div className="location-header">
                <span className="location-icon">☕</span>
                <span className="location-name">{exchange.location}</span>
                <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
                  Turn {exchange.turnNumber}
                </span>
              </div>

              {/* Barista */}
              <div className="agent-card">
                <div className="agent-header">
                  <div className={`agent-avatar ${exchange.barista.agentId}`}>
                    {exchange.barista.agentName[0]}
                  </div>
                  <div>
                    <div className="agent-name">{exchange.barista.agentName}</div>
                    <div className="agent-role">Barista</div>
                  </div>
                </div>
                <div className="dialogue">
                  <p>{exchange.barista.dialogue}</p>
                </div>
                <div className="thought">
                  <div className="thought-label">Inner Thought</div>
                  <p>{exchange.barista.innerMonologue}</p>
                </div>
                {exchange.barista.imageUrl && (
                  <div className="mental-image">
                    <img src={exchange.barista.imageUrl} alt="Mental image" />
                  </div>
                )}
              </div>

              {/* Customer (Erica) */}
              <div className="agent-card">
                <div className="agent-header">
                  <div className={`agent-avatar ${exchange.customer.agentId}`}>
                    {exchange.customer.agentName[0]}
                  </div>
                  <div>
                    <div className="agent-name">{exchange.customer.agentName}</div>
                    <div className="agent-role">Customer</div>
                  </div>
                </div>
                <div className="dialogue">
                  <p>{exchange.customer.dialogue}</p>
                </div>
                <div className="thought">
                  <div className="thought-label">Inner Thought</div>
                  <p>{exchange.customer.innerMonologue}</p>
                </div>
                {exchange.customer.imageUrl && (
                  <div className="mental-image">
                    <img src={exchange.customer.imageUrl} alt="Mental image" />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
