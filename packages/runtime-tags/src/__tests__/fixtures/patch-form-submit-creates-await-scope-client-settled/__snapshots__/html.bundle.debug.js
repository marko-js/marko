// template.marko
const $template = "<form method=POST action=/main><input name=main></form><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<b> </b>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko": "__tests__/template.marko !;D l%;<form method=POST action=/main><input name=main></form><!><!>",
	"__tests__/template.marko_1*shell": [[[
		["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"],
		[
			"PatchAwaitBody:#text/1",
			"__tests__/template.marko_3*content",
			"1"
		],
		"__tests__/template.marko_1_p#0:8/setup"
	]], ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_thread = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<form method=POST action=/main><input${_attr_input_value($scope0_id, "#input/0", input.main, 0, 1, $scope0_reason, 1)} name=main>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 1))}</form>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.thread, (thread) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", thread, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "6:4");
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_await($scope1_id, "#text/1", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", x)}</b>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "9:4");
			}, 1, 1, 0, 0, 0, 0, 1);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_thread#0:7/setup");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	$fg__input_thread && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko_1_input_thread#0:7/setup", "input_thread");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_scope($scope0_id, {
		input_thread: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.thread,
		p: $wi__input_show && p
	}, "__tests__/template.marko", 0, {
		input_thread: ["input.thread"],
		p: "1:6"
	}) || $fg__input_thread && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_thread", input.thread, !_server_guard($scope0_reason, 3));
}, 1);
