// template.marko
const $template = "<form></form>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<form></form>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; ;<select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<form>");
	_for_of(["left", "chosen"], (name) => {
		const $scope1_id = _scope_id();
		_attr_select_value($scope1_id, "#select/0", input.sort, 0, () => {
			_html(`<select${_attr_class(name, $scope1_id, "#select/0", 0, 0)}><option${_attr_option_value("new")}>New</option><option${_attr_option_value("old")}>Old</option><option${_attr_option_value("top")}>Top</option></select>`);
		}, 1, $scope0_reason, 0);
		_html(_el_mark($scope1_id, "#select/0", _write_guard($scope0_reason, 0)));
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_sort#0:3/setup");
		_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
	}, 0, $scope0_id, "#form/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_html(`</form>${_el_mark($scope0_id, "#form/0")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
