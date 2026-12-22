<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard;

use Piwik\Piwik;
use Piwik\Settings\FieldConfig;
use Piwik\Settings\Plugin\SystemSetting;

/**
 * The plugin's one setting in Matomo's General settings (the limits stay config.ini.php options, README): whether the
 * board shows a small note with the calculation time and whether the lists are estimated from a sample.
 */
class SystemSettings extends \Piwik\Settings\Plugin\SystemSettings
{
    /** the heading: the name with spaces, the same in every language, never translated */
    public const TITLE = 'Feinwerk Live Dashboard';

    /** @var SystemSetting */
    public $showTechInfo;

    protected function init()
    {
        $this->title = self::TITLE;

        $this->showTechInfo = $this->makeSetting(
            'showTechInfo',
            true,
            FieldConfig::TYPE_BOOL,
            function (FieldConfig $field) {
                $field->title = Piwik::translate('FeinwerkLiveDashboard_SettingTechInfo');
                $field->description = Piwik::translate('FeinwerkLiveDashboard_SettingTechInfoHelp');
                $field->uiControl = FieldConfig::UI_CONTROL_CHECKBOX;
            }
        );
    }

    /** The switch for the board; on any doubt the default (on). Never throws. */
    public static function techInfoShown(): bool
    {
        try {
            return (bool) (new self())->showTechInfo->getValue();
        } catch (\Throwable $e) {
            return true;
        }
    }
}
