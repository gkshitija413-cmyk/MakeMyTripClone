const Language = ({ onClose }) => {
  const handleApply = (e) => {
    e.preventDefault()
    onClose()   // 🔹 close popup
  }

  return (
    <div className="mylanguage_popup">
      <form>
        <label htmlFor="country">
          Country
          <select name="country" id="country">
            <option value="India">India</option>
          </select>
        </label>

        <label htmlFor="Currency">
          Currency
          <select name="Currency" id="Currency">
            <option value="INR">Indian Rupee</option>
          </select>
        </label>

        <label htmlFor="lang">
          Language
          <select name="lang" id="lang">
            <option value="English">English</option>
          </select>
        </label>

        <button
          className="Apply"
          style={{ backgroundImage: 'linear-gradient(to right, rgb(11, 178, 245),rgb(0, 89, 255))' }}
          onClick={handleApply}
        >
          Apply
        </button>
      </form>
    </div>
  )
}
export default Language
