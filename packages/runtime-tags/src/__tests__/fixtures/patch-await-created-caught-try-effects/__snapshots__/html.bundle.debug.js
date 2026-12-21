// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%c";
function fail() {
	throw new Error("failed");
}
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 !__tests__/template.marko/effect#2;D ;<b> </b>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1",
	"__tests__/template.marko/shell#5": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#6",
		"__tests__/template.marko/content#0"
	]]], ";D l%;<p> </p><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko; b%;<output></output><!><!>",
	"__tests__/template.marko/shell#3": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (value) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
				_try($scope2_id, "#text/1", () => {
					_scope_reason();
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", fail(), 0, 0, 0)}</b>`);
					_script($scope4_id, "__tests__/template.marko/effect#2", 0);
					_scope($scope4_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6");
					_resume_branch($scope4_id);
				}, void 0, () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_html("<i>caught</i>");
					_script($scope3_id, "__tests__/template.marko/effect#1", 0);
					_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "12:8");
				}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#6");
				_scope($scope2_id, {}, "__tests__/template.marko", "6:4");
			}, 1, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_promise#4");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	$fg__input_promise && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_promise#4", "input_promise");
	_scope($scope0_id, { input_promise: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.promise }, "__tests__/template.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 1));
}, 1);
