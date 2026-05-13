import Token from "../models/Token.js";

// 🔹 Generate Token
export const generateToken = async (req, res) => {
  try {
    const { queueType } = req.body;

    if (!queueType) {
      return res.status(400).json({ msg: "Queue type required" });
    }

   

    const lastToken = await Token.findOne({ queueType })
      .sort({ tokenNumber: -1 });

    const newTokenNumber = lastToken ? lastToken.tokenNumber + 1 : 1;

    const token = await Token.create({
      user: req.user._id,  
      queueType,
      tokenNumber: newTokenNumber,
      currentServing: lastToken?.currentServing || 1,
    });

    res.status(201).json(token);

  } catch (err) {
    console.error("Generate Token Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


// 🔹 Get ONLY current user's tokens
export const getMyTokens = async (req, res) => {
  try {
    console.log("🔥 CONTROLLER HIT");
    console.log("USER ID:", req.user._id);

    const tokens = await Token.find({ user: req.user._id }) // ✅ FIXED
      .sort({ createdAt: -1 });

    res.status(200).json(tokens || []);

  } catch (err) {
    console.error("Fetch Tokens Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


// 🔹 Admin: Move Queue Forward
export const nextToken = async (req, res) => {
  try {
    const { queueType } = req.body;

    if (!queueType) {
      return res.status(400).json({ msg: "Queue type required" });
    }

    const tokens = await Token.find({ queueType });

    if (!tokens.length) {
      return res.status(404).json({ msg: "No tokens in this queue" });
    }

    const nextServing =
      Math.max(...tokens.map((t) => t.currentServing || 1)) + 1;

    await Token.updateMany(
      { queueType },
      { $set: { currentServing: nextServing } }
    );

    res.status(200).json({
      queueType,
      currentServing: nextServing,
    });

  } catch (err) {
    console.error("Next Token Error:", err);
    res.status(500).json({ msg: "Error updating queue" });
  }
};