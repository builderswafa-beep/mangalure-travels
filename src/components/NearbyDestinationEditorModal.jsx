import { useMemo, useState } from 'react';
import { X } from 'lucide-react';

const formatJson = (value, fallback) => JSON.stringify(value ?? fallback, null, 2);

function NearbyDestinationEditorModal({
  destination,
  mediaLibrary,
  onClose,
  onSave,
  onUploadMedia,
}) {
  const [form, setForm] = useState(() => ({
    name: destination?.name || '',
    slug: destination?.slug || '',
    category: destination?.category || destination?.travelCategory || '',
    district: destination?.district || '',
    state: destination?.state || '',
    location: destination?.location || '',
    description: destination?.description || '',
    about: destination?.about || '',
    fullIntro: destination?.fullIntro || '',
    distanceFromMangaluru: destination?.distanceFromMangaluru || destination?.distance || '',
    distanceVerified: Boolean(destination?.distanceVerified),
    estimatedTravelTime: destination?.estimatedTravelTime || '',
    estimatedTravelTimeVerified: Boolean(destination?.estimatedTravelTimeVerified),
    duration: destination?.recommendedDuration || destination?.duration || '',
    suitableFor: formatJson(destination?.suitableFor, []),
    bestTime: destination?.bestTime || '',
    bestTimeVerified: Boolean(destination?.bestTimeVerified),
    transport: destination?.transport || destination?.transportSummary || '',
    transportOptions: formatJson(destination?.transportOptions, {}),
    thingsToDo: formatJson(destination?.thingsToDo, []),
    travelTips: formatJson(destination?.travelTips, []),
    placesToExplore: formatJson(destination?.placesToExplore, []),
    gallery: formatJson(destination?.gallery, []),
    relatedSlugs: formatJson(destination?.relatedSlugs, []),
    image: destination?.imageMediaId ? '' : destination?.image || '',
    imageMediaId: destination?.imageMediaId || '',
    imageAlt: destination?.imageAlt || '',
    imageSourceUrl: destination?.imageSourceUrl || '',
    imageAttribution: destination?.imageAttribution || '',
    imageLicense: destination?.imageLicense || '',
    imageReviewStatus: destination?.imageReviewStatus || 'pending',
    mapsQuery: destination?.mapsQuery || '',
    mapCoordinates: formatJson(destination?.mapCoordinates || destination?.coordinates, {}),
    officialReferenceUrl: destination?.officialReferenceUrl || '',
    contentSourceUrl: destination?.contentSourceUrl || '',
    seoTitle: destination?.seoTitle || '',
    seoDescription: destination?.seoDescription || '',
    lastVerificationDate: destination?.lastVerificationDate || '',
    displayOrder: destination?.displayOrder ?? '',
    published: destination ? destination.published !== false : false,
  }));
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const selectedMedia = useMemo(
    () => mediaLibrary.find((item) => item.id === form.imageMediaId),
    [mediaLibrary, form.imageMediaId],
  );
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Choose an image smaller than 8 MB.');
      return;
    }

    setError('');
    setUploading(true);
    const reader = new FileReader();
    reader.onerror = () => {
      setUploading(false);
      setError('The selected image could not be read.');
    };
    reader.onload = () => {
      const source = new Image();
      source.onerror = () => {
        setUploading(false);
        setError('The selected file is not a readable image.');
      };
      source.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(source.width, source.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(source.width * scale));
        canvas.height = Math.max(1, Math.round(source.height * scale));
        const context = canvas.getContext('2d');
        if (!context) {
          setUploading(false);
          setError('Image optimization is not available in this browser.');
          return;
        }
        context.drawImage(source, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (!blob) {
            setUploading(false);
            setError('The image could not be optimized.');
            return;
          }
          const optimizedReader = new FileReader();
          optimizedReader.onerror = () => {
            setUploading(false);
            setError('The optimized image could not be saved.');
          };
          optimizedReader.onload = () => {
            try {
              const filename = file.name.replace(/\.[^/.]+$/, '');
              const uploaded = onUploadMedia({
                id: `med-nearby-${Date.now()}`,
                name: filename || form.name || 'Nearby destination photo',
                category: 'nearby-destinations',
                url: optimizedReader.result,
                altText: form.imageAlt || `${form.name || 'Nearby destination'} destination photograph`,
                caption: '',
                date: 'Uploaded just now',
              });
              setField('imageMediaId', uploaded.id);
              setField('image', '');
              setField('imageAlt', form.imageAlt || uploaded.altText);
              setUploading(false);
            } catch (uploadError) {
              setUploading(false);
              setError(uploadError.message || 'The image could not be stored.');
            }
          };
          optimizedReader.readAsDataURL(blob);
        }, 'image/webp', 0.82);
      };
      source.src = reader.result;
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim()) {
      setError('Enter a destination name.');
      return;
    }

    const parseJson = (field, label, fallback) => {
      if (!form[field].trim()) return fallback;
      try {
        return JSON.parse(form[field]);
      } catch {
        throw new Error(`${label} must contain valid JSON.`);
      }
    };

    try {
      const coverImage = selectedMedia?.url || form.image.trim();
      const imageSource = form.imageSourceUrl.trim();
      const imageLicense = form.imageLicense.trim();
      if (form.imageReviewStatus === 'approved' && coverImage && (!imageSource || !imageLicense)) {
        throw new Error('Approved cover photos need a source URL and license.');
      }

      onSave({
        name: form.name.trim(),
        ...(destination ? {} : { slug: form.slug.trim() }),
        category: form.category.trim(),
        travelCategory: form.category.trim(),
        district: form.district.trim(),
        state: form.state.trim(),
        location: form.location.trim() || [form.district.trim(), form.state.trim()].filter(Boolean).join(', '),
        description: form.description.trim(),
        about: form.about.trim(),
        fullIntro: form.fullIntro.trim(),
        distanceFromMangaluru: form.distanceFromMangaluru.trim() || null,
        distanceShort: form.distanceFromMangaluru.trim()
          ? form.distanceFromMangaluru.trim().replace(/\s+from\s+mangaluru/i, '')
          : '',
        distanceVerified: Boolean(form.distanceVerified && form.distanceFromMangaluru.trim()),
        estimatedTravelTime: form.estimatedTravelTime.trim(),
        estimatedTravelTimeVerified: Boolean(form.estimatedTravelTimeVerified && form.estimatedTravelTime.trim()),
        duration: form.duration.trim(),
        recommendedDuration: form.duration.trim(),
        suitableFor: parseJson('suitableFor', 'Suitable traveller types', []),
        bestTime: form.bestTime.trim(),
        bestTimeVerified: Boolean(form.bestTimeVerified && form.bestTime.trim()),
        transport: form.transport.trim(),
        transportSummary: form.transport.trim(),
        transportOptions: parseJson('transportOptions', 'Transport options', {}),
        thingsToDo: parseJson('thingsToDo', 'Things to do', []),
        travelTips: parseJson('travelTips', 'Travel tips', []),
        placesToExplore: parseJson('placesToExplore', 'Attractions', []),
        gallery: parseJson('gallery', 'Gallery', []),
        relatedSlugs: parseJson('relatedSlugs', 'Related destinations', []),
        image: coverImage,
        imageMediaId: selectedMedia ? selectedMedia.id : '',
        imageAlt: form.imageAlt.trim(),
        imageSourceUrl: imageSource,
        imageAttribution: form.imageAttribution.trim(),
        imageLicense,
        imageReviewStatus: form.imageReviewStatus,
        mapsQuery: form.mapsQuery.trim(),
        mapCoordinates: parseJson('mapCoordinates', 'Map coordinates', {}),
        officialReferenceUrl: form.officialReferenceUrl.trim(),
        contentSourceUrl: form.contentSourceUrl.trim(),
        seoTitle: form.seoTitle.trim(),
        seoDescription: form.seoDescription.trim(),
        lastVerificationDate: form.lastVerificationDate || '',
        displayOrder: form.displayOrder === '' ? undefined : Number(form.displayOrder),
        published: Boolean(form.published),
      });
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  const field = (label, name, props = {}) => (
    <div className="modal-form-group">
      <label htmlFor={`nearby-${name}`}>{label}</label>
      <input
        id={`nearby-${name}`}
        value={form[name]}
        onChange={(event) => setField(name, event.target.value)}
        {...props}
      />
    </div>
  );

  const textarea = (label, name, rows = 4, helper = '') => (
    <div className="modal-form-group">
      <label htmlFor={`nearby-${name}`}>{label}</label>
      <textarea
        id={`nearby-${name}`}
        rows={rows}
        value={form[name]}
        onChange={(event) => setField(name, event.target.value)}
      />
      {helper && <small>{helper}</small>}
    </div>
  );

  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div className="admin-modal nearby-admin-editor" role="dialog" aria-modal="true" aria-labelledby="nearby-editor-title">
        <div className="admin-modal-head">
          <h3 id="nearby-editor-title">{destination ? `Edit ${destination.name}` : 'Add Nearby Destination'}</h3>
          <button type="button" onClick={onClose} className="modal-close-btn" aria-label="Close destination editor">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="admin-modal-form">
          <h4>Destination details</h4>
          <div className="modal-form-row">
            {field('Name *', 'name', { required: true })}
            {!destination && field('URL slug (optional)', 'slug', { placeholder: 'created-from-name-if-empty' })}
          </div>
          <div className="modal-form-row">
            {field('Category', 'category', { placeholder: 'Coastal & Culture' })}
            {field('District', 'district', { placeholder: 'Udupi' })}
            {field('State', 'state', { placeholder: 'Karnataka' })}
          </div>
          {field('Location display (optional)', 'location', { placeholder: 'Udupi District, Karnataka' })}
          {textarea('Short destination description', 'description', 3)}
          {textarea('About this destination', 'about', 5)}
          {textarea('Introduction (optional)', 'fullIntro', 4)}

          <h4>Travel information</h4>
          <div className="modal-form-row">
            {field('Distance from Mangaluru', 'distanceFromMangaluru', { placeholder: 'Leave blank if unverified' })}
            {field('Suggested visit duration', 'duration', { placeholder: 'Full day or overnight' })}
          </div>
          <label className="nearby-admin-checkbox">
            <input
              type="checkbox"
              checked={form.distanceVerified}
              onChange={(event) => setField('distanceVerified', event.target.checked)}
            />
            Distance has been verified
          </label>
          <div className="modal-form-row">
            {field('Estimated travel time', 'estimatedTravelTime', { placeholder: 'Leave blank if unverified' })}
            {field('Best time to visit', 'bestTime', { placeholder: 'Leave blank if unverified' })}
          </div>
          <label className="nearby-admin-checkbox">
            <input
              type="checkbox"
              checked={form.estimatedTravelTimeVerified}
              onChange={(event) => setField('estimatedTravelTimeVerified', event.target.checked)}
            />
            Estimated travel time has been verified
          </label>
          {field('Last verification date', 'lastVerificationDate', { type: 'date' })}
          <label className="nearby-admin-checkbox">
            <input
              type="checkbox"
              checked={form.bestTimeVerified}
              onChange={(event) => setField('bestTimeVerified', event.target.checked)}
            />
            Best-time information has been verified
          </label>
          {textarea('Transport summary', 'transport', 3)}
          {textarea('Transport options (JSON)', 'transportOptions', 7, 'Use an object such as {"byRoad":"...","byRail":"..."}; omit details you cannot verify.')}
          {textarea('Suitable traveller types (JSON array)', 'suitableFor', 3, 'Example: ["Families","Heritage travellers"].')}
          {textarea('Things to do (JSON array)', 'thingsToDo', 6, 'Example: ["Visit the fort","Explore the beach"].')}
          {textarea('Travel tips (JSON array)', 'travelTips', 6)}

          <h4>Photos and attractions</h4>
          <div className="modal-form-group">
            <label htmlFor="nearby-image-media">Cover photo from Media Library</label>
            <select
              id="nearby-image-media"
              value={form.imageMediaId}
              onChange={(event) => {
                setField('imageMediaId', event.target.value);
                if (event.target.value) setField('image', '');
              }}
            >
              <option value="">Use cover photo URL below</option>
              {mediaLibrary.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <small>Choose an existing media asset or upload an original image. Uploads are resized to 1600px and stored as WebP.</small>
            <input
              type="file"
              accept="image/*"
              aria-label="Upload a nearby destination cover photo"
              onChange={handlePhotoUpload}
              disabled={uploading}
            />
            {uploading && <small role="status">Optimizing photo…</small>}
          </div>
          {field('Cover photo URL / site asset path', 'image', {
            type: 'text',
            placeholder: '/assets/... or https://...',
            onChange: (event) => {
              setField('image', event.target.value);
              setField('imageMediaId', '');
            },
          })}
          {field('Cover photo alt text', 'imageAlt')}
          <div className="modal-form-row">
            {field('Photo source URL', 'imageSourceUrl', { type: 'url', placeholder: 'https://...' })}
            {field('Photographer attribution', 'imageAttribution')}
          </div>
          <div className="modal-form-row">
            {field('License', 'imageLicense', { placeholder: 'CC BY-SA 4.0' })}
            <div className="modal-form-group">
              <label htmlFor="nearby-image-review">Photo review status</label>
              <select id="nearby-image-review" value={form.imageReviewStatus} onChange={(event) => setField('imageReviewStatus', event.target.value)}>
                <option value="pending">Pending review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          {textarea('Attractions (JSON array)', 'placesToExplore', 10, 'Each item may include name, location, note/description, image, imageAlt, imageSourceUrl, imageAttribution, imageLicense and detailUrl.')}
          {textarea('Gallery photos (JSON array)', 'gallery', 8, 'Each photo needs an image/src, source URL, attribution and license before it appears publicly.')}

          <h4>Maps, references and SEO</h4>
          <div className="modal-form-row">
            {field('Map search query', 'mapsQuery')}
            {field('Official reference URL', 'officialReferenceUrl', { type: 'url', placeholder: 'https://...' })}
          </div>
          {field('Additional content source URL', 'contentSourceUrl', { type: 'url', placeholder: 'https://...' })}
          {textarea('Map coordinates (JSON)', 'mapCoordinates', 3, 'Example: {"lat":12.9,"lng":74.8}.')}
          {field('SEO title', 'seoTitle')}
          {textarea('SEO description', 'seoDescription', 3)}
          {textarea('Related destination slugs (JSON array)', 'relatedSlugs', 3, 'Example: ["bekal-fort","udupi-malpe"].')}
          {field('Display order', 'displayOrder', { type: 'number', min: '0' })}

          <label className="nearby-admin-checkbox">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(event) => setField('published', event.target.checked)}
            />
            Published (turn off to save as draft)
          </label>
          {error && <p className="nearby-admin-editor__error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="admin-btn admin-btn-outline">Cancel</button>
            <button type="submit" className="admin-btn admin-btn-primary">Save Destination</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NearbyDestinationEditorModal;
