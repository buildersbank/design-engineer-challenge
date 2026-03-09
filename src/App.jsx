import { useState } from 'react'

// Simula chamada à API de transferência PIX
function sendPixTransfer(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1) {
        reject({ error: 'TIMEOUT', message: 'Falha na comunicação com o PSP' })
        return
      }
      resolve({
        transactionId: 'PIX-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'completed',
        timestamp: new Date().toISOString()
      })
    }, 3000)
  })
}

export default function App() {
  const transferData = {
    recipientName: 'Maria Clara Oliveira Santos',
    recipientCpf: '429.351.678-90',
    recipientBank: 'Nu Pagamentos S.A.',
    recipientPixKey: 'maria.clara@email.com',
    pixKeyType: 'E-mail',
    amount: 10500.50,
    description: 'Pagamento freelance - Projeto app mobile',
  }

  const [isDataValid, setIsDataValid] = useState(true)
  const [confirmed, setConfirmed] = useState(false)

  const handleConfirm = async () => {
    setConfirmed(true)
    const result = await sendPixTransfer(transferData)
    console.log(result)
  }

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', minHeight: '100vh' }}>

      <img
        src="/finaya-logo.png"
        alt="Finaya"
        style={{
          width: '140px',
          height: '60px',
          objectFit: 'fill',
          marginBottom: '24px',
          opacity: 0.7,
          filter: 'saturate(1.6) contrast(1.2)',
          transform: 'skewX(3deg)',
        }}
      />

      <h1 style={{ fontSize: '18px', fontWeight: 600, color: '#1a1a1a', marginBottom: '32px' }}>
        Confirmar transferência
      </h1>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>CPF do destinatário</p>
        <p style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: 500 }}>{transferData.recipientCpf}</p>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Nome</p>
        <p style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: 500 }}>{transferData.recipientName}</p>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Instituição</p>
        <p style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: 500 }}>{transferData.recipientBank}</p>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Chave PIX ({transferData.pixKeyType})</p>
        <p style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: 500 }}>{transferData.recipientPixKey}</p>
      </div>

      <div style={{ height: '1px', backgroundColor: '#e5e5e5', margin: '8px 0 24px 0' }}></div>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Valor</p>
        <p style={{ fontSize: '28px', color: '#1a1a1a', fontWeight: 700 }}>
          {transferData.amount}
        </p>
      </div>

      {transferData.description && (
        <div style={{ marginBottom: '32px' }}>
          <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Descrição</p>
          <p style={{ fontSize: '14px', color: '#1a1a1a' }}>{transferData.description}</p>
        </div>
      )}

      <button
        onClick={handleConfirm}
        style={{
          width: '100%',
          padding: '16px',
          backgroundColor: '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Confirmar transferência
      </button>

      <button
        onClick={() => alert('Voltaria pra tela anterior')}
        style={{
          width: '100%',
          padding: '16px',
          backgroundColor: 'transparent',
          color: '#666',
          border: 'none',
          fontSize: '14px',
          cursor: 'pointer',
          marginTop: '8px',
        }}
      >
        Cancelar
      </button>

    </div>
  )
}
