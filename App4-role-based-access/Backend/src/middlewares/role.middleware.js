const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user.role;

      // check if role allowed
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          message: "Access denied",
        });
      }

      next();
    } catch {
      res.status(500).json({ message: "Server error" });
    }
  };
};

module.exports = roleMiddleware;