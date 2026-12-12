function ExtraOptions({ extras, selectedExtras, onToggle }) {
  if (!extras || extras.length === 0) return null;

  return (
    <div className="option-block">
      <span className="option-block-title">Ekstra Malzemeler (İsteğe Bağlı)</span>
      <div className="extras-list">
        {extras.map((extra) => {
          const isChecked = selectedExtras.includes(extra.name);
          return (
            <label
              key={extra.name}
              className={`extra-checkbox-row ${isChecked ? 'checked' : ''}`}
            >
              <span className="extra-left">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(extra.name)}
                />
                <span>{extra.name}</span>
              </span>
              <span className="extra-price">
                {extra.price > 0 ? `+${extra.price} TL` : 'Ücretsiz'}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default ExtraOptions;
