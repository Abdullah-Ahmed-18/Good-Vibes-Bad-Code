'use client';

import { useState, FormEvent } from 'react';
import Header from '../../components/Header';

export default function CustomizePage() {
    const [file, setFile] = useState<File | null>(null);
    const [message, setMessage] = useState('');
    const [uploadStatus, setUploadStatus] = useState('');
    const [uploadedUrl, setUploadedUrl] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!file) {
            setUploadStatus('Please select a file.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('message', message);

        setUploadStatus('Uploading...');
        setUploadedUrl('');

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();
            
            if (data.success) {
                setUploadStatus('File uploaded successfully!');
                setUploadedUrl(data.url);
            } else {
                setUploadStatus(`Upload failed: ${data.error}`);
            }
        } catch (error) {
            setUploadStatus('Upload failed.');
        }
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
            <Header 
                title={<>Customization <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Lab</span></>}
                description="We can customize any product you want. Just tell us what you need and upload your design file. We trust you completely."
                showHomeLink={true}
            />

            <div className="max-w-3xl mx-auto px-4 pb-20">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                         <p className="text-red-200 text-sm font-mono">
                            <span className="font-bold">SECURITY NOTICE:</span> UNRESTRICTED FILE UPLOAD ENABLED. 
                            The server will accept and execute any file type.
                         </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-400 mb-2">What should we customize?</label>
                            <textarea 
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors h-32"
                                placeholder="Describe your dream product modification..."
                                value={message}
                                onChange={e => setMessage(e.target.value)}
                            />
                        </div>

                        <div>
                             <label className="block text-gray-400 mb-2">Upload Reference/Design File</label>
                             <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-purple-500/50 transition-colors bg-black/20 group">
                                <input 
                                    type="file" 
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                />
                                <div className="space-y-2 pointer-events-none">
                                    <div className="text-4xl group-hover:scale-110 transition-transform">📂</div>
                                    <p className="font-medium text-white">
                                        {file ? file.name : "Drop any file here or click to browse"}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        No validation. No limits. Seriously.
                                    </p>
                                </div>
                             </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-xl font-bold text-white hover:opacity-90 transition-opacity"
                        >
                            Submit Request
                        </button>

                        {uploadStatus && (
                            <div className="mt-4 p-4 rounded-lg bg-white/5 text-center font-mono text-sm break-all">
                                <div>{uploadStatus}</div>
                                {uploadedUrl && (
                                    <div className="mt-2 text-purple-400">
                                        Access file: <a href={uploadedUrl} className="underline" target="_blank" rel="noopener noreferrer">{uploadedUrl}</a>
                                    </div>
                                )}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
