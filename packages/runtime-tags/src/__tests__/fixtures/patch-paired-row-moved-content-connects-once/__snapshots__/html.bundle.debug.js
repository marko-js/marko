// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D l%;<p> </p><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell; ;<x-probe></x-probe>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", item.id, $wg__input_items, $scope0_reason, 0)}</p>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<x-probe${_attr("data-id", item.id, $scope2_id, "#x-probe/0", $scope0_reason, 0)}></x-probe>${_el_mark($scope2_id, "#x-probe/0", $wg__input_items)}`);
				_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 1);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_show#0:4/setup");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 1) && item?.id,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", { "#LoopKey": ["item.id", "1:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	$fg__input_show && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_show#0:4/setup", "input_show");
	_scope($scope0_id, { input_show: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.show }, "__tests__/template.marko", 0, { input_show: ["input.show"] }) || $fg__input_show && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1));
}, 1);
