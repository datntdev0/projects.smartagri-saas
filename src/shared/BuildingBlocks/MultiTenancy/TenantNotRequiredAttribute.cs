namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>Marks an endpoint/controller as not requiring an <c>X-Tenant-Id</c> header or tenant membership check.</summary>
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public sealed class TenantNotRequiredAttribute : Attribute;
