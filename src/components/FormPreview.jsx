
const FormPreview = ({form, onClose}) => {
    return (
    <div className="bg-surface text-text-primary w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl p-6 border border-brand">

        <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brand">Form Preview</h2>

        <button
            type="button"
            onClick={onClose}
            className="text-brand hover:bg-brand-light rounded-lg px-2 py-1 transition"
        >✕</button>
        </div>

        <div className="border-b border-brand pb-5 mb-6">
            <h1 className="text-2xl font-bold text-text-primary">{form.title}</h1>

            <p className="text-brand mt-2">{form.description}</p>
        </div>

        <div className="flex flex-col gap-6">
        {form.questions.map((item, index) => (
            <div key={item.id} className="border border-brand rounded-lg p-4 bg-background">
            <h3 className="font-semibold text-text-primary mb-3">
                {index + 1}. {item.title}
                {item.required && (
                <span className="text-brand ml-1">*</span>
                )}
            </h3>

            {item.type === "Short answer" && (
                <input
                type="text"
                placeholder="Your answer"
                disabled
                className="w-full border border-brand rounded-lg p-3 bg-brand-light text-text-primary placeholder:text-brand/60 focus:outline-none"
                />
            )}

            {item.type === "Paragraph" && (
                <textarea
                placeholder="Your answer"
                disabled
                rows={4}
                className="w-full border border-brand rounded-lg p-3 bg-brand-light text-text-primary placeholder:text-brand/60 focus:outline-none"
                />
            )}

            {item.type === "Multiple Choice" && (
                <div className="flex flex-col gap-3">
                {(item.options || []).map((option, index) => (
                    <label key={index} className="flex items-center gap-2 text-text-primary">
                    <input
                        type="radio"
                        disabled
                        className="accent-[#86198f]"
                    />{option}
                    </label>
                ))}
                </div>
            )}
            </div>
        ))}
        </div>

        <div className="mt-8 pt-5 border-t border-brand flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-sm text-brand">Preview mode | Responses are not being collected</p>

        <button
            type="button"
            disabled
            className="bg-brand text-fuchsia-100 px-6 py-2 rounded-lg opacity-60 cursor-not-allowed"
        >Submit</button>
        </div>

    </div>
    );
}

export default FormPreview