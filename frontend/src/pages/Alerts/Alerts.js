import React, { useState } from 'react';
import { FiAlertCircle, FiFilter, FiDownload, FiSearch, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import styled from 'styled-components';

// Styled components for better maintainability
const AlertsContainer = styled.div`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  color: #1a1a1a;
`;

const AlertsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const TitleIcon = styled(FiAlertCircle)`
  color: #ef4444;
  flex-shrink: 0;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
`;

const Badge = styled.span`
  background: #ef4444;
  color: white;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
`;

const Controls = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;

  &:focus-within {
    border-color: #3b82f6;
    box-shadow: 0 0 0 1px #3b82f6;
  }
`;

const SearchInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  padding: 0 8px;
  font-size: 0.875rem;
  width: 200px;
  color: #1e293b;

  &::placeholder {
    color: #94a3b8;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const FilterSelect = styled.select`
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.875rem;
  color: #1e293b;
  cursor: pointer;
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background 0.2s ease;

  &:hover {
    background: #2563eb;
  }

  &:active {
    background: #1d4ed8;
  }
`;

const AlertsList = styled.div`
  display: grid;
  gap: 16px;
`;

const AlertCard = styled.div`
  border: 1px solid #e2e8f0;
  border-left: 4px solid ${props => {
    switch(props.type) {
      case 'high-risk': return '#ef4444';
      case 'suspicious': return '#f59e0b';
      case 'velocity': return '#0ea5e9';
      case 'unusual': return '#10b981';
      default: return '#e2e8f0';
    }
  }};
  border-radius: 8px;
  padding: 16px;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  transition: transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
`;

const AlertHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #64748b;
  margin-bottom: 12px;
  text-transform: capitalize;
`;

const AlertTitle = styled.h3`
  margin: 0 0 12px 0;
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
`;

const AlertDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  margin: 12px 0;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const DetailLabel = styled.span`
  font-size: 0.75rem;
  color: #64748b;
  margin-bottom: 4px;
`;

const DetailValue = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: #1e293b;
`;

const AlertActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
`;

const StatusBadge = styled.button`
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  ${props => props.status === 'new' && `
    background: #fee2e2;
    color: #b91c1c;
    
    &:hover {
      background: #fecaca;
    }
  `}

  ${props => props.status === 'in-review' && `
    background: #fef3c7;
    color: #b45309;
    
    &:hover {
      background: #fde68a;
    }
  `}

  ${props => props.status === 'resolved' && `
    background: #dcfce7;
    color: #166534;
    
    &:hover {
      background: #bbf7d0;
    }
  `}
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;

  ${props => props.variant === 'review' && `
    background: #eff6ff;
    color: #1d4ed8;
    
    &:hover {
      background: #dbeafe;
    }
  `}

  ${props => props.variant === 'resolve' && `
    background: #ecfdf5;
    color: #047857;
    
    &:hover {
      background: #d1fae5;
    }
  `}
`;

const NoAlerts = styled.div`
  text-align: center;
  padding: 40px;
  color: #94a3b8;
  font-size: 0.875rem;
`;

const ExpandButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  padding: 0;
  margin-top: 8px;
`;

const AlertDetailsExpanded = styled.div`
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  font-size: 0.875rem;
  color: #475569;
`;

const Alerts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedAlert, setExpandedAlert] = useState(null);

  const alerts = [
    { 
      id: '1', 
      type: 'high-risk', 
      title: 'High Risk Transaction Detected', 
      amount: 8750, 
      account: 'ACCT-7890', 
      timestamp: '15 mins ago', 
      status: 'new',
      details: 'This transaction matches known fraud patterns with a 92% confidence score. The recipient account was created recently and has no transaction history.',
      transactionId: 'TX-4892-2023',
      location: 'abuja, NG (High-risk location)'
    },
    { 
      id: '2', 
      type: 'suspicious', 
      title: 'Unusual Login Location', 
      amount: 1250, 
      account: 'ACCT-1234', 
      timestamp: '2 mins ago', 
      status: 'new',
      details: 'Account accessed from a new device in a different country. IP address traces to a known VPN service.',
      transactionId: 'TX-7821-2023',
      location: 'Lagos, NG (Previous: London, UK)'
    },
    { 
      id: '3', 
      type: 'velocity', 
      title: 'Rapid Transaction Pattern', 
      amount: 4200, 
      account: 'ACCT-5678', 
      timestamp: '32 mins ago', 
      status: 'in-review',
      details: '15 transactions in the last 30 minutes totaling ₦42,000. This is 10x the normal activity for this account.',
      transactionId: 'TX-1567-2023',
      location: 'cross-river, NG (High activity detected)'
    },
    { 
      id: '4', 
      type: 'unusual', 
      title: 'Unusual Spending Pattern', 
      amount: 3200, 
      account: 'ACCT-3456', 
      timestamp: '1 hour ago', 
      status: 'new',
      details: 'Purchase at a luxury retailer that is inconsistent with the customer\'s typical spending habits.',
      transactionId: 'TX-9034-2023',
      location: 'uyo akwa ibom, NG (High-value purchase)'
    }
  ];

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.account.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      activeFilter === 'all' || alert.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const toggleExpand = (alertId) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  return (
    <AlertsContainer>
      <AlertsHeader>
        <TitleContainer>
          <TitleIcon size={24} />
          <Title>Fraud Alerts</Title>
          <Badge>{alerts.length}</Badge>
        </TitleContainer>

        <Controls>
          <SearchContainer>
            <FiSearch size={16} color="#94a3b8" />
            <SearchInput
              type="text"
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </SearchContainer>

          <FilterContainer>
            <FiFilter size={16} color="#94a3b8" />
            <FilterSelect
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="in-review">In Review</option>
              <option value="resolved">Resolved</option>
            </FilterSelect>
          </FilterContainer>

          <ExportButton>
            <FiDownload size={16} />
            Export
          </ExportButton>
        </Controls>
      </AlertsHeader>

      <AlertsList>
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <AlertCard key={alert.id} type={alert.type}>
              <AlertHeader>
                <span>{alert.type.replace('-', ' ')}</span>
                <span>{alert.timestamp}</span>
              </AlertHeader>
              <AlertTitle>{alert.title}</AlertTitle>
              
              <AlertDetails>
                <DetailItem>
                  <DetailLabel>Amount</DetailLabel>
                  <DetailValue>₦{alert.amount.toLocaleString()}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Account</DetailLabel>
                  <DetailValue>{alert.account}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Transaction ID</DetailLabel>
                  <DetailValue>{alert.transactionId}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Location</DetailLabel>
                  <DetailValue>{alert.location}</DetailValue>
                </DetailItem>
              </AlertDetails>

              <ExpandButton onClick={() => toggleExpand(alert.id)}>
                {expandedAlert === alert.id ? (
                  <>
                    <FiChevronDown size={14} /> Hide details
                  </>
                ) : (
                  <>
                    <FiChevronRight size={14} /> Show details
                  </>
                )}
              </ExpandButton>

              {expandedAlert === alert.id && (
                <AlertDetailsExpanded>
                  <p>{alert.details}</p>
                </AlertDetailsExpanded>
              )}

              <AlertActions>
                <StatusBadge status={alert.status}>
                  {alert.status.replace('-', ' ')}
                </StatusBadge>
                <ActionButtons>
                  <ActionButton variant="review">
                    Review
                  </ActionButton>
                  <ActionButton variant="resolve">
                    Resolve
                  </ActionButton>
                </ActionButtons>
              </AlertActions>
            </AlertCard>
          ))
        ) : (
          <NoAlerts>
            <p>No alerts match your current filters</p>
          </NoAlerts>
        )}
      </AlertsList>
    </AlertsContainer>
  );
};

export default Alerts;