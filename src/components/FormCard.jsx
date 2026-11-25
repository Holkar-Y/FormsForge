

const FormCard = ({form, onEdit}) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm flex flex-col gap-3">
        <h2 className="text-xl">{form.title}</h2>
        <p >{form.description}</p>
        <p className="font-extralight">{form.questions} questions</p>
        <p className="font-extralight">{form.responses} responses</p>
        <button className="bg-fuchsia-800 px-4 py-1 rounded-lg border text-fuchsia-100 border-transparent hover:border-fuchsia-300" onClick={onEdit}>Edit</button>
    </div>
  )
}

export default FormCard
