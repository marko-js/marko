// tags/counter.marko
const $template$1 = "<button class=set>Set</button><output> </output>";
const $walks$1 = " bD l";
const $setup$1 = [[], ["__tests__/tags/counter.marko/effect#1"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko/effect#1; bD ;<button class=set>Set</button><output> </output>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let quantity = input.initial;
	let field = quantity;
	_html(`<button class=set>Set</button>${_el_mark($scope0_id, "#button/0")}<output>${_text_mark($scope0_id, "#text/1", quantity, 1, _client_guard($scope0_reason, 0) << 1, 0)}</output>`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#1");
	const $fieldChange = _resume_scoped((_new_quantity) => quantity = _new_quantity, "__tests__/tags/counter.marko/fn/$valueChange#0", $scope0_id) || void 0;
	_filled_guard($scope0_reason, 0) && _patch_bind($scope0_id, "PatchWrite:TagVariableChange:field", $fieldChange, 0, 0);
	_scope($scope0_id, { "TagVariableChange:field": $fieldChange }, "__tests__/tags/counter.marko", 0, { "TagVariableChange:field": ["fieldChange", "2:6"] });
});

// template.marko
const $template = "<button class=reset>Reset</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button class=reset>Reset</button><!><!>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/quantity#4"],
		[],
		["#childScope/0>", $setup$1],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$1, $walks$1)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_quantity = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let quantity = 1;
	_html(`<button class=reset>Reset</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			counter_default({ initial: input.quantity });
			_patch_child_end();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			counter_default({ initial: quantity });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_quantity#3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_quantity && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_quantity#3", "input_quantity");
	_patch_let($scope0_id, "__tests__/template.marko/fill/quantity#1", quantity);
	_scope($scope0_id, {
		input_quantity: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.quantity,
		quantity: $wi__input_show && quantity
	}, "__tests__/template.marko", 0, {
		input_quantity: ["input.quantity"],
		quantity: "1:6"
	}) || $fg__input_quantity && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_quantity", input.quantity, !_server_guard($scope0_reason, 1));
}, 1);
