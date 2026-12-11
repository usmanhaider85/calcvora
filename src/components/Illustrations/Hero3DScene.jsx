export default function Hero3DScene() {
  return (
    <div className="hero-3d-stage" aria-hidden="true">
      <div className="hero-orb hero-orb-orange" />
      <div className="hero-orb hero-orb-indigo" />
      <div className="hero-orb hero-orb-cyan" />

      {/* Floating 3D Math Symbol Badges */}
      <div className="float-chip float-chip-1">
        <span className="float-chip-symbol" style={{ color: '#FF7628' }}>%</span>
        <span className="float-chip-meta">+25.4%</span>
      </div>

      <div className="float-chip float-chip-2">
        <span className="float-chip-symbol" style={{ color: '#5546E8' }}>÷</span>
        <span className="float-chip-meta">16 : 9</span>
      </div>

      <div className="float-chip float-chip-3">
        <span className="float-chip-symbol" style={{ color: '#06B6D4' }}>+</span>
        <span className="float-chip-meta">31.2% Margin</span>
      </div>

      {/* Tilted 3D Glass Calculator Device */}
      <div className="calc-device-3d">
        <div className="calc-device-top-glow" />
        <div className="calc-device-screen">
          <div className="calc-device-screen-row">
            <span className="calc-device-tag">NET PROFIT</span>
            <span className="calc-device-dot" />
          </div>
          <div className="calc-device-value">$14,820.00</div>
          <div className="calc-device-sub">Margin 34.8% &bull; Markup 53.4%</div>
          <div className="calc-device-bars">
            <span style={{ width: '42%', background: '#FF7628' }} />
            <span style={{ width: '76%', background: '#5546E8' }} />
            <span style={{ width: '58%', background: '#06B6D4' }} />
          </div>
        </div>

        <div className="calc-device-keypad">
          {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'].map(
            (key) => {
              const isOp = ['÷', '×', '−', '+'].includes(key);
              const isEq = key === '=';
              return (
                <div
                  key={key}
                  className={`calc-key-3d ${isOp ? 'is-op' : ''} ${isEq ? 'is-eq' : ''}`}
                >
                  {key}
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
