import { useState } from 'react'

type NavSection = 'main' | 'more' | 'account'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  section: NavSection
  hasDropdown?: boolean
  subItems?: { id: string; label: string }[]
}

const ChevronDown = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronUp = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 12.5L10 7.5L5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const DropdownArrow = ({ open }: { open: boolean }) => (
  <div className="relative shrink-0 size-[20px] text-[rgba(242,255,251,0.4)]">
    {open ? <ChevronUp /> : <ChevronDown />}
  </div>
)

// Nav icons as inline SVGs matching the Cashonrails icon style
const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const PaymentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M2 10H22" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 15H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const TransactionsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M4 6H20M4 12H20M4 18H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18 15L21 18L18 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const BalancesIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 6V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CustomersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M2 21C2 17.134 5.13401 14 9 14C12.866 14 16 17.134 16 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 21C22 18.2386 20.2091 16 17 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

// Treasury icon: FX currency exchange — two arrows cycling around opposing currencies
const TreasuryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M2 12C2 6.47715 6.47715 2 12 2C15.1421 2 17.9497 3.42857 19.8284 5.68629" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 12C22 17.5228 17.5228 22 12 22C8.85786 22 6.05029 20.5714 4.17157 18.3137" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M17 3L20 6L17 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 21L4 18L7 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.5 9.5C10.5 9.5 10.5 8.5 12 8.5C13.5 8.5 13.5 9.5 13.5 9.5C13.5 9.5 13.5 10.5 12 10.5C10.5 10.5 10.5 11.5 10.5 11.5C10.5 11.5 10.5 12.5 12 12.5C13.5 12.5 13.5 11.5 13.5 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M12 8V8.5M12 12.5V13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

const SubscriptionsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 6C3 4.89543 3.89543 4 5 4H19C20.1046 4 21 4.89543 21 6V8H3V6Z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 8H21V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V8Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

const StorefrontsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 9L12 3L21 9V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 21V12H15V21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const ExportRecordIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 3V13M10 13L6 9M10 13L14 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 15V17H17V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ReferralsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M17 3L21 7L17 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 7H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M7 21L3 17L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 17H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const HelpIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9.5 9.5C9.5 8.11929 10.6193 7 12 7C13.3807 7 14.5 8.11929 14.5 9.5C14.5 10.8807 13.3807 12 12 12V13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="16.5" r="0.75" fill="currentColor" />
  </svg>
)

const SettingsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 2V4M12 20V22M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M2 12H4M20 12H22M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const MerchantLogo = () => (
  <div className="bg-black overflow-clip relative rounded-[4px] shrink-0 size-[26px] flex items-center justify-center">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8L8 3L13 8V13H10V9.5H6V13H3V8Z" fill="#4185d2" />
    </svg>
  </div>
)

interface SidebarProps {
  activeItem?: string
  onNavigate?: (id: string) => void
}

