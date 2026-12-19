const SubmissionSuccess  = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="bg-surface border border-brand rounded-xl p-8 text-center max-w-md shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <p className="text-5xl mb-4">✔️</p>

            <h1 className="text-2xl font-bold text-text-primary mb-3">
                Response submitted successfully!
            </h1>

            <p className="text-brand">
                Thank you for taking the time to respond.
            </p>
        </div>
    </div>
  )
}

export default SubmissionSuccess 
