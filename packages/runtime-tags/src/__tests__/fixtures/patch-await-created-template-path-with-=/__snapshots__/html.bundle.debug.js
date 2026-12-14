// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_2*content": "packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_2*content;D ;<em> </em>",
	"packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko": "packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko;b%;<!><!><!>",
	"packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (value) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_1_input_promise#0:4/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "packages/runtime-tags/src/__tests__/fixtures/patch-await-created-template-path-with-%3d/template.marko_1_input_promise#0:4/setup", "input_promise");
	_scope($scope0_id, { input_promise: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }, "__tests__/template.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
