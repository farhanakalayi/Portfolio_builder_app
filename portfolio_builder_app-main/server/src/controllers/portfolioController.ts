import { Response } from 'express';
import { Portfolio } from '../models/Portfolio';
import { Project } from '../models/Project';
import { AuthenticatedRequest } from '../types/express';

const serializePortfolio = async (portfolio: any) => {
  const portfolioObj = portfolio.toObject();
  const projects = (await Project.find({ userId: portfolio.userId }).sort({ createdAt: -1 })).map((project) => {
    const projectObj = project.toObject();
    projectObj.id = projectObj._id;
    delete projectObj._id;
    return projectObj;
  });
  portfolioObj.id = portfolioObj._id;
  portfolioObj.projects = projects;
  delete portfolioObj._id;
  return portfolioObj;
};

export const createPortfolio = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const portfolio = await Portfolio.create({ ...req.body, userId: req.user?._id });
    res.status(201).json(await serializePortfolio(portfolio));
  } catch (err) {
    res.status(500).json({ message: 'Error creating portfolio', error: err });
  }
};

export const getAllPortfolios = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const portfolios = await Portfolio.find();
    const portfoliosWithId = await Promise.all(portfolios.map(serializePortfolio));
    res.json(portfoliosWithId);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching portfolios', error: err });
  }
};

export const getMyPortfolio = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user?._id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(await serializePortfolio(portfolio));
  } catch (err) {
    res.status(500).json({ message: 'Error fetching portfolio', error: err });
  }
};

export const getPortfolioById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(await serializePortfolio(portfolio));
  } catch (err) {
    res.status(500).json({ message: 'Error fetching portfolio', error: err });
  }
};

export const updatePortfolio = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user?._id },
      { $set: req.body },
      { new: true }
    );
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(await serializePortfolio(portfolio));
  } catch (err) {
    res.status(500).json({ message: 'Error updating portfolio', error: err });
  }
};

export const deletePortfolio = async (req: AuthenticatedRequest, res: Response) => {
  try {
    let deleted;
    if (req.params.id && req.user?.role === 'admin') {
      deleted = await Portfolio.findByIdAndDelete(req.params.id);
    } else {
      deleted = await Portfolio.findOneAndDelete({ userId: req.user?._id });
    }
    if (!deleted) return res.status(404).json({ message: 'Portfolio not found' });
    res.json({ message: 'Portfolio deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting portfolio', error: err });
  }
};
