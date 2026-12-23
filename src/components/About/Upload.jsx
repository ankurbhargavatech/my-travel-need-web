import { useEffect, useRef, useState } from "react";

const Upload = () => {
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const previewUrls = useRef(new Set());
  const photoOptionsDialog = useRef(null);
  const systemFileInput = useRef(null);
  const cameraDialog = useRef(null);
  const cameraVideo = useRef(null);
  const cameraStream = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);

  useEffect(
    () => () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
      cameraStream.current?.getTracks().forEach((track) => track.stop());
    },
    [],
  );

  useEffect(() => {
    const video = cameraVideo.current;
    if (cameraActive && video && cameraStream.current) {
      video.srcObject = cameraStream.current;
    }

    return () => {
      if (video) {
        video.srcObject = null;
      }
    };
  }, [cameraActive]);

  const handleFilesChange = (event) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    const imageFiles = selectedFiles.filter((file) =>
      file.type.startsWith("image/"),
    );

    setError(
      imageFiles.length === selectedFiles.length
        ? ""
        : "Please select image files only.",
    );

    const newPhotos = imageFiles.map((file) => {
      const url = URL.createObjectURL(file);
      previewUrls.current.add(url);
      return { name: file.name, url };
    });

    setPhotos((currentPhotos) => [...currentPhotos, ...newPhotos]);
    event.target.value = "";
  };

  const removePhoto = (urlToRemove) => {
    URL.revokeObjectURL(urlToRemove);
    previewUrls.current.delete(urlToRemove);
    setPhotos((currentPhotos) =>
      currentPhotos.filter((photo) => photo.url !== urlToRemove),
    );
  };

  const openFilePicker = (inputRef) => {
    photoOptionsDialog.current?.close();
    inputRef.current?.click();
  };

  const stopCamera = () => {
    cameraStream.current?.getTracks().forEach((track) => track.stop());
    cameraStream.current = null;
    setCameraActive(false);
  };

  const openCamera = async () => {
    photoOptionsDialog.current?.close();
    setError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera access requires a secure connection and browser support.");
      return;
    }

    try {
      cameraStream.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      setCameraActive(true);
      cameraDialog.current?.showModal();
    } catch (cameraError) {
      const errorName = cameraError?.name;
      if (
        errorName === "NotAllowedError" ||
        errorName === "PermissionDeniedError"
      ) {
        setError(
          "Camera permission was denied. Allow camera access in your browser settings and try again.",
        );
      } else if (
        errorName === "NotFoundError" ||
        errorName === "DevicesNotFoundError"
      ) {
        setError("No camera was found on this device.");
      } else {
        setError("Unable to access the camera. Check its permissions and try again.");
      }
    }
  };

  const capturePhoto = () => {
    const video = cameraVideo.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setError("The camera is not ready yet. Please try again.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      setError("Could not capture the photo. Please try again.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) {
        setError("Could not capture the photo. Please try again.");
        return;
      }

      const name = `vehicle-photo-${Date.now()}.jpg`;
      const url = URL.createObjectURL(blob);
      previewUrls.current.add(url);
      setPhotos((currentPhotos) => [...currentPhotos, { name, url }]);
      cameraDialog.current?.close();
    }, "image/jpeg");
  };

  return (
    <section className="mt-16 rounded-lg bg-gray-100 p-6 md:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold">
          Upload <span className="text-primary">Vehicle Photos</span>
        </h2>
        <p className="mt-3 text-gray-700">
          Choose vehicle photos to preview them on this device. Nothing is
          uploaded or saved.
        </p>

        <button
          type="button"
          onClick={() => photoOptionsDialog.current?.showModal()}
          className="mt-6 inline-flex rounded-md bg-secondary px-5 py-3 font-semibold text-white transition hover:bg-primary"
        >
          Choose photos
        </button>
        <input
          ref={systemFileInput}
          id="vehicle-photo-upload"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFilesChange}
          aria-label="Upload vehicle photos from your system"
          className="hidden"
        />
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>

      <dialog
        ref={photoOptionsDialog}
        aria-labelledby="photo-source-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border-0 p-0 shadow-xl backdrop:bg-black/50"
        onClick={(event) => {
          if (event.target === photoOptionsDialog.current) {
            photoOptionsDialog.current.close();
          }
        }}
      >
        <div className="space-y-4 p-6">
          <h3 id="photo-source-title" className="text-xl font-semibold">
            Add vehicle photos
          </h3>
          <button
            type="button"
            onClick={() => openFilePicker(systemFileInput)}
            className="w-full rounded-md bg-secondary px-4 py-3 font-semibold text-white hover:bg-primary"
          >
            Upload from system
          </button>
          <button
            type="button"
            onClick={openCamera}
            className="w-full rounded-md border border-secondary px-4 py-3 font-semibold text-secondary hover:bg-gray-100"
          >
            Open camera
          </button>
          <form method="dialog" className="text-right">
            <button
              type="submit"
              className="rounded px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
          </form>
        </div>
      </dialog>

      <dialog
        ref={cameraDialog}
        aria-labelledby="camera-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border-0 p-0 shadow-xl backdrop:bg-black/50"
        onClose={stopCamera}
      >
        <div className="space-y-4 p-6">
          <h3 id="camera-title" className="text-xl font-semibold">
            Take a vehicle photo
          </h3>
          <video
            ref={cameraVideo}
            autoPlay
            muted
            playsInline
            aria-label="Live camera preview"
            className="max-h-[60vh] w-full rounded-lg bg-black object-contain"
          />
          {cameraActive && error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => cameraDialog.current?.close()}
              className="rounded px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={capturePhoto}
              className="rounded-md bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
            >
              Take photo
            </button>
          </div>
        </div>
      </dialog>

      {photos.length > 0 && (
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((photo) => (
            <li
              key={photo.url}
              className="overflow-hidden rounded-lg bg-white shadow"
            >
              <img
                src={photo.url}
                alt={photo.name}
                className="h-40 w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 p-3">
                <span className="truncate text-sm" title={photo.name}>
                  {photo.name}
                </span>
                <button
                  type="button"
                  onClick={() => removePhoto(photo.url)}
                  aria-label={`Remove ${photo.name}`}
                  className="shrink-0 rounded px-2 py-1 text-sm text-red-700 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Upload;
