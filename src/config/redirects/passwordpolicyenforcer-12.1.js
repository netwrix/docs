// Redirects for the Password Policy Enforcer 12.1 docs.
//
// The 12.1 pages moved into the standard documentation zones
// (getting-started/, requirements/, install/, configuration/, policies/,
// password-policy-client/, user-guide/, integrations/, troubleshooting/).
// The retired evaluation/ walkthrough folds into the quick start. Every moved
// page maps to its new location, in its versioned and its unversioned form.
// Earlier versions keep the old layout and are not redirected.

const VERSION_PREFIX = '/docs/passwordpolicyenforcer/12_1';
const UNVERSIONED_PREFIX = '/docs/passwordpolicyenforcer';

// 12.1 path before the zone reorganization -> current path (no leading
// slash). A trailing slash marks a section index (a page named after its folder).
const MOVED_PAGES = {
  'admin/cmdlets': 'integrations/cmdlets/',
  'admin/cmdlets/cmdconnectppe': 'integrations/cmdlets/cmdconnectppe',
  'admin/cmdlets/cmdcopyppepolicy': 'integrations/cmdlets/cmdcopyppepolicy',
  'admin/cmdlets/cmdexportppeconfig': 'integrations/cmdlets/cmdexportppeconfig',
  'admin/cmdlets/cmdexportppepolicy': 'integrations/cmdlets/cmdexportppepolicy',
  'admin/cmdlets/cmdgetppebulkpasswordtest': 'integrations/cmdlets/cmdgetppebulkpasswordtest',
  'admin/cmdlets/cmdgetppeconfigreport': 'integrations/cmdlets/cmdgetppeconfigreport',
  'admin/cmdlets/cmdgetppedefaultpolicy': 'integrations/cmdlets/cmdgetppedefaultpolicy',
  'admin/cmdlets/cmdgetppeenabled': 'integrations/cmdlets/cmdgetppeenabled',
  'admin/cmdlets/cmdgetppehelp': 'integrations/cmdlets/cmdgetppehelp',
  'admin/cmdlets/cmdgetppelicenseinfo': 'integrations/cmdlets/cmdgetppelicenseinfo',
  'admin/cmdlets/cmdgetppepasswordtest': 'integrations/cmdlets/cmdgetppepasswordtest',
  'admin/cmdlets/cmdgetppepolicies': 'integrations/cmdlets/cmdgetppepolicies',
  'admin/cmdlets/cmdgetppepolicyenabled': 'integrations/cmdlets/cmdgetppepolicyenabled',
  'admin/cmdlets/cmdgetppeserverversion': 'integrations/cmdlets/cmdgetppeserverversion',
  'admin/cmdlets/cmdgetppeversion': 'integrations/cmdlets/cmdgetppeversion',
  'admin/cmdlets/cmdimportppeconfig': 'integrations/cmdlets/cmdimportppeconfig',
  'admin/cmdlets/cmdimportppepolicy': 'integrations/cmdlets/cmdimportppepolicy',
  'admin/cmdlets/cmdremoveppepolicy': 'integrations/cmdlets/cmdremoveppepolicy',
  'admin/cmdlets/cmdsetppedefaultpolicy': 'integrations/cmdlets/cmdsetppedefaultpolicy',
  'admin/cmdlets/cmdsetppeenabled': 'integrations/cmdlets/cmdsetppeenabled',
  'admin/cmdlets/cmdsetppepolicyenabled': 'integrations/cmdlets/cmdsetppepolicyenabled',
  'admin/cmdlets/cmdstartppecompromisedpasswordchecker': 'integrations/cmdlets/cmdstartppecompromisedpasswordchecker',
  'admin/cmdlets/cmdstartppehibpupdater': 'integrations/cmdlets/cmdstartppehibpupdater',
  'admin/configconsole': 'configuration/configconsole',
  'admin/manage-policies/manage_policies': 'policies/manage_policies',
  'admin/manage-policies/messages': 'policies/messages',
  'admin/manage-policies/passphrases': 'policies/passphrases',
  'admin/manage-policies/policy_properties': 'policies/policy_properties',
  'admin/manage-policies/rules': 'policies/rules/',
  'admin/manage-policies/rules/character_rules': 'policies/rules/character_rules',
  'admin/manage-policies/rules/complexity_rule': 'policies/rules/complexity_rule',
  'admin/manage-policies/rules/compromised_rule': 'policies/rules/compromised_rule',
  'admin/manage-policies/rules/dictionary_rule': 'policies/rules/dictionary_rule',
  'admin/manage-policies/rules/history_rule': 'policies/rules/history_rule',
  'admin/manage-policies/rules/length_rule': 'policies/rules/length_rule',
  'admin/manage-policies/rules/maximum_age_rule': 'policies/rules/maximum_age_rule',
  'admin/manage-policies/rules/minimum_age_rule': 'policies/rules/minimum_age_rule',
  'admin/manage-policies/rules/patterns': 'policies/rules/patterns',
  'admin/manage-policies/rules/repetition': 'policies/rules/repetition',
  'admin/manage-policies/rules/similarity_rule': 'policies/rules/similarity_rule',
  'admin/manage-policies/rules/unique_characters': 'policies/rules/unique_characters',
  'admin/manage-policies/testpolicy': 'policies/testpolicy',
  'admin/manage-policies/usersgroups': 'policies/usersgroups',
  'admin/password-policy-client/configuring_the_password_policy_client': 'password-policy-client/configuring_the_password_policy_client',
  'admin/password-policy-client/password_policy_client': 'password-policy-client/password_policy_client',
  'admin/settings': 'configuration/settings',
  'admin/troubleshooting': 'troubleshooting/',
  'admin/writeback': 'integrations/writeback',
  'evaluation/conclusion': 'getting-started/quick-start',
  'evaluation/configuring_policy_rules': 'getting-started/quick-start',
  'evaluation/creating-a-password-policy/creating_a_password_policy': 'getting-started/quick-start',
  'evaluation/creating-a-password-policy/policy_templates': 'policies/policy_templates',
  'evaluation/enforcing_multiple_policies': 'policies/usersgroups',
  'evaluation/evaluation_overview': 'getting-started/quick-start',
  'evaluation/improving_the_password_policy': 'getting-started/quick-start',
  'evaluation/installforeval': 'getting-started/quick-start',
  'evaluation/preparing_the_computer': 'getting-started/quick-start',
  'evaluation/testing_the_password_policy': 'getting-started/quick-start',
  'installation/disable_windows_rules': 'configuration/disable_windows_rules',
  'installation/domain_and_local_policies': 'configuration/domain_and_local_policies',
  'installation/installationclient': 'install/installationclient',
  'installation/installationgpm': 'install/installationgpm',
  'installation/installationserver': 'install/installationserver',
  'installation/upgrading': 'install/upgrading',
  'web-overview/configuration': 'configuration/webconfiguration',
  'web-overview/editing_html_templates': 'configuration/editing_html_templates',
  'web-overview/installationweb': 'install/installationweb',
  'web-overview/securing_web': 'configuration/securing_web',
  'web-overview/using_web': 'user-guide/using_web',
  'web-overview/web_overview': 'user-guide/web_overview',
};

export const passwordPolicyEnforcer121Redirects = Object.entries(MOVED_PAGES).flatMap(([oldPath, newPath]) => [
  { from: `${VERSION_PREFIX}/${oldPath}`, to: `${VERSION_PREFIX}/${newPath}` },
  { from: `${UNVERSIONED_PREFIX}/${oldPath}`, to: `${VERSION_PREFIX}/${newPath}` },
]);
