function AddressForm({ values, errors, onChange }) {
  return (
    <div className="form-section">
      <h3>Adres Bilgileri</h3>
      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="addr-city" className="form-label">
            İl
          </label>
          <input
            id="addr-city"
            name="city"
            type="text"
            className={`form-input ${errors.city ? 'has-error' : ''}`}
            placeholder="Örn: İstanbul"
            value={values.city}
            onChange={onChange}
          />
          {errors.city && <span className="field-error">{errors.city}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="addr-district" className="form-label">
            İlçe
          </label>
          <input
            id="addr-district"
            name="district"
            type="text"
            className={`form-input ${errors.district ? 'has-error' : ''}`}
            placeholder="Örn: Küçükçekmece / Silivri"
            value={values.district}
            onChange={onChange}
          />
          {errors.district && <span className="field-error">{errors.district}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="addr-neighborhood" className="form-label">
          Mahalle
        </label>
        <input
          id="addr-neighborhood"
          name="neighborhood"
          type="text"
          className={`form-input ${errors.neighborhood ? 'has-error' : ''}`}
          placeholder="Örn: Atakent Mahallesi"
          value={values.neighborhood}
          onChange={onChange}
        />
        {errors.neighborhood && <span className="field-error">{errors.neighborhood}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="addr-full" className="form-label">
          Açık Adres (Cadde, Sokak, Bina &amp; Daire No)
        </label>
        <textarea
          id="addr-full"
          name="fullAddress"
          className={`note-textarea ${errors.fullAddress ? 'has-error' : ''}`}
          placeholder="Cadde, sokak, bina no, kat ve daire bilgisi..."
          value={values.fullAddress}
          onChange={onChange}
        />
        {errors.fullAddress && <span className="field-error">{errors.fullAddress}</span>}
      </div>
    </div>
  );
}

export default AddressForm;
