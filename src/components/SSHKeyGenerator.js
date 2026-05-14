import React, { useState } from 'react';
import styles from './SSHKeyGenerator.module.css';

const SSHKeyGenerator = () => {
  const [loading, setLoading] = useState(false);
  const [keyPair, setKeyPair] = useState(null);
  const [error, setError] = useState('');

  const PROVISIONING_API = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';

  const generateKey = async () => {
    setLoading(true);
    setError('');
    setKeyPair(null);

    try {
      const response = await fetch(`${PROVISIONING_API}/api/admin/generate-ssh-key`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to generate SSH key');
      }

      const data = await response.json();
      setKeyPair(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadPrivateKey = () => {
    if (!keyPair) return;

    const blob = new Blob([keyPair.privateKey], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'id_ed25519_synergy';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>🔑 SSH Key Generator</h2>

        <p className={styles.description}>
          Generate an ED25519 SSH key pair for server access. The key will be automatically added to the server's authorized_keys.
        </p>

        {!keyPair && (
          <button
            onClick={generateKey}
            disabled={loading}
            className={styles.generateButton}
          >
            {loading ? 'Generating...' : '🔑 Generate SSH Key'}
          </button>
        )}

        {error && (
          <div className={styles.errorBox}>
            ❌ {error}
          </div>
        )}

        {keyPair && (
          <div className={styles.keysContainer}>
            <div className={styles.successBox}>
              ✅ {keyPair.message || 'SSH key generated successfully and added to server!'}
            </div>

            {/* Validation Results */}
            {keyPair.validation && (
              <div className={styles.validationBox}>
                <h3 className={styles.validationTitle}>🔍 Validation Results</h3>
                <div className={styles.validationGrid}>
                  <div className={styles.validationItem}>
                    <span className={styles.validationIcon}>
                      {keyPair.validation.keyGenerated ? '✅' : '❌'}
                    </span>
                    <span>Key Generated</span>
                  </div>
                  <div className={styles.validationItem}>
                    <span className={styles.validationIcon}>
                      {keyPair.validation.formatValid ? '✅' : '❌'}
                    </span>
                    <span>Format Valid</span>
                  </div>
                  <div className={styles.validationItem}>
                    <span className={styles.validationIcon}>
                      {keyPair.validation.isDuplicate ? '⚠️' : '✅'}
                    </span>
                    <span>{keyPair.validation.isDuplicate ? 'Duplicate Key' : 'Unique Key'}</span>
                  </div>
                  <div className={styles.validationItem}>
                    <span className={styles.validationIcon}>
                      {keyPair.validation.addedToAuthorizedKeys ? '✅' : '❌'}
                    </span>
                    <span>Added to Server</span>
                  </div>
                  <div className={styles.validationItem}>
                    <span className={styles.validationIcon}>
                      {keyPair.validation.connectionTest?.success ? '✅' : '❌'}
                    </span>
                    <span>Connection Test</span>
                  </div>
                </div>

                {keyPair.validation.serverHost && (
                  <div className={styles.validationInfo}>
                    <strong>Server:</strong> {keyPair.validation.serverHost} |
                    <strong> Timestamp:</strong> {new Date(keyPair.validation.timestamp).toLocaleString()}
                  </div>
                )}

                {!keyPair.validation.connectionTest?.success && keyPair.validation.connectionTest?.message && (
                  <div className={styles.validationWarning}>
                    <strong>⚠️ Connection Test Warning:</strong> {keyPair.validation.connectionTest.message}
                    <br />
                    <small>The key was generated correctly but couldn't verify SSH access. This may be due to network configuration or firewall settings.</small>
                  </div>
                )}
              </div>
            )}

            <div className={styles.keySection}>
              <h3 className={styles.keyTitle}>Private Key</h3>
              <div className={styles.keyBox}>
                <pre>{keyPair.privateKey}</pre>
              </div>
              <div className={styles.buttonGroup}>
                <button onClick={downloadPrivateKey} className={styles.downloadButton}>
                  📥 Download
                </button>
                <button onClick={() => copyToClipboard(keyPair.privateKey)} className={styles.copyButton}>
                  📋 Copy
                </button>
              </div>
            </div>

            <div className={styles.warningBox}>
              <h4>⚠️ Important</h4>
              <p>
                Save the private key securely. For security reasons, it cannot be retrieved again.
                The key has been added to ubuntu@213.32.24.254's authorized_keys.
              </p>
            </div>

            <div className={styles.infoBox}>
              <h4>📝 How to use</h4>
              <ol>
                <li>Download or copy the private key</li>
                <li>Save it to: <code>C:\Users\YourUsername\.ssh\id_ed25519_synergy</code></li>
                <li>Set permissions (PowerShell): <code>icacls ~/.ssh/id_ed25519_synergy /inheritance:r /grant:r "%USERNAME%:R"</code></li>
                <li>Test connection: <code>ssh -i ~/.ssh/id_ed25519_synergy ubuntu@213.32.24.254</code></li>
              </ol>
            </div>

            <button onClick={() => { setKeyPair(null); setError(''); }} className={styles.newKeyButton}>
              Generate New Key
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SSHKeyGenerator;
