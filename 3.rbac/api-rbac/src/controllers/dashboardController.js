// Author: giangledev: 
import { StatusCodes } from 'http-status-codes'

const access = async (req, res) => {
  try {
    // req.user is populated by isAuthorized middleware
    return res.status(StatusCodes.OK).json(req.user)
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Internal server error' })
  }
}

export const dashboardController = {
  access
}
