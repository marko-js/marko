// template.marko
const $Counter_content__walks = " D l";
const $Counter_content__template = "<button> </button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": `__tests__/template.marko/shell#5 !#childScope/2>__tests__/template.marko/effect#3 __tests__/template.marko/effect#4;${/*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($Counter_content__walks)};${/*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($Counter_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Counter = { content: _content("__tests__/template.marko/content#2", ({ initial }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let count = initial;
		let field = count;
		_html(`<button>${_text_mark($scope1_id, "#text/1", field, 1, 2, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#3");
		_scope($scope1_id, {
			field,
			"TagVariableChange:field": _resume_scoped((_new_count) => count = _new_count, "__tests__/template.marko/fn/$valueChange#0", $scope1_id) || void 0
		}, "__tests__/template.marko", "1:2", {
			field: "3:8",
			"TagVariableChange:field": ["fieldChange", "3:8"]
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			let quantity = 1;
			let value = quantity;
			_html(`<button>${_text_mark($scope2_id, "#text/1", value)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/2", 0);
			Counter.content({ initial: quantity });
			_patch_child_end();
			_script($scope2_id, "__tests__/template.marko/effect#4");
			_patch_let($scope2_id, "__tests__/template.marko/fill/quantity#6", quantity);
			_scope($scope2_id, {
				value,
				"TagVariableChange:value": _resume_scoped((_new_quantity) => quantity = _new_quantity, "__tests__/template.marko/fn/$valueChange2#1", $scope2_id) || void 0,
				"#childScope/2": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2", {
				value: "8:8",
				"TagVariableChange:value": ["valueChange", "8:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
