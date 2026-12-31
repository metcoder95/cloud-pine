/// <reference types="node" />
import { Transform } from 'stream';
import { LoggingOptions, Logging } from '@google-cloud/logging';

declare function CloudPine(options?: CloudPineOptions): Transform;

type CloudPineOptions = {
  logName?: string;
  cloudLoggingOptions: {
    googleCloudOptions?: LoggingOptions;
    resourceSettings?: {
      type?: string;
      labels: Record<string, string>;
    };
    defaultLabels?: Record<string, string>;
    skipInit?: boolean;
    sync?: boolean;
    logOptions?: Parameters<Logging['log']>[1] | Parameters<Logging['logSync']>[2];
  };
};

export default CloudPine;
export { CloudPineOptions };
