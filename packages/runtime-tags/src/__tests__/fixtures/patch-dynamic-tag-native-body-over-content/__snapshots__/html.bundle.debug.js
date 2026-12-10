// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko_1*content": "__tests__/tags/wrap.marko_1*content",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__attrs = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__attrs = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { tag, ...attrs } = input;
	_dynamic_tag($scope0_id, "#text/0", tag, attrs, 1, _content_resume("__tests__/tags/wrap.marko_1*content", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("own");
	}, $scope0_id), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_tag#3_attrs#4/setup", (($fg__input_tag ? " tag" : "") + ($fg__attrs ? " attrs" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__attrs && tag,
		attrs: _write_if($scope0_reason, 1) && $ui__input_tag__OR__attrs && attrs
	}, "__tests__/tags/wrap.marko", 0, {
		tag: "1:10",
		attrs: "1:18"
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:tag", tag, !_server_guard($scope0_reason, 1)), $fg__attrs && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:attrs", attrs, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		tag: input.tag,
		title: input.title,
		content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("caller");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
