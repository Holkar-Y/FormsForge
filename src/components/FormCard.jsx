const FormCard = ({form, onEdit, onDelete, onBuild, onResponse, onAnalytics}) => {
  return (
    <div className="bg-surface p-5 rounded-xl shadow-sm flex flex-col gap-3">
        <h2 className="text-xl">{form.title}</h2>
        <p >{form.description}</p>
        <p className="font-extralight">{form.questions.length} questions</p>
        <p className="font-extralight">{form.submissions.length} responses</p>

        <button className="bg-brand px-4 py-1 rounded-lg border text-fuchsia-100 border-transparent hover:border-brand-light" onClick={onEdit}>Edit</button>

        <button className="bg-brand text-fuchsia-100 px-4 py-1 rounded-lg" onClick={onBuild}>Build Form</button>

        <button className="bg-brand px-4 py-1 rounded-lg border text-fuchsia-100 border-transparent hover:border-brand-light" onClick={onResponse}>View Responses</button>

        <button className="bg-brand px-4 py-1 rounded-lg border text-fuchsia-100 border-transparent hover:border-brand-light" onClick={onAnalytics}>View Analytics</button>

        <button className="bg-brand px-4 py-1 rounded-lg border text-fuchsia-100 border-transparent hover:border-brand-light" onClick={onDelete}>Delete</button>
    </div>
  )
}

export default FormCard