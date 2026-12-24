export type VrCapabilities={deviceOrientation:boolean;requiresOrientationPermission:boolean;webXRApi:boolean};
export function inspectVrCapabilities(environment:Window|Record<string,unknown>):VrCapabilities;
