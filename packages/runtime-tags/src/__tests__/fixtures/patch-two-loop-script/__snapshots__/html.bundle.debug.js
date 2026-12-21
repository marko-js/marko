// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D%b%;<main><!><!></main>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1,",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "__tests__/template.marko/effect/input_title#0", 0, _filled_guard($scope0_reason, 1));
		$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#2");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	_for_of(input.items2, (item) => {
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		$cg__input_title && _patch_render($scope2_id, "__tests__/template.marko/setup/input_title#4");
		_scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 2);
	_html("</main>");
	$fg__input_title && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#2", "input_title");
	$fg__input_title && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#4", "input_title");
	_scope($scope0_id, { input_title: input.title }, "__tests__/template.marko", 0, { input_title: ["input.title"] }) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1));
}, 1);
