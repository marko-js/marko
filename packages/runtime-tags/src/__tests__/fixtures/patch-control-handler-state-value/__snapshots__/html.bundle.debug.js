// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; D l%;<button> </button><!><!>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4 __tests__/template.marko/setup/l#5!__tests__/template.marko/effect#2; ;<input>"
});
function $valueChange(v) {
	console.log(v);
}
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let l = input.n;
	_html(`<button>${_text_mark($scope0_id, "#text/1", l)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<input${_attr_input_value($scope1_id, "#input/0", String(l), $valueChange)}>${_el_mark($scope1_id, "#input/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2", { "ControlledHandler:#input/0": ["valueChange", "4:26"] });
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/l#3", l);
	_scope($scope0_id, { l }, "__tests__/template.marko", 0, { l: "1:6" });
}, 1);
