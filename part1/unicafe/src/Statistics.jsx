import StatisticLine from './StatisticLine'

const Statistics = ({ good, neutral, bad }) => {
  const totalFeedback = good + neutral + bad

  if (totalFeedback === 0) {
    return (
      <>
        <h2>Statistics</h2>
        <p>No feedback given</p>
      </>
    )
  }

  const averageScore = (good - bad) / totalFeedback
  const positivePercentage = (good / totalFeedback) * 100

  return (
    <>
      <h2>Statistics</h2>
      <table>
        <tbody>
          <StatisticLine text="good" value={good} />
          <StatisticLine text="neutral" value={neutral} />
          <StatisticLine text="bad" value={bad} />
          <StatisticLine text="all" value={totalFeedback} />
          <StatisticLine text="average" value={averageScore.toFixed(2)} />
          <StatisticLine
            text="positive"
            value={`${positivePercentage.toFixed(2)} %`}
          />
        </tbody>
      </table>
    </>
  )
}

export default Statistics
