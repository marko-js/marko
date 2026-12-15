// tags/field.marko
const $template$1 = "<label> </label><input>";
const $walks$1 = " D l b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/field.marko": "__tests__/tags/field.marko; D l ;<label> </label><input>" });
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = input.uid || _id("uid");
	_html(`<label${_attr("for", uid, $scope0_id, "#label/0", $scope0_reason, 1)}>${_text_mark($scope0_id, "#text/1", input.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>${_el_mark($scope0_id, "#label/0", _write_guard($scope0_reason, 1))}<input${_attr("id", uid, $scope0_id, "#input/2", $scope0_reason, 1)}${_attr("aria-describedby", input.heading, $scope0_id, "#input/2", $scope0_reason, 3)}>${_el_mark($scope0_id, "#input/2", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/field.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_11*content": "__tests__/template.marko_11*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_11*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell; b b%;<label>row</label><input><!><!>",
	"__tests__/template.marko_4*shell": [[
		[],
		[],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template$1)}`],
	"__tests__/template.marko_5*shell": "__tests__/template.marko_5*shell; b b%;<label>row</label><input><!><!>",
	"__tests__/template.marko_6*shell": [[
		[],
		[],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template$1)}`],
	"__tests__/template.marko_7*shell": "__tests__/template.marko_7*shell; b b%;<label>row</label><input><!><!>",
	"__tests__/template.marko_8*shell": [[
		[],
		[],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template$1)}`],
	"__tests__/template.marko_9*shell": "__tests__/template.marko_9*shell; b b%;<label>row</label><input><!><!>",
	"__tests__/template.marko_10*shell": [[
		[],
		[],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<label>branch</label><input>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope11_id = _scope_id();
			_html(`<p>${_text_mark($scope11_id, "#text/0", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope11_id, {}, "__tests__/template.marko", "1:7");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_promise#0:3/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_promise#0:3/subscribe", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_for_of([0, 1], (i) => {
			const $scope3_id = _scope_id();
			const rowId = _id("rowId");
			_html(`<label${_attr("for", rowId, $scope3_id, "#label/0", 0, 0)}>row</label><input${_attr("id", rowId, $scope3_id, "#input/1", 0, 0)}>`);
			_if(() => {
				if (true) {
					const $scope4_id = _scope_id();
					const branchId = _id("branchId");
					_html(`<label${_attr("for", branchId, $scope4_id, "#label/0", 0, 0)}>branch</label><input${_attr("id", branchId, $scope4_id, "#input/1", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope = _peek_scope_id($scope4_id, "#childScope/2", 0);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope4_id, { "#childScope/2": _existing_scope($childScope) }, "__tests__/template.marko", "4:2");
					return 0;
				}
			}, $scope3_id, "#text/2", 1, 0, 1, 0, 0, ["__tests__/template.marko_4*shell"], 0, 0);
			_scope($scope3_id, {}, "__tests__/template.marko", "3:2");
		}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", 0, 0);
		_for_in({
			a: 0,
			b: 1
		}, (i) => {
			const $scope5_id = _scope_id();
			const rowId = _id("rowId-1");
			_html(`<label${_attr("for", rowId, $scope5_id, "#label/0", 0, 0)}>row</label><input${_attr("id", rowId, $scope5_id, "#input/1", 0, 0)}>`);
			_if(() => {
				if (true) {
					const $scope6_id = _scope_id();
					const branchId = _id("branchId-1");
					_html(`<label${_attr("for", branchId, $scope6_id, "#label/0", 0, 0)}>branch</label><input${_attr("id", branchId, $scope6_id, "#input/1", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope2 = _peek_scope_id($scope6_id, "#childScope/2", 1);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope6_id, { "#childScope/2": _existing_scope($childScope2) }, "__tests__/template.marko", "7:2");
					return 0;
				}
			}, $scope5_id, "#text/2", 1, 0, 1, 0, 0, ["__tests__/template.marko_6*shell"], 0, 0);
			_scope($scope5_id, {}, "__tests__/template.marko", "6:2");
		}, 0, $scope2_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_5*shell", 0, 0);
		_for_to(1, 0, 1, (i) => {
			const $scope7_id = _scope_id();
			const rowId = _id("rowId-2");
			_html(`<label${_attr("for", rowId, $scope7_id, "#label/0", 0, 0)}>row</label><input${_attr("id", rowId, $scope7_id, "#input/1", 0, 0)}>`);
			_if(() => {
				if (true) {
					const $scope8_id = _scope_id();
					const branchId = _id("branchId-2");
					_html(`<label${_attr("for", branchId, $scope8_id, "#label/0", 0, 0)}>branch</label><input${_attr("id", branchId, $scope8_id, "#input/1", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope3 = _peek_scope_id($scope8_id, "#childScope/2", 2);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope8_id, { "#childScope/2": _existing_scope($childScope3) }, "__tests__/template.marko", "10:2");
					return 0;
				}
			}, $scope7_id, "#text/2", 1, 0, 1, 0, 0, ["__tests__/template.marko_8*shell"], 0, 0);
			_scope($scope7_id, {}, "__tests__/template.marko", "9:2");
		}, 0, $scope2_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko_7*shell", 0, 0);
		_for_until(2, 0, 1, (i) => {
			const $scope9_id = _scope_id();
			const rowId = _id("rowId-3");
			_html(`<label${_attr("for", rowId, $scope9_id, "#label/0", 0, 0)}>row</label><input${_attr("id", rowId, $scope9_id, "#input/1", 0, 0)}>`);
			_if(() => {
				if (true) {
					const $scope10_id = _scope_id();
					const branchId = _id("branchId-3");
					_html(`<label${_attr("for", branchId, $scope10_id, "#label/0", 0, 0)}>branch</label><input${_attr("id", branchId, $scope10_id, "#input/1", 0, 0)}>`);
					_set_scope_reason(0);
					const $childScope4 = _peek_scope_id($scope10_id, "#childScope/2", 3);
					field_default({ name: "caught" });
					_patch_child_end();
					_scope($scope10_id, { "#childScope/2": _existing_scope($childScope4) }, "__tests__/template.marko", "13:2");
					return 0;
				}
			}, $scope9_id, "#text/2", 1, 0, 1, 0, 0, ["__tests__/template.marko_10*shell"], 0, 0);
			_scope($scope9_id, {}, "__tests__/template.marko", "12:2");
		}, 0, $scope2_id, "#text/3", 1, 1, 1, 0, 0, "__tests__/template.marko_9*shell", 0, 0);
		_scope($scope2_id, {}, "__tests__/template.marko", "2:2");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_promise/4": $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures }, "__tests__/template.marko", 0);
}, 1);
