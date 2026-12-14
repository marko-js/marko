// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1_input_link#0:4; D ;<a> </a>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_link = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<a${_attrs(input.link, "#a/0", $scope1_id, "a", 0, $scope0_reason, 1)}>${_text_mark($scope1_id, "#text/1", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</a>${_el_mark($scope1_id, "#a/0")}`);
		_script($scope1_id, "__tests__/template.marko_1_input_link#0:4");
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_link#0:4/setup");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2", { "EventAttributes:#a/0": ["...input.link", "2:9"] });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	$fg__input_link && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_link#0:4/setup", "input_link");
	_scope($scope0_id, { input_link: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.link }, "__tests__/template.marko", 0, { input_link: ["input.link"] }) || $fg__input_link && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_link", input.link, !_server_guard($scope0_reason, 1));
}, 1);
