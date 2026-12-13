import EnquiryForm from '@/components/EnquiryForm';

export default function ChooseConversation() {
  return (
    <section className="s w">
      <div className="wrap">
        <div className="rv">
          <h2 className="h2">Choose the kind of conversation you want.</h2>
          <p className="lead">
            Whether the conversation begins with land, an upcoming development, an existing development challenge or a wider strategic
            opportunity, we would be pleased to understand the context.
          </p>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