export default function Sidebar({ activeItem = 'treasury', onNavigate }: SidebarProps) {
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({
    balances: false,
    payment: false,
    transactions: false,
    subscriptions: false,
    treasury: true,
  })

  const toggleDropdown = (id: string) => {
    setOpenDropdowns(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleClick = (id: string, hasDropdown?: boolean) => {
    if (hasDropdown) {
      toggleDropdown(id)
    }
    onNavigate?.(id)
  }

  const isActive = (id: string) => activeItem === id

  const navItemClass = (id: string) =>
    `content-stretch flex gap-[12px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[238px] cursor-pointer transition-colors duration-150 ${
      isActive(id)
        ? 'bg-[#01ab79]'
        : 'hover:bg-[rgba(255,255,255,0.06)]'
    }`

  const navTextClass = (id: string) =>
    `font-['Geist:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] tracking-[-0.16px] w-[103px] ${
      isActive(id) ? 'text-[#f2fffb] font-medium' : 'text-[rgba(242,255,251,0.7)]'
    }`

  const navIconClass = (id: string) =>
    isActive(id) ? 'text-[#f2fffb]' : 'text-[rgba(242,255,251,0.5)]'

  return (
    <div
      className="bg-[#0f201b] h-full overflow-y-auto flex flex-col"
      style={{ width: 284, minHeight: '100vh' }}
    >
      {/* Merchant Profile */}
      <div className="px-[19px] pt-[39px] pb-[24px]">
        <button className="bg-[#183129] content-center cursor-pointer flex flex-wrap gap-[26px] h-[48px] items-center w-full overflow-clip px-[12px] py-[16px] rounded-[6px]">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
            <MerchantLogo />
            <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
              <p className="font-['Geist:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">
                Bluewave Innovations
              </p>
              <p className="relative shrink-0 text-[10px] text-[rgba(255,255,255,0.5)] font-['Geist:Regular',sans-serif]">
                Merchant ID: 36573
              </p>
            </div>
          </div>
          <div className="relative shrink-0 size-[17px] text-[rgba(255,255,255,0.4)]">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <path d="M4 6.5L8.5 11L13 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-[48px] items-start px-[24px] pb-[48px] flex-1">

        {/* Main Nav Group */}
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
          {/* Home */}
          <button
            onClick={() => handleClick('home')}
            className={navItemClass('home')}
          >
            <div className={`relative shrink-0 size-[24px] ${navIconClass('home')}`}>
              <HomeIcon />
            </div>
            <p className={navTextClass('home')}>Home</p>
          </button>

          {/* Payment */}
          <button
            onClick={() => handleClick('payment', true)}
            className={`content-stretch flex gap-[55px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[238px] cursor-pointer transition-colors duration-150 ${isActive('payment') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
          >
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
              <div className={`relative shrink-0 size-[24px] ${navIconClass('payment')}`}>
                <PaymentIcon />
              </div>
              <p className={navTextClass('payment')}>Payment</p>
            </div>
            <div className={navIconClass('payment')}>
              <DropdownArrow open={openDropdowns.payment} />
            </div>
          </button>

          {/* Transactions */}
          <button
            onClick={() => handleClick('transactions', true)}
            className={`content-stretch flex gap-[55px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[238px] cursor-pointer transition-colors duration-150 ${isActive('transactions') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
          >
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
              <div className={`relative shrink-0 size-[24px] ${navIconClass('transactions')}`}>
                <TransactionsIcon />
              </div>
              <p className={navTextClass('transactions')}>Transactions</p>
            </div>
            <div className={navIconClass('transactions')}>
              <DropdownArrow open={openDropdowns.transactions} />
            </div>
          </button>

          {/* Balances */}
          <button
            onClick={() => handleClick('balances', true)}
            className={`content-stretch flex gap-[55px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[238px] cursor-pointer transition-colors duration-150 ${isActive('balances') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
          >
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
              <div className={`relative shrink-0 size-[24px] ${navIconClass('balances')}`}>
                <BalancesIcon />
              </div>
              <p className={navTextClass('balances')}>Balances</p>
            </div>
            <div className={navIconClass('balances')}>
              <DropdownArrow open={openDropdowns.balances} />
            </div>
          </button>

          {/* Treasury — top-level nav item */}
          <button
            onClick={() => handleClick('treasury', true)}
            className={`content-stretch flex gap-[55px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[238px] cursor-pointer transition-colors duration-150 ${isActive('treasury') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
          >
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
              <div className={`relative shrink-0 size-[24px] ${navIconClass('treasury')}`}>
                <TreasuryIcon />
              </div>
              <p className={navTextClass('treasury')}>Treasury</p>
            </div>
            <div className={navIconClass('treasury')}>
              <DropdownArrow open={openDropdowns.treasury} />
            </div>
          </button>

          {/* Treasury sub-items */}
          {openDropdowns.treasury && (
            <div className="flex flex-col gap-[4px] pl-[48px] w-[238px]">
              {[
                { id: 'treasury-overview', label: 'Overview' },
                { id: 'treasury-swap', label: 'Swap' },
                { id: 'treasury-history', label: 'Swap History' },
              ].map(sub => (
                <button
                  key={sub.id}
                  onClick={() => onNavigate?.(sub.id)}
                  className={`h-[36px] flex items-center px-[12px] rounded-[6px] cursor-pointer transition-colors duration-150 ${
                    isActive(sub.id)
                      ? 'bg-[rgba(1,171,121,0.2)]'
                      : 'hover:bg-[rgba(255,255,255,0.06)]'
                  }`}
                >
                  <p className={`font-['Geist:Regular',sans-serif] font-normal text-[14px] tracking-[-0.14px] ${
                    isActive(sub.id) ? 'text-[#01ab79]' : 'text-[rgba(242,255,251,0.6)]'
                  }`}>
                    {sub.label}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Customers */}
          <button
            onClick={() => handleClick('customers')}
            className={navItemClass('customers')}
          >
            <div className={`relative shrink-0 size-[24px] ${navIconClass('customers')}`}>
              <CustomersIcon />
            </div>
            <p className={navTextClass('customers')}>Customers</p>
          </button>
        </div>

        {/* MORE Group */}
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          <p className="font-['Geist:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.4)] uppercase w-full">
            MORE
          </p>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
            {/* Subscriptions */}
            <button
              onClick={() => handleClick('subscriptions', true)}
              className={`content-stretch flex h-[43px] items-center justify-between overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[234px] cursor-pointer transition-colors duration-150 ${isActive('subscriptions') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
                <div className={`relative shrink-0 size-[24px] ${navIconClass('subscriptions')}`}>
                  <SubscriptionsIcon />
                </div>
                <p className={navTextClass('subscriptions')}>Subscriptions</p>
              </div>
              <div className={navIconClass('subscriptions')}>
                <DropdownArrow open={openDropdowns.subscriptions} />
              </div>
            </button>

            {/* Storefronts */}
            <button
              onClick={() => handleClick('storefronts')}
              className={`content-stretch flex gap-[12px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[234px] cursor-pointer transition-colors duration-150 ${isActive('storefronts') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className={`relative shrink-0 size-[24px] ${navIconClass('storefronts')}`}>
                <StorefrontsIcon />
              </div>
              <p className={navTextClass('storefronts')}>Storefronts</p>
            </button>

            {/* Export record */}
            <button
              onClick={() => handleClick('export-record')}
              className={`content-stretch flex gap-[18px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[234px] cursor-pointer transition-colors duration-150 ${isActive('export-record') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className={`relative shrink-0 size-[20px] ${navIconClass('export-record')}`}>
                <ExportRecordIcon />
              </div>
              <p className={navTextClass('export-record')}>Export record</p>
            </button>

            {/* Referrals */}
            <button
              onClick={() => handleClick('referrals')}
              className={`content-stretch flex gap-[12px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-[234px] cursor-pointer transition-colors duration-150 ${isActive('referrals') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className={`relative shrink-0 size-[24px] ${navIconClass('referrals')}`}>
                <ReferralsIcon />
              </div>
              <p className={navTextClass('referrals')}>Referrals</p>
            </button>
          </div>
        </div>

        {/* ACCOUNT Group */}
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
          <p className="font-['Geist:Medium',sans-serif] font-medium leading-[normal] min-w-full relative shrink-0 text-[14px] text-[rgba(255,255,255,0.4)] uppercase w-[min-content]">
            Account
          </p>
          <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-[238px]">
            {/* Help and Support */}
            <button
              onClick={() => handleClick('help')}
              className={`content-stretch flex gap-[12px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-full cursor-pointer transition-colors duration-150 ${isActive('help') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className={`relative shrink-0 size-[24px] ${navIconClass('help')}`}>
                <HelpIcon />
              </div>
              <p className={`font-['Geist:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] tracking-[-0.16px] whitespace-nowrap ${isActive('help') ? 'text-[#f2fffb]' : 'text-[rgba(242,255,251,0.7)]'}`}>
                Help and Support
              </p>
            </button>

            {/* Settings */}
            <button
              onClick={() => handleClick('settings')}
              className={`content-stretch flex gap-[12px] h-[43px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[6px] shrink-0 w-full cursor-pointer transition-colors duration-150 ${isActive('settings') ? 'bg-[#01ab79]' : 'hover:bg-[rgba(255,255,255,0.06)]'}`}
            >
              <div className={`relative shrink-0 size-[24px] ${navIconClass('settings')}`}>
                <SettingsIcon />
              </div>
              <p className={`font-['Geist:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] tracking-[-0.16px] whitespace-nowrap ${isActive('settings') ? 'text-[#f2fffb]' : 'text-[rgba(242,255,251,0.7)]'}`}>
                Settings
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
