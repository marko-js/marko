// tags/card.marko
const $template = "<i><!>:<!></i>";
const $walks = "D%c%l";
const $setup$1 = [[]];
_shells({ b: "b;D%c%;<i><!>:<!></i>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { id, ...others } = input.item;
	_html(`<i>${_text_mark($scope0_id, "a", id, $wg__input_item, $scope0_reason, 0)}:${_text_mark($scope0_id, "b", Object.keys(others).length, $wg__input_item * 2, $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// template.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<i> </i>";
const $setup = [[[
	"Ta",
	"a3",
	"a2"
], [
	"Tb",
	"a6",
	"a5"
]]];
_shells({
	a5: "a5",
	a2: "a2",
	a6: `a6;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`,
	a3: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_item = _client_guard($scope0_reason, 0), $uf__input_item = _updates_from($scope0_reason, 0), $wi__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_item__closures = /* @__PURE__ */ new Set();
	const Row = { content: _content("a0", ({ id }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<i>${_text_mark($scope3_id, "a", id, _write_guard($scope3_reason, 0), $scope3_reason, 0)}</i>`);
		_scope($scope3_id, {});
	}, $scope0_id) };
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_item << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		card_default({ item: input.item });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_item);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_item__closures, _scope($scope1_id, {
			_: $wi__input_item && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_item && "a1", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<b>rest</b>");
	}, 0, "a2", "a3");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason($uf__input_item << 1);
		const $childScope2 = _peek_scope_id($scope2_id, "a", 1);
		Row.content(input.item);
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a4", $cg__input_item);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_item__closures, _scope($scope2_id, {
			_: $wi__input_item && _scope_with_id($scope0_id),
			a: _existing_scope($childScope2),
			Cf: $wi__input_item && 1
		}), $cg__input_item && "a4", 0);
		_resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<b>param</b>");
	}, 0, "a5", "a6");
	_scope($scope0_id, { f: $wi__input_item && _unfilled_if($scope0_reason, 0) && $input_item__closures });
}, 1);
