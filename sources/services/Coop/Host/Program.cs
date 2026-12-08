using OpenIddict.Validation.AspNetCore;
using Smartagri.Coop.Domain.Inventory;
using Smartagri.Coop.Domain.Persistence;
using Smartagri.BuildingBlocks.Api;
using Smartagri.BuildingBlocks.Authorization;
using Smartagri.BuildingBlocks.Messaging;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.BuildingBlocks.MultiTenancy;
using Smartagri.BuildingBlocks.Storage;

const string ServiceName = "coop";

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

builder.Services.AddModules(builder.Configuration, typeof(InventoryModule).Assembly);
builder.Services.AddCoopPersistence(builder.Configuration);
builder.Services.AddObjectStorage(builder.Configuration);
builder.UseSmartagriWolverine(ServiceName, typeof(Program).Assembly, typeof(InventoryModule).Assembly);

var app = builder.Build();

app.UseSmartagriApi();
app.UseAuthentication();
app.UseAuthorization();
// Applies to MVC controller actions only (non-[AllowAnonymous], non-[TenantNotRequired]); health/OpenAPI/Scalar are skipped.
app.UseTenantResolution();

app.MapControllers();
app.MapDefaultEndpoints();

app.Run();
