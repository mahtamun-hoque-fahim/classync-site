export function Problem() {
  return (
    <section className="problem" aria-labelledby="problem-title">
      <div className="container problem-grid">
        <h2 id="problem-title" data-reveal>
          Which room is next? <em>Stop counting periods.</em>
        </h2>
        <p data-reveal="1">
          A weekly timetable is easy to write down and hard to carry in your head: six periods, a
          lab that runs double, a gap on Tuesday, a class test you forgot about. Set the routine up
          once at the start of the semester, and ClasSync keeps track from then on.
        </p>
      </div>
    </section>
  );
}
