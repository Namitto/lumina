import React, { useState, useEffect } from 'react';
import { AdminDashboard } from './AdminDashboard';
import { SalesDashboard } from './SalesDashboard';
import { LeaseAgentDashboard } from './LeaseAgentDashboard';
import { BDDashboard } from './BDDashboard';
export type UserRole = 'admin' | 'sales-manager' | 'sale-team-leader' | 'sale' | 'pm-manager' | 'pm-team-leader' | 'pm' | 'lease-agent' | 'bd-manager' | 'bd-team-leader' | 'bd';
type RoleConfig = {
  id: UserRole;
  label: string;
  description: string;
  color: string;
  bg: string;
  border: string;
  avatar: string;
};
type RoleGroup = {
  id: string;
  label: string;
  dot: string;
  roles: RoleConfig[];
};
const ROLE_GROUPS: RoleGroup[] = [{
  id: 'admin',
  label: 'Administration',
  dot: '#0d9373',
  roles: [{
    id: 'admin',
    label: 'Admin',
    description: 'Full system access',
    color: '#0d9373',
    bg: '#f0fdf4',
    border: '#bbf7d0',
    avatar: 'A'
  }]
}];

// Flat list for easy lookup
const ROLES: RoleConfig[] = ROLE_GROUPS.flatMap(g => g.roles);
const ROLE_CREDENTIALS: Record<UserRole, {
  account: string;
  password: string;
}> = {
  admin: {
    account: 'admin@mb.com.au',
    password: 'Admin@2025'
  },
  'sales-manager': {
    account: 'salesmgr@mb.com.au',
    password: 'SalesMgr@2025'
  },
  'sale-team-leader': {
    account: 'salestl@mb.com.au',
    password: 'SalesTL@2025'
  },
  sale: {
    account: 'sale@mb.com.au',
    password: 'Sale@2025'
  },
  'pm-manager': {
    account: 'pmmgr@mb.com.au',
    password: 'PMMgr@2025'
  },
  'pm-team-leader': {
    account: 'pmtl@mb.com.au',
    password: 'PMTL@2025'
  },
  pm: {
    account: 'pm@mb.com.au',
    password: 'PM@2025'
  },
  'lease-agent': {
    account: 'lease@mb.com.au',
    password: 'Lease@2025'
  },
  'bd-manager': {
    account: 'bdmgr@mb.com.au',
    password: 'BDMgr@2025'
  },
  'bd-team-leader': {
    account: 'bdlead@mb.com.au',
    password: 'BDLead@2025'
  },
  bd: {
    account: 'bd@mb.com.au',
    password: 'BD@2025'
  }
};
const FONT = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const COLORS = {
  bg: '#F4F5F9',
  white: '#FFFFFF',
  brand: '#1F0942',
  brandHover: '#2D1060',
  accent: '#6C5CE7',
  accentLight: '#EDE9FF',
  labelText: '#3A2B6B',
  mutedText: '#8A8A9A',
  border: '#E2E2EE',
  borderFocus: '#6C5CE7',
  placeholder: '#BCBCCC',
  shadow: '0 8px 40px 0 rgba(108, 92, 231, 0.10), 0 2px 8px 0 rgba(31,9,66,0.07)'
};
type AppShellProps = {
  onLogout: () => void;
  role: UserRole;
};
const AppShellInner: React.FC<AppShellProps> = ({
  onLogout,
  role
}) => {
  if (role === 'bd') return <BDDashboard onLogout={onLogout} bdRole="bd" />;
  if (role === 'bd-team-leader') return <BDDashboard onLogout={onLogout} bdRole="bd-team-leader" />;
  if (role === 'bd-manager') return <BDDashboard onLogout={onLogout} bdRole="bd-manager" />;
  if (role === 'sale' || role === 'sale-team-leader' || role === 'sales-manager') {
    const label = role === 'sales-manager' ? 'Sales Manager' : role === 'sale-team-leader' ? 'Sale TL' : 'Sale';
    return <SalesDashboard onLogout={onLogout} roleLabel={label} />;
  }
  if (role === 'lease-agent' || role === 'pm' || role === 'pm-team-leader') {
    const label = role === 'pm-team-leader' ? 'PM Team Leader' : role === 'pm' ? 'PM' : 'Lease Agent';
    return <LeaseAgentDashboard onLogout={onLogout} roleLabel={label} />;
  }
  // admin, pm-manager
  const label = role === 'pm-manager' ? 'PM Manager' : 'Admin';
  return <AdminDashboard onLogout={onLogout} roleLabel={label} />;
};
type LoginScreenProps = {
  onLogin: (role: UserRole) => void;
};
const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [accountFocused, setAccountFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [roleDropOpen, setRoleDropOpen] = useState(false);
  const [error, setError] = useState('');
  const [autoLoggingIn, setAutoLoggingIn] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!selectedRole) return;
    const creds = ROLE_CREDENTIALS[selectedRole];
    setAccount(creds.account);
    setPassword(creds.password);
    setError('');
    setAutoLoggingIn(true);
    setProgress(0);
    const startTime = Date.now();
    const duration = 1200;
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, elapsed / duration * 100);
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => onLogin(selectedRole), 80);
      }
    };
    requestAnimationFrame(tick);
  }, [selectedRole]);
  const selectedRoleConfig = ROLES.find(r => r.id === selectedRole);
  const inputStyle = (focused: boolean): React.CSSProperties => ({
    width: '100%',
    height: '46px',
    backgroundColor: focused ? COLORS.white : '#FAFAFA',
    border: `1.5px solid ${focused ? COLORS.borderFocus : COLORS.border}`,
    borderRadius: '8px',
    padding: '0 14px',
    fontSize: '15px',
    fontFamily: FONT,
    fontWeight: 400,
    color: COLORS.brand,
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border-color 0.18s ease, background-color 0.18s ease',
    letterSpacing: '0.01em'
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Please select your role to continue.');
      return;
    }
    setError('');
    onLogin(selectedRole);
  };
  return <div style={{
    width: '100%',
    minHeight: '100vh',
    backgroundColor: COLORS.bg,
    display: 'flex',
    flexDirection: 'row',
    position: 'relative',
    overflow: 'hidden',
    margin: 0,
    padding: 0,
    fontFamily: FONT
  }}>
      {/* Left Image Panel */}
      <div style={{
      flex: '0 0 55%',
      height: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
        <img src="https://storage.googleapis.com/storage.magicpath.ai/user/380157823042080768/figma-assets/6bb6be9c-2c0d-4999-8c5f-37a3db721f96.jpg" alt="McConnell Bourn – brand photography" style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        borderRadius: '0 16px 16px 0',
        display: 'block'
      }} />
        <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '160px',
        background: 'linear-gradient(to top, rgba(31,9,66,0.55) 0%, transparent 100%)',
        borderRadius: '0 0 16px 0'
      }} />
        <p style={{
        position: 'absolute',
        bottom: '32px',
        left: '36px',
        color: 'rgba(255,255,255,0.75)',
        fontSize: '11px',
        fontFamily: FONT,
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        margin: 0
      }}>
          McConnell Bourn
        </p>
      </div>

      {/* Right Content Panel */}
      <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 32px',
      minWidth: 0,
      overflowY: 'auto'
    }}>
        <h1 style={{
        color: COLORS.brand,
        fontSize: '13px',
        fontFamily: FONT,
        fontWeight: 600,
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        textAlign: 'center',
        marginBottom: '36px',
        marginTop: 0
      }}>
          McConnell Bourn
        </h1>

        <form onSubmit={handleSubmit} style={{
        width: '100%',
        maxWidth: '440px',
        backgroundColor: COLORS.white,
        boxShadow: COLORS.shadow,
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: '44px 40px 36px',
        boxSizing: 'border-box'
      }}>
          <h2 style={{
          color: COLORS.brand,
          fontSize: '24px',
          fontFamily: FONT,
          fontWeight: 700,
          lineHeight: '1.25',
          textAlign: 'left',
          margin: '0 0 6px 0',
          letterSpacing: '-0.01em'
        }}>
            Sign in to your account
          </h2>
          <p style={{
          color: COLORS.mutedText,
          fontSize: '14px',
          fontFamily: FONT,
          fontWeight: 400,
          margin: '0 0 28px 0',
          lineHeight: '1.5'
        }}>
            Welcome back — select your role and enter your credentials.
          </p>

          {/* Role Selector */}
          <div style={{
          marginBottom: '20px',
          position: 'relative'
        }}>
            <label style={{
            display: 'block',
            color: COLORS.labelText,
            fontSize: '13px',
            fontFamily: FONT,
            fontWeight: 500,
            letterSpacing: '0.02em',
            marginBottom: '7px'
          }}>
              Role
            </label>
            <button type="button" onClick={() => setRoleDropOpen(o => !o)} style={{
            width: '100%',
            height: '46px',
            backgroundColor: selectedRoleConfig ? selectedRoleConfig.bg : '#FAFAFA',
            border: `1.5px solid ${selectedRoleConfig ? selectedRoleConfig.border : COLORS.border}`,
            borderRadius: '8px',
            padding: '0 14px',
            fontSize: '15px',
            fontFamily: FONT,
            fontWeight: selectedRoleConfig ? 600 : 400,
            color: selectedRoleConfig ? selectedRoleConfig.color : COLORS.placeholder,
            boxSizing: 'border-box',
            outline: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'border-color 0.18s ease'
          }}>
              <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
                {selectedRoleConfig ? <>
                    <span style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: selectedRoleConfig.color,
                  color: '#fff',
                  fontSize: '9px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                      {selectedRoleConfig.avatar}
                    </span>
                    <span>{selectedRoleConfig.label}</span>
                  </> : <span>Select your role to sign in…</span>}
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={COLORS.mutedText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
              transform: roleDropOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.18s'
            }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {roleDropOpen && <div style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            backgroundColor: COLORS.white,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: '10px',
            boxShadow: '0 8px 24px rgba(31,9,66,0.12)',
            zIndex: 50,
            overflow: 'hidden',
            maxHeight: '360px',
            overflowY: 'auto'
          }}>
                {ROLE_GROUPS.map((group, gi) => <div key={group.id}>
                    {/* Group header */}
                    <div style={{
                padding: gi === 0 ? '10px 14px 6px' : '8px 14px 6px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                borderTop: gi > 0 ? `1px solid ${COLORS.border}` : 'none',
                backgroundColor: '#fafafa'
              }}>
                      <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: group.dot,
                  flexShrink: 0
                }} />
                      <span style={{
                  fontSize: '10px',
                  fontFamily: FONT,
                  fontWeight: 700,
                  color: COLORS.mutedText,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                        {group.label}
                      </span>
                    </div>
                    {group.roles.map(role => <button key={role.id} type="button" onClick={() => {
                setSelectedRole(role.id);
                setRoleDropOpen(false);
                setError('');
              }} style={{
                width: '100%',
                padding: '9px 14px 9px 22px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: selectedRole === role.id ? role.bg : 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: FONT,
                transition: 'background-color 0.12s'
              }} onMouseEnter={e => {
                if (selectedRole !== role.id) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#f9f9f9';
              }} onMouseLeave={e => {
                if (selectedRole !== role.id) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
              }}>
                        <span style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: role.color,
                  color: '#fff',
                  fontSize: '9px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                          {role.avatar}
                        </span>
                        <span>
                          <span style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: role.color,
                    lineHeight: 1.2
                  }}>
                            {role.label}
                          </span>
                          <span style={{
                    display: 'block',
                    fontSize: '11px',
                    color: COLORS.mutedText,
                    marginTop: '1px'
                  }}>
                            {role.description}
                          </span>
                        </span>
                        {selectedRole === role.id && <svg style={{
                  marginLeft: 'auto'
                }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={role.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>}
                      </button>)}
                  </div>)}
              </div>}

            {!selectedRole && <p style={{
            margin: '6px 0 0 2px',
            fontSize: '12px',
            color: COLORS.mutedText,
            fontFamily: FONT
          }}>
                Choose a role above — credentials will be auto-filled and you'll be signed in instantly.
              </p>}
          </div>

          {/* Account Field */}
          <div style={{
          marginBottom: '20px'
        }}>
            <label style={{
            display: 'block',
            color: COLORS.labelText,
            fontSize: '13px',
            fontFamily: FONT,
            fontWeight: 500,
            letterSpacing: '0.02em',
            marginBottom: '7px'
          }}>
              Account
            </label>
            <input type="text" placeholder="Select a role above to auto-fill" value={account} onChange={e => setAccount(e.target.value)} onFocus={() => setAccountFocused(true)} onBlur={() => setAccountFocused(false)} readOnly={autoLoggingIn} style={{
            ...inputStyle(accountFocused),
            opacity: account ? 1 : 0.6
          }} />
          </div>

          {/* Password Field */}
          <div style={{
          marginBottom: '18px'
        }}>
            <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '7px'
          }}>
              <label style={{
              color: COLORS.labelText,
              fontSize: '13px',
              fontFamily: FONT,
              fontWeight: 500,
              letterSpacing: '0.02em'
            }}>
                Password
              </label>
              <button type="button" style={{
              color: COLORS.accent,
              fontSize: '12px',
              fontFamily: FONT,
              fontWeight: 500,
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer'
            }}>
                Forgot password?
              </button>
            </div>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onFocus={() => setPasswordFocused(true)} onBlur={() => setPasswordFocused(false)} readOnly={autoLoggingIn} style={{
            ...inputStyle(passwordFocused),
            opacity: password ? 1 : 0.6
          }} />
          </div>

          {/* Remember Me */}
          <div onClick={() => setRememberMe(v => !v)} style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px',
          cursor: 'pointer',
          userSelect: 'none'
        }}>
            <div style={{
            width: '18px',
            height: '18px',
            flexShrink: 0,
            backgroundColor: rememberMe ? COLORS.accent : COLORS.white,
            border: `1.5px solid ${rememberMe ? COLORS.accent : COLORS.border}`,
            borderRadius: '5px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '10px',
            transition: 'background-color 0.15s ease, border-color 0.15s ease'
          }}>
              {rememberMe && <svg width="10" height="7" viewBox="0 0 10 7" fill="none">
                  <path d="M1 3.5L3.8 6L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>}
            </div>
            <span style={{
            color: COLORS.labelText,
            fontSize: '13px',
            fontFamily: FONT,
            fontWeight: 400
          }}>
              Remember me on this device
            </span>
          </div>

          {/* Error */}
          {error && <div style={{
          marginBottom: '12px',
          padding: '10px 14px',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          color: '#b91c1c',
          fontSize: '13px',
          fontFamily: FONT
        }}>
              {error}
            </div>}

          {/* Auto-login progress OR Sign In button */}
          {autoLoggingIn ? <div style={{
          marginBottom: '24px'
        }}>
              <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
                <span style={{
              fontSize: '13px',
              fontFamily: FONT,
              color: selectedRoleConfig?.color ?? COLORS.accent,
              fontWeight: 600
            }}>
                  Signing in as {selectedRoleConfig?.label}…
                </span>
                <span style={{
              fontSize: '12px',
              fontFamily: FONT,
              color: COLORS.mutedText
            }}>
                  {Math.round(progress)}%
                </span>
              </div>
              <div style={{
            width: '100%',
            height: '6px',
            backgroundColor: COLORS.border,
            borderRadius: '99px',
            overflow: 'hidden'
          }}>
                <div style={{
              height: '100%',
              width: `${progress}%`,
              backgroundColor: selectedRoleConfig?.color ?? COLORS.accent,
              borderRadius: '99px',
              transition: 'width 0.05s linear'
            }} />
              </div>
            </div> : <button type="submit" onMouseEnter={() => setBtnHovered(true)} onMouseLeave={() => setBtnHovered(false)} style={{
          width: '100%',
          height: '46px',
          backgroundColor: btnHovered ? COLORS.brandHover : COLORS.brand,
          color: COLORS.white,
          borderRadius: '10px',
          border: 'none',
          fontSize: '15px',
          fontFamily: FONT,
          fontWeight: 600,
          letterSpacing: '0.04em',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
          boxShadow: btnHovered ? '0 6px 20px 0 rgba(31,9,66,0.28)' : '0 2px 8px 0 rgba(31,9,66,0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '24px'
        }}>
              Sign in
            </button>}

          {/* Divider */}
          <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px'
        }}>
            <div style={{
            flex: 1,
            height: '1px',
            backgroundColor: COLORS.border
          }} />
            <span style={{
            color: COLORS.placeholder,
            fontSize: '11px',
            fontFamily: FONT,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap'
          }}>
              New here?
            </span>
            <div style={{
            flex: 1,
            height: '1px',
            backgroundColor: COLORS.border
          }} />
          </div>

          <div style={{
          textAlign: 'center'
        }}>
            <span style={{
            color: COLORS.mutedText,
            fontSize: '13px',
            fontFamily: FONT
          }}>
              {"Don't have an account? "}
            </span>
            <button type="button" style={{
            color: COLORS.accent,
            fontSize: '13px',
            fontFamily: FONT,
            fontWeight: 600,
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer'
          }}>
              Create account
            </button>
          </div>
        </form>

        <p style={{
        color: COLORS.placeholder,
        fontSize: '11px',
        fontFamily: FONT,
        marginTop: '28px',
        textAlign: 'center',
        letterSpacing: '0.02em'
      }}>
          © 2025 McConnell Bourn. All rights reserved.
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @media (max-width: 860px) {
          .mb-login-root > div:first-child { display: none !important; }
          .mb-login-root > div:last-child { padding: 40px 20px !important; }
        }
      `}</style>
    </div>;
};
export const AppShell: React.FC = () => {
  const [loggedInRole, setLoggedInRole] = useState<UserRole | null>(null);
  if (!loggedInRole) {
    return <LoginScreen onLogin={role => setLoggedInRole(role)} />;
  }
  return <AppShellInner role={loggedInRole} onLogout={() => setLoggedInRole(null)} />;
};