// tags/card.marko
const $template$1 = "<i><!>:<!></i>";
const $walks$1 = "D%c%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko;D%c%;<i><!>:<!></i>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { id, ...others } = input.item;
	_html(`<i>${_text_mark($scope0_id, "#text/0", id, $wg__input_item, $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/1", Object.keys(others).length, $wg__input_item * 2, $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<i> </i>";
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_4*content"
], [
	"PatchTryBody:#text/1",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_5*content"
]]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": `__tests__/template.marko_2*content;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`,
	"__tests__/template.marko_1*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_item = _client_guard($scope0_reason, 0), $uf__input_item = _updates_from($scope0_reason, 0), $wi__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_item__closures = new Set();
	const Row = { content: _content("__tests__/template.marko_3*content", ({ id }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<i>${_text_mark($scope3_id, "#text/0", id, _write_guard($scope3_reason, 0), $scope3_reason, 0)}</i>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_item << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({ item: input.item });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_item#0:4/subscribe", $cg__input_item);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_item__closures, _scope($scope1_id, {
			_: $wi__input_item && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "2:2"), $cg__input_item && "__tests__/template.marko_1_input_item#0:4/subscribe", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<b>rest</b>");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/1", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason($uf__input_item << 1);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/0", 1);
		Row.content(input.item);
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_item#0:4/subscribe", $cg__input_item);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_item__closures, _scope($scope2_id, {
			_: $wi__input_item && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope2),
			"ClosureSignalIndex:input_item/5": $wi__input_item && 1
		}, "__tests__/template.marko", "6:2"), $cg__input_item && "__tests__/template.marko_2_input_item#0:4/subscribe", 0);
		_resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<b>param</b>");
	}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_2*content");
	_scope($scope0_id, { "ClosureScopes:input_item/5": $wi__input_item && _unfilled_if($scope0_reason, 0) && $input_item__closures }, "__tests__/template.marko", 0);
}, 1);
