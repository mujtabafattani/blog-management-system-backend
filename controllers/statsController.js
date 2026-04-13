const statsService = require('../services/statsService');

const getPostStats = async (req, res, next) => {
  try {
    const stats = await statsService.getPostStats();
    res.json(stats);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

module.exports = {
  getPostStats
};
