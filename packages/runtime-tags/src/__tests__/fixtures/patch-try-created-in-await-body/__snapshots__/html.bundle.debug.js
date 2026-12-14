// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content !__tests__/template.marko_3; D%c%;<button><!> <!></button>",
	"__tests__/template.marko_2*content": [[[["PatchTryBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (value) => {
				const $scope2_id = _scope_id();
				const $await_content__value__closures = new Set();
				_try($scope2_id, "#text/0", () => {
					const $scope3_reason = _scope_reason();
					const $scope3_id = _scope_id();
					let count = 0;
					_html(`<button>${_text_mark($scope3_id, "#text/1", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)} ${_text_mark($scope3_id, "#text/2", count, 2)}</button>${_el_mark($scope3_id, "#button/0")}`);
					_script($scope3_id, "__tests__/template.marko_3");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_value#2:2/subscribe", $cg__input_promise);
					_patch_let($scope3_id, "__tests__/template.marko_3_count#3/fill", count);
					_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__value__closures, _scope($scope3_id, {
						count,
						_: $wi__input_promise && _scope_with_id($scope2_id)
					}, "__tests__/template.marko", "3:6", { count: "4:12" }), $cg__input_promise && "__tests__/template.marko_3_value#2:2/subscribe");
				});
				$wi__input_promise && _scope($scope2_id, { "ClosureScopes:value/6": (_unfilled_if($scope0_reason, 2) || _unfilled_if($scope0_reason, 1)) && $await_content__value__closures }, "__tests__/template.marko", "2:4");
			}, 1, 0, 0, 0, $scope0_reason, 2);
			$cg__input_promise && _patch_render($scope1_id, "__tests__/template.marko_1_input_promise#0:4/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_promise && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_promise#0:4/setup", "input_promise");
	_scope($scope0_id, { input_promise: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }, "__tests__/template.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
