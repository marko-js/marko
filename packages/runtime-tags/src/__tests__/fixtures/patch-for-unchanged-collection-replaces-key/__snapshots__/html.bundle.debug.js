// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D%b%;<b><!><!></b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main${_attr_class(input.title, $scope0_id, "#main/0", $scope0_reason, 0)}>`);
	_for_of(globalThis.__PATCH_LOOP_KEYS__, (item) => {
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", item, 0, 0, 0)}${_text_mark($scope1_id, "#text/1", input.title, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:3/setup");
		_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
	}, (item) => item, $scope0_id, "#main/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_html(`</main>${_el_mark($scope0_id, "#main/0")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
