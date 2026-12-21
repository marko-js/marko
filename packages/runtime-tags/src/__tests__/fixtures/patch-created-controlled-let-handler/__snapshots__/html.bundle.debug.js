// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#1; D lD ;<button> </button><output> </output>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let quantity = 1;
			let field = quantity;
			_html(`<button>${_text_mark($scope1_id, "#text/1", field, 1, 0, 0)}</button>${_el_mark($scope1_id, "#button/0")}<output>${_text_mark($scope1_id, "#text/2", quantity, 1, 0, 0)}</output>`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_patch_write($scope1_id, "PatchWrite:field", field, 1);
			const $fieldChange = _resume_scoped(function(next) {
				quantity = Math.min(next, 2);
			}, "__tests__/template.marko/fn/$valueChange#0", $scope1_id) || void 0;
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:field", $fieldChange, 0, 0);
			_scope($scope1_id, {
				field,
				"TagVariableChange:field": $fieldChange
			}, "__tests__/template.marko", "1:2", {
				field: "3:8",
				"TagVariableChange:field": ["fieldChange", "3:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
