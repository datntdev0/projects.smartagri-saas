using Amazon.S3;
using Amazon.S3.Model;
using Microsoft.Extensions.Options;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.BuildingBlocks.Storage;

/// <summary><see cref="IObjectStorage"/> over the S3 API (RustFS), scoped to the current tenant.</summary>
public sealed class S3ObjectStorage(IAmazonS3 s3, IOptions<ObjectStorageOptions> options, ITenantContext tenantContext)
    : IObjectStorage
{
    private static readonly TimeSpan DefaultExpiry = TimeSpan.FromMinutes(15);
    private readonly string _bucket = options.Value.BucketName;

    /// <inheritdoc />
    public async Task<string> PutAsync(Stream content, string key, string contentType, CancellationToken cancellationToken = default)
    {
        var fullKey = FullKey(key);
        await s3.PutObjectAsync(new PutObjectRequest
        {
            BucketName = _bucket,
            Key = fullKey,
            InputStream = content,
            ContentType = contentType,
        }, cancellationToken);
        return fullKey;
    }

    /// <inheritdoc />
    public async Task<Uri> GetPresignedUploadUrlAsync(string key, string contentType, TimeSpan? expiresIn = null, CancellationToken cancellationToken = default)
        => new(await s3.GetPreSignedURLAsync(new GetPreSignedUrlRequest
        {
            BucketName = _bucket,
            Key = FullKey(key),
            Verb = HttpVerb.PUT,
            ContentType = contentType,
            Expires = DateTime.UtcNow.Add(expiresIn ?? DefaultExpiry),
        }));

    /// <inheritdoc />
    public async Task<Uri> GetPresignedDownloadUrlAsync(string key, TimeSpan? expiresIn = null, CancellationToken cancellationToken = default)
        => new(await s3.GetPreSignedURLAsync(new GetPreSignedUrlRequest
        {
            BucketName = _bucket,
            Key = FullKey(key),
            Verb = HttpVerb.GET,
            Expires = DateTime.UtcNow.Add(expiresIn ?? DefaultExpiry),
        }));

    /// <inheritdoc />
    public Task DeleteAsync(string key, CancellationToken cancellationToken = default)
        => s3.DeleteObjectAsync(_bucket, FullKey(key), cancellationToken);

    private string FullKey(string key)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(key);
        var tenantId = tenantContext.TenantId
            ?? throw new InvalidOperationException("Object storage requires a resolved tenant.");
        return $"{tenantId}/{key.TrimStart('/')}";
    }
}
