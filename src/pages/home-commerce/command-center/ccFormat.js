// Formatarea sumelor în Command Center, pe limbă: ro-RO cu „lei” în română,
// en-GB cu „RON” în engleză.
import { moneyFor } from '../../profit-intel/format';

export const money = (locale) => moneyFor(locale).lei;
export const money2 = (locale) => moneyFor(locale).lei2;
