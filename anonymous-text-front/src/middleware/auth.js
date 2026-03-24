import {IS_LOGGED_IN} from "@/utils/dataKey";
import * as lockr from 'lockr';

export function isAuthenticated(req) {
    return lockr.get(IS_LOGGED_IN) === true;
}
