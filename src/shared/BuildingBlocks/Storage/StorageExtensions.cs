using Amazon.Runtime;
using Amazon.S3;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Smartagri.BuildingBlocks.Storage;

/// <summary>Registration of the object storage abstraction.</summary>
public static class StorageExtensions
{
    /// <summary>
    /// Registers <see cref="ObjectStorageOptions"/>, a path-style <see cref="IAmazonS3"/> client for RustFS and
    /// <see cref="IObjectStorage"/>. Does not create buckets. Requires <c>AddMultiTenancy()</c>.
    /// </summary>
    public static IServiceCollection AddObjectStorage(
        this IServiceCollection services, IConfiguration configuration, string sectionName = "ObjectStorage")
    {
        services.Configure<ObjectStorageOptions>(configuration.GetSection(sectionName));

        services.AddSingleton<IAmazonS3>(sp =>
        {
            var o = sp.GetRequiredService<IOptions<ObjectStorageOptions>>().Value;
            var config = new AmazonS3Config
            {
                ServiceURL = o.ServiceUrl,
                ForcePathStyle = true,
                AuthenticationRegion = "us-east-1",
            };
            return new AmazonS3Client(new BasicAWSCredentials(o.AccessKey, o.SecretKey), config);
        });

        services.AddScoped<IObjectStorage, S3ObjectStorage>();
        return services;
    }
}
