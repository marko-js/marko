// tags/custom-tag.marko
const $template$1 = "<div><!></div><p> </p>";
const $walks$1 = "D%lD l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/custom-tag.marko": "__tests__/tags/custom-tag.marko;D%lD ;<div><!></div><p> </p>" });
var custom_tag_default = _template("__tests__/tags/custom-tag.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.thing, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html(`</div><p>${_text_mark($scope0_id, "#text/1", input.thing.x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/custom-tag.marko", 0);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;Hello <!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 2), $wg__input_name = _write_guard($scope0_reason, 2), $uf__input_y = _updates_from($scope0_reason, 1), $ui__input_y = _unfilled_if($scope0_reason, 1), $ui__input_name = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_name__closures = new Set();
	_set_scope_reason($uf__input_y << 1 | $uf__input_y << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	custom_tag_default({ thing: attrTag({
		x: input.y,
		content: _content("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`Hello ${_text_mark($scope1_id, "#text/0", input.name, $wg__input_name * 2, $scope0_reason, 2)}`);
			$cg__input_name && _patch_render($scope1_id, "__tests__/template.marko_1_input_name#0:4/subscribe");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_name && "__tests__/template.marko_1_input_name#0:4/subscribe", $wg__input_name);
			$wg__input_name || _resume_branch($scope1_id);
		}, $scope0_id, 0)
	}) });
	_patch_child_end();
	_scope($scope0_id, {
		input_name: _write_if($scope0_reason, 1) && ($ui__input_y || $ui__input_name) && input.name,
		"ClosureScopes:input_name/5": _write_if($scope0_reason, 2) && ($ui__input_name || $ui__input_y) && $input_name__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_name: ["input.name"] }) || _filled_guard($scope0_reason, 2) && $ui__input_y && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_name#4/subscribers", "input_name");
}, 1);
