// tags/tagger/index.marko
const $template$1 = "<span>t</span>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/tagger/index.marko": "^__tests__/tags/tagger/index.marko,<span>t</span>" });
var tagger_default = _template("__tests__/tags/tagger/index.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const g = $global$1.locale + "!";
	_html("<span>t</span>");
	const $return = g;
	_fill_global_subscribe("__tests__/tags/tagger/index.marko/global/$global_locale#0", $scope0_id);
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<p> </p></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}&D m`)("b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D0${_w0}&D m`)("b")};${((_w0) => `<main>${_w0}<p> </p></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	const $unfilled = _unfilled_if();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $unfilled);
	let tag = tagger_default({});
	$unfilled && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/tag#0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", tag, 1, 4, 0)}</p></main>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
