import { BasicContext, Plugin, UPath } from "@fewu-swg/abstract-types";
import { join, posix } from "node:path";

export class ExtendedHelperPlugin implements Plugin {
    __fewu_plugin_id: string = `fewu.plugin.extended-helper`;
    __fewu_is_plugin: boolean = true;
    __fewu_plugin_name: string = `Plugin<Development::ExtendedHelper>`;
    exports = {
        renderers: [],
        parsers: [],
        deployers: []
    };
    constructor(ctx: BasicContext) {

    }
    assigner(ctx: BasicContext): void {
        ctx.extend.helpers = {
            ...ctx.extend.helpers,
            range: (start: number, end: number) => {
                let array = [];
                for (let i = start; i <= end; i++) {
                    array.push(i);
                }
                return array;
            },
            array_unique: (array: Iterable<any>) => [...new Set(array)],
            upath: (path: string | UPath) => path.toString('url'),
            as_dir: (path: string | UPath) => {
                let converted_path = path.toString('url');
                converted_path = posix.normalize(encodeURI(converted_path)+'/');
                return converted_path;
            },
            safe_url_for: (path: string | UPath) => {
                let converted_path = path.toString('url');
                converted_path = join(ctx.config.root, converted_path);
                return encodeURI(converted_path);
            }
        };
    }
}