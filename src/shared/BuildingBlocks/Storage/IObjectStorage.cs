namespace Smartagri.BuildingBlocks.Storage;

/// <summary>
/// Object storage abstraction. All keys are automatically prefixed with the current tenant id
/// (<c>{tenantId}/{key}</c>); callers pass tenant-relative keys.
/// </summary>
public interface IObjectStorage
{
    /// <summary>Uploads <paramref name="content"/> and returns the full (tenant-prefixed) object key.</summary>
    Task<string> PutAsync(Stream content, string key, string contentType, CancellationToken cancellationToken = default);

    /// <summary>Creates a short-lived presigned URL for uploading (HTTP PUT) to the tenant-relative <paramref name="key"/>.</summary>
    Task<Uri> GetPresignedUploadUrlAsync(string key, string contentType, TimeSpan? expiresIn = null, CancellationToken cancellationToken = default);

    /// <summary>Creates a short-lived presigned URL for downloading (HTTP GET) the tenant-relative <paramref name="key"/>.</summary>
    Task<Uri> GetPresignedDownloadUrlAsync(string key, TimeSpan? expiresIn = null, CancellationToken cancellationToken = default);

    /// <summary>Deletes the object at the tenant-relative <paramref name="key"/>.</summary>
    Task DeleteAsync(string key, CancellationToken cancellationToken = default);
}
