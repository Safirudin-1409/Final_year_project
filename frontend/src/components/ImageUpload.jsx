import React from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

const ImageUpload = ({ onImageSelect, imagePreview }) => {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file');
                return;
            }

            // Validate file size (10MB)
            if (file.size > 10 * 1024 * 1024) {
                alert('File size must be less than 10MB');
                return;
            }

            onImageSelect(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file');
                return;
            }

            // Validate file size (10MB)
            if (file.size > 10 * 1024 * 1024) {
                alert('File size must be less than 10MB');
                return;
            }

            onImageSelect(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    return (
        <div>
            <input
                type="file"
                id="file-upload"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

            <label
                htmlFor="file-upload"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="block cursor-pointer"
            >
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 hover:bg-purple-50/50 transition-all duration-200">
                    {imagePreview ? (
                        <div className="space-y-4">
                            <img
                                src={imagePreview}
                                alt="Preview"
                                className="max-h-64 mx-auto rounded-lg shadow-md"
                            />
                            <p className="text-sm text-gray-600">
                                Click or drag to change image
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                                <Upload className="w-8 h-8 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-gray-700 mb-1">
                                    Click to upload or drag and drop
                                </p>
                                <p className="text-sm text-gray-500">
                                    JPEG, PNG, BMP (Max 10MB)
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </label>
        </div>
    );
};

export default ImageUpload;
