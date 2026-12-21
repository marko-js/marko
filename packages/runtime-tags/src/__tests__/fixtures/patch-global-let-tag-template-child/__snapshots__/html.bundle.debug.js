// tags/show-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/show-label.marko": "__tests__/tags/show-label.marko;D ;<i> </i>" });
var show_label_default = _template("__tests__/tags/show-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<i>${_text_mark($scope0_id, "#text/0", $global$1.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("__tests__/tags/show-label.marko/global/$global_label#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/show-label.marko", 0);
});

// tags/wrap.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<b>${_w0}</b>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/wrap.marko": [$setup$1, `;${((_w0) => `D/${_w0}&l`)("D l")};${((_w0) => `<b>${_w0}</b>`)($template$2)}`] });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>");
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	show_label_default({});
	_patch_child_end();
	_html("</b>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button></button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let Tag = input.on ? wrap_default : null;
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : Tag, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
