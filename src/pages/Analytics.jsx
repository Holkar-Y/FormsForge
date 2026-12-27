import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import BackToDashboard from "../components/BackToDashboard";

const Analytics = () => {
    const {formId}=useParams();
    const form=useSelector((state)=>state.forms.forms.find((item)=>item.id===Number(formId)))

    if (!form) {
        return <div>Form not found</div>;
    }

    const mcqQuestions= form.questions.filter((question)=>question.type==="Multiple Choice");

    const analyticsData=mcqQuestions.map((question)=>{
        const optionStats=question.options.map((option)=>{

            const votes = form.submissions.filter(
                (submission) => submission.answers[question.id] === option
            ).length;

            const totalAnswers = form.submissions.filter(
                (submission) => submission.answers[question.id]
            ).length;

            const percentage = totalAnswers > 0
            ? (votes / totalAnswers) * 100
            : 0;

            return{option, votes, percentage};
        })

        return {
            questionTitle:question.title,
            options:optionStats
        }
    })

    const header=[
        "Submitted At",
        ...form.questions.map((question)=>question.title)
    ]

    const rows=form.submissions.map((submission)=>{return[
        submission.submittedAt,
        ...form.questions.map((question)=>{
            return submission.answers[question.id] || "";
        })
    ]})

     const escapeCsv=(value)=>{
        return `"${String(value ?? "").replace(/"/g, '""')}"`
     };

     const csvContent=[header, ...rows].map((row)=>row.map(escapeCsv).join(",")).join("\n");

     const handleExport=()=>{
        const blob=new Blob([csvContent],{
            type: "text/csv;charset=utf-8;"
        });
        const url=URL.createObjectURL(blob);
        const link=document.createElement("a");
        link.href=url;
        link.download=`${form.title}-responses.csv`;
        link.click();
        URL.revokeObjectURL(url);
     };

    return (
        <div className="min-h-screen bg-background text-text-primary p-8">
            <div className="mb-6">
                <BackToDashboard />
            </div>
            <h1 className="text-3xl font-bold mb-8">
                {form.title} - Analytics
            </h1>

            <button onClick={handleExport} className="bg-brand text-white mb-5 px-5 py-3 rounded-lg hover:bg-fuchsia-900 transition-all">Export Responses CSV</button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-surface border border-brand-light rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <p className="text-brand mb-2">Total Responses</p>
                    <h2 className="text-3xl font-bold">{form.submissions.length}</h2>
                </div>

                <div className="bg-surface border border-brand-light rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <p className="text-brand mb-2">Total Questions</p>
                    <h2 className="text-3xl font-bold">{form.questions.length}</h2>
                </div>

                <div className="bg-surface border border-brand-light rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <p className="text-brand mb-2">Form Status</p>
                    <h2 className="text-2xl font-bold">
                        {form.published ? "Published" : "Unpublished"}
                    </h2>
                </div>

            </div>

            {analyticsData.length===0
            ?(<p>No multiple-choice questions to analyze yet!</p>)
            :(<div className="mt-8 space-y-6">
                {analyticsData.map((question,index)=>(
                    <div key={index} className="bg-surface border border-brand-light rounded-xl p-6">
                        <h2 className="text-xl font-semibold text-text-primary">{question.questionTitle}</h2>

                        <div className="mt-5 space-y-4">
                            {question.options.map((item,index)=>(
                                <div key={index}>
                                    <div className="flex justify-between mb-2">
                                        <p>{item.option}</p>
                                        <p>{item.votes} votes ({item.percentage.toFixed(1)}%)</p>
                                    </div>

                                    <div className="w-full bg-brand-light rounded-full h-3">
                                        <div className="bg-brand h-3 rounded-full" style={{width: `${item.percentage}%`}}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>)}
        </div>
    );
};

export default Analytics
