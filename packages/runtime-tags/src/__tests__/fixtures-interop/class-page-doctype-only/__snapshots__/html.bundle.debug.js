// template.marko
var import_html = require_html();
var import_load_tag = require_load_tag();
var import_escape_xml = require_escape_xml();
const _marko_componentType = "__tests__/template.marko";
const _marko_template = import_html.t(_marko_componentType);
const _marko_component = {
	onCreate() {
		this.state = { count: 0 };
	},
	increment() {
		this.state.count++;
	}
};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<!doctype html>");
	(0, import_load_tag.flushDoctype)(out);
	out.w("<button>");
	out.w((0, import_escape_xml.x)(state.count));
	out.w("</button>");
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
