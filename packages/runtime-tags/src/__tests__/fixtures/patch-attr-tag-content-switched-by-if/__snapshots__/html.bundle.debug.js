// tags/custom-tag.marko
const $template$1 = "<!><!><div> </div>";
const $walks$1 = "b%bD l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/custom-tag.marko": "__tests__/tags/custom-tag.marko;b%bD ;<!><!><div> </div>" });
var custom_tag_default = _template("__tests__/tags/custom-tag.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.thing.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`<div>${_text_mark($scope0_id, "#text/1", input.thing.x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>`);
	_scope($scope0_id, {}, "__tests__/tags/custom-tag.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,Goodbye",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;Hello <!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&`)($walks$1)};${((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 2), $wg__input_name = _write_guard($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 1), $ui__input_name = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_name__closures = new Set();
	_set_scope_reason($uf__input_x << 1 | $uf__input_x << 3);
	let $thing;
	if (input.x) {
		$thing = attrTag({
			x: 1,
			content: _content("__tests__/template.marko_1*content", () => {
				const $scope1_reason = _scope_reason();
				const $scope1_id = _scope_id();
				_html(`Hello ${_text_mark($scope1_id, "#text/0", input.name, $wg__input_name * 2, $scope0_reason, 2)}`);
				$cg__input_name && _patch_render($scope1_id, "__tests__/template.marko_1_input_name#0:4/subscribe");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:6"), $cg__input_name && "__tests__/template.marko_1_input_name#0:4/subscribe", $wg__input_name);
				$wg__input_name || _resume_branch($scope1_id);
			}, $scope0_id, 0)
		});
	} else {
		$thing = attrTag({
			x: 2,
			content: _content("__tests__/template.marko_2*content", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html("Goodbye");
			}, $scope0_id, 0)
		});
	}
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_scope($scope0_id, {
		input_name: _write_if($scope0_reason, 1) && ($ui__input_x || $ui__input_name) && input.name,
		"ClosureScopes:input_name/5": _write_if($scope0_reason, 2) && ($ui__input_name || $ui__input_x) && $input_name__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_name: ["input.name"] }) || _filled_guard($scope0_reason, 2) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_name#4/subscribers", "input_name");
}, 1);
