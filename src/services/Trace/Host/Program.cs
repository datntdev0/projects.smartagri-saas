using OpenIddict.Validation.AspNetCore;
using Smartagri.Trace.Domain.Persistence;
using Smartagri.Trace.Domain.Traceability;
using Smartagri.BuildingBlocks.Api;
using Smartagri.BuildingBlocks.Authorization;
using Smartagri.BuildingBlocks.Messaging;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.BuildingBlocks.MultiTenancy;
using Smartagri.BuildingBlocks.Storage;

const string ServiceName = "trace";

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.Services.AddSmartagriApi(ServiceName);

builder.Services
    .AddOpenIddict()
    .AddValidation(options =>
    {
        options.SetIssuer(builder.Configuration["Identity:Authority"] ?? "http://localhost:5001/");
        options.UseSystemNetHttp();
        options.UseAspNetCore();
    });
builder.Services.AddAuthentication(OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme);

// Placeholder deny-all permission resolver / tenant membership checker are registered by these calls (TryAdd);
// register real implementations afterwards to replace them.
builder.Services.AddPermissionAuthorization();
builder.Services.AddMultiTenancy();

builder.Services.AddModules(builder.Configuration, typeof(TraceabilityModule).Assembly);
builder.Services.AddTracePersistence(builder.Configuration);
builder.Services.AddObjectStorage(builder.Configuration);
builder.UseSmartagriWolverine(ServiceName, typeof(Program).Assembly, typeof(TraceabilityModule).Assembly);

var app = builder.Build();

app.UseSmartagriApi();
app.UseAuthentication();
app.UseAuthorization();
// Applies to MVC controller actions only (non-[AllowAnonymous], non-[TenantNotRequired]); health/OpenAPI/Scalar are skipped.
app.UseTenantResolution();

app.MapControllers();
app.MapDefaultEndpoints();

app.Run();
