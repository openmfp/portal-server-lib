import { ContentConfiguration } from '../model/content-configuration.js';
import { StackSearch } from '../model/luigi.node.js';
import { DEFAULT_SERVICE_PROVIDERS } from './service-provider-default.js';

export interface HelpCenterData {
  stackSearch?: StackSearch;
  issueTracker?: URL;
  feedbackTracker?: URL;
}

export interface RawServiceProvider {
  name: string;
  displayName: string;
  creationTimestamp: string;
  contentConfiguration: ContentConfiguration[];
  nodeExtendedData?: Record<string, any>;
  nodeContext?: Record<string, any>;
}

export interface ServiceProviderResponse {
  rawServiceProviders: RawServiceProvider[];
}

export interface URL {
  url: string;
}

export interface ServiceProviderService {
  getServiceProviders(
    token: string,
    entities: string[],
    context: Record<string, any>,
  ): Promise<ServiceProviderResponse>;
}

export class DefaultServiceProviderService implements ServiceProviderService {
  getServiceProviders(): Promise<ServiceProviderResponse> {
    return Promise.resolve({
      rawServiceProviders: DEFAULT_SERVICE_PROVIDERS,
    });
  }
}
