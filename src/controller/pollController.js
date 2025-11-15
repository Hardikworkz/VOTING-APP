const Poll = require('../models/pollModel.js')

exports.createPoll = async (req, res) => {
   try {
    const {question , options} = req.body;
    const poll = new Poll({
        question,
        options: options.map(opt=> ({test: opt})) 
    });
    await poll.save();
    res.status(200).json({
        message: "Poll created Successfully" ,
        poll
    });
   } catch (error) {
    res.status(500).json({message: error.message})
   }
};

exports.vote = async (req, res) => {
    const {pollId} = req.params;
    const {optionIndex} = req.body;

    try {
        const poll = await Poll.findById(pollId)
        if (!poll) return res.status(404).json({ message: "Poll not found" });

    // Increment vote count safely
    poll.options[optionIndex].votes += 1;

    await poll.save();

    res.status(200).json({
      message: "Vote recorded successfully",
      poll
    });
    } catch (error) {
        res.status(500).json({ message: err.message });
    }
}


exports.getResults = async (req, res) => {
  const { pollId } = req.params;
 
  try {
    const poll = await Poll.findById(pollId);

    if (!poll) return res.status(404).json({ message: "Poll not found" });

    res.status(200).json({
      question: poll.question,
      results: poll.options.map(opt => ({
        text: opt.text,
        votes: opt.votes
      }))
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
