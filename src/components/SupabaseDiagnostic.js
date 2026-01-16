import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { verifySupabaseConfig, testFileUpload } from '../utils/supabase';
import './SupabaseDiagnostic.css';

const SupabaseDiagnostic = ({ isOpen, onClose }) => {
  const [tests, setTests] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [solutions, setSolutions] = useState([]);

  const diagnosticTests = useMemo(() => [
    {
      id: 'config',
      name: 'Verificar configuración de Supabase',
      test: verifySupabaseConfig,
      message: 'Verificando URL y clave API...'
    },
    {
      id: 'upload',
      name: 'Probar subida de archivos',
      test: testFileUpload,
      message: 'Probando la funcionalidad de subida...'
    }
  ], []);

  const runDiagnostics = useCallback(async () => {
    setIsRunning(true);
    setTests([]);
    setSolutions([]);

    const testResults = [];
    
    for (const diagnostic of diagnosticTests) {
      setTests(prev => [...prev, { ...diagnostic, status: 'running' }]);

      try {
        const result = await diagnostic.test();
        
        const testResult = {
          ...diagnostic,
          status: result.success ? 'success' : 'error',
          result: result
        };

        testResults.push(testResult);
        
        setTests(prev => 
          prev.map(t => 
            t.id === diagnostic.id ? testResult : t
          )
        );

      } catch (error) {
        const testResult = {
          ...diagnostic,
          status: 'error',
          result: { success: false, error: error.message }
        };

        testResults.push(testResult);
        
        setTests(prev => 
          prev.map(t => 
            t.id === diagnostic.id ? testResult : t
          )
        );
      }

      // Pequeña pausa para mostrar el progreso
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // Generar soluciones basadas en los errores encontrados
    generateSolutions(testResults);
    setIsRunning(false);
  }, [diagnosticTests]);

  useEffect(() => {
    if (isOpen) {
      runDiagnostics();
    }
  }, [isOpen, runDiagnostics]);


  const generateSolutions = (testResults) => {
    const solutionList = [];

    testResults.forEach(test => {
      if (!test.result.success && test.result.error) {
        if (test.result.error.includes('row-level security') || test.result.error.includes('RLS')) {
          solutionList.push({
            title: '🔒 Configurar política RLS en Supabase',
            description: 'Se necesita crear una política de Row Level Security para permitir subidas públicas al bucket de imágenes.',
            steps: `1. Ve a tu dashboard de Supabase
2. Navega a Storage > Policies  
3. Crea una nueva política para el bucket "product-images"
4. Ejecuta el siguiente SQL en el editor SQL:

CREATE POLICY 'Allow public uploads' ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY 'Allow public access' ON storage.objects  
FOR SELECT USING (bucket_id = 'product-images');`,
            link: 'https://supabase.com/docs/guides/storage/security/access-control'
          });
        }

        if (test.result.error.includes('bucket') || test.result.error.includes('not found')) {
          solutionList.push({
            title: '📁 Crear bucket en Storage',
            description: 'El bucket "product-images" no existe en tu proyecto de Supabase.',
            steps: `1. Ve a tu dashboard de Supabase
2. Navega a Storage
3. Haz clic en "New bucket"
4. Nombre: "product-images"
5. Marca como público si quieres acceso directo a las URLs`,
            link: 'https://supabase.com/docs/guides/storage/buckets/creating-buckets'
          });
        }

        if (test.result.error.includes('Invalid API key') || test.result.error.includes('unauthorized')) {
          solutionList.push({
            title: '🔑 Verificar credenciales de Supabase',
            description: 'Las credenciales en tu archivo .env pueden ser incorrectas o haber expirado.',
            steps: `1. Ve a tu dashboard de Supabase  
2. Navega a Settings > API
3. Copia la "Project URL" y la "anon public" key
4. Actualiza tu archivo .env:
   REACT_APP_SUPABASE_URL=tu_project_url
   REACT_APP_SUPABASE_ANON_KEY=tu_anon_key
5. Reinicia tu servidor de desarrollo`,
            link: 'https://supabase.com/docs/guides/api/api-keys'
          });
        }
      }
    });

    setSolutions(solutionList);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'running':
        return '⏳';
      default:
        return '⭕';
    }
  };

  const hasErrors = tests.some(test => test.status === 'error');
  const allSuccess = tests.length > 0 && tests.every(test => test.status === 'success');

  if (!isOpen) return null;

  return (
    <div className="diagnostic-overlay">
      <div className="diagnostic-modal">
        <div className="diagnostic-header">
          <h2>🔧 Diagnóstico de Supabase</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="diagnostic-content">
          {allSuccess && (
            <div className="diagnostic-success">
              <span>🎉</span>
              <div>
                <strong>¡Todo funciona correctamente!</strong>
                <br />
                Tu configuración de Supabase está lista para subir imágenes.
              </div>
            </div>
          )}

          {hasErrors && !isRunning && (
            <div className="diagnostic-error">
              <span>⚠️</span>
              <div>
                <strong>Se encontraron problemas</strong>
                <br />
                Revisa las soluciones recomendadas abajo.
              </div>
            </div>
          )}

          <div className="tests-list">
            {tests.map(test => (
              <div key={test.id} className={`test-item ${test.status}`}>
                <div className={`status-icon ${test.status}`}>
                  {getStatusIcon(test.status)}
                </div>
                <div className="test-content">
                  <h3>{test.name}</h3>
                  <p className="test-message">
                    {test.status === 'running' ? test.message : 
                      test.result ? 
                        (test.result.success ? 
                          test.result.message || '✅ Prueba exitosa' : 
                          test.result.error || '❌ Error desconocido'
                        ) :
                        'Esperando...'
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>

          {solutions.length > 0 && (
            <div className="diagnostic-solutions">
              <h3>� Soluciones recomendadas</h3>
              {solutions.map((solution, index) => (
                <div key={index} className="solution-item">
                  <h4>{solution.title}</h4>
                  <p>{solution.description}</p>
                  <code>{solution.steps}</code>
                  {solution.link && (
                    <a 
                      href={solution.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="external-link"
                    >
                      📖 Ver documentación
                      <span>↗</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="diagnostic-actions">
          <button 
            onClick={runDiagnostics} 
            disabled={isRunning}
            className="btn-retry"
          >
            {isRunning ? '🔄 Ejecutando...' : '🔄 Volver a probar'}
          </button>
          <button onClick={onClose} className="btn-close">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupabaseDiagnostic;