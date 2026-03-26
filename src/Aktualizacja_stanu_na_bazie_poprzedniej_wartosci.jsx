import { useState } from 'react';

function AktualizacjaStanu() {
  const [currentTab, setCurrentTab] = useState(0);
  const [showCode, setShowCode] = useState(true);

  return (
    <div style={s.container}>
      <h1>Aktualizacja stanu na bazie poprzedniej wartości</h1>

      {/* Tabs */}
      <div style={s.tabsContainer}>
        <button
          style={{ ...s.tab, ...(currentTab === 0 ? s.tabActive : {}) }}
          onClick={() => setCurrentTab(0)}
        >
          Problem
        </button>
        <button
          style={{ ...s.tab, ...(currentTab === 1 ? s.tabActive : {}) }}
          onClick={() => setCurrentTab(1)}
        >
          Rozwiązanie
        </button>
        <button
          style={{ ...s.tab, ...(currentTab === 2 ? s.tabActive : {}) }}
          onClick={() => setCurrentTab(2)}
        >
          Praktyka
        </button>
      </div>

      {/* Content */}
      <div style={s.content}>
        {currentTab === 0 && (
          <Tab0Problem showCode={showCode} setShowCode={setShowCode} />
        )}
        {currentTab === 1 && (
          <Tab1Rozwiazanie showCode={showCode} setShowCode={setShowCode} />
        )}
        {currentTab === 2 && (
          <Tab2Praktyka showCode={showCode} setShowCode={setShowCode} />
        )}
      </div>
    </div>
  );
}

// TAB 0: Problem
function Tab0Problem({ showCode, setShowCode }) {
  const [count, setCount] = useState(0);

  function handleClickWrong() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <div>
      <h2>Problem: Zakolejkowanie stanu</h2>

      <div style={s.demo}>
        <p>Licznik: <strong>{count}</strong></p>
        <button style={s.button} onClick={handleClickWrong}>
          Kliknij (spróbuj dodać +3, ale dodaj się +1)
        </button>
        <p style={s.hint}>
          ❌ Kliknij guzik. Powinna dodać się liczba 3, ale dodaje się tylko 1.
          Dlaczego? Ponieważ zmienna `count` w każdym `setCount` ma tę samą
          wartość (wartość ze stanu przed kliknięciem).
        </p>
      </div>

      <button style={s.toggleCode} onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Ukryj kod' : 'Pokaż kod'}
      </button>

      {showCode && (
        <pre style={s.codeBlock}>{`function handleClickWrong() {
  setCount(count + 1);      // 0 + 1
  setCount(count + 1);      // 0 + 1 (count DALEJ = 0!)
  setCount(count + 1);      // 0 + 1
  // Wynik: count = 1 zamiast 3
}`}</pre>
      )}

      <div style={s.explanation}>
        <h3>Co się dzieje?</h3>
        <p>
          React <strong>grupuje aktualizacje stanu</strong> w ramach jednego
          event handlera. Zmienna <code>count</code> nie zmienia się, dopóki
          cały event handler się nie zakończy. Dlatego wszystkie trzy
          <code>setCount</code> widzą tę samą wartość <code>count = 0</code>.
        </p>
      </div>
    </div>
  );
}

// TAB 1: Rozwiązanie
function Tab1Rozwiazanie({ showCode, setShowCode }) {
  const [count, setCount] = useState(0);

  function handleClickCorrect() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  }

  return (
    <div>
      <h2>Rozwiązanie: Funkcja aktualizująca</h2>

      <div style={s.demo}>
        <p>Licznik: <strong>{count}</strong></p>
        <button style={s.button} onClick={handleClickCorrect}>
          Kliknij (teraz dodaj się +3 prawidłowo!)
        </button>
        <p style={s.hint}>
          ✓ Kliknij guzik. Powinna dodać się liczba 3. Teraz działa! Używamy
          funkcji, którą React wywoła ze aktualną wartością stanu.
        </p>
      </div>

      <button style={s.toggleCode} onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Ukryj kod' : 'Pokaż kod'}
      </button>

      {showCode && (
        <pre style={s.codeBlock}>{`function handleClickCorrect() {
  setCount(prev => prev + 1);  // prev = 0 → 1
  setCount(prev => prev + 1);  // prev = 1 → 2
  setCount(prev => prev + 1);  // prev = 2 → 3
  // Wynik: count = 3 ✓
}`}</pre>
      )}

      <div style={s.explanation}>
        <h3>Jak to działa?</h3>
        <p>
          Zamiast przekazywać <strong>wartość</strong>, przekazujemy{' '}
          <strong>funkcję</strong>. React wywoła tę funkcję ze aktualną wartością
          stanu. Każde zakolejkowanie jest aplikowane jedno po drugim, z rezultatem
          poprzedniego przekazanym do następnego.
        </p>
        <p style={s.code}>
          <code>setCount(prev =&gt; prev + 1)</code> — funkcja strzałkowa
        </p>
      </div>
    </div>
  );
}

// TAB 2: Praktyka
function Tab2Praktyka({ showCode, setShowCode }) {
  const [items, setItems] = useState(0);

  function handleAdd() {
    setItems(prev => prev + 1);
  }

  function handleAddFive() {
    setItems(prev => prev + 5);
  }

  function handleDouble() {
    setItems(prev => prev * 2);
  }

  function handleRemove() {
    setItems(prev => Math.max(0, prev - 1));
  }

  function handleReset() {
    setItems(0);
  }

  return (
    <div>
      <h2>Praktyka: Licznik w koszyku</h2>

      <div style={s.demo}>
        <p>
          Przedmioty w koszyku: <strong style={{ fontSize: '32px' }}>
            {items}
          </strong>
        </p>

        <div style={s.buttonGroup}>
          <button style={s.button} onClick={handleAdd}>
            Dodaj (+1)
          </button>
          <button style={s.button} onClick={handleAddFive}>
            Dodaj 5
          </button>
          <button style={s.button} onClick={handleDouble}>
            Podwój
          </button>
          <button style={s.button} onClick={handleRemove}>
            Usuń (-1)
          </button>
          <button style={{ ...s.button, ...s.dangerButton }} onClick={handleReset}>
            Reset
          </button>
        </div>

        <p style={s.hint}>
          Każdy przycisk zmienia stan bezpiecznie, na bazie poprzedniej wartości.
          Spróbuj szybko kliknąć "Dodaj 5" i "Podwój" — będzie działać prawidłowo.
        </p>
      </div>

      <button style={s.toggleCode} onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Ukryj kod' : 'Pokaż kod'}
      </button>

      {showCode && (
        <pre style={s.codeBlock}>{`function handleAdd() {
  setItems(prev => prev + 1);
}

function handleAddFive() {
  setItems(prev => prev + 5);
}

function handleDouble() {
  setItems(prev => prev * 2);
}

function handleRemove() {
  setItems(prev => Math.max(0, prev - 1));
}

function handleReset() {
  setItems(0);  // OK — nie bazuje na prev
}`}</pre>
      )}

      <div style={s.explanation}>
        <h3>Zasada</h3>
        <p>
          <strong>Zawsze używaj funkcji w setterze, gdy aktualizujesz stan na
          bazie poprzedniej wartości.</strong>
        </p>
        <ul>
          <li>
            ❌ <code>setCount(count + 1)</code> — niebezpieczne
          </li>
          <li>
            ✓ <code>setCount(prev =&gt; prev + 1)</code> — prawidłowe
          </li>
        </ul>
      </div>
    </div>
  );
}

const s = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f0f2f5',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif'
  },
  tabsContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    borderBottom: '2px solid #ddd'
  },
  tab: {
    padding: '10px 20px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#666',
    borderBottom: '3px solid transparent',
    transition: 'all 0.2s'
  },
  tabActive: {
    color: '#0d6efd',
    borderBottomColor: '#0d6efd'
  },
  content: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '20px'
  },
  demo: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '1px solid #e0e0e0'
  },
  button: {
    padding: '10px 20px',
    marginRight: '10px',
    marginBottom: '10px',
    backgroundColor: '#0d6efd',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
  },
  dangerButton: {
    backgroundColor: '#dc3545'
  },
  buttonGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '15px'
  },
  toggleCode: {
    padding: '8px 16px',
    backgroundColor: '#198754',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    marginBottom: '15px'
  },
  codeBlock: {
    backgroundColor: '#282c34',
    color: '#abb2bf',
    padding: '15px',
    borderRadius: '4px',
    overflowX: 'auto',
    fontSize: '13px',
    lineHeight: '1.5',
    marginBottom: '20px'
  },
  explanation: {
    backgroundColor: '#e7f3ff',
    padding: '15px',
    borderLeft: '4px solid #0d6efd',
    borderRadius: '4px',
    marginTop: '20px'
  },
  hint: {
    color: '#555',
    fontSize: '14px',
    lineHeight: '1.6',
    marginTop: '15px'
  },
  code: {
    backgroundColor: '#f5f5f5',
    padding: '2px 6px',
    borderRadius: '3px',
    fontFamily: 'monospace',
    display: 'inline-block'
  }
};

export default AktualizacjaStanu;
