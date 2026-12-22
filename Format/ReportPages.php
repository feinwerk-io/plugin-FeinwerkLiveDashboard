<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Format;

use Piwik\Plugin\Manager as PluginManager;
use Piwik\Site;

/**
 * Matomo's own report pages the rows of the board link to, as [category, subcategory] of the reporting menu. Only pages
 * this Matomo has: a deactivated report plugin or a website without ecommerce gives no target, and no link.
 */
final class ReportPages
{
    private const PLUGINS = ['Actions', 'Referrers', 'Goals', 'Ecommerce'];
    /** Matomo's referrer types (Common::REFERRER_TYPE_...); AI assistants are missing in older versions */
    private const DIRECT_ENTRY = 1;
    private const SEARCH_ENGINE = 2;
    private const WEBSITE = 3;
    private const CAMPAIGN = 6;
    private const SOCIAL_NETWORK = 7;
    private const AI_ASSISTANT = 8;

    /** @return array<string, mixed> see targets() */
    public static function forSite(int $idSite): array
    {
        $manager = PluginManager::getInstance();
        return self::targets(
            array_values(array_filter(self::PLUGINS, static fn (string $plugin): bool => $manager->isPluginActivated($plugin))),
            (bool) Site::isEcommerceEnabledFor($idSite),
            class_exists('Piwik\\Plugins\\Referrers\\Reports\\GetAIAssistants')
        );
    }

    /**
     * @param string[] $plugins the active ones of Matomo's report plugins
     * @return array<string, mixed> pageUrls, pageTitles, campaigns, orders: [category, subcategory]; channels: Matomo's
     *     referrer type => [category, subcategory]; goals: the category, its subcategory is the goal's id
     */
    public static function targets(array $plugins, bool $ecommerce, bool $aiAssistants): array
    {
        $pages = [];
        if (in_array('Actions', $plugins, true)) {
            $pages['pageUrls'] = ['General_Actions', 'General_Pages'];
            $pages['pageTitles'] = ['General_Actions', 'Actions_SubmenuPageTitles'];
        }
        if (in_array('Referrers', $plugins, true)) {
            $pages['campaigns'] = ['Referrers_Referrers', 'Referrers_Campaigns'];
            $pages['channels'] = [
                // direct entries have no report of their own
                self::DIRECT_ENTRY => ['Referrers_Referrers', 'Referrers_WidgetGetAll'],
                self::SEARCH_ENGINE => ['Referrers_Referrers', 'Referrers_SubmenuSearchEngines'],
                self::WEBSITE => ['Referrers_Referrers', 'Referrers_SubmenuWebsitesOnly'],
                self::CAMPAIGN => $pages['campaigns'],
                self::SOCIAL_NETWORK => ['Referrers_Referrers', 'Referrers_Socials'],
            ];
            if ($aiAssistants) {
                $pages['channels'][self::AI_ASSISTANT] = ['Referrers_Referrers', 'Referrers_AIAssistants'];
            }
        }
        if (in_array('Goals', $plugins, true)) {
            $pages['goals'] = 'Goals_Goals';
        }
        if ($ecommerce && in_array('Ecommerce', $plugins, true)) {
            $pages['orders'] = ['Goals_Ecommerce', 'General_Overview'];
        }
        return $pages;
    }
}
