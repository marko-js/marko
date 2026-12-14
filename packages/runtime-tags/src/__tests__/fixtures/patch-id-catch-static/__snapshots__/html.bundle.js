// tags/field.marko
const $template = "<label> </label><input>";
const $walks = " D l b";
const $setup$1 = [[]];
_shells({ b: "b; D l ;<label> </label><input>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = input.uid || _id("A");
	_html(`<label${_attr("for", uid, $scope0_id, "a", $scope0_reason, 1)}>${_text_mark($scope0_id, "b", input.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}<input${_attr("id", uid, $scope0_id, "c", $scope0_reason, 1)}${_attr("aria-describedby", input.heading, $scope0_id, "c", $scope0_reason, 3)}>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a1: "a1;D ;<p> </p>",
	a2: "a2",
	a3: [[[["Pa", "a1"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"],
	a4: "a4; b b%;<label>row</label><input><!><!>",
	a0: [[
		[],
		[],
		["c>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template)}`],
	a5: "a5; b b%;<label>row</label><input><!><!>",
	a6: [[
		[],
		[],
		["c>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template)}`],
	a7: "a7; b b%;<label>row</label><input><!><!>",
	a8: [[
		[],
		[],
		["c>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template)}`],
	a9: "a9; b b%;<label>row</label><input><!><!>",
	a10: [[
		[],
		[],
		["c>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope11_id = _scope_id();
			_html(`<p>${_text_mark($scope11_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope11_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a11", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a11", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_for_of([0, 1], (i) => {
			const $scope3_id = _scope_id();
			const rowId = _id("A");
			_html(`<label${_attr("for", rowId, $scope3_id, "a", 0, 0)}>row</label><input${_attr("id", rowId, $scope3_id, "b", 0, 0)}>`);
			_if(() => {
				{
					const $scope4_id = _scope_id();
					const branchId = _id("B");
					_html(`<label${_attr("for", branchId, $scope4_id, "a", 0, 0)}>branch</label><input${_attr("id", branchId, $scope4_id, "b", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope = _peek_scope_id($scope4_id, "c", 0);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope4_id, { c: _existing_scope($childScope) });
					return 0;
				}
			}, $scope3_id, "c", 1, 0, 1, 0, 0, ["a0"], 0, 0);
			_scope($scope3_id, {});
		}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "a4", 0, 0);
		_for_in({
			a: 0,
			b: 1
		}, (i) => {
			const $scope5_id = _scope_id();
			const rowId = _id("C");
			_html(`<label${_attr("for", rowId, $scope5_id, "a", 0, 0)}>row</label><input${_attr("id", rowId, $scope5_id, "b", 0, 0)}>`);
			_if(() => {
				{
					const $scope6_id = _scope_id();
					const branchId = _id("D");
					_html(`<label${_attr("for", branchId, $scope6_id, "a", 0, 0)}>branch</label><input${_attr("id", branchId, $scope6_id, "b", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope2 = _peek_scope_id($scope6_id, "c", 1);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope6_id, { c: _existing_scope($childScope2) });
					return 0;
				}
			}, $scope5_id, "c", 1, 0, 1, 0, 0, ["a6"], 0, 0);
			_scope($scope5_id, {});
		}, 0, $scope2_id, "b", 1, 1, 1, 0, 0, "a5", 0, 0);
		_for_to(1, 0, 1, (i) => {
			const $scope7_id = _scope_id();
			const rowId = _id("E");
			_html(`<label${_attr("for", rowId, $scope7_id, "a", 0, 0)}>row</label><input${_attr("id", rowId, $scope7_id, "b", 0, 0)}>`);
			_if(() => {
				{
					const $scope8_id = _scope_id();
					const branchId = _id("F");
					_html(`<label${_attr("for", branchId, $scope8_id, "a", 0, 0)}>branch</label><input${_attr("id", branchId, $scope8_id, "b", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope3 = _peek_scope_id($scope8_id, "c", 2);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope8_id, { c: _existing_scope($childScope3) });
					return 0;
				}
			}, $scope7_id, "c", 1, 0, 1, 0, 0, ["a8"], 0, 0);
			_scope($scope7_id, {});
		}, 0, $scope2_id, "c", 1, 1, 1, 0, 0, "a7", 0, 0);
		_for_until(2, 0, 1, (i) => {
			const $scope9_id = _scope_id();
			const rowId = _id("G");
			_html(`<label${_attr("for", rowId, $scope9_id, "a", 0, 0)}>row</label><input${_attr("id", rowId, $scope9_id, "b", 0, 0)}>`);
			_if(() => {
				{
					const $scope10_id = _scope_id();
					const branchId = _id("H");
					_html(`<label${_attr("for", branchId, $scope10_id, "a", 0, 0)}>branch</label><input${_attr("id", branchId, $scope10_id, "b", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope4 = _peek_scope_id($scope10_id, "c", 3);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope10_id, { c: _existing_scope($childScope4) });
					return 0;
				}
			}, $scope9_id, "c", 1, 0, 1, 0, 0, ["a10"], 0, 0);
			_scope($scope9_id, {});
		}, 0, $scope2_id, "d", 1, 1, 1, 0, 0, "a9", 0, 0);
		_scope($scope2_id, {});
	}, 0, "a2", "a3");
	_scope($scope0_id, { e: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures });
}, 1);
