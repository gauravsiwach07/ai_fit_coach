
export default function handler(req, res) {
  const { message } = req.body;

  res.status(200).json({
    reply: "Smart AI: Based on your fitness journey, " + message
  });
}
