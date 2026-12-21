// tags/show-label.marko
const $template = "<i> </i>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<i> </i>" });
var show_label_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<i>${_text_mark($scope0_id, "a", $global$1.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("b0", $scope0_id);
	_scope($scope0_id, {});
});

// tags/wrap.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ c: [$setup, `;${((_w0) => `D/${_w0}&l`)("D l")};${((_w0) => `<b>${_w0}</b>`)($template)}`] });
var wrap_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>");
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	show_label_default({});
	_patch_child_end();
	_html("</b>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
_shells({ a: "a !a0; b%;<button></button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let Tag = input.on ? wrap_default : null;
	_html(`<button></button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : Tag, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
