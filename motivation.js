
export default function handler(req, res) {
  const { stats } = req.body;

  const message = `You've maintained a ${stats.streak}-day streak and completed ${stats.totalMinutes} minutes. Your top activity is ${stats.mostFrequent}. Stay consistent!`;

  res.status(200).json({ message });
}
