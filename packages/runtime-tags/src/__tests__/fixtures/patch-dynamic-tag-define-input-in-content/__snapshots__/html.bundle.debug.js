// tags/wrap.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<section><!></section>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<h5> </h5>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<h4> </h4>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_useA__OR__input_record = _unfilled_if($scope0_reason, 0), $cg__input_useA = _client_guard($scope0_reason, 1), $wg__input_useA__OR__input_record = _write_guard($scope0_reason, 0), $cg__input_record = _client_guard($scope0_reason, 2), $wi__input_useA = _write_if($scope0_reason, 1), $wi__input_record = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_useA__closures = new Set();
	const $input_record__closures = new Set();
	const Card = { content: _content_resume("__tests__/template.marko_2*content", ({ record }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<h4>${_text_mark($scope2_id, "#text/0", record.name, 1, 4, 0)}</h4>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	const Other = { content: _content_resume("__tests__/template.marko_3*content", ({ record }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<h5>${_text_mark($scope3_id, "#text/0", record.name, 1, 4, 0)}</h5>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "4:2");
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.useA ? Card : Other, { record: input.record }, 1, 0, 0, $wg__input_useA__OR__input_record, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 1) && $cg__input_useA && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_useA#0:3/subscribe");
		_unfilled_if($scope0_reason, 2) && $cg__input_record && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_record#0:4/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_useA#0:3_input_record#0:4_Card#0:5_Other#0:6/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_useA" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_record" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _subscribe(_unfilled_if($scope0_reason, 2) && $input_record__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_useA__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_useA && "__tests__/template.marko_1_input_useA#0:3/subscribe", $wg__input_useA__OR__input_record), $cg__input_record && "__tests__/template.marko_1_input_record#0:4/subscribe", $wg__input_useA__OR__input_record);
	}, $scope0_id, 0) });
	_patch_child_end();
	$ui__input_useA__OR__input_record && _patch_write($scope0_id, "PatchWrite:Card", Card, 1);
	$ui__input_useA__OR__input_record && _patch_write($scope0_id, "PatchWrite:Other", Other, 1);
	_scope($scope0_id, {
		input_useA: $wi__input_record && $ui__input_useA__OR__input_record && input.useA,
		input_record: $wi__input_useA && $ui__input_useA__OR__input_record && input.record,
		Card: $ui__input_useA__OR__input_record && Card,
		Other: $ui__input_useA__OR__input_record && Other,
		"ClosureScopes:input_useA/7": $wi__input_useA && $ui__input_useA__OR__input_record && $input_useA__closures,
		"ClosureScopes:input_record/8": $wi__input_record && $ui__input_useA__OR__input_record && $input_record__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_useA: ["input.useA"],
		input_record: ["input.record"],
		Card: "1:9",
		Other: "4:9"
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_useA", input.useA, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_record", input.record, !_server_guard($scope0_reason, 2)));
}, 1);
