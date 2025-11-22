import { Request, Response } from "express";
import { StockRequestService } from "../../application/services/stockRequest.service";

export class StockRequestController {
  constructor(private service: StockRequestService) { }

  createRequest = async (req: Request, res: Response) => {
    const { branchId, items } = req.body;
    const requestedBy = req.user!.id;
    const result = await this.service.createRequest({ branchId, requestedBy, items });
    res.status(201).json(result);
  }

  getRequest = async (req: Request, res: Response) => {
    
    const branchId = req.query.branchId as string;
    const status = req.query.status as string | undefined;
    const result = await this.service.getRequestsByBranch(branchId,status);
    res.json(result);
  }

  approveItem = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { qty } = req.body;
    const result = await this.service.approveItem(id, qty);
    res.json(result);
  }

  rejectItem = async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await this.service.rejectItem(id);
    res.json(result);
  }

  approveAllRequest = async (req: Request, res: Response) => {
    const { requestId } = req.body;
    const result = await this.service.approveAllRequest(requestId);
    res.json(result);
  }
}
