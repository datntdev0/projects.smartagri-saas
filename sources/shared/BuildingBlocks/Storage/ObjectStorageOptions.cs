namespace Smartagri.BuildingBlocks.Storage;

/// <summary>Settings for the S3-compatible object store (RustFS). One bucket per service.</summary>
public sealed class ObjectStorageOptions
{
    /// <summary>Endpoint URL of the S3 API.</summary>
    public string ServiceUrl { get; set; } = string.Empty;

    /// <summary>Access key id.</summary>
    public string AccessKey { get; set; } = string.Empty;

    /// <summary>Secret access key.</summary>
    public string SecretKey { get; set; } = string.Empty;

    /// <summary>The service's bucket. Buckets are provisioned externally, never at startup.</summary>
    public string BucketName { get; set; } = string.Empty;
}
