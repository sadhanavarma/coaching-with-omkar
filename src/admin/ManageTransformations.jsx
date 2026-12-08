import React, { useState } from 'react';
import { Camera, Upload, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { uploadImageToCloudinary } from '../services/cloudinaryService';

const ManageTransformations = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadStatus(null);

    try {
      const result = await uploadImageToCloudinary(file, 'omkar-fitness/transformations');
      setUploadStatus({
        type: 'success',
        message: 'Transformation photo staged successfully.',
        data: result,
      });
    } catch (err) {
      setUploadStatus({
        type: 'error',
        message: err.message || 'Upload failed.',
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="manage-transformations">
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
            Manage Transformations
          </h2>
          <p style={{ color: '#7D786F', fontSize: '0.92rem' }}>
            Upload authentic before & after client records directly to Cloudinary media storage.
          </p>
        </div>
      </div>

      {/* Cloudinary Direct Uploader Card */}
      <Card bordered style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>
          Add Client Transformation Case Study
        </h3>
        <p style={{ fontSize: '0.9rem', color: '#7D786F', marginBottom: '1.5rem' }}>
          Select high-resolution before/after imagery. Files will be uploaded to Cloudinary
          and tagged for inclusion in the public showcase.
        </p>

        {uploadStatus && (
          <div
            style={{
              padding: '0.85rem 1.25rem',
              borderRadius: '8px',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background:
                uploadStatus.type === 'success'
                  ? 'rgba(46, 125, 50, 0.08)'
                  : 'rgba(211, 47, 47, 0.08)',
              border: `1px solid ${
                uploadStatus.type === 'success'
                  ? 'rgba(46, 125, 50, 0.3)'
                  : 'rgba(211, 47, 47, 0.3)'
              }`,
              color: uploadStatus.type === 'success' ? '#2E7D32' : '#C62828',
              fontSize: '0.88rem',
            }}
          >
            {uploadStatus.type === 'success' ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            <span>{uploadStatus.message}</span>
          </div>
        )}

        <div
          style={{
            border: '2px dashed var(--border-gold)',
            borderRadius: '12px',
            padding: '3rem 2rem',
            textAlign: 'center',
            background: 'var(--bg-secondary)',
          }}
        >
          <Camera size={44} style={{ color: 'var(--gold-500)', margin: '0 auto 1rem' }} />
          <h4 style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
            Select Image to Upload
          </h4>
          <p style={{ fontSize: '0.88rem', color: '#7D786F', marginBottom: '1.5rem' }}>
            Supports JPG, PNG, WEBP up to 5MB
          </p>

          <label>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
              disabled={uploading}
            />
            <Button
              as="span"
              variant="primary"
              loading={uploading}
              icon={<Upload size={16} />}
              style={{ cursor: 'pointer' }}
            >
              {uploading ? 'Processing Image...' : 'Choose Media File'}
            </Button>
          </label>
        </div>
      </Card>

      {/* Existing Records Placeholder */}
      <Card bordered>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
          Current Transformation Registry
        </h3>
        <div
          style={{
            padding: '2.5rem 1rem',
            textAlign: 'center',
            background: '#FAF8F5',
            borderRadius: '8px',
            border: '1px dashed #DCD5C5',
          }}
        >
          <p style={{ fontWeight: 600, color: '#1A1813', marginBottom: '0.25rem' }}>
            No Public Transformations Published
          </p>
          <p style={{ fontSize: '0.85rem', color: '#7D786F' }}>
            Use the uploader above to securely publish authentic client records.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ManageTransformations;
