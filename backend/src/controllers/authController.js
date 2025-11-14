const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const bcrypt = require('bcrypt');
const { signAccessToken, signRefreshToken, verifyRefresh } = require('../utils/token');

exports.register = async (req, res, next) => {
  try {
    const { user_name, email, password } = req.body;
    console.log('Register route hit', req.body);
    if (!user_name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Email already used' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ user_name, email, password: hashed });
    res.json({ success: true, data: { id: user.id, email: user.email } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = signAccessToken({ id: user.id });
    const refreshToken = signRefreshToken({ id: user.id });
    await RefreshToken.create({ token: refreshToken, userId: user.id });

    res.json({ accessToken, refreshToken });
  } catch (err) { next(err); }
};

exports.refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ message: 'Missing refreshToken' });

    // verify token signature
    let payload;
    try { payload = verifyRefresh(refreshToken); } catch (e) { return res.status(403).json({ message: 'Invalid refresh token' }); }

    // check stored token
    const stored = await RefreshToken.findOne({ where: { token: refreshToken, revoked: false } });
    if (!stored) return res.status(403).json({ message: 'Refresh token revoked or not found' });

    const accessToken = signAccessToken({ id: payload.id });
    const newRefresh = signRefreshToken({ id: payload.id });
    // revoke old
    stored.revoked = true;
    await stored.save();
    await RefreshToken.create({ token: newRefresh, userId: payload.id });

    res.json({ accessToken, refreshToken: newRefresh });
  } catch (err) { next(err); }
};

exports.logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ message: 'Missing refreshToken' });
    const stored = await RefreshToken.findOne({ where: { token: refreshToken } });
    if (stored) { stored.revoked = true; await stored.save(); }
    res.json({ success: true });
  } catch (err) { next(err); }
};

exports.me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['id','user_name','email'] });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
};
