// template.marko
var import_html = require_html();
var import_load_tag = require_load_tag();
var import_escape_xml = require_escape_xml();
const _marko_componentType = "a";
const _marko_template = import_html.t(_marko_componentType);
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<!doctype html>");
	(0, import_load_tag.flushDoctype)(out);
	out.w(`<button>${(0, import_escape_xml.x)(state.count)}</button>`);
}, { t: _marko_componentType }, {
	onCreate() {
		this.state = { count: 0 };
	},
	increment() {
		this.state.count++;
	}
});
