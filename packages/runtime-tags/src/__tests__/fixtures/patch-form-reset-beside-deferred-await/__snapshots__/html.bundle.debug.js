// template.marko
const $template = "<form method=POST action=/save><input name=text></form><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2; D ;<button> </button>",
	"__tests__/template.marko": "__tests__/template.marko;D l%;<form method=POST action=/save><input name=text></form><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/0", input.text, 0, 1, $scope0_reason, 0)} name=text>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
	_if(() => {
		if (input.created) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.created, (created) => {
				const $scope2_id = _scope_id();
				let value = created;
				_html(`<button>${_text_mark($scope2_id, "#text/1", value)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko_2");
				_filled_guard($scope0_reason, 1) && _patch_let($scope2_id, "__tests__/template.marko_2_value#4/fill", value);
				_scope($scope2_id, { value }, "__tests__/template.marko", "5:4", { value: "6:10" });
			}, 1, 0, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_created#0:5/setup");
			_write_if($scope0_reason, 1) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
