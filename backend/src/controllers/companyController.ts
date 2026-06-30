import { Response, NextFunction } from 'express';
import Company from '../models/Company';
import Certificate from '../models/Certificate';
import { AuthRequest } from '../middlewares/auth';
import { logAudit } from '../utils/audit';

export const getMyCompany = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'Current user has no associated company.' });
      return;
    }

    const company = await Company.findById(req.user.company).populate('certificates');
    if (!company) {
      res.status(404).json({ success: false, message: 'Company not found.' });
      return;
    }

    res.json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const updateMyCompany = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'Current user has no associated company.' });
      return;
    }

    const { website, email, phone, address, branches, departments } = req.body;
    const company = await Company.findById(req.user.company);

    if (!company) {
      res.status(404).json({ success: false, message: 'Company not found.' });
      return;
    }

    if (website !== undefined) company.website = website;
    if (email !== undefined) company.email = email;
    if (phone !== undefined) company.phone = phone;
    if (address !== undefined) company.address = address;
    if (branches !== undefined) company.branches = branches;
    if (departments !== undefined) company.departments = departments;

    await company.save();

    await logAudit(
      req.user._id.toString(),
      'COMPANY_UPDATE',
      'Company',
      company._id.toString(),
      undefined,
      req.ip,
      req.headers['user-agent']
    );

    res.json({
      success: true,
      message: 'Company details updated successfully.',
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const addCompanyCertificate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'Current user has no associated company.' });
      return;
    }

    const { name, certificateNumber, issuedBy, issueDate, expiryDate, fileUrl } = req.body;

    const newCertificate = await Certificate.create({
      company: req.user.company,
      name,
      certificateNumber,
      issuedBy,
      issueDate,
      expiryDate,
      fileUrl,
      status: 'Active',
    });

    const company = await Company.findById(req.user.company);
    if (company) {
      company.certificates.push(newCertificate._id as any);
      await company.save();
    }

    await logAudit(
      req.user._id.toString(),
      'COMPANY_CERTIFICATE_ADD',
      'Certificate',
      newCertificate._id.toString(),
      { companyId: req.user.company },
      req.ip,
      req.headers['user-agent']
    );

    res.status(201).json({
      success: true,
      message: 'Certificate uploaded successfully.',
      data: newCertificate,
    });
  } catch (error) {
    next(error);
  }
};
