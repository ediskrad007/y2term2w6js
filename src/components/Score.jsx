function Score({ courseName, courseResult }) {
  function Show({ result }) {
    return (
      <>
        <tr>
          <td>{result.firstName}</td>
          <td>{result.lastName}</td>
          {result.score >= 50 ? (
            <td>{result.score}</td>
          ) : (
            <td className="warning">{result.score}</td>
          )}
        </tr>
      </>
    );
  }
  return (
    <>
      <div className="scores">
        <h1>{courseName}</h1>

        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {courseResult.map((student) => (
              <Show result={student} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Score;
