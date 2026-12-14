// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%c";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, "; b%;<output></output><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_obj__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_obj__OR__input_title = _filled_guard($scope0_reason, 0), $fg__input_obj = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const item = input.obj ?? { t: input.title };
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_await($scope0_id, "#text/1", input.value, (value) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
	}, 1, 0, 1, 0, $scope0_reason, 3);
	_script($scope0_id, "__tests__/template.marko_0_item#8", 1, $fg__input_obj__OR__input_title);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_obj#4_input_title#5/setup", (($fg__input_obj ? " input_obj" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_obj: _write_if($scope0_reason, 2) && $ui__input_obj__OR__input_title && input.obj,
		input_title: _write_if($scope0_reason, 1) && $ui__input_obj__OR__input_title && input.title,
		item
	}, "__tests__/template.marko", 0, {
		input_obj: ["input.obj"],
		input_title: ["input.title"],
		item: "1:8"
	}) || ($fg__input_obj && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_obj", input.obj, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)), $fg__input_obj__OR__input_title && _patch_write($scope0_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 0)));
}, 1);
