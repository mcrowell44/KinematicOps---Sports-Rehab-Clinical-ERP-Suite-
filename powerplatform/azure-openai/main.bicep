// KinematicOps — Azure OpenAI + GPT-4o deployment
// az deployment group create -g rg-kinematicops -f main.bicep -p resourceName=oai-kinematicops

@description('Azure OpenAI account name (globally unique-ish, 2-64 chars).')
param resourceName string = 'oai-kinematicops'

@description('Region that offers gpt-4o (e.g. eastus2, swedencentral, westus3).')
param location string = resourceGroup().location

@description('Model deployment name referenced by Copilot Studio.')
param deploymentName string = 'kops-gpt4o'

@description('gpt-4o model version. Check aka.ms/oai/models for the current GA version.')
param modelVersion string = '2024-08-06'

@description('Tokens-per-minute capacity, in thousands (10 = 10K TPM).')
param capacity int = 30

@description('Disable local API-key auth and require Entra ID tokens only.')
param disableLocalAuth bool = false

resource account 'Microsoft.CognitiveServices/accounts@2024-10-01' = {
  name: resourceName
  location: location
  kind: 'OpenAI'
  sku: {
    name: 'S0'
  }
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    customSubDomainName: resourceName
    publicNetworkAccess: 'Enabled'
    disableLocalAuth: disableLocalAuth
    networkAcls: {
      defaultAction: 'Allow'
    }
  }
}

resource gpt4o 'Microsoft.CognitiveServices/accounts/deployments@2024-10-01' = {
  parent: account
  name: deploymentName
  sku: {
    name: 'Standard'
    capacity: capacity
  }
  properties: {
    model: {
      format: 'OpenAI'
      name: 'gpt-4o'
      version: modelVersion
    }
    versionUpgradeOption: 'OnceNewDefaultVersionAvailable'
    raiPolicyName: 'Microsoft.DefaultV2'
  }
}

output endpoint string = account.properties.endpoint
output deploymentNameOut string = gpt4o.name
output principalId string = account.identity.principalId
// Retrieve the key out-of-band:
//   az cognitiveservices account keys list -n <resourceName> -g <rg> --query key1 -o tsv
