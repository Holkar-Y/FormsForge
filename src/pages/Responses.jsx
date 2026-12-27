import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import BackToDashboard from "../components/BackToDashboard";

const Responses = () => {
    const {formId}=useParams();
    const form=useSelector((state)=>state.forms.forms.find((item)=>item.id===Number(formId)));

    if(!form){
      return <div>Form not found</div>
    }
  return (
    <div className="min-h-screen bg-background text-text-primary p-8">
      <div className="mb-6"><BackToDashboard /></div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{form.title}</h1>
        <p className="text-brand mt-2">{form.submissions.length} Response</p>
      </div>

      <div>
        {form.submissions.length===0?(
          <div className="bg-surface border border-brand-light rounded-xl p-10 text-center shadow-sm">
            <p className="text-4xl mb-4">📋</p>
            <h2 className="text-xl font-semibold text-text-primary mb-2">No responses yet!</h2>
            <p className="text-brand">Responses will appear here once someone submits your form.</p>
          </div>
        ):(
          <div>
            {form.submissions.map((submission)=>(
              <div key={submission.id} className="bg-surface border border-brand-light rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 mb-5">
                <p className="text-sm text-brand mb-5">Submitted: {new Date(submission.submittedAt).toLocaleString()}</p>

                {form.questions.map((question) => (
                    <div key={question.id} className="border-t border-brand-light py-4">
                        <p className="font-semibold text-text-primary mb-2">{question.title}</p>

                        <p className="text-brand">{submission.answers[question.id] || "Not answered"}</p>
                    </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Responses 
