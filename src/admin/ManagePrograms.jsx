import React, { useState } from 'react';
import { Dumbbell, Plus, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const ManagePrograms = () => {
  const [programs] = useState([
    {
      id: '1',
      title: 'Private 1-on-1 Training',
      duration: '12 / 24 Weeks',
      status: 'Active',
      type: 'In-Studio',
    },
    {
      id: '2',
      title: 'Elite Body Recomposition',
      duration: '16 Weeks',
      status: 'Active',
      type: 'Hybrid',
    },
    {
      id: '3',
      title: 'Executive VIP Remote',
      duration: 'Ongoing',
      status: 'Active',
      type: 'Online',
    },
    {
      id: '4',
      title: 'Functional Longevity & Mobility',
      duration: 'Custom Schedule',
      status: 'Active',
      type: 'In-Studio',
    },
  ]);

  return (
    <div className="manage-programs">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>
            Manage Training Programs
          </h2>
          <p style={{ color: '#7D786F', fontSize: '0.92rem' }}>
            Create, update, or archive disciplines displayed on the public website.
          </p>
        </div>

        <Button variant="primary" icon={<Plus size={16} />}>
          Add New Program
        </Button>
      </div>

      <Card bordered padding="none">
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.9rem',
            }}
          >
            <thead>
              <tr
                style={{
                  background: '#FAF8F4',
                  borderBottom: '1px solid #ECE7DD',
                  color: '#6E6960',
                  textTransform: 'uppercase',
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                }}
              >
                <th style={{ padding: '1rem 1.5rem' }}>Program Title</th>
                <th style={{ padding: '1rem 1.5rem' }}>Delivery Model</th>
                <th style={{ padding: '1rem 1.5rem' }}>Duration</th>
                <th style={{ padding: '1rem 1.5rem' }}>Status</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((prog) => (
                <tr
                  key={prog.id}
                  style={{
                    borderBottom: '1px solid #F0ECE2',
                    transition: 'background 0.2s',
                  }}
                >
                  <td style={{ padding: '1.2rem 1.5rem', fontWeight: 600, color: '#1A1813' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Dumbbell size={18} style={{ color: 'var(--gold-600)' }} />
                      <span>{prog.title}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.2rem 1.5rem', color: '#5C574F' }}>
                    {prog.type}
                  </td>
                  <td style={{ padding: '1.2rem 1.5rem', color: '#5C574F' }}>
                    {prog.duration}
                  </td>
                  <td style={{ padding: '1.2rem 1.5rem' }}>
                    <Badge variant="success" size="sm">
                      {prog.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '1.2rem 1.5rem', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                      <button
                        style={{
                          padding: '0.4rem',
                          borderRadius: '6px',
                          color: '#7D786F',
                          border: '1px solid #E5E0D5',
                        }}
                        title="Edit program"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        style={{
                          padding: '0.4rem',
                          borderRadius: '6px',
                          color: '#C62828',
                          border: '1px solid #E5E0D5',
                        }}
                        title="Delete program"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default ManagePrograms;
