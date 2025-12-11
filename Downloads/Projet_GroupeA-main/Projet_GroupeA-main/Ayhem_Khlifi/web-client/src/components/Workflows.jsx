import { useState, useEffect } from 'react'
import { orchestratorAPI } from '../api'
import { Workflow, Play, Loader } from 'lucide-react'

function Workflows() {
  const [workflows, setWorkflows] = useState([])
  const [results, setResults] = useState({})
  const [loading, setLoading] = useState({})
  const [error, setError] = useState(null)

  useEffect(() => {
    loadWorkflows()
  }, [])

  const loadWorkflows = async () => {
    try {
      const response = await orchestratorAPI.getWorkflows()
      setWorkflows(response.data.availableWorkflows || [])
    } catch (err) {
      setError(err.message)
    }
  }

  const runWorkflow = async (workflowName) => {
    setLoading(prev => ({ ...prev, [workflowName]: true }))
    setError(null)

    try {
      let result
      switch(workflowName) {
        case 'Air Quality Recommendation':
          result = await orchestratorAPI.airQualityRecommendation('ZONE_DT')
          break
        case 'Emergency Coordination':
          result = await orchestratorAPI.emergencyCoordination()
          break
        case 'City Insights':
          result = await orchestratorAPI.cityInsights()
          break
        default:
          throw new Error('Unknown workflow')
      }
      
      setResults(prev => ({ ...prev, [workflowName]: result.data }))
    } catch (err) {
      setError(`Error running ${workflowName}: ${err.message}`)
    } finally {
      setLoading(prev => ({ ...prev, [workflowName]: false }))
    }
  }

  return (
    <div>
      <div className="card">
        <h2>🔄 Orchestrator Workflows</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Workflows coordinate multiple microservices to provide comprehensive insights and automated processes.
        </p>

        {error && <div className="error">⚠️ {error}</div>}

        {workflows.length === 0 ? (
          <div className="empty-state">
            <Workflow size={64} />
            <p>No workflows available. Make sure the Orchestrator service is running.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {workflows.map(workflow => (
              <div key={workflow.name} className="card" style={{ margin: 0 }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0
                  }}>
                    <Workflow size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, marginBottom: '4px' }}>{workflow.name}</h3>
                    <div style={{ fontSize: '12px', color: '#999' }}>{workflow.endpoint}</div>
                  </div>
                </div>

                <p style={{ color: '#666', fontSize: '14px', marginBottom: '16px' }}>
                  {workflow.description}
                </p>

                <button 
                  className="button" 
                  onClick={() => runWorkflow(workflow.name)}
                  disabled={loading[workflow.name]}
                  style={{ 
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {loading[workflow.name] ? (
                    <>
                      <Loader size={16} className="spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play size={16} />
                      Run Workflow
                    </>
                  )}
                </button>

                {results[workflow.name] && (
                  <div style={{ 
                    marginTop: '16px', 
                    padding: '12px', 
                    background: '#f0fdf4', 
                    border: '1px solid #bbf7d0',
                    borderRadius: '6px' 
                  }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#16a34a', marginBottom: '8px' }}>
                      ✓ Workflow Result
                    </div>
                    <pre style={{ 
                      fontSize: '12px', 
                      color: '#666', 
                      overflow: 'auto', 
                      maxHeight: '200px',
                      margin: 0,
                      whiteSpace: 'pre-wrap',
                      wordWrap: 'break-word'
                    }}>
                      {JSON.stringify(results[workflow.name], null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>💡 About Workflows</h3>
        <p style={{ color: '#666', marginBottom: '12px' }}>
          Workflows demonstrate the power of microservices orchestration by coordinating multiple services:
        </p>
        <ul style={{ color: '#666', marginLeft: '20px' }}>
          <li><strong>Air Quality Recommendation:</strong> Analyzes air quality data (SOAP) and suggests better zones with available transport (REST)</li>
          <li><strong>Emergency Coordination:</strong> Aggregates emergency alerts (gRPC), checks traffic impact (REST), and coordinates response</li>
          <li><strong>City Insights:</strong> Comprehensive city health report combining data from all microservices</li>
        </ul>
      </div>
    </div>
  )
}

export default Workflows
