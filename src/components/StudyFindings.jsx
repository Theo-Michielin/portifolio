import './StudyFindings.css'

export function StudyFindings({ findings }) {
  return (
    <table className="findings">
      <thead>
        <tr>
          <th scope="col">O que observei</th>
          <th scope="col">O que decidi</th>
        </tr>
      </thead>
      <tbody>
        {findings.map((finding) => (
          <tr key={finding.observation}>
            <td>{finding.observation}</td>
            <td>{finding.decision}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
