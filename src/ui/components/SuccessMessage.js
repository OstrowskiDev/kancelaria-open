import CheckIco from "../icons/CheckIco"

export function SuccessMessage({ showSuccessMessage, setShowSuccessMessage }) {
  return (
    <div
      className={`success-message-container flex ${showSuccessMessage ? "message-visible" : "message-hidden"} fixed left-1/2 transform -translate-x-1/2 w-[520px] bg-white border-2 border-secondary-400 px-4 rounded-2xl shadow-lg z-50 cursor-pointer`}
      onClick={() => setShowSuccessMessage(false)}
    >
      <div className="success-message-icon h-12 w-12 mr-4 mt-2 pt-[9px] pl-[8px] rounded-full bg-secondary-100">
        <CheckIco />
      </div>
      <div className="success-message-content flex flex-col justify-center h-16 pb-1">
        <h3 className="success-message-title uppercase font-semibold text-xl text-primary-500">
          Wiadomość została wysłana
        </h3>
        <p className="success-message-info text-sm text-primary-500">
          Dziękujemy za kontakt, odpowiemy najszybciej jak to możliwe.
        </p>
      </div>
      <div className="success-message-close fixed top-0 right-2 text-primary-400">
        <p>x</p>
      </div>
    </div>
  )
}
