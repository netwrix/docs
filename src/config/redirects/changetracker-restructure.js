// Redirects for the Change Tracker restructure into the standard documentation zones.
// Each entry maps an old address to the page's new location. Change Tracker is a
// single-version product, so addresses carry no version segment.

const PREFIX = '/docs/changetracker';

// old path (relative to the product) -> new path
const MOVED_PAGES = {
  'fim': 'getting-started/fim',
  'gettingstarted': 'getting-started/overview',
  'admin/devicediscoveryregistration/customgroupnameprefix': 'configuration/devicediscoveryregistration/customgroupnameprefix',
  'admin/devicediscoveryregistration': 'configuration/devicediscoveryregistration/',
  'admin/devicediscoveryregistration/esxidiscovery': 'configuration/devicediscoveryregistration/esxidiscovery',
  'admin/settingstab/credentials': 'configuration/credentials',
  'admin/settingstab/devicegroups': 'configuration/devicegroups',
  'admin/settingstab/license': 'install/license',
  'admin/settingstab/policytemplates/createeditmonitoringpolicy': 'configuration/policytemplates/createeditmonitoringpolicy',
  'admin/settingstab/policytemplates/filescontents': 'configuration/policytemplates/filescontents',
  'admin/settingstab/policytemplates/fimfiles': 'configuration/policytemplates/fimfiles',
  'admin/settingstab/policytemplates/fimfileslegacy': 'configuration/policytemplates/fimfileslegacy',
  'admin/settingstab/policytemplates/installedsoftware': 'configuration/policytemplates/installedsoftware',
  'admin/settingstab/policytemplates/localuserordctracker': 'configuration/policytemplates/localuserordctracker',
  'admin/settingstab/policytemplates/networkporttracker': 'configuration/policytemplates/networkporttracker',
  'admin/settingstab/policytemplates/networkscan': 'configuration/policytemplates/networkscan',
  'admin/settingstab/policytemplates/overview': 'configuration/policytemplates/overview',
  'admin/settingstab/policytemplates/policytemplateadministration': 'configuration/policytemplates/policytemplateadministration',
  'admin/settingstab/policytemplates/processcommandoutput': 'configuration/policytemplates/processcommandoutput',
  'admin/settingstab/policytemplates/processesservices': 'configuration/policytemplates/processesservices',
  'admin/settingstab/policytemplates/registry': 'configuration/policytemplates/registry',
  'admin/settingstab/policytemplates/securityandauditpoltracker': 'configuration/policytemplates/securityandauditpoltracker',
  'admin/settingstab/systemsettings/oidcsso': 'configuration/systemsettings/oidcsso',
  'admin/settingstab/systemsettings': 'configuration/systemsettings/',
  'admin/settingstab/systemsettings/systemsettingsglossary': 'configuration/systemsettings/systemsettingsglossary',
};

export const changeTrackerRestructureRedirects = Object.entries(MOVED_PAGES).map(
  ([oldPath, newPath]) => ({ from: `${PREFIX}/${oldPath}`, to: `${PREFIX}/${newPath}` }),
);
