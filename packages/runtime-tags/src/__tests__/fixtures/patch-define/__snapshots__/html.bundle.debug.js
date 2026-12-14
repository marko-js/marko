// template.marko
const $thing_content__walks = "D%c%l";
const $thing_content__template = "<em><!> <!></em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<div>x</div>`)($thing_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($thing_content__walks);
const $setup = [["#childScope/0>"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `/${_w0}& b`)($thing_content__walks)};${((_w0) => `${_w0}<div>x</div>`)($thing_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $ui__input_cls__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_cls = _filled_guard($scope0_reason, 4), $fg__input_on = _filled_guard($scope0_reason, 5), $wi__input_title = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	const thing = { content: _content("__tests__/template.marko_1*content", (attrs) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__attrs_x = _write_guard($scope1_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "#text/0", attrs.x, $wg__attrs_x, $scope1_reason, 0)} ${_text_mark($scope1_id, "#text/1", input.title, $wg__input_title * 2, $scope0_reason, 2)}</em>`);
		$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:4/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: $wi__input_title && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_title && "__tests__/template.marko_1_input_title#0:4/subscribe", $wg__input_title || $wg__attrs_x);
		$wg__input_title || $wg__attrs_x || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	thing.content({ x: input.n });
	_patch_child_end();
	_html(`<div${_attr_class([input.cls, { on: input.on }], $scope0_id, "#div/1", $scope0_reason, 0)}${_attr_style_items("", { color: input.color }, $scope0_id, "#div/1", $scope0_reason, 6)}>x</div>${_el_mark($scope0_id, "#div/1", _write_guard($scope0_reason, 1))}`);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_cls#6_input_on#7/setup", (($fg__input_cls ? " input_cls" : "") + ($fg__input_on ? " input_on" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_cls: _write_if($scope0_reason, 5) && $ui__input_cls__OR__input_on && input.cls,
		input_on: _write_if($scope0_reason, 4) && $ui__input_cls__OR__input_on && input.on,
		"ClosureScopes:input_title/10": $wi__input_title && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_cls: ["input.cls"],
		input_on: ["input.on"]
	}) || ($fg__input_cls && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_cls", input.cls, !_server_guard($scope0_reason, 4)), $fg__input_on && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 5)));
}, 1);
