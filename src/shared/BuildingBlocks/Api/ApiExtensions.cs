using Asp.Versioning;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Scalar.AspNetCore;

namespace Smartagri.BuildingBlocks.Api;

/// <summary>Standard API plumbing shared by all services: controllers, versioning, Problem Details, OpenAPI.</summary>
public static class ApiExtensions
{
    /// <summary>
    /// Adds controllers, RFC 9457 Problem Details, URL-segment API versioning (<c>/api/v{version}/...</c>, default 1.0)
    /// and the OpenAPI document <c>v1</c>. OpenAPI is always registered so build-time document generation works;
    /// only the endpoints are Development-only (see <see cref="UseSmartagriApi"/>).
    /// </summary>
    /// <param name="services">The service collection.</param>
    /// <param name="serviceName">Service name, used as the OpenAPI document title.</param>
    public static IServiceCollection AddSmartagriApi(this IServiceCollection services, string serviceName)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(serviceName);

        services.AddControllers();
        services.AddProblemDetails();

        services.AddApiVersioning(options =>
            {
                options.DefaultApiVersion = new ApiVersion(1, 0);
                options.AssumeDefaultVersionWhenUnspecified = true;
                options.ReportApiVersions = true;
                options.ApiVersionReader = new UrlSegmentApiVersionReader();
            })
            .AddMvc()
            .AddApiExplorer(options =>
            {
                options.GroupNameFormat = "'v'VVV";
                options.SubstituteApiVersionInUrl = true;
            });

        services.AddOpenApi("v1", options =>
            options.AddDocumentTransformer((document, _, _) =>
            {
                document.Info.Title = serviceName;
                return Task.CompletedTask;
            }));

        return services;
    }

    /// <summary>
    /// Adds exception handling (Problem Details) and status-code pages. In Development only, maps the OpenAPI JSON
    /// (<c>/openapi/{documentName}.json</c>) and the Scalar UI (<c>/scalar</c>).
    /// </summary>
    public static WebApplication UseSmartagriApi(this WebApplication app)
    {
        app.UseExceptionHandler();
        app.UseStatusCodePages();

        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
            app.MapScalarApiReference();
        }

        return app;
    }
}
