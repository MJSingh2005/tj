import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Video, Play, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTraining } from '../../contexts/TrainingContext';
import { uploadTrainingVideoToServer } from '../../services/trainingUploadApi';

const MAX_BYTES = 50 * 1024 * 1024;
const ALLOWED_MIME = new Set(['video/mp4', 'video/webm']);

function validateVideoFile(file: File | null): string | null {
  if (!file) return 'Please choose a video file.';
  if (!ALLOWED_MIME.has(file.type)) {
    return 'Only MP4 and WebM videos are allowed.';
  }
  if (file.size > MAX_BYTES) {
    return 'File is too large. Maximum size is 50MB.';
  }
  return null;
}

export default function TrainingVideoLibrary() {
  const {
    uploadedVideos,
    completedUploadedVideoIds,
    uploadedVideoProgress,
    addUploadedVideo,
    markUploadedVideoCompleted,
    updateUploadedVideoProgress,
  } = useTraining();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const previewUrlRef = useRef<string | null>(null);

  const revokePreview = useCallback(() => {
    if (previewUrlRef.current && previewUrlRef.current.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    previewUrlRef.current = null;
    setPreviewUrl(null);
  }, []);

  useEffect(() => () => revokePreview(), [revokePreview]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setError(null);
    const msg = validateVideoFile(f);
    if (msg) {
      setFile(null);
      revokePreview();
      setError(msg);
      e.target.value = '';
      return;
    }
    revokePreview();
    setFile(f);
    if (f) {
      const url = URL.createObjectURL(f);
      previewUrlRef.current = url;
      setPreviewUrl(url);
    }
  };

  const handleUpload = async () => {
    setError(null);
    if (!title.trim()) {
      setError('Please enter a title.');
      return;
    }
    const msg = validateVideoFile(file);
    if (msg) {
      setError(msg);
      return;
    }
    if (!file) return;

    setUploading(true);
    let videoUrl: string;
    try {
      const res = await uploadTrainingVideoToServer(file, title.trim(), description.trim());
      videoUrl = res.videoUrl;
      toast.success('Video uploaded to server');
    } catch {
      videoUrl = URL.createObjectURL(file);
      toast.success('Saved locally (server unavailable or not authorized)');
    }

    addUploadedVideo({
      title: title.trim(),
      description: description.trim(),
      videoUrl,
    });

    setTitle('');
    setDescription('');
    setFile(null);
    revokePreview();
    setUploading(false);
    const input = document.getElementById('training-video-input') as HTMLInputElement | null;
    if (input) input.value = '';
  };

  const completedSet = new Set(completedUploadedVideoIds);

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
            <Upload className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Upload training video</h2>
            <p className="text-sm text-gray-600">MP4 or WebM, max 50MB. Connect the backend for persistent URLs.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Segregation best practices"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short summary for learners"
                rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-y"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Video file</label>
              <input
                id="training-video-input"
                type="file"
                accept="video/mp4,video/webm,.mp4,.webm"
                onChange={onFileChange}
                className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-red-700 text-sm bg-red-50 border border-red-100 rounded-lg p-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 rounded-xl font-semibold bg-green-600 text-white hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
              {uploading ? 'Uploading…' : 'Upload'}
            </button>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Preview</p>
            <div className="aspect-video bg-gray-100 rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center">
              {previewUrl ? (
                <video src={previewUrl} controls className="w-full h-full object-contain bg-black" />
              ) : (
                <div className="text-center p-6 text-gray-500">
                  <Video className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                  <p>Select a video to preview</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Play className="w-5 h-5 text-green-600" />
          Your training videos
          <span className="text-sm font-normal text-gray-500">({uploadedVideos.length})</span>
        </h3>

        {uploadedVideos.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-10 text-center text-gray-600">
            No uploaded videos yet. Add one using the form above.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {uploadedVideos.map((v, index) => {
              const done = completedSet.has(v.id);
              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-video bg-black relative group">
                    <video src={v.videoUrl} controls className="w-full h-full object-contain" preload="metadata" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="rounded-full bg-white/90 p-3 shadow">
                        <Play className="w-8 h-8 text-green-600" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="font-semibold text-gray-900">{v.title}</h4>
                    <p className="text-sm text-gray-600 line-clamp-3">{v.description || 'No description'}</p>
                    <p className="text-xs text-gray-400">
                      Uploaded {new Date(v.uploadedAt).toLocaleString()}
                    </p>
                    {done ? (
                      <div className="flex items-center gap-2 text-green-700 text-sm font-medium pt-2">
                        <CheckCircle className="w-5 h-5" />
                        Completed · +25 eco points
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          markUploadedVideoCompleted(v.id);
                          toast.success('Marked complete · +25 eco points');
                        }}
                        className="mt-2 w-full py-2.5 rounded-lg border border-green-200 bg-green-50 text-green-800 font-medium hover:bg-green-100 transition-colors"
                      >
                        Mark as completed
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
