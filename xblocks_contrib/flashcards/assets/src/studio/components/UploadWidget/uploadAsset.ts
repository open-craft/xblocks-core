export interface UploadAssetParams {
  file: File;
  blockId: string;
  contextKey: string;
  isLibrary: boolean;
}

interface CourseAssetResponse {
  asset: {
    external_url: string;
  };
}

interface LibraryAssetResponse {
  path: string;
}

const getCsrfToken = (): string | undefined => {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith('csrftoken='));
  return match ? decodeURIComponent(match.split('=')[1]) : undefined;
};

export const uploadAsset = async ({
  file,
  blockId,
  contextKey,
  isLibrary,
}: UploadAssetParams): Promise<string> => {
  const formData = new FormData();
  const csrfToken = getCsrfToken();
  const headers = csrfToken ? { 'X-CSRFToken': csrfToken } : undefined;

  if (isLibrary) {
    formData.append('content', file);
    const result = await new Promise<LibraryAssetResponse>(
      (resolve, reject) => {
        void $.ajax({
          url: `/api/libraries/v2/blocks/${blockId}/assets/static/${encodeURI(file.name)}`,
          method: 'PUT',
          data: formData,
          dataType: 'json',
          processData: false,
          contentType: false,
          headers,
        })
          .done(resolve)
          .fail(reject);
      },
    );
    return `/${result.path}`;
  }

  formData.append('file', file);
  const result = await new Promise<CourseAssetResponse>((resolve, reject) => {
    void $.ajax({
      url: `/assets/${contextKey}/`,
      method: 'POST',
      data: formData,
      dataType: 'json',
      processData: false,
      contentType: false,
      headers,
    })
      .done(resolve)
      .fail(reject);
  });
  return result.asset.external_url;
};
