import { useTodos } from '../hooks/useTodos';

const BlockchainBanner = () => {
  const { chainStatus } = useTodos();

  if (chainStatus === 'Validating') {
    return (
      <div className="glass blockchain-banner" style={{ color: 'var(--text-secondary)' }}>
        Verifying Blockchain Ledger...
      </div>
    );
  }

  if (chainStatus === 'Chain Tampered') {
    return (
        <div className="glass blockchain-banner tampered">
           REDACTED / TAMPERED - Ledger verification failed!
        </div>
    );
  }

  return (
    <div className="glass blockchain-banner valid">
      LEDGER SECURE
    </div>
  );
};

export default BlockchainBanner;
