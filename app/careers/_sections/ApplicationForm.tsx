import CareerForm from '@/components/CareerForm';

export default function ApplicationForm() {
  return (
    <section className="s w" id="apply-now">
      <div className="wrap">
        <div className="rv">
          <h2 className="h2">Introduce yourself.</h2>
          <p className="lead">A few details are enough. We read every note.</p>
          <CareerForm />
        </div>
      </div>
    </section>
  );
}
