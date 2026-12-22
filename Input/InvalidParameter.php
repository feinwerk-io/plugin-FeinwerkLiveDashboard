<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Input;

/**
 * A request parameter with a value that is not allowed: which parameter, the value as given (cut to a readable
 * length) and what is allowed, either a list of values or a range of whole numbers. The API turns it into an
 * HTTP 400 answer with a translated message (BadRequest).
 */
final class InvalidParameter extends \InvalidArgumentException
{
    /**
     * @param string[] $allowed the allowed values; empty for a range
     */
    public function __construct(
        public readonly string $parameter,
        public readonly string $value,
        public readonly array $allowed = [],
        public readonly ?int $min = null,
        public readonly ?int $max = null
    ) {
        parent::__construct('parameter ' . $parameter);
    }
}
