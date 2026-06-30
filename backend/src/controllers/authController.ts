import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Company from '../models/Company';
import { AuthRequest } from '../middlewares/auth';
import { logAudit } from '../utils/audit';
import { logger } from '../utils/logger';
import { sendEmail } from '../config/mail';

const JWT_SECRET = process.env.JWT_SECRET || 'bharat_ledger_super_secure_jwt_secret_key_2026';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'bharat_ledger_super_secure_refresh_token_secret_key_2026';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'none' as const,
};

const setAuthCookies = (res: Response, accessToken: string, refreshToken: string) => {
  res.cookie('token', accessToken, {
    ...cookieOptions,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
  res.cookie('refreshToken', refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

const clearAuthCookies = (res: Response) => {
  res.clearCookie('token', cookieOptions);
  res.clearCookie('refreshToken', cookieOptions);
};

const generateTokens = (userId: string) => {
  const accessToken = jwt.sign({ id: userId }, JWT_SECRET, {
    expiresIn: (process.env.JWT_EXPIRES_IN as any) || '1d',
  });
  const refreshToken = jwt.sign({ id: userId }, JWT_REFRESH_SECRET, {
    expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN as any) || '7d',
  });
  return { accessToken, refreshToken };
};

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, email, password, role, companyDetails, companyId } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ success: false, message: 'User already registered with this email.' });
      return;
    }

    let finalCompanyId = companyId || null;

    // Create new company if details provided and user role supports it
    if (!finalCompanyId && companyDetails && role !== 'Customer' && role !== 'Super Admin') {
      const companyExists = await Company.findOne({ name: companyDetails.name });
      if (companyExists) {
        res.status(400).json({ success: false, message: 'Company with this name already exists.' });
        return;
      }
      
      const newCompany = await Company.create({
        name: companyDetails.name,
        taxId: companyDetails.taxId || `TAX-${Date.now()}`,
        type: companyDetails.type || (role === 'Manufacturer' ? 'Manufacturer' : 'Supplier'),
        address: companyDetails.address || {},
        branches: companyDetails.branches || [],
        departments: companyDetails.departments || ['Operations'],
      });
      finalCompanyId = newCompany._id;
      logger.info(`Company ${newCompany.name} registered during user sign-up.`);
    }

    const verificationToken = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1h' });

    const newUser = await User.create({
      name,
      email,
      password,
      role,
      company: finalCompanyId,
      isVerified: true, // Auto verify in local development for easier testing
      verificationToken,
    });

    const { accessToken, refreshToken } = generateTokens(newUser._id.toString());
    newUser.refreshToken = refreshToken;
    await newUser.save();
    setAuthCookies(res, accessToken, refreshToken);

    await logAudit(
      newUser._id.toString(),
      'USER_REGISTER',
      'User',
      newUser._id.toString(),
      { role, companyId: finalCompanyId },
      req.ip,
      req.headers['user-agent']
    );

    try {
      await sendEmail(
        newUser.email,
        'Welcome to BharatLifeLedger',
        `
          <div style="font-family: Arial, sans-serif; color: #111;">
            <h2>Welcome ${newUser.name}</h2>
            <p>Your account has been created successfully.</p>
            <p>Thank you for registering with <strong>BharatLifeLedger</strong>.</p>
          </div>
        `
      );
    } catch (emailError) {
      logger.warn('Registration email send failed', {
        email: newUser.email,
        error: String(emailError),
      });
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: {
        token: accessToken,
        refreshToken,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          company: newUser.company,
          isVerified: newUser.isVerified,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ success: false, message: 'Please provide email and password.' });
      return;
    }

    const user = await User.findOne({ email }).populate('company');
    if (!user || !(await user.comparePassword(password))) {
      res.status(401).json({ success: false, message: 'Invalid credentials.' });
      return;
    }

    const { accessToken, refreshToken } = generateTokens(user._id.toString());
    user.refreshToken = refreshToken;
    await user.save();
    setAuthCookies(res, accessToken, refreshToken);

    await logAudit(
      user._id.toString(),
      'USER_LOGIN',
      'User',
      user._id.toString(),
      undefined,
      req.ip,
      req.headers['user-agent']
    );

    res.json({
      success: true,
      message: 'Login successful.',
      data: {
        token: accessToken,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          company: user.company,
          isVerified: user.isVerified,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const refreshToken = req.body.refreshToken || req.cookies?.refreshToken;

    if (!refreshToken) {
      res.status(400).json({ success: false, message: 'Refresh token is required.' });
      return;
    }

    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as { id: string };
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      clearAuthCookies(res);
      res.status(401).json({ success: false, message: 'Invalid or expired refresh token.' });
      return;
    }

    const tokens = generateTokens(user._id.toString());
    user.refreshToken = tokens.refreshToken;
    await user.save();
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    res.json({
      success: true,
      data: {
        token: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
    });
  } catch (error) {
    clearAuthCookies(res);
    res.status(401).json({ success: false, message: 'Token refresh failed.' });
  }
};

export const getProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }
    res.json({
      success: true,
      data: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        company: req.user.company,
        isVerified: req.user.isVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }

    const { name, password } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }

    if (name) user.name = name;
    if (password) user.password = password;

    await user.save();

    await logAudit(
      user._id.toString(),
      'USER_UPDATE_PROFILE',
      'User',
      user._id.toString(),
      undefined,
      req.ip,
      req.headers['user-agent']
    );

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (req.user) {
      const user = await User.findById(req.user._id);
      if (user) {
        user.refreshToken = undefined;
        await user.save();
        await logAudit(
          user._id.toString(),
          'USER_LOGOUT',
          'User',
          user._id.toString(),
          undefined,
          req.ip,
          req.headers['user-agent']
        );
      }
    }

    clearAuthCookies(res);
    res.json({ success: true, message: 'Logged out successfully.' });
  } catch (error) {
    next(error);
  }
};

export const requestPasswordReset = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      // In secure environments, do not leak user existence. 
      // For local development ease, confirm it anyway or send success status.
      res.json({ success: true, message: 'Password reset link dispatched if user exists.' });
      return;
    }

    const resetToken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '15m' });
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    await user.save();

    // Log the link so developers can see it in terminal!
    logger.info(`[RESET PASSWORD LINK] ${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`);

    res.json({
      success: true,
      message: 'Password reset link generated and output to server console logs.',
      resetToken // Also return for easy integration testing
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { token, newPassword } = req.body;

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
    const user = await User.findOne({
      _id: decoded.id,
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) {
      res.status(400).json({ success: false, message: 'Invalid or expired reset token.' });
      return;
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    await logAudit(
      user._id.toString(),
      'USER_RESET_PASSWORD',
      'User',
      user._id.toString(),
      undefined,
      req.ip,
      req.headers['user-agent']
    );

    res.json({ success: true, message: 'Password reset successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to reset password.' });
  }
};
